import type { Question } from "../types";
import { randInt } from "./numbers";

export type DrillMeta = Record<string, number>;

export type Drill = {
  family: string;
  question: Question;
  steps: string[];
  meta: DrillMeta;
};

function drillQuestion(partial: Omit<Question, "points" | "source" | "verified" | "confidence">): Question {
  return {
    ...partial,
    points: 1,
    source: "generated",
    verified: false,
    confidence: "high",
  };
}

function stepsToExplanation(steps: string[]): string {
  return steps.map((step, index) => `${index + 1}. ${step}`).join("\n");
}

export function generateCurrentRatio(rand: () => number): Drill {
  const cash = randInt(rand, 2, 20) * 100;
  const receivables = randInt(rand, 2, 30) * 100;
  const inventories = randInt(rand, 0, 25) * 100;
  const liabilities = randInt(rand, 8, 30) * 100;
  const currentAssets = cash + receivables + inventories;
  const ratio = currentAssets / liabilities;
  const steps = [
    `Current assets = cash ${cash} + receivables ${receivables} + inventories ${inventories} = ${currentAssets}.`,
    `Current ratio = ${currentAssets} / ${liabilities}.`,
    "Round to 2 decimals. Values above 1 usually mean current assets cover short-term debts.",
  ];
  return {
    family: "current-ratio",
    steps,
    meta: { cash, receivables, inventories, liabilities, currentAssets, ratio },
    question: drillQuestion({
      id: `drill-current-${cash}-${liabilities}`,
      topic: "ratios",
      type: "numeric",
      prompt: `A company reports cash ${cash}, trade receivables ${receivables}, inventories ${inventories} and current liabilities ${liabilities}. Calculate the current ratio (2 decimals).`,
      items: { fields: [{ id: "ratio", label: "Current ratio", answer: ratio, decimals: 2 }] },
      explanation: stepsToExplanation(steps),
      hint: "Current assets / current liabilities. Inventories stay in this ratio.",
      theoryLink: "/docs/liquidity-ratios",
    }),
  };
}

export function generateQuickRatio(rand: () => number): Drill {
  const cash = randInt(rand, 2, 20) * 100;
  const receivables = randInt(rand, 2, 30) * 100;
  const inventories = randInt(rand, 2, 25) * 100;
  const liabilities = randInt(rand, 8, 30) * 100;
  const currentAssets = cash + receivables + inventories;
  const quick = (currentAssets - inventories) / liabilities;
  const steps = [
    `Quick assets = current assets ${currentAssets} − inventories ${inventories} = ${currentAssets - inventories}.`,
    `Quick ratio = ${currentAssets - inventories} / ${liabilities}.`,
    "Inventories are left out because they are slower to turn into cash.",
  ];
  return {
    family: "quick-ratio",
    steps,
    meta: { cash, receivables, inventories, liabilities, currentAssets, quick },
    question: drillQuestion({
      id: `drill-quick-${inventories}-${liabilities}`,
      topic: "ratios",
      type: "numeric",
      prompt: `Cash ${cash}, trade receivables ${receivables}, inventories ${inventories}, current liabilities ${liabilities}. Calculate the quick ratio (2 decimals).`,
      items: { fields: [{ id: "ratio", label: "Quick ratio", answer: quick, decimals: 2 }] },
      explanation: stepsToExplanation(steps),
      hint: "(Current assets − inventories) / current liabilities.",
      theoryLink: "/docs/liquidity-ratios",
    }),
  };
}

export function generateRoe(rand: () => number): Drill {
  const equity = randInt(rand, 20, 90) * 1000;
  const profit = randInt(rand, 1, 18) * 500;
  const roe = profit / equity;
  const steps = [
    `ROE = net profit / equity = ${profit} / ${equity}.`,
    "Give the result as a decimal with 2 decimals. 0.12 means 12%.",
  ];
  return {
    family: "roe",
    steps,
    meta: { equity, profit, roe },
    question: drillQuestion({
      id: `drill-roe-${profit}-${equity}`,
      topic: "ratios",
      type: "numeric",
      prompt: `Net profit is ${profit}. Equity is ${equity}. Calculate ROE as a decimal with 2 decimals (0.12 means 12%).`,
      items: { fields: [{ id: "roe", label: "ROE", answer: roe, decimals: 2 }] },
      explanation: stepsToExplanation(steps),
      hint: "Net profit / equity. Do not use total assets.",
      theoryLink: "/docs/roe",
    }),
  };
}

