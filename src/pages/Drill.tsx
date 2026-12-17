import { useEffect, useState } from "react";
import type { AnswerValue } from "../types";
import { QuestionView } from "../components/QuestionView";
import { isAnswered } from "../lib/answers";
import { FAMILIES, generateDrill, type Drill } from "../lib/generators";
import { mulberry32 } from "../lib/numbers";

export function DrillPage() {
  const [family, setFamily] = useState(FAMILIES[0].id);
  const [drill, setDrill] = useState<Drill | null>(null);
  const [value, setValue] = useState<AnswerValue>({});
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    document.title = "Drills · Management ACS104";
  }, []);

  function fresh(nextFamily = family) {
    const seed = Math.floor(Math.random() * 1_000_000_000);
    setDrill(generateDrill(nextFamily, mulberry32(seed)));
    setValue({});
    setRevealed(false);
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
              setFamily(event.target.value);
              setDrill(null);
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
          <QuestionView question={drill.question} value={value} onChange={setValue} revealed={revealed} showStatus />
          {!revealed && (
            <button type="button" className="btn primary" disabled={!isAnswered(drill.question, value)} onClick={() => setRevealed(true)}>
              Check answer
            </button>
          )}
        </>
      )}
    </div>
  );
}
