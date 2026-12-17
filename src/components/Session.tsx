import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Question } from "../types";
import type { AnswerValue } from "../types";
import { isAnswered } from "../lib/answers";
import { gradeAnswer } from "../lib/checker";
import { topicLabel } from "../data/topics";
import { useProgress } from "../progress";
import { QuestionView } from "./QuestionView";

function formatPoints(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function Session({
  questions,
  empty,
}: {
  questions: Question[];
  empty: ReactNode;
}) {
  const { record } = useProgress();
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState<AnswerValue>({});
  const [revealed, setRevealed] = useState(false);
  const [earned, setEarned] = useState(0);
  const [max, setMax] = useState(0);
  const [done, setDone] = useState(false);
  const recorded = useRef(false);

  useEffect(() => {
    setIndex(0);
    setValue({});
    setRevealed(false);
    setEarned(0);
    setMax(0);
    setDone(false);
    recorded.current = false;
  }, [questions]);

  if (questions.length === 0) return <div className="card empty">{empty}</div>;
  if (done) {
    return (
      <section className="card score-card">
        <p className="kicker">Session</p>
        <h2>
          {formatPoints(earned)} / {formatPoints(max)}
        </h2>
        <p>Wrong answers stay in Mistakes until you get them right twice in a row.</p>
      </section>
    );
  }

  const question = questions[index];

  function commit() {
    if (recorded.current) return;
    recorded.current = true;
    const grade = gradeAnswer(question, value);
    record(question.id, grade.fraction);
    setEarned((current) => current + question.points * grade.fraction);
    setMax((current) => current + question.points);
  }

  function show() {
    setRevealed(true);
    if (question.type !== "open") commit();
  }

  function next() {
    if (question.type === "open") commit();
    if (index + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setIndex((current) => current + 1);
    setValue({});
    setRevealed(false);
    recorded.current = false;
  }

  return (
    <section>
      <p className="kicker">
        Question {index + 1} of {questions.length}
      </p>
      <QuestionView
        question={question}
        value={value}
        onChange={setValue}
        revealed={revealed}
        showStatus
        indexLabel={topicLabel(question.topic)}
      />
      <div className="actions">
        {!revealed && (
          <button type="button" className="btn primary" disabled={!isAnswered(question, value)} onClick={show}>
            {question.type === "open" ? "Show model answer" : "Check answer"}
          </button>
        )}
        {revealed && (
          <button type="button" className="btn primary" onClick={next}>
            {index + 1 === questions.length ? "Finish" : "Next"}
          </button>
        )}
      </div>
    </section>
  );
}