export function generateTimeIndex(rand: () => number): Drill {
  const base = randInt(rand, 20, 80) * 1000;
  let next = base + randInt(rand, -8, 30) * 1000;
  if (next <= 0) next = base + 4000;
  const index = (next / base) * 100;
  const change = next - base;
  const steps = [
    `Change = ${next} − ${base} = ${change}.`,
    `Time index = ${next} / ${base} × 100.`,
    "On this exam the index uses base = 100, so 117 means +17%, not 1.17.",
  ];
  return {
    family: "time-index",
    steps,
    meta: { base, next, index, change },
    question: drillQuestion({
      id: `drill-index-${base}-${next}`,
      topic: "analysis",
      type: "numeric",
      prompt: `Revenue was ${base} in the base year and ${next} in the later year. Give the time index with 1 decimal (base year = 100).`,
      items: { fields: [{ id: "index", label: "Time index", answer: index, decimals: 1 }] },
      explanation: stepsToExplanation(steps),
      hint: "New / base × 100.",
      theoryLink: "/docs/horizontal-analysis",
    }),
  };
}

export function generatePercentChange(rand: () => number): Drill {
  const oldValue = randInt(rand, 20, 120) * 10;
  const delta = randInt(rand, -15, 40) * 5;
  const next = Math.max(5, oldValue + delta);
  const pct = ((next - oldValue) / oldValue) * 100;
  const steps = [
    `Change = ${next} − ${oldValue} = ${next - oldValue}.`,
    `% change = (${next} − ${oldValue}) / ${oldValue} × 100.`,
    "A fall is negative.",
  ];
  return {
    family: "percent-change",
    steps,
    meta: { oldValue, next, pct },
    question: drillQuestion({
      id: `drill-pct-${oldValue}-${next}`,
      topic: "analysis",
      type: "numeric",
      prompt: `A figure moves from ${oldValue} to ${next}. Calculate the percentage change, 1 decimal. Use a minus sign if it fell.`,
      items: { fields: [{ id: "pct", label: "% change", answer: pct, decimals: 1 }] },
      explanation: stepsToExplanation(steps),
      hint: "(New − old) / old × 100.",
      theoryLink: "/docs/horizontal-analysis",
    }),
  };
}

export function generateFte(rand: () => number): Drill {
  const full = randInt(rand, 1, 8);
  const four = randInt(rand, 0, 5);
  const half = randInt(rand, 0, 4);
  const fifth = randInt(rand, 0, 3);
  const people = full + four + half + fifth;
  const fte = (full * 10 + four * 8 + half * 5 + fifth * 2) / 10;
  const steps = [
    `Headcount = ${full} + ${four} + ${half} + ${fifth} = ${people} people.`,
    `FTE = ${full}×1 + ${four}×0.8 + ${half}×0.5 + ${fifth}×0.2 = ${fte}.`,
    "FTE measures work, not the number of people.",
  ];
  return {
    family: "fte",
    steps,
    meta: { full, four, half, fifth, people, fte },
    question: drillQuestion({
      id: `drill-fte-${full}-${four}-${half}-${fifth}`,
      topic: "analysis",
      type: "numeric",
      prompt: `Staff on 31 December: ${full} full-time, ${four} at 4/5, ${half} at half-time, ${fifth} at 1/5. How many FTEs is that? (1 decimal)`,
      items: { fields: [{ id: "fte", label: "FTE", answer: fte, decimals: 1 }] },
      explanation: stepsToExplanation(steps),
      hint: "Add the fractions of a full-time job. 4/5 = 0.8.",
      theoryLink: "/docs/fte",
    }),
  };
}

export function generateDepreciation(rand: () => number): Drill {
  const life = randInt(rand, 3, 6);
  const annual = randInt(rand, 2, 12) * 500;
  const cost = annual * life;
  const year = randInt(rand, 1, life);
  const carrying = cost - annual * year;
  const steps = [
    `Straight-line depreciation = cost / useful life = ${cost} / ${life} = ${annual} per year.`,
    `After ${year} year(s), accumulated depreciation = ${annual * year}.`,
    `Carrying amount = ${cost} − ${annual * year} = ${carrying}.`,
    "Depreciation is an expense. It is not a new cash payment to the supplier.",
  ];
  return {
    family: "depreciation",
    steps,
    meta: { life, annual, cost, year, carrying },
    question: drillQuestion({
      id: `drill-dep-${cost}-${life}-${year}`,
      topic: "capex-opex-depreciation",
      type: "numeric",
      prompt: `A machine costs ${cost} and has a useful life of ${life} years. Straight-line depreciation, no residual value. What is the annual depreciation, and what is the carrying amount after ${year} year(s)?`,
      items: {
        fields: [
          { id: "annual", label: "Annual depreciation", answer: annual, decimals: 0 },
          { id: "carrying", label: "Carrying amount", answer: carrying, decimals: 0 },
        ],
      },
      explanation: stepsToExplanation(steps),
      hint: "Annual charge = cost / life. Carrying amount = cost − annual charge × years passed.",
      theoryLink: "/docs/depreciation",
    }),
  };
}

