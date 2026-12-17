import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LESSONS, lessonForDoc } from "../data/lessons";
import { questions } from "../data/questions";
import { TOPICS } from "../data/topics";
import { nextLessonId } from "./Learn";
import { useProgress } from "../progress";

function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Management ACS104`;
  }, [title]);
}

export function HomePage() {
  useTitle("Home");
  const { progress } = useProgress();
  const last = progress.exams[0];
  const learned = LESSONS.filter((lesson) => progress.learnedIds.includes(lesson.id)).length;
  const next = nextLessonId(progress.learnedIds);
  return (
    <div className="stack">
      <section className="hero">
        <div>
          <p className="kicker">January exam · ACS104</p>
          <h1>A suggested way to prepare.</h1>
          <p className="lede">
            One option is fourteen short lessons, then the photographed mock. They follow the course material. They do
            not replace the lectures or your teacher’s answers.
          </p>
          <div className="actions">
            <Link className="btn primary" to={`/learn/${next}`}>
              {learned === 0 ? "Suggested lessons" : learned === LESSONS.length ? "Review the lessons" : "Continue the lessons"}
            </Link>
            <Link className="btn" to="/exam">
              Mock exam
            </Link>
          </div>
        </div>
        <aside className="card hero-side">
          <p className="kicker">Your last paper</p>
          {last ? (
            <>
              <p className="big-score">
                {Math.round(last.score * 10) / 10}
                <span> / {last.max}</span>
              </p>
              <p>{new Date(last.date).toLocaleString()}</p>
              <Link to={`/history/${last.id}`}>Review it</Link>
            </>
          ) : (
            <p>No attempt stored on this browser yet. The official mock is the 20 photographed questions, in order.</p>
          )}
          <p className="fine">{progress.mistakeIds.length} question{progress.mistakeIds.length === 1 ? "" : "s"} waiting in mistakes.</p>
        </aside>
      </section>

      <section className="card-grid">
        <Link className="card link-card" to="/learn">
          <p className="kicker">Suggested</p>
          <h2>Lessons</h2>
          <p>
            {learned} of {LESSONS.length} done. One idea, one example, then a few questions.
          </p>
        </Link>
        <Link className="card link-card" to="/exam">
          <p className="kicker">Timed</p>
          <h2>Mock exam</h2>
          <p>Official 20, or a mixed paper with the same shape. Optional 120-minute timer.</p>
        </Link>
        <Link className="card link-card" to="/practice">
          <p className="kicker">Immediate</p>
          <h2>Practice</h2>
          <p>One topic or one question type. You see the explanation immediately.</p>
        </Link>
        <Link className="card link-card" to="/drill">
          <p className="kicker">Generated</p>
          <h2>Fresh numbers</h2>
          <p>Ratios, indexes, depreciation, tax and balance-sheet events with new figures each time.</p>
        </Link>
        <Link className="card link-card" to="/flashcards">
          <p className="kicker">Recall</p>
          <h2>Formula cards</h2>
          <p>The formula, one worked example, and when to use it.</p>
        </Link>
      </section>

      <section className="card">
        <div className="section-head">
          <h2>Progress by topic</h2>
          <Link to="/glossary">Glossary</Link>
        </div>
        <ul className="topic-list">
          {TOPICS.map((topic) => {
            const related = questions.filter((question) => question.topic === topic.id);
            const answered = related.filter((question) => (progress.stats[question.id]?.attempts ?? 0) > 0);
            const attempts = answered.reduce((sum, question) => sum + progress.stats[question.id].attempts, 0);
            const correct = answered.reduce((sum, question) => sum + progress.stats[question.id].correct, 0);
            const pct = attempts ? Math.round((correct / attempts) * 100) : 0;
            const lesson = lessonForDoc(topic.doc.replace("/docs/", ""));
            return (
              <li key={topic.id}>
                <div>
                  <Link to={`/practice?topic=${topic.id}`}>{topic.label}</Link>
                  {lesson && (
                    <>
                      {" · "}
                      <Link to={`/learn/${lesson.id}`}>Short lesson</Link>
                    </>
                  )}
                  <p>{topic.blurb}</p>
                </div>
                <div className="topic-stat">
                  <span>
                    {answered.length}/{related.length} tried
                  </span>
                  <span>{attempts ? `${pct}% correct` : "—"}</span>
                  <span className="bar" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
