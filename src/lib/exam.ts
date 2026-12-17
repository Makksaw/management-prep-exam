import type { AnswerValue, ExamMode, Question, Topic } from "../types";
import { earnedPoints, gradeAnswer } from "./checker";
import { shuffle } from "./numbers";

export function buildOfficialExam(bank: Question[]): Question[] {
  return bank
    .filter((question) => question.source === "mock-exam")
    .sort((a, b) => {
      const na = Number(a.id.replace(/\D/g, "")) || 0;
      const nb = Number(b.id.replace(/\D/g, "")) || 0;
      return na - nb;
    });
}

function take(pool: Question[], used: Set<string>, pred: (question: Question) => boolean, count: number, into: Question[]) {
  let got = 0;
  for (const question of pool) {
    if (got >= count) break;
    if (used.has(question.id) || !pred(question)) continue;
    used.add(question.id);
    into.push(question);
    got += 1;
  }
}

/** A 20-question paper in the shape of the photographed mock. */
export function buildMixedExam(bank: Question[], rand: () => number): Question[] {
  const pool = shuffle(
    bank.filter((question) => question.type !== "open"),
    rand
  );
  const used = new Set<string>();
  const picked: Question[] = [];
  const statementTopic = (topic: Topic) =>
    topic === "balance-sheet" || topic === "income-statement" || topic === "year-end-tax";

  take(pool, used, (q) => q.type === "table" && statementTopic(q.topic), 3, picked);
  take(pool, used, (q) => q.type === "table" && q.topic === "analysis", 1, picked);
  take(
    pool,
    used,
    (q) => q.type === "numeric" || (q.type === "fill" && (q.items?.fields?.length ?? 0) > 0),
    2,
    picked
  );
  take(pool, used, (q) => q.type === "fill", 1, picked);
  take(pool, used, (q) => q.type === "multi", 2, picked);
  take(pool, used, (q) => q.type === "truefalse", 1, picked);
  take(pool, used, (q) => q.type === "matching", 1, picked);
  take(pool, used, (q) => q.topic === "scrum", 1, picked);
  take(pool, used, (q) => q.type === "single", 6, picked);
  take(pool, used, () => true, Math.max(0, 20 - picked.length), picked);
  return shuffle(picked, rand).slice(0, 20);
}

export function gradePaper(questions: Question[], answers: Record<string, AnswerValue>) {
  const rows = questions.map((question) => {
    const grade = gradeAnswer(question, answers[question.id]);
    return {
      id: question.id,
      topic: question.topic,
      fraction: grade.fraction,
      earned: earnedPoints(question, answers[question.id]),
      max: question.points,
      grade,
    };
  });
  const byTopic: Record<string, { earned: number; max: number }> = {};
  for (const row of rows) {
    const bucket = byTopic[row.topic] ?? { earned: 0, max: 0 };
    bucket.earned += row.earned;
    bucket.max += row.max;
    byTopic[row.topic] = bucket;
  }
  return {
    rows,
    score: rows.reduce((sum, row) => sum + row.earned, 0),
    max: rows.reduce((sum, row) => sum + row.max, 0),
    byTopic,
  };
}

export function examTitle(mode: ExamMode): string {
  return mode === "official" ? "Official mock" : "Mixed paper";
}