export function generateTax(rand: () => number): Drill {
  const profit = randInt(rand, 8, 40) * 1000;
  let disallowed = randInt(rand, 0, 8) * 200;
  let nonTaxable = randInt(rand, 0, 6) * 200;
  const rate = rand() < 0.5 ? 20 : 25;
  let taxable = profit + disallowed - nonTaxable;
  const step = rate === 25 ? 4 : 5;
  const remainder = ((taxable % step) + step) % step;
  if (remainder !== 0) {
    const bump = step - remainder;
    disallowed += bump;
    taxable += bump;
  }
  const tax = (taxable * rate) / 100;
  const steps = [
    `Taxable profit = result before tax + disallowed expenses − non-taxable components.`,
    `${profit} + ${disallowed} − ${nonTaxable} = ${taxable}.`,
    `Tax = ${rate}% × ${taxable} = ${tax}.`,
    "Fines and private costs are typical disallowed expenses in the course examples.",
  ];
  return {
    family: "tax",
    steps,
    meta: { profit, disallowed, nonTaxable, rate, taxable, tax },
    question: drillQuestion({
      id: `drill-tax-${profit}-${disallowed}-${rate}`,
      topic: "year-end-tax",
      type: "numeric",
      prompt: `Result before tax: ${profit}. Disallowed expenses: ${disallowed}. Non-taxable components: ${nonTaxable}. Corporate tax rate: ${rate}%. Calculate taxable profit and the tax.`,
      items: {
        fields: [
          { id: "taxable", label: "Taxable profit", answer: taxable, decimals: 0 },
          { id: "tax", label: "Corporate income tax", answer: tax, decimals: 0 },
        ],
      },
      explanation: stepsToExplanation(steps),
      hint: "Add back what tax does not allow. Then multiply by the rate.",
      theoryLink: "/docs/year-end-adjustments-and-tax",
    }),
  };
}

export function generateEbitda(rand: () => number): Drill {
  const revenue = randInt(rand, 40, 120) * 1000;
  let cashCosts = randInt(rand, 15, 70) * 1000;
  if (cashCosts >= revenue - 5000) cashCosts = Math.round(revenue / 2);
  const depreciation = randInt(rand, 1, 8) * 500;
  const interest = randInt(rand, 1, 6) * 250;
  const tax = randInt(rand, 1, 8) * 250;
  const ebitda = revenue - cashCosts;
  const ebit = ebitda - depreciation;
  const net = ebit - interest - tax;
  const steps = [
    `EBITDA = revenue − cash operating costs = ${revenue} − ${cashCosts} = ${ebitda}. Depreciation stays out.`,
    `EBIT = EBITDA − depreciation = ${ebitda} − ${depreciation} = ${ebit}.`,
    `Net profit = EBIT − interest − tax = ${ebit} − ${interest} − ${tax} = ${net}.`,
  ];
  return {
    family: "ebitda",
    steps,
    meta: { revenue, cashCosts, depreciation, interest, tax, ebitda, ebit, net },
    question: drillQuestion({
      id: `drill-ebitda-${revenue}-${cashCosts}`,
      topic: "ebitda",
      type: "numeric",
      prompt: `Revenue ${revenue}. Personnel, rent and other cash operating costs ${cashCosts}. Depreciation ${depreciation}. Interest ${interest}. Tax ${tax}. Calculate EBITDA, EBIT and net profit.`,
      items: {
        fields: [
          { id: "ebitda", label: "EBITDA", answer: ebitda, decimals: 0 },
          { id: "ebit", label: "EBIT", answer: ebit, decimals: 0 },
          { id: "net", label: "Net profit", answer: net, decimals: 0 },
        ],
      },
      explanation: stepsToExplanation(steps),
      hint: "EBITDA ignores depreciation, interest and tax. EBIT puts depreciation back in.",
      theoryLink: "/docs/ebitda",
    }),
  };
}

