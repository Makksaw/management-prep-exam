import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { QuestionView } from "../components/QuestionView";
import { RichText } from "../components/RichText";
import { LESSONS, lessonById, questionsForLesson } from "../data/lessons";
import { isAnswered } from "../lib/answers";
import { gradeAnswer } from "../lib/checker";
import { useMemory } from "../lib/memory";
import { useProgress } from "../progress";
import type { AnswerValue, Question } from "../types";

function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Management ACS104`;
  }, [title]);
}

export function nextLessonId(learnedIds: string[]): string {
  return LESSONS.find((lesson) => !learnedIds.includes(lesson.id))?.id ?? LESSONS[0].id;
}

export function LearnIndexPage() {
  useTitle("Lessons");
  const { progress } = useProgress();
  const done = LESSONS.filter((lesson) => progress.learnedIds.includes(lesson.id)).length;
  const next = nextLessonId(progress.learnedIds);
  return (
    <div className="stack">
      <header>
        <p className="kicker">Suggested path · about two hours</p>
        <h1>A suggested order through the material.</h1>
        <p className="lede">
          Fourteen short readings, in the order the exam uses them. Each one is a single idea, one worked example, then a
          few questions. A hint is already open when the question has one. This is a study suggestion, not a replacement
          for the lectures or for what your teacher says in class.
        </p>
        <div className="actions">
          <Link className="btn primary" to={`/learn/${next}`}>
            {done === 0 ? "Start with lesson 1" : done === LESSONS.length ? "Review lesson 1" : "Continue"}
          </Link>
          <Link className="btn" to="/glossary">
            Glossary
          </Link>
        </div>
      </header>

      <section className="card">
        <p className="kicker">The whole course</p>
        <h2>Five sentences, before any formula</h2>
        <ol className="primer">
          <li>Shareholders own the company. The board supervises. Management runs the day.</li>
          <li>The balance sheet is a photo on one date. What the company has equals who financed it.</li>
          <li>The income statement is the film of a period. Profit is not the money in the bank.</li>
          <li>Record the year the work happens, even if the cash moves later.</li>
          <li>Then read the numbers: how they changed, what share they are, and a few ratios.</li>
        </ol>
      </section>

      <ol className="path">
        {LESSONS.map((lesson, index) => {
          const finished = progress.learnedIds.includes(lesson.id);
          return (
            <li key={lesson.id}>
              <Link className="card link-card path-card" to={`/learn/${lesson.id}`}>
                <span className={`step-no ${finished ? "done" : ""}`}>{finished ? "✓" : index + 1}</span>
                <span>
                  <span className="fine">{lesson.minutes} min</span>
                  <h2>{lesson.title}</h2>
                  <p>{lesson.idea}</p>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type CheckSnap = {
  index: number;
  value: AnswerValue;
  revealed: boolean;
  finished: boolean;
  recorded: boolean;
};

function LessonCheck({
  lessonId,
  questions,
  onFinished,
}: {
  lessonId: string;
  questions: Question[];
  onFinished: () => void;
}) {
  const { record } = useProgress();
  const [snap, setSnap] = useMemory<CheckSnap>(`lesson:${lessonId}`, {
    index: 0,
    value: {},
    revealed: false,
    finished: false,
    recorded: false,
  });
  const marked = useRef(false);

  useEffect(() => {
    if (snap.finished && !marked.current) {
      marked.current = true;
      onFinished();
    }
  }, [snap.finished, onFinished]);

  if (questions.length === 0) {
    return (
      <div className="card">
        <p>This lesson has no short question yet. The notes above are the check.</p>
        <button type="button" className="btn primary" onClick={onFinished}>
          Mark this lesson done
        </button>
      </div>
    );
  }

  if (snap.finished) {
    return (
      <section className="card score-card">
        <p className="kicker">Check</p>
        <h2>This lesson is saved on this browser.</h2>
        <p>A miss stays in Mistakes until you get it right twice in a row. The next lesson does not wait for a perfect score.</p>
      </section>
    );
  }

  const index = Math.min(Math.max(0, snap.index || 0), questions.length - 1);
  const question = questions[index];
  const value = snap.value ?? {};

  function next() {
    if (question.type === "open" && !snap.recorded) record(question.id, gradeAnswer(question, value).fraction);
    if (index + 1 >= questions.length) {
      setSnap((current) => ({ ...current, finished: true, recorded: true }));
      return;
    }
    setSnap((current) => ({
      ...current,
      index: index + 1,
      value: {},
      revealed: false,
      recorded: false,
    }));
  }

  return (
    <section>
      <p className="kicker">
        Question {index + 1} of {questions.length}
      </p>
      <QuestionView
        question={question}
        value={value}
        onChange={(nextValue) => setSnap((current) => ({ ...current, value: nextValue }))}
        revealed={snap.revealed}
        showStatus
        hintOpenByDefault
        indexLabel="Try it"
      />
      <div className="actions">
        {!snap.revealed && (
          <button
            type="button"
            className="btn primary"
            disabled={!isAnswered(question, value)}
            onClick={() => {
              if (!snap.recorded && question.type !== "open") {
                record(question.id, gradeAnswer(question, value).fraction);
              }
              setSnap((current) => ({
                ...current,
                revealed: true,
                recorded: question.type === "open" ? current.recorded : true,
              }));
            }}
          >
            Check answer
          </button>
        )}
        {snap.revealed && (
          <button type="button" className="btn primary" onClick={next}>
            {index + 1 === questions.length ? "Finish the check" : "Next question"}
          </button>
        )}
      </div>
    </section>
  );
}

export function LessonPage() {
  const { id } = useParams();
  const lesson = id ? lessonById(id) : undefined;
  useTitle(lesson?.title ?? "Lesson");
  const { progress, markLearned } = useProgress();
  const index = lesson ? LESSONS.findIndex((item) => item.id === lesson.id) : -1;
  const previous = index > 0 ? LESSONS[index - 1] : undefined;
  const next = index >= 0 && index < LESSONS.length - 1 ? LESSONS[index + 1] : undefined;
  const done = lesson ? progress.learnedIds.includes(lesson.id) : false;
  const check = lesson ? questionsForLesson(lesson) : [];

  if (!lesson) {
    return (
      <div className="card">
        <p>That lesson is not on the path.</p>
        <Link to="/learn">Back to the lessons</Link>
      </div>
    );
  }

  return (
    <div className="stack">
      <header>
        <p className="kicker">
          Lesson {index + 1} of {LESSONS.length}
          {done ? " · done" : ""} · {lesson.minutes} min
        </p>
        <h1>{lesson.title}</h1>
        <p className="lede">{lesson.idea}</p>
        <p className="fine">Green words open a one-line definition.</p>
      </header>

      <article className="card prose">
        {lesson.paragraphs.map((paragraph) => (
          <RichText key={paragraph} text={paragraph} />
        ))}
        <h2>What the exam wants</h2>
        <ul>
          {lesson.remember.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
        <div className="example">
          <p className="kicker">{lesson.exampleTitle}</p>
          <RichText text={lesson.example} />
        </div>
        <div className="trap">
          <p className="kicker">Easy to miss</p>
          <RichText text={lesson.trap} />
        </div>
        <p>
          <Link to={`/docs/${lesson.docs[0]}`}>Read the longer notes</Link>
          {" · "}
          <Link to={`/practice?topic=${lesson.topic}`}>More questions on this topic</Link>
        </p>
      </article>

      <section className="stack">
        <header>
          <p className="kicker">Check</p>
          <h2>{check.length === 1 ? "One question" : `${check.length} questions`} on what you just read</h2>
          <p>
            Answer from the lesson above. If a question has a hint, it is already open. The explanation appears as soon as
            you check. A miss is useful. It goes into Mistakes.
          </p>
        </header>
        <LessonCheck
          key={lesson.id}
          lessonId={lesson.id}
          questions={check}
          onFinished={() => markLearned(lesson.id)}
        />
      </section>

      <div className="actions">
        {previous && (
          <Link className="btn" to={`/learn/${previous.id}`}>
            Previous
          </Link>
        )}
        <Link className="btn" to="/learn">
          All lessons
        </Link>
        {next && (
          <Link className="btn primary" to={`/learn/${next.id}`}>
            Next lesson
          </Link>
        )}
        {!next && (
          <Link className="btn primary" to="/exam">
            Try a mock exam
          </Link>
        )}
      </div>
    </div>
  );
}
