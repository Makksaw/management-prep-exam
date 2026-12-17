import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { GLOSSARY, termSlug } from "../data/glossary";
import { topicLabel } from "../data/topics";
import { useMemory } from "../lib/memory";

export function GlossaryPage() {
  const [params] = useSearchParams();
  const [query, setQuery] = useMemory("glossary-search", "");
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

  return (
    <div className="stack">
      <header>
        <p className="kicker">Glossary</p>
        <h1>Terms the exam assumes</h1>
      </header>
      <label className="card filters search-field">
        <span>Search</span>
        <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="equity, sprint, index…" />
      </label>
      <ul className="glossary">
        {entries.map((entry) => (
          <li key={entry.term} id={termSlug(entry.term)} className="card">
            <p className="kicker">{topicLabel(entry.topic)}</p>
            <h2>{entry.term}</h2>
            <p>{entry.definition}</p>
            <p className="fine">{entry.example}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
