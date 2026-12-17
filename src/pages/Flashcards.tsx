import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FORMULAS } from "../data/formulas";
import { TOPICS } from "../data/topics";
import { useMemory } from "../lib/memory";

export function FlashcardsPage() {
  const [cardState, setCardState] = useMemory("flashcards", { topic: "all", index: 0, flipped: false });
  const topic = cardState.topic || "all";
  const index = Number.isInteger(cardState.index) ? cardState.index : 0;
  const flipped = Boolean(cardState.flipped);
  useEffect(() => {
    document.title = "Formula cards · Management ACS104";
  }, []);

  const cards = useMemo(
    () => FORMULAS.filter((item) => topic === "all" || item.topic === topic),
    [topic]
  );
  const safeIndex = cards.length ? ((index % cards.length) + cards.length) % cards.length : 0;
  const card = cards[safeIndex];

  function go(delta: number) {
    if (cards.length === 0) return;
    setCardState((current) => ({
      ...current,
      index: (safeIndex + delta + cards.length) % cards.length,
      flipped: false,
    }));
  }

  return (
    <div className="stack">
      <header>
        <p className="kicker">Cards</p>
        <h1>Formulas you can flip</h1>
      </header>
      <label className="card filters">
        <span>Topic</span>
        <select
          value={topic}
          onChange={(event) => {
            setCardState({ topic: event.target.value, index: 0, flipped: false });
          }}
        >
          <option value="all">All</option>
          {TOPICS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      {card && (
        <button
          type="button"
          className="flash"
          onClick={() => setCardState((current) => ({ ...current, flipped: !current.flipped }))}
          aria-pressed={flipped}
        >
          <span className="kicker">{flipped ? "Back" : "Front"} · {safeIndex + 1}/{cards.length}</span>
          {flipped ? (
            <>
              <p className="expr">{card.expr}</p>
              <p>{card.example}</p>
              <p className="fine">{card.when}</p>
            </>
          ) : (
            <h2>{card.name}</h2>
          )}
          <span className="fine">Click or press the button to flip</span>
        </button>
      )}
      <div className="actions">
        <button type="button" className="btn" onClick={() => go(-1)}>
          Previous
        </button>
        <button type="button" className="btn" onClick={() => go(1)}>
          Next
        </button>
        <Link className="btn" to="/formulas">
          Full sheet
        </Link>
      </div>
    </div>
  );
}
