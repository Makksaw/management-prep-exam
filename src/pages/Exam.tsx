import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QuestionView } from "../components/QuestionView";
import { questions, getQuestion } from "../data/questions";
import { topicLabel } from "../data/topics";
import { isAnswered } from "../lib/answers";
import { buildMixedExam, buildOfficialExam, examTitle, gradePaper } from "../lib/exam";
import { clearMemory, loadMemory, migrateSessionDraft, saveMemory } from "../lib/memory";
import { mulberry32 } from "../lib/numbers";
import { useProgress } from "../progress";
import type { AnswerValue, ExamMode, Question } from "../types";

const DRAFT_KEY = "exam-draft";
const REVIEW_KEY = "exam-review";

type Draft = {
  mode: ExamMode;
  ids: string[];
  answers: Record<string, AnswerValue>;
  index: number;
  endsAt: number | null;
  startedAt: string;
};

type ReviewSnap = {
  mode: ExamMode;
  ids: string[];
  answers: Record<string, AnswerValue>;
};

type Boot = {
  phase: "setup" | "run" | "review";
  mode: ExamMode;
  paper: Question[];
  answers: Record<string, AnswerValue>;
  index: number;
  endsAt: number | null;
  startedAt: string;
  result: ReturnType<typeof gradePaper> | null;
};

function isMode(value: unknown): value is ExamMode {
  return value === "official" || value === "mixed";
}

function paperFrom(ids: string[]): Question[] {
  const paper = ids.map((id) => getQuestion(id)).filter((question): question is Question => Boolean(question));
  return paper.length === ids.length ? paper : [];
}

function bootExam(): Boot {
  const empty: Boot = {
    phase: "setup",
    mode: "official",
    paper: [],
    answers: {},
    index: 0,
    endsAt: null,
    startedAt: "",
    result: null,
  };
  const draft = migrateSessionDraft<Draft>(DRAFT_KEY);
  if (draft && isMode(draft.mode) && Array.isArray(draft.ids) && draft.answers && typeof draft.answers === "object") {
    const paper = paperFrom(draft.ids);
    if (paper.length > 0) {
      return {
        phase: "run",
        mode: draft.mode,
        paper,
        answers: draft.answers,
        index: Math.min(Math.max(0, Number(draft.index) || 0), paper.length - 1),
        endsAt: typeof draft.endsAt === "number" ? draft.endsAt : null,
        startedAt: draft.startedAt || new Date().toISOString(),
        result: null,
      };
    }
    clearMemory(DRAFT_KEY);
  } else if (draft) {
    clearMemory(DRAFT_KEY);
  }

  const review = loadMemory<ReviewSnap>(REVIEW_KEY);
  if (review && isMode(review.mode) && Array.isArray(review.ids) && review.answers) {
    const paper = paperFrom(review.ids);
    if (paper.length > 0) {
      return {
        phase: "review",
        mode: review.mode,
        paper,
        answers: review.answers,
        index: 0,
        endsAt: null,
        startedAt: "",
        result: gradePaper(paper, review.answers),
      };
    }
    clearMemory(REVIEW_KEY);
  }
  return empty;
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
  const [boot] = useState(bootExam);
  const [phase, setPhase] = useState(boot.phase);
  const [mode, setMode] = useState<ExamMode>(boot.mode);
  const [paper, setPaper] = useState<Question[]>(boot.paper);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>(boot.answers);
  const [index, setIndex] = useState(boot.index);
  const [endsAt, setEndsAt] = useState<number | null>(boot.endsAt);
  const [startedAt, setStartedAt] = useState(boot.startedAt);
  const [left, setLeft] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof gradePaper> | null>(boot.result);
  const answersRef = useRef(answers);
  const submitted = useRef(false);
  answersRef.current = answers;

  useEffect(() => {
    document.title = "Mock exam · Management ACS104";
  }, []);

  useEffect(() => {
    if (submitted.current || phase !== "run" || paper.length === 0) return;
    const payload: Draft = {
      mode,
      ids: paper.map((question) => question.id),
      answers,
      index,
      endsAt,
      startedAt,
    };
    saveMemory(DRAFT_KEY, payload);
  }, [phase, mode, paper, answers, index, endsAt, startedAt]);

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

  function begin(nextMode: ExamMode) {
    const nextPaper =
      nextMode === "official"
        ? official
        : buildMixedExam(questions, mulberry32(Math.floor(Math.random() * 1_000_000_000)));
    if (nextPaper.length === 0) return;
    submitted.current = false;
    const started = new Date().toISOString();
    setMode(nextMode);
    setPaper(nextPaper);
    setAnswers({});
    setIndex(0);
    setStartedAt(started);
    const timerOn = progress.settings.timerEnabled;
    const minutes = progress.settings.timerMinutes;
    setEndsAt(timerOn ? Date.now() + minutes * 60_000 : null);
    setConfirming(false);
    setDiscarding(false);
    setResult(null);
    setPhase("run");
    clearMemory(REVIEW_KEY);
  }

  function discard() {
    submitted.current = true;
    clearMemory(DRAFT_KEY);
    setPhase("setup");
    setPaper([]);
    setAnswers({});
    setIndex(0);
    setEndsAt(null);
    setResult(null);
    setConfirming(false);
    setDiscarding(false);
  }

  function another() {
    clearMemory(REVIEW_KEY);
    setPhase("setup");
    setPaper([]);
    setAnswers({});
    setResult(null);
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
    setDiscarding(false);
    clearMemory(DRAFT_KEY);
    saveMemory(REVIEW_KEY, {
      mode,
      ids: paper.map((question) => question.id),
      answers: answersRef.current,
    });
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
          <div className="actions">
            <Link className="btn" to="/history">
              All attempts
            </Link>
            <button type="button" className="btn" onClick={another}>
              Start another
            </button>
          </div>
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
          <button type="button" className="btn" onClick={() => setDiscarding(true)}>
            Discard
          </button>
          <button type="button" className="btn primary" onClick={() => finish(false)}>
            Submit
          </button>
        </div>
        {discarding && (
          <div className="card confirm" role="alertdialog" aria-label="Discard this paper">
            <p>This throws away the paper, including answers already typed.</p>
            <div className="actions">
              <button type="button" className="btn primary" onClick={discard}>
                Discard the paper
              </button>
              <button type="button" className="btn" onClick={() => setDiscarding(false)}>
                Go back
              </button>
            </div>
          </div>
        )}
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
