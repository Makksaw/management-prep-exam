import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QuestionView } from "../components/QuestionView";
import { questions, getQuestion } from "../data/questions";
import { topicLabel } from "../data/topics";
import { isAnswered } from "../lib/answers";
import { buildMixedExam, buildOfficialExam, examTitle, gradePaper } from "../lib/exam";
import { mulberry32 } from "../lib/numbers";
import { useProgress } from "../progress";
import type { AnswerValue, ExamMode, Question } from "../types";

const DRAFT_KEY = "acs104-exam-draft";

type Draft = {
  mode: ExamMode;
  ids: string[];
  answers: Record<string, AnswerValue>;
  index: number;
  endsAt: number | null;
  startedAt: string;
};

function loadDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Draft;
    if (!parsed || !Array.isArray(parsed.ids) || parsed.ids.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

function formatPoints(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function ExamPage() {
  const { progress, updateSettings, record, addExam } = useProgress();
  const [phase, setPhase] = useState<"setup" | "run" | "review">("setup");
  const [mode, setMode] = useState<ExamMode>("official");
  const [paper, setPaper] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [index, setIndex] = useState(0);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [left, setLeft] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof gradePaper> | null>(null);
  const [draft, setDraft] = useState<Draft | null>(() => loadDraft());
  const answersRef = useRef(answers);
  const submitted = useRef(false);
  answersRef.current = answers;

  useEffect(() => {
    document.title = "Mock exam · Management ACS104";
  }, []);

  useEffect(() => {
    if (phase !== "run") return;
    try {
      const payload: Draft = {
        mode,
        ids: paper.map((question) => question.id),
        answers,
        index,
        endsAt,
        startedAt: new Date().toISOString(),
      };
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    } catch {
      /* ignore */
    }
  }, [phase, mode, paper, answers, index, endsAt]);

  useEffect(() => {
    if (phase !== "run" || !endsAt) return;
    const tick = () => {
      const remaining = endsAt - Date.now();
      setLeft(remaining);
      if (remaining <= 0) finish(true);
    };
    tick();
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
    // finish is stable enough via the ref guard
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, endsAt]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [index, phase]);

  const official = useMemo(() => buildOfficialExam(questions), []);

  function begin(nextMode: ExamMode, resume?: Draft) {
    const nextPaper = resume
      ? resume.ids.map((id) => getQuestion(id)).filter((question): question is Question => Boolean(question))
      : nextMode === "official"
        ? official
        : buildMixedExam(questions, mulberry32(Math.floor(Math.random() * 1_000_000_000)));
    if (nextPaper.length === 0) return;
    submitted.current = false;
    setMode(resume?.mode ?? nextMode);
    setPaper(nextPaper);
    setAnswers(resume?.answers ?? {});
    setIndex(resume?.index ?? 0);
    const timerOn = progress.settings.timerEnabled;
    const minutes = progress.settings.timerMinutes;
    setEndsAt(resume ? resume.endsAt : timerOn ? Date.now() + minutes * 60_000 : null);
    setConfirming(false);
    setResult(null);
    setPhase("run");
    setDraft(null);
  }

  function finish(force = false) {
    if (submitted.current) return;
    const unanswered = paper.filter((question) => !isAnswered(question, answersRef.current[question.id])).length;
    if (!force && unanswered > 0) {
      setConfirming(true);
      return;
    }
    submitted.current = true;
    const graded = gradePaper(paper, answersRef.current);
    graded.rows.forEach((row) => record(row.id, row.fraction));
    const attempt = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      mode,
      score: graded.score,
      max: graded.max,
      byTopic: graded.byTopic,
      items: paper.map((question) => ({
        id: question.id,
        fraction: graded.rows.find((row) => row.id === question.id)?.fraction ?? 0,
        answer: answersRef.current[question.id] ?? {},
      })),
    };
    addExam(attempt);
    setResult(graded);
    setPhase("review");
    setConfirming(false);
    try {
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
  }

  if (phase === "setup") {
    return (
      <div className="stack">
        <header>
          <p className="kicker">Mock exam</p>
          <h1>20 questions. No feedback until the end.</h1>
          <p className="lede">
            The official paper is the photographed mock, in order. A mixed paper keeps the same shape: statement tables,
            calculations, a few multiple-answer items, true/false, matching, and Scrum.
          </p>
        </header>
        {draft && (
          <div className="card">
            <h2>Unfinished paper</h2>
            <p>You left a {examTitle(draft.mode).toLowerCase()} in this tab.</p>
            <div className="actions">
              <button type="button" className="btn primary" onClick={() => begin(draft.mode, draft)}>
                Resume
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  try {
                    sessionStorage.removeItem(DRAFT_KEY);
                  } catch {
                    /* ignore */
                  }
                  setDraft(null);
                }}
              >
                Discard
              </button>
            </div>
          </div>
        )}
        <div className="card-grid">
          <button type="button" className="card link-card" onClick={() => begin("official")}>
            <h2>Official mock</h2>
            <p>{official.length} questions from the photographed paper, question 1 to {official.length}.</p>
          </button>
          <button type="button" className="card link-card" onClick={() => begin("mixed")}>
            <h2>Mixed paper</h2>
            <p>A new 20-question set drawn from the whole bank, including practice questions.</p>
          </button>
        </div>
        <form className="card filters timer-bar" onSubmit={(event) => event.preventDefault()}>
          <label className="check">
            <input
              type="checkbox"
              checked={progress.settings.timerEnabled}
              onChange={(event) => updateSettings({ timerEnabled: event.target.checked })}
            />
            Timer
          </label>
          <label>
            <span>Minutes</span>
            <span className="with-suffix">
              <input
                type="number"
                min={10}
                max={180}
                value={progress.settings.timerMinutes}
                onChange={(event) =>
                  updateSettings({ timerMinutes: Number(event.target.value) || 120, timerCustom: true })
                }
              />
              <span className="suffix">min</span>
            </span>
          </label>
          <p className="fine">The exam lasts 120 minutes. The timer starts when you begin.</p>
        </form>
      </div>
    );
  }

  if (phase === "review" && result) {
    return (
      <div className="stack">
        <section className="card score-card">
          <p className="kicker">{examTitle(mode)}</p>
          <h1>
            {formatPoints(result.score)} / {formatPoints(result.max)}
          </h1>
          <ul className="topic-list compact">
            {Object.entries(result.byTopic).map(([topic, bucket]) => (
              <li key={topic}>
                <span>{topicLabel(topic)}</span>
                <span>
                  {formatPoints(bucket.earned)} / {formatPoints(bucket.max)}
                </span>
              </li>
            ))}
          </ul>
          <Link className="btn" to="/history">
            All attempts
          </Link>
        </section>
        {paper.map((question, questionIndex) => (
          <QuestionView
            key={question.id}
            question={question}
            value={answers[question.id] ?? {}}
            onChange={() => undefined}
            revealed
            showStatus
            indexLabel={`Question ${questionIndex + 1}`}
          />
        ))}
      </div>
    );
  }

  const current = paper[index];
  const unanswered = paper.filter((question) => !isAnswered(question, answers[question.id])).length;

  return (
    <div className="exam-layout">
      <div>
        <div className="exam-toolbar">
          <p className="kicker">
            {examTitle(mode)} · {index + 1} / {paper.length}
          </p>
          {endsAt && (
            <p className={`timer ${left < 5 * 60 * 1000 ? "urgent" : ""}`} aria-live="off">
              {formatClock(left)}
            </p>
          )}
          <button type="button" className="btn primary" onClick={() => finish(false)}>
            Submit
          </button>
        </div>
        {confirming && (
          <div className="card confirm" role="alertdialog" aria-label="Unanswered questions">
            <p>
              {unanswered} question{unanswered === 1 ? "" : "s"} still empty. Empty answers score zero.
            </p>
            <div className="actions">
              <button type="button" className="btn primary" onClick={() => finish(true)}>
                Submit anyway
              </button>
              <button type="button" className="btn" onClick={() => setConfirming(false)}>
                Go back
              </button>
            </div>
          </div>
        )}
        {current && (
          <QuestionView
            question={current}
            value={answers[current.id] ?? {}}
            onChange={(value) => setAnswers((currentAnswers) => ({ ...currentAnswers, [current.id]: value }))}
            revealed={false}
            indexLabel={`Question ${index + 1}`}
          />
        )}
        <div className="actions">
          <button type="button" className="btn" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>
            Previous
          </button>
          <button
            type="button"
            className="btn"
            disabled={index >= paper.length - 1}
            onClick={() => setIndex((value) => value + 1)}
          >
            Next
          </button>
        </div>
      </div>
      <nav className="navigator" aria-label="Questions">
        {paper.map((question, questionIndex) => {
          const answered = isAnswered(question, answers[question.id]);
          return (
            <button
              key={question.id}
              type="button"
              className={questionIndex === index ? "current" : answered ? "done" : ""}
              aria-current={questionIndex === index ? "true" : undefined}
              aria-label={`Question ${questionIndex + 1}${answered ? ", answered" : ", not answered"}`}
              onClick={() => setIndex(questionIndex)}
            >
              {questionIndex + 1}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
