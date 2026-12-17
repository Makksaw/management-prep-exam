import { questions } from "../data/questions";
import { gradeAnswer } from "./checker";
import type { Question } from "../types";

function question(id: string): Question {
  const found = questions.find((item) => item.id === id);
  if (!found) throw new Error(id);
  return found;
}

function answerOf(id: string, fieldId: string): number {
  const field = question(id).items?.fields?.find((item) => item.id === fieldId);
  if (!field) throw new Error(`${id}:${fieldId}`);
  return field.answer;
}

describe("seed calculations", () => {
  it("rebuilds the ByteWise balance-sheet events", () => {
    expect(answerOf("mock-q05", "computer_equipment")).toBe(16000 + 900);
    expect(answerOf("mock-q05", "trade_receivables")).toBe(8000 - 2500);
    expect(answerOf("mock-q05", "bank_account")).toBe(6000 - 900 + 2500);
    expect(answerOf("mock-q05", "trade_payables")).toBe(6000);
    expect(answerOf("mock-q05", "total_assets")).toBe(16900 + 5000 + 3000 + 5500 + 7600);
  });

  it("rebuilds the income-statement events", () => {
    const revenue = 72000 + 3500;
    const operating = revenue - 9000 - 36000 - 5000;
    const interest = 1400 + 600;
    const profit = operating + 400 - interest;
    expect(answerOf("mock-q06", "revenue")).toBe(revenue);
    expect(answerOf("mock-q06", "hosting")).toBe(9000);
    expect(answerOf("mock-q06", "operating_result")).toBe(operating);
    expect(answerOf("mock-q06", "interest_expense")).toBe(interest);
    expect(answerOf("mock-q06", "profit_before_tax")).toBe(profit);
    expect(answerOf("mock-q06", "trade_receivables")).toBe(11000 + 3500);
    expect(answerOf("mock-q06", "bank_account")).toBe(13000 - 600 - 1200);
    expect(answerOf("mock-q06", "trade_payables")).toBe(3000 - 1200);
    expect(answerOf("mock-q06", "profit_for_year")).toBe(profit);
  });

  it("rebuilds the year-end tax close", () => {
    const depreciation = 4000 + 2000;
    const operating = 28000 - 2000 - 800;
    const result = operating + 500 - 2500;
    const taxable = result + 1000 - 400;
    expect(answerOf("mock-q07", "depreciation")).toBe(depreciation);
    expect(answerOf("mock-q07", "operating_result")).toBe(operating);
    expect(answerOf("mock-q07", "result_before_tax")).toBe(result);
    expect(answerOf("mock-q07", "taxable_profit")).toBe(taxable);
    expect(answerOf("mock-q07", "corporate_tax")).toBe(taxable * 0.25);
    expect(answerOf("mock-q07", "computer_equipment")).toBe(22000 - 2000);
    expect(answerOf("mock-q07", "bank_account")).toBe(15000);
    expect(answerOf("mock-q07", "trade_payables")).toBe(3000 + 800);
  });

  it("rebuilds indexes, ratios and ROE", () => {
    expect(answerOf("mock-q16", "rev")).toBe(Math.round((31536 / 24578) * 100));
    expect(answerOf("mock-q16", "opex")).toBe(Math.round((7083 / 4679) * 100));
    expect(answerOf("mock-q16", "gp")).toBe(Math.round((4069 / 2588) * 100));
    expect(answerOf("mock-q16", "eps")).toBe(Math.round((5.5 / 0.99) * 100));
    expect(answerOf("mock-q17", "rev_change_23")).toBe(90000 - 80000);
    expect(answerOf("mock-q17", "rev_index_23")).toBe((90000 / 80000) * 100);
    expect(answerOf("mock-q17", "it_change_24")).toBe(0);
    expect(answerOf("mock-q17", "it_index_24")).toBe(100);
    expect(answerOf("mock-q17", "np_index_23")).toBe((10000 / 8000) * 100);
    expect(answerOf("mock-q17", "np_index_24")).toBe((12000 / 8000) * 100);
    expect(answerOf("mock-q18", "current_ratio")).toBeCloseTo(4050 / 2100, 2);
    expect(answerOf("mock-q18", "quick_ratio")).toBeCloseTo((4050 - 1800) / 2100, 2);
    const roeOptions = question("mock-q19").options ?? [];
    const chosen = roeOptions[question("mock-q19").correct?.[0] ?? -1];
    expect(chosen).toBe("0.12");
    expect(Math.round((11000 / 90000) * 100) / 100).toBe(0.12);
  });
});

describe("gradeAnswer", () => {
  it("marks a single choice right only when the index matches", () => {
    const item = question("mock-q03");
    expect(gradeAnswer(item, { selected: [0] }).correct).toBe(true);
    expect(gradeAnswer(item, { selected: [1] }).fraction).toBe(0);
  });

  it("requires every selected option on a multi question", () => {
    const item = question("mock-q01");
    expect(gradeAnswer(item, { selected: [0, 3] }).correct).toBe(true);
    expect(gradeAnswer(item, { selected: [0] }).correct).toBe(false);
    expect(gradeAnswer(item, { selected: [0, 3, 1] }).correct).toBe(false);
  });

  it("accepts a comma decimal and gives partial credit on a table", () => {
    const ratios = question("mock-q18");
    const grade = gradeAnswer(ratios, {
      values: { current_ratio: "1,93", quick_ratio: "1.07", b1: "liquidity", b2: "above 1", b3: "short-term debts" },
    });
    expect(grade.correct).toBe(true);

    const table = question("mock-q05");
    const partial = gradeAnswer(table, {
      values: {
        computer_equipment: "16.900",
        trade_receivables: "5500",
        bank_account: "1",
        total_assets: "38000",
        trade_payables: "6000",
      },
    });
    expect(partial.fraction).toBeGreaterThan(0);
    expect(partial.fraction).toBeLessThan(1);
  });
});
