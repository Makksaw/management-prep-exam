import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { AnswerValue, Question } from "../types";
import { blankContext } from "../lib/answers";
import { gradeAnswer } from "../lib/checker";
import { fieldDecimals, formatNumber, mulberry32, shuffle } from "../lib/numbers";
import { topicLabel } from "../data/topics";
import { RichText } from "./RichText";

function hashId(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function formatPoints(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

type Props = {
  question: Question;
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
  revealed: boolean;
  showStatus?: boolean;
  indexLabel?: string;
  hintOpenByDefault?: boolean;
};

export function QuestionView({
  question,
  value,
  onChange,
  revealed,
  showStatus = false,
  indexLabel,
  hintOpenByDefault = false,
}: Props) {
  const [hintOpen, setHintOpen] = useState(hintOpenByDefault);
  useEffect(() => setHintOpen(hintOpenByDefault), [question.id, hintOpenByDefault]);

  const grade = revealed ? gradeAnswer(question, value) : null;
  const rights = useMemo(() => {
    const pairs = question.items?.pairs ?? [];
    return shuffle(
      pairs.map((pair) => pair.right),
      mulberry32(hashId(question.id))
    );
  }, [question.id, question.items]);

  function setSelected(index: number) {
    if (revealed) return;
    if (question.type === "multi") {
      const current = value.selected ?? [];
      const next = current.includes(index) ? current.filter((item) => item !== index) : [...current, index];
      onChange({ ...value, selected: next });
      return;
    }
    onChange({ ...value, selected: [index] });
  }

  function setField(id: string, raw: string) {
    if (revealed) return;
    onChange({ ...value, values: { ...value.values, [id]: raw } });
  }

  const partOk = (id: string) => grade?.parts.find((part) => part.id === id)?.ok;

  return (
    <article className="q-card">
      <header className="q-meta">
        <span>{indexLabel ?? topicLabel(question.topic)}</span>
        <span>{question.points} point</span>
        {showStatus && question.verified && question.source === "mock-exam" && <span className="badge ok">Mock exam</span>}
        {showStatus && !question.verified && <span className="badge warn">Unverified</span>}
      </header>
      <RichText text={question.prompt} />

      {(question.type === "single" || question.type === "multi" || question.type === "truefalse") && (
        <fieldset className="options" disabled={revealed}>
          <legend className="sr-only">{question.type === "multi" ? "Select all that apply" : "Choose one answer"}</legend>
          {question.type === "multi" && <p className="hint-line">Select all that apply.</p>}
          {(question.options ?? []).map((option, index) => {
            const checked = (value.selected ?? []).includes(index);
            const correct = (question.correct ?? []).includes(index);
            const state = revealed ? (correct ? "good" : checked ? "bad" : "") : "";
            return (
              <label key={option} className={`opt ${checked ? "on" : ""} ${state}`}>
                <input
                  type={question.type === "multi" ? "checkbox" : "radio"}
                  name={question.id}
                  checked={checked}
                  onChange={() => setSelected(index)}
                />
                <span>{option}</span>
              </label>
            );
          })}
        </fieldset>
      )}

      {(question.type === "numeric" || question.type === "table" || question.type === "fill") && (
        <div className="fields">
          {(question.items?.fields ?? []).map((field) => {
            const decimals = fieldDecimals(field.answer, field.decimals);
            if (field.given) {
              return (
                <label key={field.id} className="field given">
                  <span>{field.label}</span>
                  <strong>{formatNumber(field.answer, decimals)}</strong>
                </label>
              );
            }
            const ok = partOk(field.id);
            return (
              <label key={field.id} className={`field ${revealed ? (ok ? "good" : "bad") : ""}`}>
                <span>{field.label}</span>
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  aria-label={field.label}
                  placeholder={decimals > 0 ? `0.${"0".repeat(Math.min(decimals, 4))}` : "0"}
                  value={value.values?.[field.id] ?? ""}
                  onChange={(event) => setField(field.id, event.target.value)}
                  disabled={revealed}
                />
                {revealed && !ok && <small>Expected {formatNumber(field.answer, decimals)}</small>}
              </label>
            );
          })}
          {(question.items?.blanks ?? []).map((blank, index) => {
            const ok = partOk(blank.id);
            const label = blank.label ?? blankContext(question.prompt, index);
            return (
              <label key={blank.id} className={`field ${revealed ? (ok ? "good" : "bad") : ""}`}>
                <span>{label}</span>
                <input
                  aria-label={label}
                  placeholder="Your answer"
                  value={value.values?.[blank.id] ?? ""}
                  onChange={(event) => setField(blank.id, event.target.value)}
                  disabled={revealed}
                />
                {revealed && !ok && <small>Expected: {(blank.accepted ?? [])[0]}</small>}
              </label>
            );
          })}
        </div>
      )}

      {question.type === "matching" && (
        <div className="fields">
          {(question.items?.pairs ?? []).map((pair) => {
            const ok = partOk(pair.left);
            return (
              <label key={pair.left} className={`field ${revealed ? (ok ? "good" : "bad") : ""}`}>
                <span>{pair.left}</span>
                <select
                  aria-label={`Match for ${pair.left}`}
                  value={value.matching?.[pair.left] ?? ""}
                  disabled={revealed}
                  onChange={(event) =>
                    onChange({ ...value, matching: { ...value.matching, [pair.left]: event.target.value } })
                  }
                >
                  <option value="">Choose…</option>
                  {rights.map((right) => (
                    <option key={right} value={right}>
                      {right}
                    </option>
                  ))}
                </select>
                {revealed && !ok && <small>Expected: {pair.right}</small>}
              </label>
            );
          })}
        </div>
      )}

      {question.type === "open" && (
        <div className="open-answer">
          <label>
            <span className="sr-only">Your answer</span>
            <textarea
              rows={6}
              value={value.text ?? ""}
              disabled={revealed}
              onChange={(event) => onChange({ ...value, text: event.target.value })}
              placeholder="Write the answer in your own words."
            />
          </label>
          {revealed && (
            <div className="model">
              <h3>Model answer</h3>
              <p>{question.items?.modelAnswer}</p>
              <h3>Which points did you cover?</h3>
              <p className="hint-line">This is self-marked. Tick only the points you actually made.</p>
              {(question.items?.keywords ?? []).map((keyword) => (
                <label key={keyword.id} className="opt on">
                  <input
                    type="checkbox"
                    checked={Boolean(value.ticks?.[keyword.id])}
                    onChange={() =>
                      onChange({
                        ...value,
                        ticks: { ...value.ticks, [keyword.id]: !value.ticks?.[keyword.id] },
                      })
                    }
                  />
                  <span>{keyword.text}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {question.hint && !revealed && (
        <div className="hint-row">
          <button type="button" className="btn ghost" onClick={() => setHintOpen((open) => !open)}>
            {hintOpen ? "Hide hint" : "Hint"}
          </button>
          {hintOpen && <p className="hint-line">{question.hint}</p>}
        </div>
      )}

      {grade && (
        <div
          className={`result ${grade.correct ? "good" : grade.fraction > 0 ? "partial" : "bad"}`}
          role="status"
        >
          <strong>{grade.correct ? "Correct" : grade.fraction > 0 ? "Partly correct" : "Not yet"}</strong>
          <span>
            {formatPoints(question.points * grade.fraction)} / {formatPoints(question.points)}
          </span>
          <RichText text={question.explanation} />
          {question.note && question.confidence !== "high" && <p className="teacher-note">{question.note}</p>}
          {question.theoryLink && (
            <Link className="text-link" to={question.theoryLink}>
              Read the theory
            </Link>
          )}
        </div>
      )}
    </article>
  );
}
