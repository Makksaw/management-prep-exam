import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FORMULAS } from "../data/formulas";
import { TOPICS } from "../data/topics";

export function FlashcardsPage() {
  const [topic, setTopic] = useState("all");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    document.title = "Formula cards · Management ACS104";
  }, []);

  const cards = useMemo(
    () => FORMULAS.filter((card) => topic === "all" || card.topic === topic),
    [topic]
  );
  const card = cards[index] ?? cards[0];

  function go(delta: number) {
    if (cards.length === 0) return;
    setIndex((current) => (current + delta + cards.length) % cards.length);
    setFlipped(false);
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
            setTopic(event.target.value);
            setIndex(0);
            setFlipped(false);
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
        <button type="button" className="flash" onClick={() => setFlipped((value) => !value)} aria-pressed={flipped}>
          <span className="kicker">{flipped ? "Back" : "Front"} · {index + 1}/{cards.length}</span>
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
