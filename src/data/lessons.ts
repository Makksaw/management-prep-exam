import type { Question, QuestionType, Topic } from "../types";
import { questions } from "./questions";

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  topic: Topic;
  docs: string[];
  idea: string;
  paragraphs: string[];
  remember: string[];
  exampleTitle: string;
  example: string;
  trap: string;
};

const EASE: Record<QuestionType, number> = {
  truefalse: 0,
  single: 1,
  multi: 2,
  numeric: 3,
  fill: 4,
  matching: 5,
  table: 6,
  open: 7,
};

export const LESSONS: Lesson[] = [
  {
    id: "company",
    title: "What a company is",
    minutes: 6,
    topic: "company",
    docs: ["company"],
    idea: "A company is a group of people and resources that exists to create value. The exam wants the legal wrapper, and three words: mission, vision, strategy.",
    paragraphs: [
      "A human being is a natural person. A freelancer who works in their own name is personally on the hook for the debts. A BV, an NV or a VZW is a legal person: it can own things, sign contracts and be sued without that automatically becoming the owner's private bill. That protection is called [[limited liability]].",
      "[[Mission]] is why the organisation exists now. [[Vision]] is where it wants to go. [[Strategy]] is the choice of market, offer, and how it is different. A [[stakeholder]] is anyone with something at stake: owners, staff, customers, banks, suppliers, the government.",
    ],
    remember: [
      "Natural person: a human, personally liable. Legal person: the company itself.",
      "Mission = why, now. Vision = where. Strategy = how we get there.",
      "The slides print €61,500 as the NV equity figure, and “sufficient funds” for a BV. Learn the contrast. Confirm the exact legal number with your teacher if a question asks you to memorise it.",
    ],
    exampleTitle: "One sentence each",
    example: "“We build appointment software for hospitals” is a mission. “Every Belgian hospital books through us” is a vision. “We start with one department and ship a working slice every month” is a strategy.",
    trap: "A stakeholder is not only a shareholder. Staff and suppliers count too.",
  },
  {
    id: "governance",
    title: "Who decides what",
    minutes: 7,
    topic: "governance",
    docs: ["governance"],
    idea: "Shareholders own the company. They appoint the board. The board appoints the people who run it every day.",
    paragraphs: [
      "Memorise the chain. Shareholders own the shares. At the general meeting they appoint the [[board of directors]]. The board sets the direction and hires the management team. The CEO and the other C-level roles run the daily work. They are not a replacement for the board.",
      "CEO is overall direction. CFO is money and reporting. CTO is technology choices. CIO is information and IT operations. COO is operations. CISO is security. You do not need their biographies.",
    ],
    remember: [
      "The board approves policy and strategy, appoints the CEO, and watches the lasting interest of the company.",
      "Hiring one person, or steering a team day to day, is management. The mock marks those as wrong answers on a board question.",
      "ESG means environment, social matters and governance. The photographed mock did not ask you to calculate an ESG score.",
    ],
    exampleTitle: "A software company",
    example: "Approving the company strategy is a board task. Appointing the CEO is a board task. Writing the notes for one team's stand-up, or recruiting one junior developer, is not.",
    trap: "The product owner, the Scrum Master and the CEO are not the board.",
  },
  {
    id: "two-accountings",
    title: "Two kinds of numbers",
    minutes: 6,
    topic: "governance",
    docs: ["financial-vs-management-accounting"],
    idea: "Financial accounting reports the past to outsiders, under fixed rules. Management accounting helps insiders decide about the future.",
    paragraphs: [
      "[[Financial accounting]] produces the [[balance sheet]], the [[income statement]] and the related reports. The rules are fixed. Belgian companies file [[annual accounts]] with the National Bank of Belgium. The readers are often outside: a bank, a supplier, the tax office.",
      "[[Management accounting]] is internal and optional: budgets, costs, “should we buy servers or rent cloud?”. The Company 1 exam only wants you to tell the two apart. The techniques themselves sit in The Company 2.",
    ],
    remember: [
      "Financial: mandatory, fixed rules, external, past.",
      "Management: optional, flexible, internal, future.",
      "A transaction does not need a cash payment today. Receiving an invoice is enough to record it.",
    ],
    exampleTitle: "Two questions",
    example: "“What were total assets on 31 December?” is financial accounting. You open the balance sheet. “Will cloud be cheaper than servers next year?” is management accounting. Next year's decision is not in the annual accounts.",
    trap: "A tool that files invoices is supporting legal reporting. It is not, by itself, a strategy or a project budget.",
  },
  {
    id: "balance-sheet",
    title: "The balance sheet is a photo",
    minutes: 8,
    topic: "balance-sheet",
    docs: ["balance-sheet"],
    idea: "On one date, what the company has equals who financed it.",
    paragraphs: [
      "The [[balance sheet]] is a photograph of a single date. The left side is [[asset|assets]]: what the funds were used for. The right side is [[liability|liabilities]] plus [[equity]]: where the funds came from. The equation is assets = liabilities + equity. It has to hold.",
      "An [[asset]] the company keeps for more than a year is [[non-current asset|non-current]] (a building, laptops). One expected to become cash within a year is a [[current asset]] (the bank, customer invoices, inventory). [[Equity]] is not a debt. It is the owners' claim: money they put in, plus [[retained earnings]].",
    ],
    remember: [
      "Assets are listed from slow to fast: buildings first, cash last.",
      "Debts are listed from long-term to due-within-a-year.",
      "Equal totals do not prove the sheet is right. A loan in the wrong group can still add up.",
    ],
    exampleTitle: "Day one at ByteWise",
    example: "Founders put in €4,000 and the bank lends €30,000. The bank account is €34,000. They buy an office for €30,000 cash. The bank falls to €4,000 and an office of €30,000 appears. The total stays €34,000. Cash became a building. The company did not become €30,000 poorer.",
    trap: "More cash is not automatically a profit. A loan or a capital deposit raises the bank without being earned.",
  },
  {
    id: "events",
    title: "When something happens",
    minutes: 8,
    topic: "balance-sheet",
    docs: ["balance-sheet-events"],
    idea: "Every real event moves at least two lines, and the photo still balances. An order is not an event yet.",
    paragraphs: [
      "A [[transaction]] is an economic event you record. Cash does not have to move today. Learn the patterns, not one company's numbers.",
      "Buy equipment for cash: equipment up, bank down, total unchanged. A customer pays an old invoice: bank up, [[trade receivable]] down, no new [[revenue]]. Pay an old supplier: bank down, [[trade payable]] down. The [[expense]] was already recorded when the cost happened. Invoice work done this month, paid later: revenue up, receivables up, profit up now. An order that will be delivered next month: record nothing.",
    ],
    remember: [
      "Cash in exchange for an asset does not change the total.",
      "Collecting an old invoice is not new revenue.",
      "Paying an old bill is not a new expense.",
    ],
    exampleTitle: "The printer",
    example: "Equipment 16,000, receivables 8,000, bank 6,000. Buy a printer for 900 cash, collect 2,500 from a customer, and order a laptop of 1,400 for next month. Equipment becomes 16,900. Receivables become 5,500. Bank becomes 7,600. The order changes nothing. The total stays 38,000.",
    trap: "Students book the order, or they book revenue a second time when the cash arrives.",
  },
  {
    id: "debit-credit",
    title: "Debit, credit, and a payslip",
    minutes: 8,
    topic: "accounting-flow",
    docs: ["accounting-flow", "personnel"],
    idea: "Debit and credit are directions, not “good” and “bad”. And the salary you negotiate is not what the employer pays.",
    paragraphs: [
      "The story of a year is too long to redraw the whole balance sheet after every sale. Each event goes in the [[journal]] (date order), then into accounts, then into the statements. [[Debit]] is the left side. [[Credit]] is the right side. Assets and expenses grow with a debit. Liabilities, equity and revenue grow with a credit. Debits must equal credits.",
      "A [[trial balance]] checks that the two grand totals match. It does not prove you used the right accounts. You can balance the books and still have posted a van as rent.",
      "Gross salary is not net pay, and it is not the company's cost. Employee social contribution and withholding tax come off the gross to reach net. The employer adds their own social contribution on top. If a question asks for the expense, it wants the employer cost.",
    ],
    remember: [
      "Asset up: debit. Asset down: credit. Loan up: credit. Revenue up: credit. Expense up: debit.",
      "Laptop paid at once: debit equipment, credit bank. The income statement is not involved, because the laptop is an asset.",
      "Class payslip: gross €3,000, employee contribution 13.07% = €392.10, withholding €650, net €1,957.90. Employer contribution 25% = €750. Cost to the employer = €3,750.",
    ],
    exampleTitle: "The laptop entry",
    example: "Equipment increases, so debit 1,300. The bank decreases, so credit 1,300. The two sides match. Nothing is “bad” about the credit. The bank simply went down.",
    trap: "Debit = credit does not mean the entry is correct. And net salary is not the expense.",
  },
  {
    id: "profit",
    title: "Profit is not the bank balance",
    minutes: 7,
    topic: "income-statement",
    docs: ["income-statement"],
    idea: "The income statement is a film of a period. The balance sheet is one date. They answer different questions.",
    paragraphs: [
      "The [[income statement]] takes [[revenue]] minus [[expense]] over a stretch of time and ends in profit or loss. The [[operating result]] is the core activity: consultancy, wages, hosting, depreciation. The [[financial result]] is interest and similar items. Add them and you have the [[result before tax]]. Subtract tax and you have [[net profit]].",
      "Profit ends up in [[equity]]. It can stay as [[retained earnings]] or leave as a [[dividend]]. Until that profit is placed on the balance sheet, the two sides will not match.",
    ],
    remember: [
      "Use the long stack on the exam: operating, then financial, then result before tax, then tax, then net profit.",
      "Compare operating result when you want to know who runs the activity better. A heavier loan can make profit before tax worse without the operations being worse.",
      "A loan, a capital increase, or a customer paying an old invoice all raise the bank. None of them is new profit.",
    ],
    exampleTitle: "Same work, different loans",
    example: "Two firms both have an operating result of €20,000. Their interest costs are €8,000 and €1,000. The operations are a tie. The firm with the cheaper loan has the higher profit before tax.",
    trap: "More money in the bank is not a profit.",
  },
  {
    id: "accruals",
    title: "The year the work happens",
    minutes: 7,
    topic: "accruals",
    docs: ["accrual-principle"],
    idea: "Record the economics of this year, even when the cash moves in another year.",
    paragraphs: [
      "The [[accrual principle]] sits under the whole course. [[Revenue]] and [[expense]] belong to the period in which they are earned or incurred.",
      "The [[realisation principle]] says the item is realised when it is earned, not when cash moves. The [[matching principle]] puts the cost in the period it relates to. December's electricity is a December expense even if the invoice arrives in January. The [[prudence principle]] says: do not show the company as richer than it is. Recognise likely losses. Do not recognise revenue that is still a hope.",
    ],
    remember: [
      "A December invoice paid in February is December revenue, and a receivable until February.",
      "“We may record revenue only when the money arrives” is false.",
      "A bill that arrives on 31 December and is paid in January still increases this year's expenses, and it increases payables. The bank does not move yet.",
    ],
    exampleTitle: "The year-end combination",
    example: "A maintenance invoice of €4,800 arrives on 31 December and is paid in January. Depreciation of €10,000 is also recorded. Expenses of this year rise by 14,800. Trade payables rise by 4,800 only. Assets fall by 10,000 because of the depreciation. Stopping at “liabilities rise 4,800” misses the depreciation.",
    trap: "Cash and profit are different clocks.",
  },
  {
    id: "capex",
    title: "A laptop is not the same as rent",
    minutes: 8,
    topic: "capex-opex-depreciation",
    docs: ["capex-opex", "depreciation"],
    idea: "If it lasts more than a year, put it on the balance sheet and spread the cost. If it is used up this year, it is an expense now.",
    paragraphs: [
      "[[CAPEX]] is a purchase with a useful life over one year: a van, laptops, a shop screen. It is an [[asset]]. You do not expense the full price on day one. [[OPEX]] is used up within the year: advertising, rent, advice. It goes straight to the [[income statement]].",
      "[[Depreciation]] spreads that asset's cost over the years that use it. Straight line means cost divided by the number of years. Each year, the expense rises and the [[carrying amount]] of the asset falls. Cash does not move. You already paid, or you owe the supplier separately. Paying a loan instalment is a different event: bank down, loan down.",
    ],
    remember: [
      "Annual depreciation = cost / useful life.",
      "A €1,800 laptop over 3 years is €600 a year. Carrying amount: 1,800, then 1,200, then 600, then 0.",
      "A licence paid up front is split. Three months used by 31 December are an expense. The rest stays a [[prepaid expense]], which is still an asset.",
    ],
    exampleTitle: "€2,400 licence on 1 October",
    example: "Twelve months, paid at once. By 31 December, 3 months are used: expense €600. The other €1,800 is still an asset. Expensing the whole €2,400 in October makes this year look too expensive.",
    trap: "Depreciation is not a cash payment, and it is not revenue. One mock option says depreciation “generates a return”. That option is wrong.",
  },
  {
    id: "year-end",
    title: "Closing the year and the tax",
    minutes: 8,
    topic: "year-end-tax",
    docs: ["year-end-adjustments-and-tax", "notes"],
    idea: "Finish the year's missing items, then bridge from the accounting profit to the profit the tax rules actually tax.",
    paragraphs: [
      "At year-end you record what the books still miss. Extra [[depreciation]]: expense up, asset down, bank unchanged. A bill for this year paid next year: expense up, [[trade payable]] up, bank unchanged. A customer who will probably never pay is written down, because of prudence.",
      "Tax does not always use the accounting profit. [[Taxable profit]] = result before tax + [[disallowed expense|disallowed expenses]] − non-taxable items. [[Corporate income tax]] in the class examples is often 25% of that. Fines and the private part of a trip are the usual disallowed items.",
      "The [[notes]] say what the raw numbers cannot. A tangible asset of €100,000 might be buildings, cars or servers. The notes also hold the valuation rules. You look up total assets on the balance sheet, and profit on the income statement.",
    ],
    remember: [
      "Nothing is paid, so the bank does not move, unless the question says someone paid.",
      "Class bridge: accounting result €25,000 + disallowed €5,000 = taxable €30,000. Tax at 25% is €7,500.",
      "After tax, profit can be kept in equity, paid as a [[dividend]], or used to repay debt. A loss reduces equity.",
    ],
    exampleTitle: "The mock close, in one pass",
    example: "Start from profit before tax of €26,000. Extra depreciation €2,000 and an electricity bill of €800 bring it to €23,200. Add disallowed expenses of €1,000 and subtract non-taxable items of €400. Taxable profit is €23,800. Tax at 25% is €5,950. Equipment falls by €2,000. Payables rise by €800. The bank stays put.",
    trap: "Do not look for the bank balance on the income statement, or for this year's profit in a single asset line.",
  },
  {
    id: "reading",
    title: "How the numbers moved",
    minutes: 8,
    topic: "analysis",
    docs: ["horizontal-analysis", "horizontal-vertical-analysis", "fte"],
    idea: "Horizontal looks across years. Vertical looks inside one year. FTE counts work, not heads.",
    paragraphs: [
      "[[Horizontal analysis]] asks “did this line grow?”. Change = new − old. Percentage change = (new − old) / old × 100. A [[time index]] is different: new / base × 100, and the base year is 100. If the question says “index” or “2022 = 100”, multiply by 100.",
      "[[Vertical analysis]] ignores the size of the company. On the income statement, revenue is 100%. On the balance sheet, total assets are 100%. Horizontal answers “are we growing?”. Vertical answers “what is this year made of?”.",
      "[[FTE]] adds each person's fraction of a full-time job. Four-fifths is 0.8. Headcount is the number of people. The exam asks for both, and they are not the same number.",
    ],
    remember: [
      "Revenue 80,000 → 90,000 → 105,000. Change from 2022 to 2023 is +10,000. Index 2023 is 112.5. Index 2024 is 131.3.",
      "One slide writes 105,000 / 90,000 = 1.17. The worked table and the mock want the index form, 117 or 112.5. 1.17 and 117 are not the same answer.",
      "6 full-time, 3 at 4/5, 2 at half-time: 11 people, and 6 + 2.4 + 1 = 9.4 FTE.",
    ],
    exampleTitle: "Personnel eating a larger share",
    example: "Personnel is 50,000 / 80,000 = 62.5% of revenue, then 60,000 / 90,000 = 66.7%, then 72,000 / 105,000 = 68.6%. Profit in euros can rise while wages take a bigger slice. That is a vertical reading.",
    trap: "Do not answer with the headcount when the question says FTE. 4/5 is 0.8, not 1.25.",
  },
  {
    id: "ratios",
    title: "Can they pay, and who financed it",
    minutes: 9,
    topic: "ratios",
    docs: ["liquidity-ratios", "roe", "ebitda"],
    idea: "Liquidity is the next twelve months. Solvency is the financing. Profitability is the return. EBITDA is operating profit with depreciation put back.",
    paragraphs: [
      "[[Current ratio]] = current assets / current liabilities. [[Quick ratio]] removes inventories first. [[Cash ratio]] uses only cash. Above 1 on the current ratio usually means current assets cover the short-term debts. A consultancy often has no inventory, so current and quick are the same number.",
      "[[ROE]] = net profit / equity. [[Solvency]] = equity / total assets. [[Debt ratio]] = debts / total assets. [[Gearing]] = (financial debt − cash) / equity. The mock's ROE options were decimals: 11,000 / 90,000 = 0.12. That is the same fact as 12%. Read whether the question wants the decimal or the percent.",
      "[[EBIT]] is the operating result, depreciation already deducted. [[EBITDA]] adds depreciation and impairment back. Interest and tax are still out. EBITDA is not the bank balance. Receivables and inventory can still move the cash.",
    ],
    remember: [
      "Cash 850 + receivables 1,400 + inventories 1,800 = 4,050. Current liabilities 2,100. Current ratio 1.93. Quick ratio 1.07.",
      "Equity 60,000 of assets 100,000 is solvency 60%. Debts 40,000 is a debt ratio of 40%.",
      "Revenue 100,000, cash operating costs 70,000, depreciation 5,000. EBITDA 30,000. EBIT 25,000. Interest and tax come off after that.",
    ],
    exampleTitle: "Why quick is stricter",
    example: "Inventories may not sell in time. The quick ratio pretends they are not there. If you subtract zero inventory and get a different number from the current ratio, the arithmetic is wrong.",
    trap: "The mock asks what EBITDA “mainly” excludes, and the intended answer is depreciation and impairment. Calling EBITDA the cash in the bank is the slide's loose wording, not the definition.",
  },
  {
    id: "scrum",
    title: "A project, and Scrum",
    minutes: 7,
    topic: "scrum",
    docs: ["scrum"],
    idea: "A project ends, and it is unique. Scrum fits when the requirements will move and a usable slice is worth shipping.",
    paragraphs: [
      "Permanent work is not a project. Baking the same pizza every day, or keeping a data centre running, is operations. Rolling out a new IT system is a project: temporary and unique. SMART goals are specific, measurable, achievable, relevant, and time-related. Scope, time and cost move together. [[Scope creep]] is the work growing after you thought it was agreed.",
      "[[Scrum]] runs in a [[sprint]] of 1 to 4 weeks. The [[product backlog]] is the ordered list of stories. The [[Product Owner]] orders it. The [[sprint backlog]] is the slice for this sprint, and the product owner does not reorder it mid-sprint. The [[Scrum Master]] guards the process. The slides say this person is not the project manager and is not the product owner. The review inspects the working [[increment]] with stakeholders. The retrospective, after the review, inspects how the team worked.",
    ],
    remember: [
      "During the sprint the product owner does not reorder the sprint backlog.",
      "Scrum Master ≠ project manager ≠ product owner.",
      "Review = the product. Retrospective = the way of working.",
    ],
    exampleTitle: "The hospital app",
    example: "Doctors only know the real requirements after they see a first version, and patients should use part of the app early. The backlog can change after each review, and every sprint leaves something working. “No backlog”, “the product owner edits the sprint backlog mid-sprint”, and “the full scope is frozen” are the wrong reasons to choose Scrum.",
    trap: "Do not invent a Daily Scrum answer from general knowledge. The slides you can read stress planning, the review and the retrospective. Use your teacher's wording if they drilled the daily event in class.",
  },
  {
    id: "excel",
    title: "The Excel habits",
    minutes: 6,
    topic: "excel",
    docs: ["excel"],
    idea: "The photographed mock did not include Excel. Learn this if your paper still asks a data question, and for the assignment.",
    paragraphs: [
      "A formula starts with =. Multiplication is *. Use cell references, not typed numbers, so a change recalculates. Copying a formula shifts relative references: =B2*C2 becomes =B3*C3 one row down. $H$2 is locked. Copying it does not move the VAT rate.",
      "Percentage change is (new − old) / old. A bar or column compares categories. A line shows a trend over time. A scatter shows a relationship between two variables. A single exact value belongs in a table, not a chart. A pivot groups and calculates. It does not change the source data. Two tables join on a common key, such as a product id.",
    ],
    remember: [
      "A price from €849 to €899 is (899 − 849) / 849 ≈ 5.9%.",
      "A cut-off axis can make a small change look huge. Label the axes and the units.",
      "Filtering a pivot is not the same as deleting rows in the source.",
    ],
    exampleTitle: "The locked VAT cell",
    example: "Every price row multiplies by the rate in H2. If you write =B2*H2 and fill down, the second row looks for H3 and the rate disappears. =B2*$H$2 keeps every row on the same rate.",
    trap: "The chart does not change the truth of the table. A dishonest axis does.",
  },
];

export function lessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export function lessonForDoc(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.docs.includes(slug));
}

export function questionsForLesson(lesson: Lesson, limit = 3): Question[] {
  const wanted = new Set(lesson.docs.map((slug) => `/docs/${slug}`));
  return questions
    .filter((question) => question.theoryLink && wanted.has(question.theoryLink))
    .sort((a, b) => EASE[a.type] - EASE[b.type] || a.id.localeCompare(b.id))
    .slice(0, limit);
}
