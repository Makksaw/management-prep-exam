import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { findTerm, termSlug } from "../data/glossary";

function inline(text: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[\[[^\]]+\]\])/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else {
      const label = token.slice(2, -2);
      const entry = findTerm(label);
      nodes.push(
        entry ? (
          <Link key={key} to={`/glossary?term=${termSlug(entry.term)}`}>
            {entry.term}
          </Link>
        ) : (
          <span key={key}>{label}</span>
        )
      );
    }
    key += 1;
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function cells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isRule(line: string): boolean {
  return /^[\s|:-]+$/.test(line) && line.includes("-");
}

function TableBlock({ lines }: { lines: string[] }) {
  const rows = lines.map(cells);
  const hasHead = rows.length > 1 && isRule(lines[1]);
  const head = hasHead ? rows[0] : null;
  const body = hasHead ? rows.slice(2) : rows;
  return (
    <div className="table-wrap">
      <table>
        {head && (
          <thead>
            <tr>
              {head.map((cell, index) => (
                <th key={index}>{inline(cell)}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {body.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, index) => (
                <td key={index}>{inline(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ block }: { block: string }) {
  const lines = block.split("\n");
  const content = lines.filter((line) => line.trim().length > 0);
  if (content.length > 0 && content.every((line) => line.trim().startsWith("|"))) {
    return <TableBlock lines={content} />;
  }
  if (content.length > 0 && content.every((line) => /^\s*[-*]\s+/.test(line))) {
    return (
      <ul>
        {content.map((line, index) => (
          <li key={index}>{inline(line.replace(/^\s*[-*]\s+/, ""))}</li>
        ))}
      </ul>
    );
  }
  if (content.length > 0 && content.every((line) => /^\s*\d+\.\s+/.test(line))) {
    return (
      <ol>
        {content.map((line, index) => (
          <li key={index}>{inline(line.replace(/^\s*\d+\.\s+/, ""))}</li>
        ))}
      </ol>
    );
  }
  return (
    <p>
      {lines.map((line, index) => (
        <span key={index}>
          {index > 0 && <br />}
          {inline(line)}
        </span>
      ))}
    </p>
  );
}

export function RichText({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return (
    <div className="rich">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
