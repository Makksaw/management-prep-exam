export type Topic =
  | "governance"
  | "company"
  | "balance-sheet"
  | "accounting-flow"
  | "income-statement"
  | "accruals"
  | "capex-opex-depreciation"
  | "year-end-tax"
  | "notes"
  | "analysis"
  | "ratios"
  | "ebitda"
  | "scrum"
  | "excel";

export type QuestionType =
  | "single"
  | "multi"
  | "truefalse"
  | "numeric"
  | "fill"
  | "matching"
  | "table"
  | "open";

export type NumericField = {
  id: string;
  label: string;
  answer: number;
  decimals?: number;
  given?: boolean;
};

export type BlankField = {
  id: string;
  label?: string;
  accepted: string[];
  note?: string;
};

export type MatchPair = {
  left: string;
  right: string;
};

export type OpenKeyword = {
  id: string;
  text: string;
};

export type QuestionItems = {
  pairs?: MatchPair[];
  fields?: NumericField[];
  blanks?: BlankField[];
  keywords?: OpenKeyword[];
  modelAnswer?: string;
};

export type Question = {
  id: string;
  topic: Topic;
  type: QuestionType;
  points: number;
  prompt: string;
  options?: string[];
  correct?: number[];
  items?: QuestionItems;
  explanation: string;
  hint?: string;
  theoryLink?: string;
  source: "mock-exam" | "generated" | "presentation";
  verified: boolean;
  confidence?: "high" | "medium" | "low";
  note?: string;
};

export type AnswerValue = {
  selected?: number[];
  values?: Record<string, string>;
  matching?: Record<string, string>;
  text?: string;
  ticks?: Record<string, boolean>;
};

export type PartResult = {
  id: string;
  ok: boolean;
  expected: string;
};

export type Grade = {
  fraction: number;
  correct: boolean;
  parts: PartResult[];
};

export type FormulaCard = {
  id: string;
  name: string;
  topic: Topic;
  expr: string;
  example: string;
  when: string;
};

export type QuestionStat = {
  attempts: number;
  correct: number;
  streak: number;
};

export type ExamMode = "official" | "mixed";

export type ExamAttempt = {
  id: string;
  date: string;
  mode: ExamMode;
  score: number;
  max: number;
  byTopic: Record<string, { earned: number; max: number }>;
  items: { id: string; fraction: number; answer: AnswerValue }[];
};

export type ProgressSettings = {
  theme: "light" | "dark";
  timerMinutes: number;
  timerEnabled: boolean;
  /** True after the minutes field is edited, so a chosen value is kept. */
  timerCustom?: boolean;
};

export type Progress = {
  stats: Record<string, QuestionStat>;
  mistakeIds: string[];
  exams: ExamAttempt[];
  learnedIds: string[];
  settings: ProgressSettings;
};
