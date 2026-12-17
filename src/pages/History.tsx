import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { QuestionView } from "../components/QuestionView";
import { getQuestion } from "../data/questions";
import { topicLabel } from "../data/topics";
import { examTitle } from "../lib/exam";
import { useProgress } from "../progress";

function formatPoints(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function HistoryPage() {
  const { id } = useParams();
  const { progress } = useProgress();
  const attempt = progress.exams.find((item) => item.id === id);
  useEffect(() => {
    document.title = "Attempts · Management ACS104";
  }, []);

  if (id && !attempt) {
    return (
      <div className="card">
        <p>That attempt is not stored in this browser.</p>
        <Link to="/history">Back to attempts</Link>
      </div>
    );
  }

  if (attempt) {
    return (
      <div className="stack">
        <header>
          <p className="kicker">{examTitle(attempt.mode)}</p>
          <h1>
            {formatPoints(attempt.score)} / {formatPoints(attempt.max)}
          </h1>
          <p>{new Date(attempt.date).toLocaleString()}</p>
          <Link to="/history">All attempts</Link>
        </header>
        {attempt.items.map((item, index) => {
          const question = getQuestion(item.id);
          if (!question) return null;
          return (
            <QuestionView
              key={item.id}
              question={question}
              value={item.answer}
              onChange={() => undefined}
              revealed
              showStatus
              indexLabel={`Question ${index + 1}`}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div className="stack">
      <header>
        <p className="kicker">Attempts</p>
        <h1>What you have sat</h1>
      </header>
      {progress.exams.length === 0 && <p className="card">No papers yet. They stay in this browser only.</p>}
      <ul className="topic-list">
        {progress.exams.map((item) => (
          <li key={item.id}>
            <div>
              <Link to={`/history/${item.id}`}>{examTitle(item.mode)}</Link>
              <p>{new Date(item.date).toLocaleString()}</p>
            </div>
            <strong>
              {formatPoints(item.score)} / {formatPoints(item.max)}
            </strong>
          </li>
        ))}
      </ul>
      {progress.exams[0] && (
        <p className="fine">
          Weakest topic last time:{" "}
          {Object.entries(progress.exams[0].byTopic)
            .map(([topic, bucket]) => ({ topic, ratio: bucket.max ? bucket.earned / bucket.max : 1 }))
            .sort((a, b) => a.ratio - b.ratio)[0]
            ? topicLabel(
                Object.entries(progress.exams[0].byTopic)
                  .map(([topic, bucket]) => ({ topic, ratio: bucket.max ? bucket.earned / bucket.max : 1 }))
                  .sort((a, b) => a.ratio - b.ratio)[0].topic
              )
            : "—"}
        </p>
      )}
    </div>
  );
}
