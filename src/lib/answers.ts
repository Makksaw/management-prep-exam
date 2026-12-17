import type { AnswerValue, Question } from "../types";

export function isAnswered(question: Question, value: AnswerValue | undefined): boolean {
  if (!value) return false;
  if (question.type === "single" || question.type === "multi" || question.type === "truefalse") {
    return (value.selected?.length ?? 0) > 0;
  }
  if (question.type === "matching") {
    const pairs = question.items?.pairs ?? [];
    return pairs.length > 0 && pairs.every((pair) => Boolean(value.matching?.[pair.left]));
  }
  if (question.type === "open") {
    return Boolean(value.text && value.text.trim());
  }
  const fields = (question.items?.fields ?? []).filter((field) => !field.given);
  const blanks = question.items?.blanks ?? [];
  const fieldsOk = fields.every((field) => (value.values?.[field.id] ?? "").trim() !== "");
  const blanksOk = blanks.every((blank) => (value.values?.[blank.id] ?? "").trim() !== "");
  return fields.length + blanks.length > 0 && fieldsOk && blanksOk;
}

export function blankContext(prompt: string, index: number): string {
  const parts = prompt.split("___");
  if (index < 0 || index >= parts.length - 1) return `Blank ${index + 1}`;
  const before = parts[index].slice(-48).trim();
  const after = parts[index + 1].slice(0, 48).trim();
  return `${before} ___ ${after}`.replace(/\s+/g, " ");
}
