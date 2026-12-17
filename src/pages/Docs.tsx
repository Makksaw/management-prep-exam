import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { RichText } from "../components/RichText";
import { DOC_GROUPS, DOC_PAGES, getDoc, type DocBlock } from "../data/docs";
import { lessonForDoc } from "../data/lessons";
import { useMemory } from "../lib/memory";

function blockText(block: DocBlock): string {
  if (block.kind === "p" || block.kind === "h2" || block.kind === "trap") return block.text;
  if (block.kind === "ul") return block.items.join(" ");
  if (block.kind === "formula") return `${block.name} ${block.expr} ${block.note ?? ""}`;
  return `${block.title} ${block.body}`;
}

function Blocks({ blocks }: { blocks: DocBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.kind === "h2") return <h2 key={index}>{block.text}</h2>;
        if (block.kind === "p") return <RichText key={index} text={block.text} />;
        if (block.kind === "ul")
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          );
        if (block.kind === "formula")
          return (
            <div key={index} className="formula">
              <p className="kicker">{block.name}</p>
              <p className="expr">{block.expr}</p>
              {block.note && <p className="fine">{block.note}</p>}
            </div>
          );
        if (block.kind === "example")
          return (
            <div key={index} className="example">
              <p className="kicker">{block.title}</p>
              <RichText text={block.body} />
            </div>
          );
        return (
          <div key={index} className="trap">
            <p className="kicker">Exam trap</p>
            <RichText text={block.text} />
          </div>
        );
      })}
    </>
  );
}

export function DocsPage() {
  const { slug } = useParams();
  const [query, setQuery] = useMemory("docs-search", "");
  const page = slug ? getDoc(slug) : undefined;
  useEffect(() => {
    document.title = `${page?.title ?? "Theory"} · Management ACS104`;
  }, [page]);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return DOC_PAGES;
    return DOC_PAGES.filter((item) => {
      const haystack = `${item.title} ${item.summary} ${item.blocks.map(blockText).join(" ")}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [query]);

  return (
    <div className="docs-layout">
      <aside className="card side">
        <label className="search-field">
          <span>Search theory</span>
          <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ratio, debit, sprint…" />
        </label>
        {DOC_GROUPS.map((group) => {
          const pages = group.slugs
            .map((item) => DOC_PAGES.find((pageItem) => pageItem.slug === item))
            .filter((item): item is NonNullable<typeof item> => Boolean(item))
            .filter((item) => matches.some((match) => match.slug === item.slug));
          if (pages.length === 0) return null;
          return (
            <div key={group.label}>
              <p className="kicker">{group.label}</p>
              <ul className="side-links">
                {pages.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/docs/${item.slug}`} aria-current={item.slug === slug ? "page" : undefined}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        <p>
          <Link to="/glossary">Glossary</Link> · <Link to="/formulas">Formula sheet</Link>
        </p>
      </aside>
      <article className="card prose">
        {!slug && (
          <>
            <p className="kicker">Theory</p>
            <h1>The course, in exam order</h1>
            <p>
              Short pages, rewritten from the lectures. Words in green link to the glossary. A shorter suggested order is
              under <Link to="/learn">Lessons</Link>.
            </p>
            <ul className="side-links">
              {matches.map((item) => (
                <li key={item.slug}>
                  <Link to={`/docs/${item.slug}`}>{item.title}</Link>
                  <p>{item.summary}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        {slug && !page && <p>That page is not in the notes.</p>}
        {page && (
          <>
            <p className="kicker">Theory</p>
            <h1>{page.title}</h1>
            <p className="lede">{page.summary}</p>
            {lessonForDoc(page.slug) && (
              <p className="fine">
                A shorter suggested version: <Link to={`/learn/${lessonForDoc(page.slug)?.id}`}>this lesson</Link>.
              </p>
            )}
            <Blocks blocks={page.blocks} />
            <Link className="btn primary" to={`/practice?topic=${page.topic}`}>
              Practice this topic
            </Link>
          </>
        )}
      </article>
    </div>
  );
}
