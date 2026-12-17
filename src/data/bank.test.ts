import { DOC_PAGES } from "./docs";
import { LESSONS, questionsForLesson } from "./lessons";
import { generatedQuestions } from "./generated";
import { questions, seedQuestions } from "./questions";
import seedFile from "./questions.seed.json";
import { buildMixedExam, buildOfficialExam } from "../lib/exam";
import { mulberry32 } from "../lib/numbers";

describe("question bank", () => {
  it("keeps the photographed mock intact and unverified flags honest", () => {
    expect(seedQuestions).toHaveLength(20);
    expect(seedQuestions[0].prompt).toBe(seedFile.questions[0].prompt);
    expect(seedQuestions.map((item) => item.id).join(",")).toBe(seedFile.questions.map((item) => item.id).join(","));
    expect(questions.filter((item) => item.verified && item.source !== "mock-exam")).toHaveLength(0);
    expect(generatedQuestions.every((item) => item.verified === false)).toBe(true);
    expect(new Set(questions.map((item) => item.id)).size).toBe(questions.length);
  });

  it("covers the exam with enough questions, including open ones", () => {
    expect(questions.length).toBeGreaterThanOrEqual(60);
    expect(questions.length).toBeLessThanOrEqual(100);
    expect(questions.filter((item) => item.type === "open").length).toBeGreaterThanOrEqual(10);
    const slugs = new Set(DOC_PAGES.map((page) => page.slug));
    questions.forEach((item) => {
      expect(item.explanation.length).toBeGreaterThan(10);
      if (item.theoryLink) {
        const slug = item.theoryLink.replace("/docs/", "");
        expect(slugs.has(slug)).toBe(true);
      }
    });
  });

  it("gives every suggested lesson a real chapter and a few questions", () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(12);
    const slugs = new Set(DOC_PAGES.map((page) => page.slug));
    const ids = new Set<string>();
    LESSONS.forEach((lesson) => {
      expect(ids.has(lesson.id)).toBe(false);
      ids.add(lesson.id);
      expect(lesson.idea.length).toBeGreaterThan(40);
      lesson.docs.forEach((slug) => expect(slugs.has(slug)).toBe(true));
      const check = questionsForLesson(lesson);
      expect(check.length).toBeGreaterThanOrEqual(2);
      expect(check.length).toBeLessThanOrEqual(3);
      expect(check.some((question) => question.type === "open")).toBe(false);
    });
  });

  it("builds a 20-question official paper and a mixed paper of the same length", () => {
    const official = buildOfficialExam(questions);
    expect(official).toHaveLength(20);
    expect(official[0].id).toBe("mock-q01");
    expect(official[19].id).toBe("mock-q20");
    const mixed = buildMixedExam(questions, mulberry32(4));
    expect(mixed).toHaveLength(20);
    expect(new Set(mixed.map((item) => item.id)).size).toBe(20);
    expect(mixed.some((item) => item.type === "table")).toBe(true);
    expect(mixed.some((item) => item.type === "matching")).toBe(true);
    expect(mixed.some((item) => item.type === "truefalse")).toBe(true);
    expect(mixed.some((item) => item.topic === "scrum")).toBe(true);
    expect(mixed.some((item) => item.type === "open")).toBe(false);
  });
});