export function generateBalanceSheet(rand: () => number): Drill {
  const equipment = randInt(rand, 8, 24) * 1000;
  const receivables = randInt(rand, 4, 16) * 500;
  const equity = randInt(rand, 10, 30) * 1000;
  const loan = randInt(rand, 4, 16) * 1000;
  const payables = randInt(rand, 2, 8) * 500;
  let bank = equity + loan + payables - equipment - receivables;
  let equity2 = equity;
  if (bank < 3000) {
    equity2 += 3000 - bank;
    bank = 3000;
  }
  const buy = Math.min(bank - 500, randInt(rand, 2, 9) * 100);
  const paid = Math.min(receivables, randInt(rand, 2, 10) * 100);
  const order = randInt(rand, 4, 18) * 100;
  const equipmentAfter = equipment + buy;
  const receivablesAfter = receivables - paid;
  const bankAfter = bank - buy + paid;
  const payablesAfter = payables;
  const total = equipmentAfter + receivablesAfter + bankAfter;
  const steps = [
    `Buy equipment for cash: equipment +${buy}, bank −${buy}.`,
    `Customer pays an old invoice: bank +${paid}, receivables −${paid}. Profit does not change.`,
    `The order of ${order} is not booked. Nothing is delivered or invoiced yet, so payables stay ${payables}.`,
    `Total assets stay ${total}, equal to equity ${equity2} + loan ${loan} + payables ${payablesAfter}.`,
  ];
  return {
    family: "balance-sheet",
    steps,
    meta: {
      equipment,
      receivables,
      bank,
      equity: equity2,
      loan,
      payables,
      buy,
      paid,
      order,
      equipmentAfter,
      receivablesAfter,
      bankAfter,
      payablesAfter,
      total,
    },
    question: drillQuestion({
      id: `drill-bs-${equipment}-${buy}-${paid}`,
      topic: "balance-sheet",
      type: "table",
      prompt: `Opening balance sheet: equipment ${equipment}, trade receivables ${receivables}, bank ${bank}, equity ${equity2}, bank loan ${loan}, trade payables ${payables}. Then: (1) equipment is bought for ${buy} and paid at once; (2) a customer pays ${paid} of an old invoice; (3) an order of ${order} is placed, delivery and invoice next month. Complete the balance sheet after the events.`,
      items: {
        fields: [
          { id: "equipment", label: "Equipment", answer: equipmentAfter, decimals: 0 },
          { id: "receivables", label: "Trade receivables", answer: receivablesAfter, decimals: 0 },
          { id: "bank", label: "Bank", answer: bankAfter, decimals: 0 },
          { id: "payables", label: "Trade payables", answer: payablesAfter, decimals: 0 },
          { id: "total", label: "Total assets", answer: total, decimals: 0 },
        ],
      },
      explanation: stepsToExplanation(steps),
      hint: "An order is not a transaction yet. Paying an old invoice only moves balance-sheet lines.",
      theoryLink: "/docs/balance-sheet-events",
    }),
  };
}

