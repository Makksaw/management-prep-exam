import type { Question } from "../types";
import { generatedQuestions } from "./generated";
import seedFile from "./questions.seed.json";

export const seedQuestions = seedFile.questions as Question[];
export const questions: Question[] = [...seedQuestions, ...generatedQuestions];

const seen = new Set<string>();
for (const question of questions) {
  if (seen.has(question.id)) {
    throw new Error(`Duplicate question id: ${question.id}`);
  }
  seen.add(question.id);
}

export function getQuestion(id: string): Question | undefined {
  return questions.find((question) => question.id === id);
}
