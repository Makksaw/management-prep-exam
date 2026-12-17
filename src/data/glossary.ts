import type { Topic } from "../types";

export type GlossaryEntry = {
  term: string;
  definition: string;
  example: string;
  topic: Topic;
};

export const GLOSSARY: GlossaryEntry[] = [
  { term: "Asset", topic: "balance-sheet", definition: "Something the company owns or controls that has value: cash, equipment, a receivable, a building.", example: "A laptop bought for the team is an asset." },
  { term: "Liability", topic: "balance-sheet", definition: "An amount the company owes: a loan, a supplier invoice, tax that is not paid yet.", example: "Trade payables are invoices the company still has to pay." },
  { term: "Equity", topic: "balance-sheet", definition: "The owners' stake: money they put in, plus profits kept in the company, minus losses and dividends.", example: "Founders deposit 4,000. That 4,000 is equity." },
  { term: "Current asset", topic: "balance-sheet", definition: "An asset expected to become cash within a year: inventory, customer invoices, bank.", example: "An unpaid customer invoice is a current asset." },
  { term: "Non-current asset", topic: "balance-sheet", definition: "An asset the company expects to keep using for more than a year.", example: "Servers, office furniture, a multi-year software licence." },
  { term: "Trade receivable", topic: "balance-sheet", definition: "Money a customer still owes for goods or services already delivered.", example: "You invoice 3,500 today and the customer pays next month." },
  { term: "Trade payable", topic: "balance-sheet", definition: "Money the company still owes a supplier.", example: "A hosting invoice from last month that is still open." },
  { term: "Balance sheet", topic: "balance-sheet", definition: "A snapshot, on one date, of assets and of how they were financed (liabilities + equity).", example: "What does ByteWise own on 31 December, and who financed it?" },
  { term: "Income statement", topic: "income-statement", definition: "A film of a period: revenue minus expenses, ending in profit or loss.", example: "Consultancy fees earned this year, minus wages and hosting." },
  { term: "Revenue", topic: "income-statement", definition: "What the company earned from its activity. It is recorded when earned, not only when cash arrives.", example: "A December invoice is December revenue even if it is paid in February." },
  { term: "Expense", topic: "income-statement", definition: "A cost of the period. It is recorded when incurred, not only when it is paid.", example: "December electricity billed in January is still a December expense." },
  { term: "Accrual principle", topic: "accruals", definition: "Revenues and expenses belong to the period in which they are earned or incurred, not the period in which cash moves.", example: "Work done in December is December revenue." },
  { term: "Realisation principle", topic: "accruals", definition: "A revenue or expense is realised when it is earned or incurred, not when it is paid or received.", example: "The service is delivered in December, so the revenue is realised in December." },
  { term: "Matching principle", topic: "accruals", definition: "Expenses are placed in the same period as the revenues or the time they relate to.", example: "A 12-month licence is spread over the months it covers." },
  { term: "Prudence principle", topic: "year-end-tax", definition: "Do not present the company as richer than it is. Recognise likely losses. Recognise revenue only when it is reasonably certain.", example: "A customer who will probably never pay is written down." },
  { term: "CAPEX", topic: "capex-opex-depreciation", definition: "Capital expenditure: a purchase with a useful life over one year. It goes on the balance sheet and is depreciated.", example: "A delivery van, or laptops for the staff." },
  { term: "OPEX", topic: "capex-opex-depreciation", definition: "Operating expenditure: a cost used up within the year. It goes on the income statement.", example: "An advertising campaign, rent, cartridges used up in two months." },
  { term: "Depreciation", topic: "capex-opex-depreciation", definition: "Spreading the cost of a long-lived asset over the years that use it. It is an expense, and it is not a cash payment.", example: "1,800 / 3 years = 600 expense each year." },
  { term: "Impairment", topic: "capex-opex-depreciation", definition: "An extra write-down when an asset is worth less than its carrying amount. Prudence requires it.", example: "A server that can no longer be used is impaired." },
  { term: "Carrying amount", topic: "capex-opex-depreciation", definition: "The amount an asset is shown at: cost minus depreciation so far.", example: "12,000 − 3,000 = 9,000 after one year of a four-year life." },
  { term: "Prepaid expense", topic: "capex-opex-depreciation", definition: "A payment for a future period. The unused part stays an asset (a deferred charge). The used part is an expense.", example: "Three months of a yearly licence are an expense. Nine months stay an asset." },
  { term: "EBIT", topic: "ebitda", definition: "Earnings before interest and tax. In this course it is the operating result, including depreciation.", example: "Revenue − cash operating costs − depreciation." },
  { term: "EBITDA", topic: "ebitda", definition: "EBIT plus depreciation and amortisation (and impairment). Interest and tax are also still excluded.", example: "EBIT 25,000 + depreciation 5,000 = EBITDA 30,000." },
  { term: "Gross profit", topic: "income-statement", definition: "Revenue minus the cost of the goods that were sold.", example: "A shop: sales minus the purchase cost of the shoes it sold." },
  { term: "Operating result", topic: "income-statement", definition: "Profit or loss from the core activity, before financing and tax.", example: "Two consultancies can have the same operating result and different interest costs." },
  { term: "Financial result", topic: "income-statement", definition: "Financial income minus financial expenses, such as interest.", example: "A bigger loan can worsen the financial result without changing operations." },
  { term: "Result before tax", topic: "year-end-tax", definition: "Operating result plus the financial result. This is the start of the tax bridge.", example: "Operating 25,200 + financial income 500 − interest 2,500 = 23,200." },
  { term: "Net profit", topic: "income-statement", definition: "Result before tax minus corporate income tax. It increases equity if it is kept.", example: "Profit can be retained or paid out as a dividend." },
  { term: "Taxable profit", topic: "year-end-tax", definition: "The profit the tax rules use. It starts from the accounting result and then adds disallowed expenses and subtracts non-taxable items.", example: "20,000 accounting profit + 10,000 of fines and private costs = 30,000 taxable." },
  { term: "Disallowed expense", topic: "year-end-tax", definition: "A cost in the accounts that tax does not accept, or not in full. It is added back.", example: "Fines, or the private part of a trip." },
  { term: "Corporate income tax", topic: "year-end-tax", definition: "Tax on the taxable profit of a company. In the class examples the rate is often 25%.", example: "25% × 23,800 = 5,950." },
  { term: "Horizontal analysis", topic: "analysis", definition: "Comparing a figure across years: the euro change, the percentage change, or a time index.", example: "Revenue 80,000 to 105,000 is +25,000 and an index of 131.3." },
  { term: "Vertical analysis", topic: "analysis", definition: "Each line as a percentage of a total inside one year. Income statement lines over revenue. Balance sheet lines over total assets.", example: "Personnel is 62.5% of revenue one year and 68.6% the next." },
  { term: "Time index", topic: "analysis", definition: "New value divided by the base-year value, times 100. The base year is 100.", example: "31,536 / 24,578 × 100 ≈ 128." },
  { term: "FTE", topic: "analysis", definition: "Full-time equivalent. Each person counts as the fraction of a full-time job they work.", example: "One full-time person and one half-time person are 1.5 FTE, and 2 people." },
  { term: "Current ratio", topic: "ratios", definition: "Current assets divided by current liabilities. Above 1 is usually read as a positive sign.", example: "4,050 / 2,100 = 1.93." },
  { term: "Quick ratio", topic: "ratios", definition: "Like the current ratio, but inventories are removed first.", example: "(4,050 − 1,800) / 2,100 = 1.07." },
  { term: "Cash ratio", topic: "ratios", definition: "Cash and cash equivalents divided by current liabilities. The strictest of the three liquidity ratios.", example: "13,000 / 15,000 = 0.87. Cash alone does not cover the short-term debts." },
  { term: "ROE", topic: "ratios", definition: "Return on equity: net profit divided by equity.", example: "11,000 / 90,000 = 0.12." },
  { term: "ROA", topic: "ratios", definition: "Return on assets: net profit divided by total assets.", example: "How much profit the company makes on everything it uses." },
  { term: "Solvency", topic: "ratios", definition: "Equity divided by total assets. It shows how much of the financing comes from the owners rather than from debt.", example: "60,000 / 100,000 = 60%." },
  { term: "Debt ratio", topic: "ratios", definition: "Total debts divided by total assets. Lower means less debt.", example: "40,000 / 100,000 = 40%." },
  { term: "Gearing", topic: "ratios", definition: "Net financial debt divided by equity. Net financial debt is interest-bearing debt minus cash.", example: "(30,000 − 13,000) / 60,000 = 28.3%." },
  { term: "Scrum", topic: "scrum", definition: "An agile way of running a project in short sprints, with a working increment at the end of each one.", example: "A hospital appointment app, where the needs become clear only after a first version." },
  { term: "Product Owner", topic: "scrum", definition: "The person who orders the product backlog and decides the priority of user stories. Not the same person as the Scrum Master.", example: "The product owner says which stories matter most to the customer." },
  { term: "Scrum Master", topic: "scrum", definition: "The person who looks after the Scrum process. The slides say this is not the project manager, and not the product owner.", example: "The Scrum Master helps the team follow the sprint rules." },
  { term: "Sprint", topic: "scrum", definition: "A fixed short cycle, 1 to 4 weeks, in which the team finishes a chosen slice of the backlog.", example: "During the sprint the product owner does not reorder that sprint's backlog." },
  { term: "Product backlog", topic: "scrum", definition: "The ordered list of user stories for the whole product. It can change after a sprint review.", example: "Doctors see a first version and new stories are added." },
  { term: "Sprint backlog", topic: "scrum", definition: "The stories the team committed to for the current sprint.", example: "Chosen at the start of the sprint and then left stable." },
  { term: "Increment", topic: "scrum", definition: "The working piece of product finished in the sprint. Stakeholders inspect it in the sprint review.", example: "Patients can already book one type of appointment." },
  { term: "Financial accounting", topic: "governance", definition: "Recording and reporting transactions under fixed rules, mainly for people outside the company: the balance sheet, income statement, and related reports.", example: "Annual accounts filed so a bank or the tax office can read them." },
  { term: "Management accounting", topic: "governance", definition: "Internal figures for decisions: budgets, costs, forecasts. Optional, flexible, and aimed at the future. Covered more deeply in The Company 2.", example: "Should we buy servers or rent cloud next year?" },
  { term: "Journal", topic: "accounting-flow", definition: "The chronological record of transactions: date, description, accounts, debit, credit, and a document.", example: "1 March: debit equipment 1,300, credit bank 1,300." },
  { term: "Debit", topic: "accounting-flow", definition: "The left side of a T-account. An asset or an expense increases with a debit.", example: "Bank increases: debit the bank." },
  { term: "Credit", topic: "accounting-flow", definition: "The right side of a T-account. A liability, equity, or revenue increases with a credit.", example: "A new loan increases: credit the loan." },
  { term: "Trial balance", topic: "accounting-flow", definition: "A list of the total debits and total credits of each account. The two grand totals must match. That check does not prove every entry is on the right account.", example: "Debit 612,640.73 = credit 612,640.73, and a wrong account is still possible." },
  { term: "Annual accounts", topic: "notes", definition: "The official year-end package: balance sheet, income statement, notes, and for larger companies a social balance sheet. Belgian companies file them with the National Bank of Belgium.", example: "You look up total assets in the balance sheet, not in the income statement." },
  { term: "Notes", topic: "notes", definition: "The explanations that the raw figures do not give: valuation rules, breakdowns, depreciation, due dates, related parties.", example: "A tangible asset of 100,000 might be buildings, cars, or servers. The notes say which." },
  { term: "Stakeholder", topic: "company", definition: "A person or group with an interest in the company: owners, staff, customers, banks, suppliers, government.", example: "A supplier wants to know if invoices will be paid." },
  { term: "Board of directors", topic: "governance", definition: "The body that sets strategy and oversees management. Shareholders appoint it. It appoints the CEO and the rest of the management team.", example: "Approving company policy is a board task. Hiring one developer is not." },
  { term: "Dividend", topic: "year-end-tax", definition: "Profit paid out to shareholders. Paying it reduces equity.", example: "The alternative is to keep the profit as retained earnings." },
  { term: "Retained earnings", topic: "balance-sheet", definition: "Profits kept in the company instead of paid out. They are part of equity.", example: "A profit of 8,900 is added to equity so the balance sheet balances." },
  { term: "Transaction", topic: "accounting-flow", definition: "An economic event with a financial effect that is recorded. Cash does not have to move today.", example: "Receiving a laptop and its invoice is a transaction, even if you pay next month." },
  { term: "Mission", topic: "company", definition: "Why the organisation exists now: what it does, and for whom.", example: "A mission answers “why do we exist?”" },
  { term: "Vision", topic: "company", definition: "The long-term picture of where the organisation wants to go.", example: "A vision answers “where do we want to go?”" },
  { term: "Strategy", topic: "company", definition: "The choices that should take the organisation from the mission toward the vision: markets, offer, and how it is different.", example: "A strategy answers “how will we do that?”" },
  { term: "Limited liability", topic: "company", definition: "The owners are not personally responsible for the company's debts, beyond what they invested. This is the idea of a BV or NV on the slides.", example: "A sole proprietor, by contrast, is personally liable." },
  { term: "User story", topic: "scrum", definition: "A backlog item written as value for a user. Stories are estimated in points. Tasks under a story are in hours.", example: "“As a patient I can book a blood test” is a story. “Add the date picker” is a task." },
  { term: "Scope creep", topic: "scrum", definition: "The work quietly growing beyond what was agreed, which pushes time and cost.", example: "“While you are here, can you also add payments, chat, and a portal?”" },
];

export function termSlug(term: string): string {
  return term
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function findTerm(label: string): GlossaryEntry | undefined {
  const wanted = label.trim().toLowerCase();
  return GLOSSARY.find((entry) => entry.term.toLowerCase() === wanted);
}
