import { FAMILIES, generateDrill } from "./generators";
import { mulberry32 } from "./numbers";

describe("calculation drills", () => {
  it.each(FAMILIES.map((family) => [family.id]))("keeps %s consistent with its formula", (family) => {
    for (let seed = 1; seed <= 5; seed += 1) {
      const drill = generateDrill(family, mulberry32(seed));
      const meta = drill.meta;
      if (family === "current-ratio") {
        expect(meta.currentAssets).toBe(meta.cash + meta.receivables + meta.inventories);
        expect(meta.ratio).toBe(meta.currentAssets / meta.liabilities);
      }
      if (family === "quick-ratio") {
        expect(meta.quick).toBe((meta.currentAssets - meta.inventories) / meta.liabilities);
      }
      if (family === "roe") expect(meta.roe).toBe(meta.profit / meta.equity);
      if (family === "time-index") expect(meta.index).toBe((meta.next / meta.base) * 100);
      if (family === "percent-change") expect(meta.pct).toBe(((meta.next - meta.oldValue) / meta.oldValue) * 100);
      if (family === "fte") {
        expect(meta.people).toBe(meta.full + meta.four + meta.half + meta.fifth);
        expect(meta.fte).toBe((meta.full * 10 + meta.four * 8 + meta.half * 5 + meta.fifth * 2) / 10);
      }
      if (family === "depreciation") {
        expect(meta.cost).toBe(meta.annual * meta.life);
        expect(meta.carrying).toBe(meta.cost - meta.annual * meta.year);
      }
      if (family === "tax") {
        expect(meta.taxable).toBe(meta.profit + meta.disallowed - meta.nonTaxable);
        expect(meta.tax).toBe((meta.taxable * meta.rate) / 100);
      }
      if (family === "ebitda") {
        expect(meta.ebitda).toBe(meta.revenue - meta.cashCosts);
        expect(meta.ebit).toBe(meta.ebitda - meta.depreciation);
        expect(meta.net).toBe(meta.ebit - meta.interest - meta.tax);
      }
      if (family === "balance-sheet") {
        expect(meta.equipmentAfter).toBe(meta.equipment + meta.buy);
        expect(meta.receivablesAfter).toBe(meta.receivables - meta.paid);
        expect(meta.bankAfter).toBe(meta.bank - meta.buy + meta.paid);
        expect(meta.payablesAfter).toBe(meta.payables);
        expect(meta.total).toBe(meta.equipmentAfter + meta.receivablesAfter + meta.bankAfter);
        expect(meta.total).toBe(meta.equity + meta.loan + meta.payablesAfter);
      }
      if (family === "year-end") {
        expect(meta.operating).toBe(meta.revenue - meta.hosting - meta.personnel - meta.electricityAfter - meta.depreciation);
        expect(meta.result).toBe(meta.operating + meta.financialIncome - meta.interest);
        expect(meta.taxable).toBe(meta.result + meta.disallowed - meta.nonTaxable);
        expect(meta.tax).toBe((meta.taxable * 25) / 100);
        expect(meta.taxable % 4).toBe(0);
      }
      const fields = drill.question.items?.fields ?? [];
      expect(fields.length).toBeGreaterThan(0);
      fields.forEach((field) => expect(Number.isFinite(field.answer)).toBe(true));
    }
  });
});
