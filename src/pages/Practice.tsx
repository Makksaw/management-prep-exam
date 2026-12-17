import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Session } from "../components/Session";
import { questions } from "../data/questions";
import { TOPICS, topicLabel } from "../data/topics";
import type { QuestionType } from "../types";
import { clearMemory, useMemory } from "../lib/memory";
import { mulberry32, shuffle } from "../lib/numbers";

type PracticeSetup = {
  type: QuestionType | "all";
  count: number;
  started: boolean;
  seed: number;
};

const TYPES: Array<QuestionType | "all"> = [
  "all",
  "single",
  "multi",
  "truefalse",
  "numeric",
  "fill",
  "matching",
  "table",
  "open",
];

export function PracticePage() {
  const [params, setParams] = useSearchParams();
  const topic = params.get("topic") ?? "all";
  const [setup, setSetup] = useMemory<PracticeSetup>("practice-setup", {
    type: "all",
    count: 10,
    started: false,
    seed: 1,
  });
  const type = TYPES.includes(setup.type) ? setup.type : "all";
  const count = [0, 5, 10, 20].includes(setup.count) ? setup.count : 10;
  const { started, seed } = setup;

  useEffect(() => {
    document.title = "Practice · Management ACS104";
  }, []);

  const pool = useMemo(() => {
    return questions.filter((question) => {
      if (topic !== "all" && question.topic !== topic) return false;
      if (type !== "all" && question.type !== type) return false;
      return true;
    });
  }, [topic, type]);

  const session = useMemo(() => {
    if (!started) return [];
    return shuffle(pool, mulberry32(seed)).slice(0, count === 0 ? pool.length : count);
  }, [started, pool, count, seed]);

  return (
    <div className="stack">
      <header>
        <p className="kicker">Practice</p>
        <h1>Instant feedback</h1>
      </header>
      <form
        className="card filters"
        onSubmit={(event) => {
          event.preventDefault();
          clearMemory(`practice:${seed}`);
          setSetup((current) => ({ ...current, started: true, seed: current.seed + 1 }));
        }}
      >
        <label>
          <span>Topic</span>
          <select
            value={topic}
            onChange={(event) => {
              const next = new URLSearchParams(params);
              if (event.target.value === "all") next.delete("topic");
              else next.set("topic", event.target.value);
              setParams(next);
              setSetup((current) => ({ ...current, started: false }));
            }}
          >
            <option value="all">All topics</option>
            {TOPICS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Type</span>
          <select
            value={type}
            onChange={(event) => {
              setSetup((current) => ({
                ...current,
                type: event.target.value as QuestionType | "all",
                started: false,
              }));
            }}
          >
            {TYPES.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All types" : item}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>How many</span>
          <select
            value={String(count)}
            onChange={(event) => {
              setSetup((current) => ({ ...current, count: Number(event.target.value), started: false }));
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="0">All that match</option>
          </select>
        </label>
        <button className="btn primary" type="submit">
          {started ? "New set" : "Start"}
        </button>
        <p className="fine">{pool.length} questions match{topic !== "all" ? ` · ${topicLabel(topic)}` : ""}.</p>
      </form>
      {started && (
        <Session
          questions={session}
          memoryKey={`practice:${seed}`}
          empty={<p>Nothing matches those filters. Widen the topic or the type.</p>}
        />
      )}
    </div>
  );
}
