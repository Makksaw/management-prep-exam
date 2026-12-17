import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FORMULAS } from "../data/formulas";
import { TOPICS } from "../data/topics";

export function FormulasPage() {
  useEffect(() => {
    document.title = "Formulas · Management ACS104";
  }, []);
  return (
    <div className="stack">
      <header>
        <p className="kicker">Cheat sheet</p>
        <h1>Formulas on one page</h1>
        <p className="lede">
          The index on the exam is new / base × 100. An early worked example writes the same idea as 1.17. If the column
          says “2022 = 100”, use 117, not 1.17.
        </p>
        <Link className="btn" to="/flashcards">
          Flip them as cards
        </Link>
      </header>
      {TOPICS.map((topic) => {
        const cards = FORMULAS.filter((card) => card.topic === topic.id);
        if (cards.length === 0) return null;
        return (
          <section key={topic.id}>
            <h2>{topic.label}</h2>
            <div className="formula-grid">
              {cards.map((card) => (
                <article key={card.id} className="card formula">
                  <h3>{card.name}</h3>
                  <p className="expr">{card.expr}</p>
                  <p>{card.example}</p>
                  <p className="fine">{card.when}</p>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