export function generateYearEnd(rand: () => number): Drill {
  let revenue = randInt(rand, 80, 140) * 1000;
  const hosting = randInt(rand, 4, 12) * 1000;
  const personnel = randInt(rand, 20, 45) * 1000;
  const electricity = randInt(rand, 1, 4) * 1000;
  const dep0 = randInt(rand, 2, 6) * 1000;
  const extraDep = randInt(rand, 1, 3) * 1000;
  const accrued = randInt(rand, 2, 12) * 100;
  const financialIncome = randInt(rand, 0, 4) * 100;
  const interest = randInt(rand, 1, 6) * 200;
  let disallowed = randInt(rand, 1, 8) * 100;
  const nonTaxable = randInt(rand, 0, 4) * 100;
  const rate = 25;
  const depreciation = dep0 + extraDep;
  const electricityAfter = electricity + accrued;
  let operating = revenue - hosting - personnel - electricityAfter - depreciation;
  if (operating < interest + 4000) {
    const bump = interest + 4000 - operating;
    revenue += bump;
    operating += bump;
  }
  const result = operating + financialIncome - interest;
  let taxable = result + disallowed - nonTaxable;
  const remainder = ((taxable % 4) + 4) % 4;
  if (remainder !== 0) {
    disallowed += 4 - remainder;
    taxable += 4 - remainder;
  }
  const tax = (taxable * rate) / 100;
  const equipment = randInt(rand, 12, 30) * 1000;
  const equipmentAfter = equipment - extraDep;
  const payables = randInt(rand, 2, 6) * 500;
  const payablesAfter = payables + accrued;
  const steps = [
    `Extra depreciation ${extraDep} raises the depreciation expense to ${depreciation} and lowers equipment to ${equipmentAfter}.`,
    `The December electricity bill of ${accrued}, paid next year, is still this year's expense. Electricity becomes ${electricityAfter}. Payables become ${payablesAfter}.`,
    `Operating result = ${revenue} − ${hosting} − ${personnel} − ${electricityAfter} − ${depreciation} = ${operating}.`,
    `Result before tax = ${operating} + ${financialIncome} − ${interest} = ${result}.`,
    `Taxable profit = ${result} + ${disallowed} − ${nonTaxable} = ${taxable}. Tax = ${rate}% × ${taxable} = ${tax}.`,
  ];
  return {
    family: "year-end",
    steps,
    meta: {
      revenue,
      hosting,
      personnel,
      electricityAfter,
      depreciation,
      operating,
      financialIncome,
      interest,
      result,
      disallowed,
      nonTaxable,
      taxable,
      tax,
      equipmentAfter,
      payablesAfter,
      accrued,
      extraDep,
    },
    question: drillQuestion({
      id: `drill-ye-${revenue}-${extraDep}-${accrued}`,
      topic: "year-end-tax",
      type: "numeric",
      prompt: `Before adjustments: revenue ${revenue}, hosting ${hosting}, personnel ${personnel}, electricity ${electricity}, depreciation ${dep0}, financial income ${financialIncome}, interest ${interest}. Not yet recorded: extra depreciation ${extraDep}, an electricity bill of ${accrued} for this year (paid next year), disallowed expenses ${disallowed}, non-taxable components ${nonTaxable}. Tax rate 25%. Equipment before the extra depreciation: ${equipment}. Trade payables before the bill: ${payables}. Fill in the adjusted figures.`,
      items: {
        fields: [
          { id: "depreciation", label: "Depreciation expense", answer: depreciation, decimals: 0 },
          { id: "operating", label: "Operating result", answer: operating, decimals: 0 },
          { id: "result", label: "Result before tax", answer: result, decimals: 0 },
          { id: "taxable", label: "Taxable profit", answer: taxable, decimals: 0 },
          { id: "tax", label: "Corporate income tax", answer: tax, decimals: 0 },
          { id: "equipment", label: "Equipment", answer: equipmentAfter, decimals: 0 },
          { id: "payables", label: "Trade payables", answer: payablesAfter, decimals: 0 },
        ],
      },
      explanation: stepsToExplanation(steps),
      hint: "Accrue the bill. Depreciate the asset. Then bridge from accounting profit to taxable profit.",
      theoryLink: "/docs/year-end-adjustments-and-tax",
    }),
  };
}

export const FAMILIES: { id: string; label: string; blurb: string; generate: (rand: () => number) => Drill }[] = [
  { id: "current-ratio", label: "Current ratio", blurb: "Current assets / current liabilities", generate: generateCurrentRatio },
  { id: "quick-ratio", label: "Quick ratio", blurb: "Leave inventories out", generate: generateQuickRatio },
  { id: "roe", label: "ROE", blurb: "Net profit / equity", generate: generateRoe },
  { id: "time-index", label: "Time index", blurb: "New / base × 100", generate: generateTimeIndex },
  { id: "percent-change", label: "Percentage change", blurb: "(New − old) / old × 100", generate: generatePercentChange },
  { id: "fte", label: "FTE", blurb: "Add the fractions of a full-time job", generate: generateFte },
  { id: "depreciation", label: "Straight-line depreciation", blurb: "Annual charge and carrying amount", generate: generateDepreciation },
  { id: "tax", label: "Corporate tax", blurb: "From accounting profit to tax", generate: generateTax },
  { id: "ebitda", label: "EBITDA and EBIT", blurb: "Operating result with and without depreciation", generate: generateEbitda },
  { id: "balance-sheet", label: "Balance-sheet events", blurb: "Cash purchase, collection, and an order", generate: generateBalanceSheet },
  { id: "year-end", label: "Year-end adjustments", blurb: "Depreciation, accrual and tax", generate: generateYearEnd },
];

export function generateDrill(family: string, rand: () => number): Drill {
  const found = FAMILIES.find((item) => item.id === family) ?? FAMILIES[0];
  return found.generate(rand);
}
