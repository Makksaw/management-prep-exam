import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Question } from "../types";
import type { AnswerValue } from "../types";
import { isAnswered } from "../lib/answers";
import { gradeAnswer } from "../lib/checker";
import { loadMemory, saveMemory } from "../lib/memory";
import { topicLabel } from "../data/topics";
import { useProgress } from "../progress";
import { QuestionView } from "./QuestionView";

type Snap = {
  ids: string[];
  index: number;
  value: AnswerValue;
  revealed: boolean;
  earned: number;
  max: number;
  done: boolean;
  recorded: boolean;
};

function blank(ids: string[]): Snap {
  return { ids, index: 0, value: {}, revealed: false, earned: 0, max: 0, done: false, recorded: false };
}

function samePaper(saved: Snap | null, ids: string[]): saved is Snap {
  return (
    !!saved &&
    Array.isArray(saved.ids) &&
    saved.ids.length === ids.length &&
    saved.ids.every((id, index) => id === ids[index])
  );
}

function formatPoints(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function Session({
  questions,
  empty,
  memoryKey,
}: {
  questions: Question[];
  empty: ReactNode;
  memoryKey: string;
}) {
  const { record } = useProgress();
  const ids = questions.map((question) => question.id);
  const signature = ids.join("\u0001");
  const [snap, setSnap] = useState<Snap>(() => {
    const saved = loadMemory<Snap>(memoryKey);
    return samePaper(saved, ids) ? saved : blank(ids);
  });
  const slotRef = useRef(`${memoryKey}\u0000${signature}`);

  useEffect(() => {
    if (!signature) return;
    const slot = `${memoryKey}\u0000${signature}`;
    const idList = signature.split("\u0001");
    if (slotRef.current !== slot) {
      slotRef.current = slot;
      const saved = loadMemory<Snap>(memoryKey);
      setSnap(samePaper(saved, idList) ? saved : blank(idList));
      return;
    }
    saveMemory(memoryKey, snap);
  }, [signature, snap, memoryKey]);

  if (questions.length === 0) return <div className="card empty">{empty}</div>;
  if (snap.done) {
    return (
      <section className="card score-card">
        <p className="kicker">Session</p>
        <h2>
          {formatPoints(snap.earned)} / {formatPoints(snap.max)}
        </h2>
        <p>Wrong answers stay in Mistakes until you get them right twice in a row.</p>
      </section>
    );
  }

  const question = questions[Math.min(snap.index, questions.length - 1)];

  function show() {
    if (question.type !== "open" && !snap.recorded) {
      const grade = gradeAnswer(question, snap.value);
      record(question.id, grade.fraction);
      setSnap((current) => ({
        ...current,
        revealed: true,
        recorded: true,
        earned: current.earned + question.points * grade.fraction,
        max: current.max + question.points,
      }));
      return;
    }
    setSnap((current) => ({ ...current, revealed: true }));
  }

  function next() {
    let earned = snap.earned;
    let max = snap.max;
    if (question.type === "open" && !snap.recorded) {
      const grade = gradeAnswer(question, snap.value);
      record(question.id, grade.fraction);
      earned += question.points * grade.fraction;
      max += question.points;
    }
    if (snap.index + 1 >= questions.length) {
      setSnap((current) => ({ ...current, done: true, recorded: true, earned, max }));
      return;
    }
    setSnap((current) => ({
      ...current,
      index: current.index + 1,
      value: {},
      revealed: false,
      recorded: false,
      earned,
      max,
    }));
  }

  return (
    <section>
      <p className="kicker">
        Question {Math.min(snap.index, questions.length - 1) + 1} of {questions.length}
      </p>
      <QuestionView
        question={question}
        value={snap.value}
        onChange={(value) => setSnap((current) => ({ ...current, value }))}
        revealed={snap.revealed}
        showStatus
        indexLabel={topicLabel(question.topic)}
      />
      <div className="actions">
        {!snap.revealed && (
          <button type="button" className="btn primary" disabled={!isAnswered(question, snap.value)} onClick={show}>
            {question.type === "open" ? "Show model answer" : "Check answer"}
          </button>
        )}
        {snap.revealed && (
          <button type="button" className="btn primary" onClick={next}>
            {snap.index + 1 >= questions.length ? "Finish" : "Next"}
          </button>
        )}
      </div>
    </section>
  );
}
