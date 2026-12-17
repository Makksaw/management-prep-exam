import { useEffect } from "react";
import type { AnswerValue } from "../types";
import { QuestionView } from "../components/QuestionView";
import { isAnswered } from "../lib/answers";
import { FAMILIES, generateDrill } from "../lib/generators";
import { useMemory } from "../lib/memory";
import { mulberry32 } from "../lib/numbers";

type DrillMemory = {
  family: string;
  seed: number | null;
  value: AnswerValue;
  revealed: boolean;
};

export function DrillPage() {
  const [snap, setSnap] = useMemory<DrillMemory>("drill", {
    family: FAMILIES[0].id,
    seed: null,
    value: {},
    revealed: false,
  });
  const family = FAMILIES.some((item) => item.id === snap.family) ? snap.family : FAMILIES[0].id;
  const drill = snap.seed == null ? null : generateDrill(family, mulberry32(snap.seed));

  useEffect(() => {
    document.title = "Drills · Management ACS104";
  }, []);

  function fresh(nextFamily = family) {
    setSnap({
      family: nextFamily,
      seed: Math.floor(Math.random() * 1_000_000_000),
      value: {},
      revealed: false,
    });
  }

  return (
    <div className="stack">
      <header>
        <p className="kicker">Drills</p>
        <h1>New numbers, same method</h1>
        <p className="lede">Each draw is calculated in code. The steps appear after you check.</p>
      </header>
      <div className="card filters">
        <label>
          <span>Family</span>
          <select
            value={family}
            onChange={(event) => {
              setSnap({ family: event.target.value, seed: null, value: {}, revealed: false });
            }}
          >
            {FAMILIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <p className="fine">{FAMILIES.find((item) => item.id === family)?.blurb}</p>
        <button type="button" className="btn primary" onClick={() => fresh()}>
          {drill ? "New question" : "Generate"}
        </button>
      </div>
      {drill && (
        <>
          <QuestionView
            question={drill.question}
            value={snap.value}
            onChange={(value) => setSnap((current) => ({ ...current, value }))}
            revealed={snap.revealed}
            showStatus
          />
          {!snap.revealed && (
            <button
              type="button"
              className="btn primary"
              disabled={!isAnswered(drill.question, snap.value)}
              onClick={() => setSnap((current) => ({ ...current, revealed: true }))}
            >
              Check answer
            </button>
          )}
        </>
      )}
    </div>
  );
}
