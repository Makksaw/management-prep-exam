import type { Topic } from "../types";

export type TopicInfo = {
  id: Topic;
  label: string;
  blurb: string;
  doc: string;
};

export const TOPICS: TopicInfo[] = [
  { id: "company", label: "The company", blurb: "What a company is, legal form, mission and vision", doc: "/docs/company" },
  { id: "governance", label: "Governance", blurb: "Shareholders, the board, and the management team", doc: "/docs/governance" },
  { id: "balance-sheet", label: "Balance sheet", blurb: "Assets, liabilities, equity, and events", doc: "/docs/balance-sheet" },
  { id: "accounting-flow", label: "Accounting flow", blurb: "Journal, debit and credit, trial balance", doc: "/docs/accounting-flow" },
  { id: "income-statement", label: "Income statement", blurb: "Revenue, expenses, operating and financial result", doc: "/docs/income-statement" },
  { id: "accruals", label: "Accruals", blurb: "Record when earned or incurred, not when cash moves", doc: "/docs/accrual-principle" },
  { id: "capex-opex-depreciation", label: "CAPEX and depreciation", blurb: "Investments, expenses, and straight-line depreciation", doc: "/docs/capex-opex" },
  { id: "year-end-tax", label: "Year-end and tax", blurb: "Adjustments, taxable profit, and what to do with profit", doc: "/docs/year-end-adjustments-and-tax" },
  { id: "notes", label: "Notes", blurb: "The explanations behind the figures", doc: "/docs/notes" },
  { id: "analysis", label: "Analysis", blurb: "Change, time index, vertical analysis, FTE", doc: "/docs/horizontal-analysis" },
  { id: "ratios", label: "Ratios", blurb: "Liquidity, solvency, and profitability", doc: "/docs/liquidity-ratios" },
  { id: "ebitda", label: "EBITDA", blurb: "Operating result before depreciation, interest, and tax", doc: "/docs/ebitda" },
  { id: "scrum", label: "Projects and Scrum", blurb: "Projects, waterfall, and the Scrum events", doc: "/docs/scrum" },
  { id: "excel", label: "Excel", blurb: "References, percentages, charts, pivots, lookups", doc: "/docs/excel" },
];

export function topicLabel(id: string): string {
  return TOPICS.find((topic) => topic.id === id)?.label ?? id;
}
