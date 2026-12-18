import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { GLOSSARY, termSlug } from "../data/glossary";
import { topicLabel } from "../data/topics";
import { useMemory } from "../lib/memory";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function letterOf(term: string): string {
  const letter = term.trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(letter) ? letter : "#";
}

export function GlossaryPage() {
  const [params] = useSearchParams();
  const [query, setQuery] = useMemory("glossary-search", "");
  const [active, setActive] = useState("");
  const focus = params.get("term");
  useEffect(() => {
    document.title = "Glossary · Management ACS104";
  }, []);
  useEffect(() => {
    if (!focus) return;
    document.getElementById(focus)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [focus]);

  const entries = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return GLOSSARY.filter((entry) => {
      if (!needle) return true;
      return `${entry.term} ${entry.definition} ${entry.example}`.toLowerCase().includes(needle);
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query]);

  const grouped = useMemo(() => {
    const groups = new Map<string, typeof entries>();
    for (const entry of entries) {
      const letter = letterOf(entry.term);
      const list = groups.get(letter) ?? [];
      list.push(entry);
      groups.set(letter, list);
    }
    return groups;
  }, [entries]);

  const letters = ALPHABET.filter((letter) => grouped.has(letter));

  return (
    <div className="glossary-layout">
      <nav className="az" aria-label="Letters">
        {ALPHABET.map((letter) => {
          const available = grouped.has(letter);
          return (
            <a
              key={letter}
              href={available ? `#glossary-${letter}` : undefined}
              aria-current={active === letter ? "true" : undefined}
              aria-disabled={available ? undefined : true}
              className={available ? undefined : "empty"}
              onClick={(event) => {
                if (!available) {
                  event.preventDefault();
                  return;
                }
                setActive(letter);
              }}
            >
              {letter}
            </a>
          );
        })}
      </nav>
      <div className="stack">
        <header>
          <p className="kicker">Glossary</p>
          <h1>Terms the exam assumes</h1>
        </header>
        <label className="card filters search-field">
          <span>Search</span>
          <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="equity, sprint, index…" />
        </label>
        {letters.length === 0 ? (
          <div className="card empty">
            <p>No term matches that search.</p>
          </div>
        ) : (
          letters.map((letter) => (
            <section key={letter} id={`glossary-${letter}`} className="glossary-letter">
              <h2>{letter}</h2>
              <ul className="glossary">
                {(grouped.get(letter) ?? []).map((entry) => (
                  <li key={entry.term} id={termSlug(entry.term)} className="card">
                    <p className="kicker">{topicLabel(entry.topic)}</p>
                    <h2>{entry.term}</h2>
                    <p>{entry.definition}</p>
                    <p className="fine">{entry.example}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
