import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Session } from "../components/Session";
import { getQuestion } from "../data/questions";
import type { Question } from "../types";
import { clearMemory, useMemory } from "../lib/memory";
import { useProgress } from "../progress";

export function MistakesPage() {
  const { progress } = useProgress();
  const [queueIds, setQueueIds] = useMemory<string[] | null>("mistakes-queue", null);
  const queue = useMemo(
    () =>
      (queueIds ?? [])
        .map((id) => getQuestion(id))
        .filter((question): question is Question => Boolean(question)),
    [queueIds]
  );
  useEffect(() => {
    document.title = "Mistakes · Management ACS104";
  }, []);

  const waiting = progress.mistakeIds.length;

  return (
    <div className="stack">
      <header>
        <p className="kicker">Mistakes</p>
        <h1>Until you get it right twice</h1>
        <p className="lede">
          A wrong answer stays here. One correct answer is not enough. Two in a row, and it leaves the list.
          {waiting > 0 ? ` ${waiting} waiting right now.` : ""}
        </p>
      </header>
      {queueIds === null ? (
        <div className="card empty">
          {waiting === 0 ? (
            <p>
              Nothing waiting. Do a <Link to="/practice">practice set</Link> or a <Link to="/exam">mock exam</Link> and the
              misses will collect here.
            </p>
          ) : (
            <>
              <p>This round uses the list as it stands now. Clearing a question removes it after you finish.</p>
              <button
                type="button"
                className="btn primary"
                onClick={() => setQueueIds(progress.mistakeIds)}
              >
                Review {waiting}
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setQueueIds(null);
                clearMemory("mistakes");
              }}
            >
              Back to the list
            </button>
          </div>
          <Session questions={queue} memoryKey="mistakes" empty={<p>Those mistakes are no longer in the bank.</p>} />
        </>
      )}
    </div>
  );
}
