import type { Topic } from "../types";

export type DocBlock =
  | { kind: "h2"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "formula"; name: string; expr: string; note?: string }
  | { kind: "example"; title: string; body: string }
  | { kind: "trap"; text: string };

export type DocPage = {
  slug: string;
  title: string;
  topic: Topic;
  summary: string;
  blocks: DocBlock[];
};

export const DOC_GROUPS: { label: string; slugs: string[] }[] = [
  { label: "The company", slugs: ["company", "governance", "financial-vs-management-accounting"] },
  {
    label: "The statements",
    slugs: [
      "balance-sheet",
      "balance-sheet-events",
      "accounting-flow",
      "income-statement",
      "accrual-principle",
      "personnel",
    ],
  },
  {
    label: "Year-end",
    slugs: ["capex-opex", "depreciation", "year-end-adjustments-and-tax", "notes"],
  },
  {
    label: "Reading the figures",
    slugs: ["horizontal-analysis", "horizontal-vertical-analysis", "fte", "liquidity-ratios", "roe", "ebitda"],
  },
  { label: "Projects and Excel", slugs: ["scrum", "excel"] },
];

export const DOC_PAGES: DocPage[] = [
  {
    slug: "company",
    title: "What a company is",
    topic: "company",
    summary: "A company exists to create value. The exam cares about legal form, liability, and mission versus vision versus strategy.",
    blocks: [
      { kind: "p", text: "A company is an organised group of people and resources that provides goods or services. Profit is the usual goal, but a non-profit or a public service is still an organisation with stakeholders." },
      { kind: "h2", text: "People, and the legal wrapper" },
      { kind: "ul", items: [
        "A natural person is a human being. A freelancer in a sole proprietorship acts as a natural person and is personally liable for the debts.",
        "A legal entity, such as a BV, an NV or a VZW, can own assets, sign contracts and be sued in its own name.",
        "[[Limited liability]] means the owners do not automatically pay the company's debts with their private money. The slides attach that idea to a BV or an NV.",
      ] },
      { kind: "p", text: "The company-types slide also prints an equity figure of €61,500 for an NV, and “sufficient funds” rather than a fixed minimum for a BV. Learn the contrast. Confirm the exact legal number with your teacher if you are asked to memorise it." },
      { kind: "h2", text: "Mission, vision, strategy" },
      { kind: "ul", items: [
        "[[Mission]]: why do we exist, now?",
        "[[Vision]]: where do we want to go?",
        "[[Strategy]]: which markets, which offer, and how are we different?",
      ] },
      { kind: "example", title: "Stakeholders", body: "A [[stakeholder]] has something at stake. Owners want a return. Staff want wages. Customers want the product to keep existing. Banks and suppliers want to be paid. The government wants tax and a fair set of accounts." },
    ],
  },
  {
    slug: "governance",
    title: "Corporate governance",
    topic: "governance",
    summary: "Who appoints whom, and which decisions sit with the board rather than with day-to-day management.",
    blocks: [
      { kind: "p", text: "Governance is the set of rules for how a company is directed and supervised. The course chain is short: shareholders own the shares, they appoint the [[board of directors]] at the general meeting, and the board appoints the management team that runs the company every day." },
      { kind: "h2", text: "What the board does" },
      { kind: "ul", items: [
        "Approves company policy and the strategic direction.",
        "Appoints the CEO and the other C-level roles, and oversees them.",
        "Is expected to weigh the company's lasting interests, not only this quarter.",
      ] },
      { kind: "trap", text: "Recruiting one employee, or steering the team day to day, is management work. The mock marks those as wrong answers for a board question." },
      { kind: "h2", text: "Names you should recognise" },
      { kind: "ul", items: [
        "CEO: overall direction. CFO: money and reporting. CTO: technology choices. CIO: information and IT operations. COO: operations. CISO: security.",
        "You do not need their biographies. You need to know they are management, appointed under the board, not a replacement for the board.",
      ] },
      { kind: "p", text: "The slides also mention ESG reporting (environment, social matters, governance) and the Belgian Corporate Governance Code. Know that the board's lens is wider than shareholders alone. The photographed mock did not calculate an ESG score." },
    ],
  },
  {
    slug: "financial-vs-management-accounting",
    title: "Financial and management accounting",
    topic: "governance",
    summary: "Financial accounting reports the past to outsiders, under fixed rules. Management accounting helps insiders decide about the future.",
    blocks: [
      { kind: "p", text: "[[Financial accounting]] records transactions and turns them into standard reports: the [[balance sheet]], the [[income statement]], and a cash flow statement. The rules are fixed (Belgian accounting law or IFRS). The readers are often outside the company." },
      { kind: "formula", name: "The split to memorise", expr: "Financial: mandatory, fixed rules, external, past. Management: optional, flexible, internal, future.", note: "This table is printed almost in those words on the financial-literacy slides." },
      { kind: "p", text: "[[Management accounting]] is the internal work: budgets, costing, break-even, make-or-buy. The Company 1 exam introduces it so you can tell it apart. The deeper techniques sit in The Company 2." },
      { kind: "example", title: "Two questions, two kinds of accounting", body: "“What were total assets on 31 December?” is financial accounting. You open the balance sheet in the annual accounts. “Will it be cheaper next year to buy servers or rent cloud?” is management accounting. The annual accounts do not contain next year's decision." },
      { kind: "trap", text: "A CRM that syncs invoices with the accounting records supports legal reporting. It is not, by itself, a strategy tool or a project budget. That is the point of the mock question on financial accounting." },
      { kind: "h2", text: "Annual accounts" },
      { kind: "ul", items: [
        "Belgian companies file [[annual accounts]] with the National Bank of Belgium.",
        "The package includes the balance sheet (one date), the income statement (a period), the [[notes]], and for many companies a social balance sheet with staff figures.",
        "A transaction does not need a cash payment today. Receiving an invoice is enough.",
      ] },
    ],
  },
  {
    slug: "balance-sheet",
    title: "The balance sheet",
    topic: "balance-sheet",
    summary: "A photograph of one date: what the company has, and who financed it.",
    blocks: [
      { kind: "p", text: "The [[balance sheet]] answers two questions at the same time. The left side, assets, is what the funds were used for. The right side, liabilities plus [[equity]], is where the funds came from." },
      { kind: "formula", name: "The equation", expr: "Assets = Liabilities + Equity" },
      { kind: "example", title: "ByteWise on day one", body: "Founders deposit €4,000 and the bank lends €30,000. The bank account is €34,000. ByteWise then buys an office for €30,000 cash. The bank falls to €4,000 and an office of €30,000 appears. Totals stay €34,000. The company did not become €30,000 poorer. Cash became a building." },
      { kind: "h2", text: "How the lines are ordered" },
      { kind: "ul", items: [
        "Assets are ordered by increasing liquidity: the slowest to become cash first (buildings, equipment), cash last.",
        "Liabilities are ordered by increasing maturity: long-term debt before debts due within a year.",
        "[[Non-current asset]]: kept for more than a year. [[Current asset]]: expected to become cash within a year.",
        "Equity is not a debt. It is the owners' claim: contributions plus profits kept in the company.",
      ] },
      { kind: "trap", text: "Equal totals do not prove the sheet is right. A loan posted in the wrong group can still add up. The class exercise asks you to find classification errors on a sheet that already balances." },
      { kind: "p", text: "Three sources of finance on the slides: owners' contributions, debts such as bank loans, and [[retained earnings]]." },
    ],
  },
  {
    slug: "balance-sheet-events",
    title: "Events on the balance sheet",
    topic: "balance-sheet",
    summary: "Each event moves at least two lines. Some events never reach the income statement. An order is not an event yet.",
    blocks: [
      { kind: "p", text: "A [[transaction]] changes at least two accounts, and the equation still holds. Learn the patterns the mock repeats, instead of memorising one company's numbers." },
      { kind: "h2", text: "Patterns that show up on the paper" },
      { kind: "ul", items: [
        "Buy an asset for cash: that asset up, bank down, total unchanged.",
        "Customer pays an old invoice: bank up, [[trade receivable]] down, total unchanged. No new [[revenue]].",
        "Pay an old supplier invoice: bank down, [[trade payable]] down. The [[expense]] was recorded when the cost was incurred, not again today.",
        "Invoice work done this month, customer pays later: revenue up, receivables up. The profit rises now.",
        "Interest taken from the bank: interest expense up, bank down, profit down.",
        "An order, with delivery and invoice next month: record nothing.",
      ] },
      { kind: "example", title: "The ByteWise printer", body: "Equipment 16,000, receivables 8,000, bank 6,000, payables 6,000. Buy a printer for 900 cash, collect 2,500 from a customer, and order a laptop of 1,400 for next month. Equipment becomes 16,900. Receivables become 5,500. Bank becomes 7,600. Payables stay 6,000. The total stays 38,000." },
      { kind: "trap", text: "Students expense the order, or they book revenue a second time when the cash arrives. If the work was already invoiced, the cash is only a swap of receivable for bank." },
    ],
  },
  {
    slug: "accounting-flow",
    title: "From transaction to balance sheet",
    topic: "accounting-flow",
    summary: "Journal, then ledger, then the snapshot. Debit and credit are directions, not “good” and “bad”.",
    blocks: [
      { kind: "p", text: "You cannot redraw the whole balance sheet after every sale. The flow is: transaction, [[journal]], general ledger, then the statements." },
      { kind: "ul", items: [
        "The journal is chronological. Each entry has a date, a description, at least two accounts, a debit and a credit, and a document.",
        "The ledger sorts the same amounts by account. Each account is a T: debit on the left, credit on the right.",
        "The balance sheet is a snapshot built from the closing balances of the balance-sheet accounts. The income statement uses the revenue and expense accounts.",
      ] },
      { kind: "formula", name: "Which side increases?", expr: "Assets and expenses increase with a debit. Liabilities, equity and revenue increase with a credit." },
      { kind: "example", title: "Laptop for €1,300, paid at once", body: "Equipment (asset) increases: debit 1,300. Bank (asset) decreases: credit 1,300. Debits equal credits. The income statement is not involved, because this is an asset, not an expense of the full price." },
      { kind: "h2", text: "Trial balance" },
      { kind: "p", text: "A [[trial balance]] lists total debits and total credits per account. A balance list shows the remaining debit or credit balance. The grand totals must match. The gap between balance-sheet accounts should agree with the gap between revenues and expenses. That gap is a preliminary result." },
      { kind: "trap", text: "Debit = credit does not mean the entry is on the right accounts. You can balance the books and still have posted a van as rent." },
    ],
  },
  {
    slug: "income-statement",
    title: "The income statement",
    topic: "income-statement",
    summary: "A film of a period. Profit is revenue minus expenses. The bank balance is a different story.",
    blocks: [
      { kind: "p", text: "The [[income statement]] shows the [[revenue]] and the [[expense]] of a period, and the profit or loss that falls out. The balance sheet is one date. This statement is the stretch of time between two dates." },
      { kind: "formula", name: "The stack used in class", expr: "Operating result + financial result = result before tax. Result before tax − tax = net profit.", note: "One slide jumps from EBIT to “interest and taxes” in a single step. The mock and the other slides keep profit before tax separate. Use the longer stack on the exam." },
      { kind: "ul", items: [
        "Operating: consultancy, hosting, wages, marketing, depreciation. The core activity.",
        "Financial: interest paid, interest received, income from investments. This depends on how the company is financed.",
        "Compare operating result when you want to know who runs the activity better. A heavier loan can make profit before tax worse without the operations being worse.",
      ] },
      { kind: "example", title: "Same operations, different loans", body: "ByteWise and CodeCore both have an operating result of €20,000. Their financial results are −€8,000 and −€1,000. Operating performance is a tie. CodeCore's profit before tax is higher because its financing is cheaper." },
      { kind: "p", text: "Profit ends up in [[equity]]. It can stay as [[retained earnings]] or leave as a [[dividend]]. Until that result is placed on the balance sheet, the two sides will not match. The class example has a gap of €8,900 that disappears once the profit is added to equity." },
      { kind: "trap", text: "More money in the bank is not a profit. A loan, a capital increase, or a customer paying an old invoice all raise the bank without being new profit." },
    ],
  },
  {
    slug: "accrual-principle",
    title: "Accrual, matching, realisation",
    topic: "accruals",
    summary: "Record the economics of this year, even when the cash moves in another year.",
    blocks: [
      { kind: "p", text: "The [[accrual principle]] is the rule under the whole course. [[Revenue]] and [[expense]] belong to the period in which they are earned or incurred." },
      { kind: "ul", items: [
        "[[Realisation principle]]: the item is realised when it is earned or incurred, not when cash moves.",
        "[[Matching principle]]: put the cost in the period it relates to. December's electricity belongs to December even if the invoice arrives in January.",
        "[[Prudence principle]]: do not show the company as richer than it is. Recognise likely losses. Do not recognise revenue that is still a hope.",
      ] },
      { kind: "example", title: "The mock combination", body: "A maintenance invoice of €4,800 arrives on 31 December and is paid in January. Depreciation of €10,000 is also recorded. Expenses of this year rise by 14,800. Trade payables rise by 4,800 only. Assets fall by 10,000 because of the depreciation. The option that stops after “liabilities rise 4,800” is incomplete." },
      { kind: "trap", text: "“We may record the revenue only when the money arrives” is false. December's invoice is December's revenue, and a receivable until February." },
    ],
  },
  {
    slug: "personnel",
    title: "Salaries and what the employer pays",
    topic: "accounting-flow",
    summary: "Gross, net, and the employer's real cost are three different numbers.",
    blocks: [
      { kind: "p", text: "The gross salary you negotiate is not the amount that lands in your account, and it is not the full cost to the company." },
      { kind: "formula", name: "The payslip path", expr: "Gross − employee social contribution = taxable. Taxable − withholding tax = net. Employer cost = gross + employer social contribution." },
      { kind: "example", title: "The class payslip", body: "Gross €3,000. Employee contribution at 13.07% is €392.10. Taxable pay is €2,607.90. Withholding tax of €650 leaves net pay of €1,957.90. The employer contribution at 25% is €750. The total cost to the employer is €3,750." },
      { kind: "trap", text: "If a question asks for the expense, it wants the employer cost, not the net salary. The slides also mention a different calculation base for manual workers. The worked payslip uses the 13.07% and 25% rates above." },
      { kind: "p", text: "Headcount is a different subject. How many people, and how many [[FTE]], are both fair exam questions. They are not the same number. See the FTE page." },
    ],
  },
  {
    slug: "capex-opex",
    title: "CAPEX and OPEX",
    topic: "capex-opex-depreciation",
    summary: "Useful life over a year: balance sheet. Used up within the year: income statement.",
    blocks: [
      { kind: "p", text: "The slides sort purchases into merchandise, services and miscellaneous goods, and investment assets." },
      { kind: "ul", items: [
        "Merchandise and raw materials are bought to be sold or used in the product. They become an expense (or inventory first).",
        "Services and miscellaneous goods support the business: advertising, rent, advice. They are expenses. This is [[OPEX]].",
        "An investment asset has a useful life over one year: a van, laptops, a shop screen. It is [[CAPEX]]. It goes on the balance sheet. No expense account is used for the full price on day one.",
      ] },
      { kind: "example", title: "A licence that straddles the year-end", body: "Pay €2,400 on 1 October for 12 months. By 31 December, 3 months have been used. Expense this year: €600. The other €1,800 is a [[prepaid expense]], still an asset. Expensing the whole €2,400 in October overstates this year's costs." },
      { kind: "trap", text: "The photographed CAPEX question has options whose arrows and timing are messy (a licence split of 2,400 / 7,200 that the text does not explain). Learn the rule above. Ask the teacher before you memorise option 4 of that question." },
    ],
  },
  {
    slug: "depreciation",
    title: "Depreciation",
    topic: "capex-opex-depreciation",
    summary: "Spread the cost of a long-lived asset. Do not confuse it with paying the supplier or repaying the loan.",
    blocks: [
      { kind: "p", text: "[[Depreciation]] exists because a laptop is not “used up” on the day you buy it. Each year of use should carry its share of the cost." },
      { kind: "formula", name: "Straight line", expr: "Annual depreciation = cost / useful life. Carrying amount = cost − accumulated depreciation." },
      { kind: "example", title: "Two class examples", body: "A laptop of €1,800 over 3 years: €600 a year. Carrying amount: 1,800, then 1,200, then 600, then 0. A printer of €12,000 over 4 years: €3,000 a year. Carrying amount: 12,000, 9,000, 6,000, 3,000, 0." },
      { kind: "ul", items: [
        "The yearly amount is an [[expense]]. Profit falls.",
        "The [[carrying amount]] of the asset falls by the same amount.",
        "Cash does not move because of the depreciation entry. The supplier was paid at purchase, or is paid through a separate debt.",
        "Paying an instalment on the loan is a different event: bank down, loan down. It is not depreciation.",
      ] },
      { kind: "trap", text: "Depreciation is not revenue, and it does not “generate a return”. One mock option says that. It is wrong." },
    ],
  },
  {
    slug: "year-end-adjustments-and-tax",
    title: "Year-end adjustments and tax",
    topic: "year-end-tax",
    summary: "Finish the year, then bridge from accounting profit to the tax the company actually pays.",
    blocks: [
      { kind: "p", text: "A correct trial balance is not the end. At year-end the company checks whether each balance is still a fair value, then computes tax, then decides what to do with the profit." },
      { kind: "h2", text: "Adjustments you are expected to process" },
      { kind: "ul", items: [
        "Extra [[depreciation]]: expense up, asset down, profit down. The bank does not move.",
        "A bill for this year that will be paid next year: expense up, [[trade payable]] up. The bank does not move yet.",
        "A receivable that will probably not be collected: prudence says you reduce it.",
        "Inventory that is obsolete is written down. The slides say you take the lower of cost and market when that rule applies.",
      ] },
      { kind: "formula", name: "Tax bridge", expr: "Taxable profit = result before tax + disallowed expenses − non-taxable components. Tax = rate × taxable profit." },
      { kind: "example", title: "ByteWise on the slides", body: "Accounting result €25,000. Disallowed expenses €5,000. Non-taxable components €0. Taxable profit €30,000. At 25%, tax is €7,500. In the Floris example, private travel and fines are the disallowed items that lift a €20,000 accounting profit to a €30,000 tax base." },
      { kind: "example", title: "The mock year-end", body: "Start from profit before tax of €26,000. Extra depreciation €2,000 and an electricity accrual of €800 bring the result before tax to €23,200. Add disallowed expenses of €1,000 and subtract non-taxable components of €400. Taxable profit is €23,800. Tax at 25% is €5,950. Equipment falls by €2,000. Payables rise by €800. The bank is unchanged, because nothing was paid." },
      { kind: "p", text: "After tax, profit can be kept in equity, paid as a [[dividend]] (equity falls), reinvested, or used to repay debt. A loss reduces equity. Companies often mix these." },
    ],
  },
  {
    slug: "notes",
    title: "Notes to the accounts",
    topic: "notes",
    summary: "The figures are not the whole story. The notes say how the numbers were built.",
    blocks: [
      { kind: "p", text: "The [[notes]] explain the raw statements. A tangible asset of €100,000 might be buildings, cars or servers. The notes also hold valuation rules, depreciation, when debts fall due, related parties, directors' accounts, and important events after the balance-sheet date." },
      { kind: "p", text: "They are legally required. Belgian GAAP uses fixed schedules and is built for national filing. IFRS, used by listed groups, is more flexible and much more detailed. The job of the notes is the same in both: context." },
      { kind: "trap", text: "Do not look for the bank balance in the income statement, and do not look for this year's profit in a single asset line. Total assets are on the balance sheet. Profit is on the income statement, and then inside equity." },
    ],
  },
  {
    slug: "horizontal-analysis",
    title: "Horizontal analysis",
    topic: "analysis",
    summary: "How a line moves from year to year: euros, a percentage, or an index with the base year at 100.",
    blocks: [
      { kind: "p", text: "[[Horizontal analysis]] looks across time. The course uses two forms: the absolute change, and a [[time index]]." },
      { kind: "formula", name: "Change and index", expr: "Change = new − old. Percentage change = (new − old) / old × 100. Time index = new / base × 100." },
      { kind: "example", title: "The ByteWise table you should be able to rebuild", body: "Revenue 80,000 → 90,000 → 105,000. Change 2022 to 2023 is +10,000. Index 2023 is 112.5. Index 2024 is 131.3. IT infrastructure 5,000 → 6,000 → 5,000: the change from 2022 to 2024 is 0, and the 2024 index is 100.0. Net profit 8,000 → 10,000 → 12,000: indexes 125.0 and 150.0." },
      { kind: "example", title: "Tesla indexes from the mock, whole numbers", body: "Revenue 2019 to 2020: 31,536 / 24,578 × 100 = 128. Operating expenses 2020 to 2021: 7,083 / 4,679 × 100 = 151. Gross profit 2018 to 2019: 4,069 / 2,588 × 100 = 157. Earnings per share 2020 to 2021: 5.50 / 0.99 × 100 = 556." },
      { kind: "trap", text: "One early slide writes 105,000 / 90,000 = 1.17 and calls that a 17% increase. The worked table, and the mock, use the index form: 117, or 112.5, with the base year equal to 100. If the question says “index” or “2022 = 100”, multiply by 100. 1.17 and 117 are not the same answer." },
      { kind: "p", text: "Interpretation stays modest. If marketing rises 50% and revenue rises 2%, efficiency fell in relative terms. You have not proved that marketing caused anything. If inventories rise and receivables fall, stock is building and customers are paying faster. You have not proved a liquidity crisis from those two signs alone." },
      { kind: "p", text: "A statutory account is one legal entity. A group needs the consolidated accounts. The Colruyt slide shows the two can even move in different directions. Do not mix them." },
    ],
  },
  {
    slug: "horizontal-vertical-analysis",
    title: "Vertical analysis",
    topic: "analysis",
    summary: "Inside one year, every line as a share of revenue or of total assets.",
    blocks: [
      { kind: "p", text: "[[Vertical analysis]] ignores the size of the company. On the income statement, revenue is 100%. On the balance sheet, total assets (and total liabilities plus equity) are 100%." },
      { kind: "formula", name: "The percentages", expr: "Income statement: item / revenue × 100. Balance sheet: item / total assets × 100." },
      { kind: "example", title: "ByteWise personnel", body: "Personnel is 50,000 / 80,000 = 62.5% of revenue in 2022, 60,000 / 90,000 = 66.7% in 2023, and 72,000 / 105,000 = 68.6% in 2024. Wages are eating a larger share even while profit in euros rises. Net profit stays near 10 to 11% of revenue in that example." },
      { kind: "example", title: "A small balance sheet", body: "Fixed assets 40,000 are 40% of a 100,000 total. Equity of 60,000 is 60%. Long-term debt 30%. Short-term debt 10%. You can compare that shape with a company ten times larger." },
      { kind: "p", text: "Horizontal answers “are we growing?”. Vertical answers “what is this year made of?”. The mock's ByteWise grid asks for both, often in the same table. Watch the rounding instruction: the paper asked for 1 decimal, with a comma as the thousands separator and a point as the decimal mark." },
    ],
  },
  {
    slug: "fte",
    title: "FTE",
    topic: "analysis",
    summary: "Full-time equivalent counts work, not heads. The social balance sheet uses it.",
    blocks: [
      { kind: "formula", name: "FTE", expr: "Add each person's fraction of a full-time job." },
      { kind: "example", title: "The mock", body: "Alice full-time, Bob 4/5, Carla 1/2, David 1/5. FTE = 1 + 0.8 + 0.5 + 0.2 = 2.5. There are 4 people." },
      { kind: "example", title: "The slide marked as a possible exam question", body: "6 full-time, 3 at 4/5, 2 at half-time. People = 11. FTE = 6 + 2.4 + 1 = 9.4." },
      { kind: "trap", text: "Do not add the denominators, and do not answer with the headcount when the question says FTE. 4/5 is 0.8, not 1.25 and not 4." },
    ],
  },
  {
    slug: "liquidity-ratios",
    title: "Liquidity ratios",
    topic: "ratios",
    summary: "Can the company pay what falls due within a year?",
    blocks: [
      { kind: "p", text: "Liquidity ratios use current items only. [[Current asset|Current assets]] become cash within a year. Current liabilities are due within a year: suppliers, wages, short loans, VAT and tax." },
      { kind: "formula", name: "Three ratios, from wide to strict", expr: "Current = current assets / current liabilities. Quick = (current assets − inventories) / current liabilities. Cash = cash / current liabilities." },
      { kind: "example", title: "Delta, from the mock", body: "Cash 850 + receivables 1,400 + inventories 1,800 = current assets 4,050. Current liabilities 2,100. Current ratio = 4,050 / 2,100 = 1.93. Quick ratio = (4,050 − 1,800) / 2,100 = 1.07. They are liquidity ratios. A value above 1 means current assets cover the short-term debts." },
      { kind: "example", title: "The consultancy on the slides", body: "Current assets 28,000, no inventory, current liabilities 15,000. Current ratio and quick ratio are both 1.87. Cash 13,000 gives a cash ratio of 0.87. Cash alone is not enough. The receivables do the rest of the work." },
      { kind: "trap", text: "A consultancy often has no inventory, so the quick ratio equals the current ratio. If you subtract zero and get a different number, you have made an arithmetic error. The quick ratio never includes inventories." },
    ],
  },
  {
    slug: "roe",
    title: "Profitability and solvency",
    topic: "ratios",
    summary: "Liquidity is the short term. Solvency is the financing. Profitability is the return.",
    blocks: [
      { kind: "formula", name: "Profitability", expr: "ROE = net profit / equity. ROA = net profit / total assets. EBIT margin = EBIT / revenue. Net margin = net profit / revenue." },
      { kind: "example", title: "The mock ROE", body: "Profit 11,000. Equity 90,000. ROE = 0.12. The options were decimals, not percentages. 0.12 and 12% are the same fact. Read the question before you pick." },
      { kind: "example", title: "ByteWise in the ratio chapter", body: "Net profit 30,750, equity 60,000, assets 100,000, revenue 150,000, EBIT 43,000, EBITDA 48,000. ROE 51.3%. ROA 30.8%. EBIT margin 28.7%. Net margin 20.5%. EBITDA margin 32.0%." },
      { kind: "h2", text: "Solvency" },
      { kind: "formula", name: "Financing ratios", expr: "Solvency = equity / total assets. Debt ratio = total debts / total assets. Gearing = net financial debt / equity. Net financial debt = financial debt − cash." },
      { kind: "example", title: "The 100,000 balance sheet", body: "Equity 60,000, debts 40,000, cash 13,000, financial debt 30,000 (the long-term 25,000 plus the short-term loan of 5,000). Solvency 60%. Debt ratio 40%. Net debt 17,000. Gearing 28.3%. The slides treat solvency above about 30% as usually healthy, and they treat this gearing as low." },
      { kind: "p", text: "A ratio on its own is thin. The sector chapter compares it with quartiles for the same activity (a NACE code) from the National Bank statistics: Q1, Q2 (the median) and Q3. Above Q2 means you are in the better half of that table. The quartile numbers in class were an example, not universal constants." },
    ],
  },
  {
    slug: "ebitda",
    title: "EBIT and EBITDA",
    topic: "ebitda",
    summary: "Profit from the core activity, first with depreciation and then without it.",
    blocks: [
      { kind: "p", text: "[[EBIT]] is the profit from ordinary operations before interest and tax. In this course that is the operating result, and depreciation is already deducted. [[EBITDA]] puts depreciation and amortisation (and impairment) back, so asset age and accounting policy distort the comparison less." },
      { kind: "formula", name: "The pair", expr: "EBITDA = revenue − cash operating costs. EBIT = EBITDA − depreciation and amortisation. EBITDA = EBIT + depreciation and amortisation." },
      { kind: "example", title: "The small ByteWise case", body: "Revenue 100,000. Personnel and rent 70,000. Depreciation 5,000. Interest 2,000. Tax 4,000. EBITDA = 30,000. EBIT = 25,000. Net profit = 19,000." },
      { kind: "trap", text: "The mock asks what EBITDA “mainly” excludes, and the intended answer is depreciation and impairment. “Financial results and taxes” is also part of the name, but it is the less precise option. Separately: one analysis slide calls EBITDA operational cash flow. It is not the bank balance. Receivables, inventory and payables can still move the cash." },
    ],
  },
  {
    slug: "scrum",
    title: "Projects and Scrum",
    topic: "scrum",
    summary: "A project ends and is unique. Scrum fits when the requirements will move and a usable slice is worth shipping.",
    blocks: [
      { kind: "p", text: "A project, in the PRINCE2 and PMBOK wording on the slides, is temporary and unique. It is planned. Permanent maintenance of a data centre, or baking the same pizza every day, is operations, not a project. The roll-out of a new IT system is a project." },
      { kind: "ul", items: [
        "SMART goals: specific, measurable, achievable, realistic or relevant, and time-related.",
        "The triple constraint is scope, time and cost. Move one, and the others move.",
        "[[Scope creep]] is the work growing after you thought it was agreed.",
        "Projects fail, on the slides, from poor communication, weak planning, unclear objectives, shifting priorities and weak leadership.",
      ] },
      { kind: "h2", text: "Scrum, as the slides describe it" },
      { kind: "ul", items: [
        "The [[product backlog]] is the list of [[user story|user stories]]. The [[Product Owner]] orders it.",
        "A [[sprint]] is 1 to 4 weeks. The [[sprint backlog]] is the slice chosen for this sprint. During the sprint the product owner does not reorder it.",
        "A story is business value and is estimated in points. Tasks under it are in hours, and a task should fit in a day. An epic is several stories.",
        "The [[Scrum Master]] guards the process. The slides say this person is not the project manager and is not the product owner.",
        "The sprint review inspects the [[increment]] with stakeholders. The retrospective, after the review and before the next planning, inspects how the team worked.",
        "Velocity is how many points the team finishes in a sprint. A burndown shows work remaining. It can rise if work is added.",
      ] },
      { kind: "example", title: "Why the hospital app fits", body: "Doctors only know the real requirements after they see a first version, and patients should use part of the app early. Scrum allows the product backlog to change after each review, and every sprint leaves a working part. “No backlog”, “the product owner edits the sprint backlog mid-sprint”, and “the full scope is frozen” are the wrong reasons." },
      { kind: "trap", text: "The slides you can read stress planning, the review and the retrospective. A Daily Scrum is part of the usual Scrum guide, but do not invent extra events the lecture did not cover. If your teacher drilled the daily scrum in class, use their wording." },
    ],
  },
  {
    slug: "excel",
    title: "Excel and data literacy",
    topic: "excel",
    summary: "The skills behind the Excel assignment: references, percentages, an honest chart, pivots, and a lookup key.",
    blocks: [
      { kind: "p", text: "The photographed 20-question mock did not include Excel. The Excel work was a graded assignment. Use this page if your teacher still puts a data question on the written paper, and for the assignment itself." },
      { kind: "ul", items: [
        "A formula starts with =. Multiplication is *. Prefer cell references over typed numbers, so a change recalculates.",
        "The fill handle copies a formula and shifts relative references. =B2*C2 becomes =B3*C3 one row down.",
        "$H$2 is absolute. Copying it does not move the VAT rate.",
        "Percentage change is (new − old) / old. Format the cell as a percentage.",
      ] },
      { kind: "example", title: "The laptop in the recap", body: "Price rises from €849 to €899. The increase is (899 − 849) / 849 = 5.9%." },
      { kind: "h2", text: "Charts and pivots" },
      { kind: "ul", items: [
        "Bar or column: compare categories. Line: a trend over time. Scatter: a relationship between two variables. A single exact value belongs in a table.",
        "A chart needs a title, axis labels, units, and no decoration that changes the meaning. A cut-off axis can lie.",
        "A pivot groups and calculates. It does not change the source data. A filter on the pivot is not the same as deleting source rows.",
        "Two tables join on a common key, such as ProductID. That is what a lookup is for.",
      ] },
    ],
  },
];

export function getDoc(slug: string): DocPage | undefined {
  return DOC_PAGES.find((page) => page.slug === slug);
}
