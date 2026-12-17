import type { AnswerValue, Grade, NumericField, Question } from "../types";
import {
  fieldDecimals,
  formatNumber,
  normText,
  numbersMatch,
  parseLocalizedNumber,
  textAccepted,
} from "./numbers";

function choiceGrade(question: Question, selected: number[]): Grade {
  const correct = question.correct ?? [];
  const a = [...selected].sort((x, y) => x - y);
  const b = [...correct].sort((x, y) => x - y);
  const ok = a.length === b.length && a.every((value, index) => value === b[index]);
  return {
    fraction: ok ? 1 : 0,
    correct: ok,
    parts: correct.map((index) => ({
      id: String(index),
      ok: selected.includes(index) && ok,
      expected: question.options?.[index] ?? "",
    })),
  };
}

function gradeField(field: NumericField, raw: string | undefined) {
  const decimals = fieldDecimals(field.answer, field.decimals);
  const parsed = parseLocalizedNumber(raw ?? "", decimals);
  const ok = parsed != null && numbersMatch(parsed, field.answer, decimals);
  return {
    id: field.id,
    ok,
    expected: formatNumber(field.answer, decimals),
  };
}

function numericGrade(question: Question, values: Record<string, string>): Grade {
  const fields = (question.items?.fields ?? []).filter((field) => !field.given);
  if (fields.length === 0) return { fraction: 0, correct: false, parts: [] };
  const parts = fields.map((field) => gradeField(field, values[field.id]));
  const hits = parts.filter((part) => part.ok).length;
  const fraction = hits / parts.length;
  return { fraction, correct: hits === parts.length, parts };
}

function fillGrade(question: Question, values: Record<string, string>): Grade {
  const fields = (question.items?.fields ?? []).filter((field) => !field.given);
  const blanks = question.items?.blanks ?? [];
  const parts = [
    ...fields.map((field) => gradeField(field, values[field.id])),
    ...blanks.map((blank) => ({
      id: blank.id,
      ok: textAccepted(values[blank.id] ?? "", blank.accepted),
      expected: blank.accepted[0] ?? "",
    })),
  ];
  if (parts.length === 0) return { fraction: 0, correct: false, parts: [] };
  const hits = parts.filter((part) => part.ok).length;
  const fraction = hits / parts.length;
  return { fraction, correct: hits === parts.length, parts };
}

function matchingGrade(question: Question, matching: Record<string, string>): Grade {
  const pairs = question.items?.pairs ?? [];
  const parts = pairs.map((pair) => ({
    id: pair.left,
    ok: normText(matching[pair.left] ?? "") === normText(pair.right),
    expected: pair.right,
  }));
  if (parts.length === 0) return { fraction: 0, correct: false, parts: [] };
  const hits = parts.filter((part) => part.ok).length;
  const fraction = hits / parts.length;
  return { fraction, correct: hits === parts.length, parts };
}

function openGrade(question: Question, ticks: Record<string, boolean>): Grade {
  const keywords = question.items?.keywords ?? [];
  if (keywords.length === 0) return { fraction: 0, correct: false, parts: [] };
  const parts = keywords.map((keyword) => ({
    id: keyword.id,
    ok: Boolean(ticks[keyword.id]),
    expected: keyword.text,
  }));
  const hits = parts.filter((part) => part.ok).length;
  const fraction = hits / parts.length;
  return { fraction, correct: hits === parts.length, parts };
}

export function gradeAnswer(question: Question, answer: AnswerValue | undefined): Grade {
  const value = answer ?? {};
  switch (question.type) {
    case "single":
    case "multi":
    case "truefalse":
      return choiceGrade(question, value.selected ?? []);
    case "numeric":
    case "table":
      return numericGrade(question, value.values ?? {});
    case "fill":
      return fillGrade(question, value.values ?? {});
    case "matching":
      return matchingGrade(question, value.matching ?? {});
    case "open":
      return openGrade(question, value.ticks ?? {});
    default:
      return { fraction: 0, correct: false, parts: [] };
  }
}

export function earnedPoints(question: Question, answer: AnswerValue | undefined): number {
  return question.points * gradeAnswer(question, answer).fraction;
}
