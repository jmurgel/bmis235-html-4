/* =====================================================================
   Level Up 💎: deeper practice for ACCT 260, chapters 1 to 12.
   Each problem's gen() makes fresh numbers and returns:
     text   : the problem, as HTML
     fields : what the student fills in (num, select, mcq or je)
     steps  : the worked solution, one string per step
   ===================================================================== */

/* ---------- small helpers ---------- */
const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => arr.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

// $12,345 or $12,345.50
function $(n) {
  const neg = n < 0;
  const s = Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(round(n, 2)) ? 0 : 2, maximumFractionDigits: 2 });
  return (neg ? "−$" : "$") + s;
}
const num = n => n.toLocaleString("en-US", { maximumFractionDigits: 2 });

// Field builders
const N = (label, answer, opts = {}) => ({ type: "num", label, answer, tol: 0.5, ...opts });
const S = (label, options, answer) => ({ type: "select", label, options, answer });
const Q = (question, options, answer, why) => ({ type: "mcq", question, options, answer, why });
// je lines: [account, debit, credit]. account can be ["Name", "Also OK"] for alternatives.
const J = (label, lines, extra = [], tol = 0.5) => ({ type: "je", label, lines, extra, tol });

/* =====================================================================
   THE PROBLEM BANK
   ===================================================================== */
const chapters = [

/* ------------------------------ Chapter 1 ------------------------------ */
{ id: "ch1", name: "Ch 1 · The basics", blurb: "The expanded accounting equation, the three statements, and who uses them.",
  problems: [
  { title: "Net income, retained earnings & the balance sheet 🧮", gen() {
      const rev = ri(40, 120) * 1000, exp = Math.round(rev * ri(45, 80) / 100 / 1000) * 1000, ni = rev - exp;
      const begRE = ri(5, 60) * 1000, div = Math.round(ni * ri(10, 50) / 100 / 1000) * 1000, endRE = begRE + ni - div;
      const cs = ri(20, 80) * 1000, liab = ri(15, 90) * 1000, assets = liab + cs + endRE;
      return {
        text: `<p>For the year, Honey Hair Studio earned revenue of ${$(rev)} and had expenses of ${$(exp)}. It declared dividends of ${$(div)}.
          Retained earnings was ${$(begRE)} at the start of the year. At year-end it has liabilities of ${$(liab)} and common stock of ${$(cs)}.</p>`,
        fields: [
          N("Net income", ni), N("Ending retained earnings", endRE),
          N("Total stockholders' equity", cs + endRE), N("Total assets", assets),
          S("The income statement covers…", ["A point in time", "A period of time"], "A period of time"),
          S("The balance sheet shows…", ["A point in time", "A period of time"], "A point in time")
        ],
        steps: [
          `Net income = Revenue − Expenses = ${$(rev)} − ${$(exp)} = <strong>${$(ni)}</strong> (income statement).`,
          `Ending RE = Beginning RE + Net income − Dividends = ${$(begRE)} + ${$(ni)} − ${$(div)} = <strong>${$(endRE)}</strong> (statement of retained earnings).`,
          `Stockholders' equity = Common stock + Retained earnings = ${$(cs)} + ${$(endRE)} = <strong>${$(cs + endRE)}</strong>`,
          `Assets = Liabilities + Stockholders' equity = ${$(liab)} + ${$(cs + endRE)} = <strong>${$(assets)}</strong> (balance sheet).`,
          "The income statement and statement of retained earnings cover a PERIOD of time. The balance sheet is a snapshot at one POINT in time."
        ]
      };
  } },
  { title: "Quick check: the big picture 🌍", fixed: true, gen() {
      return { text: "", fields: [
        Q("Which is an EXTERNAL user of financial statements?",
          ["The company's managers", "A bank deciding whether to lend money", "The CEO", "The sales team"], 1,
          "External users are outside the company: investors, creditors like banks, and regulators like the IRS. Internal users are managers and employees."),
        Q("Which business type gives owners limited liability and can sell stock?",
          ["Sole proprietorship", "Partnership", "Corporation", "All of them"], 2,
          "A corporation is a separate legal entity, so owners can only lose what they invested. Sole proprietors and partners are personally liable."),
        Q("In what order are the financial statements prepared?",
          ["Balance sheet → income statement → statement of retained earnings", "Income statement → statement of retained earnings → balance sheet",
           "Statement of retained earnings → balance sheet → income statement", "Any order"], 1,
          "Net income feeds retained earnings, and ending retained earnings feeds the balance sheet."),
        Q("Financial statements in the U.S. are prepared using…",
          ["IRS tax rules", "GAAP (generally accepted accounting principles)", "Whatever the company prefers", "The cash basis"], 1,
          "GAAP keeps statements consistent and comparable between companies."),
        Q("The balance sheet lists assets in what order?",
          ["Alphabetical", "Largest to smallest", "Order of liquidity (how quickly they become cash)", "Oldest to newest"], 2,
          "Cash comes first, then the items that turn into cash soonest.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 2 ------------------------------ */
{ id: "ch2", name: "Ch 2 · Transactions", blurb: "Journal entries, T-accounts, normal balances, and the current ratio.",
  problems: [
  { title: "Record the transactions ✍️", gen() {
      const stock = ri(10, 50) * 1000, equip = ri(4, 20) * 1000, loan = ri(5, 30) * 1000, payAP = Math.round(equip * ri(30, 70) / 100 / 100) * 100;
      const accts = ["Service Revenue", "Retained Earnings", "Supplies", "Notes Receivable", "Accounts Receivable"];
      return {
        text: `<p>Ruby Rose Events just started.</p><ol>
          <li>Issues common stock to its owners for ${$(stock)} cash.</li>
          <li>Buys ${$(equip)} of equipment on account.</li>
          <li>Borrows ${$(loan)} from the bank, signing a note payable.</li>
          <li>Pays ${$(payAP)} of the amount owed for the equipment.</li></ol>`,
        fields: [
          J("1. Issue stock", [["Cash", stock, 0], ["Common Stock", 0, stock]], accts.concat(["Equipment", "Accounts Payable", "Notes Payable"])),
          J("2. Buy equipment on account", [["Equipment", equip, 0], ["Accounts Payable", 0, equip]], accts.concat(["Cash", "Common Stock", "Notes Payable"])),
          J("3. Borrow from the bank", [["Cash", loan, 0], ["Notes Payable", 0, loan]], accts.concat(["Equipment", "Accounts Payable", "Common Stock"])),
          J("4. Pay part of what's owed", [["Accounts Payable", payAP, 0], ["Cash", 0, payAP]], accts.concat(["Equipment", "Notes Payable", "Common Stock"])),
          N("Cash balance after all four", stock + loan - payAP)
        ],
        steps: [
          `1. Cash (asset ↑, debit) and Common Stock (equity ↑, credit) for ${$(stock)}.`,
          `2. Equipment (asset ↑, debit) and Accounts Payable (liability ↑, credit) for ${$(equip)}. No cash yet! Record it at what it cost (cost principle).`,
          `3. Cash (asset ↑, debit) and Notes Payable (liability ↑, credit) for ${$(loan)}.`,
          `4. Accounts Payable (liability ↓, debit) and Cash (asset ↓, credit) for ${$(payAP)}.`,
          `Cash = ${$(stock)} + ${$(loan)} − ${$(payAP)} = <strong>${$(stock + loan - payAP)}</strong>. Every entry kept Assets = Liabilities + Equity in balance.`
        ]
      };
  } },
  { title: "T-accounts & ending balances 📒", gen() {
      const cBeg = ri(15, 30) * 1000, cDr = [ri(2, 15) * 500, ri(2, 15) * 500], cCr = [ri(1, 10) * 500, ri(1, 8) * 500, ri(1, 6) * 500];
      const apBeg = ri(3, 15) * 1000, apCr = [ri(2, 10) * 500, ri(1, 6) * 500], apDr = [ri(1, Math.floor((apBeg + apCr[0]) / 1000)) * 500];
      const cash = cBeg + cDr[0] + cDr[1] - cCr.reduce((s, x) => s + x, 0);
      const ap = apBeg + apCr[0] + apCr[1] - apDr[0];
      return {
        text: `<p>Post these to the ledger and find each ending balance.</p>
          <p><strong>Cash</strong>: beginning balance ${$(cBeg)}. Debits: ${cDr.map($).join(", ")}. Credits: ${cCr.map($).join(", ")}.</p>
          <p><strong>Accounts Payable</strong>: beginning balance ${$(apBeg)}. Credits: ${apCr.map($).join(", ")}. Debit: ${$(apDr[0])}.</p>`,
        fields: [
          S("Cash's normal balance is a…", ["Debit", "Credit"], "Debit"),
          N("Ending balance of Cash", cash),
          S("Accounts Payable's normal balance is a…", ["Debit", "Credit"], "Credit"),
          N("Ending balance of Accounts Payable", ap),
          Q("The collection of all of a company's accounts (all the T-accounts together) is called the…",
            ["Journal", "General ledger", "Trial balance", "Balance sheet"], 1, "Entries are recorded in the journal, then posted (summarized) to the accounts in the general ledger.")
        ],
        steps: [
          "Cash is an asset, so its normal (increase) side is the DEBIT. The beginning balance sits on the debit side.",
          `Cash = ${$(cBeg)} + ${cDr.map($).join(" + ")} − ${cCr.map($).join(" − ")} = <strong>${$(cash)}</strong>`,
          "Accounts Payable is a liability, so its normal side is the CREDIT. The beginning balance sits on the credit side.",
          `Accounts Payable = ${$(apBeg)} + ${apCr.map($).join(" + ")} − ${$(apDr[0])} = <strong>${$(ap)}</strong>`
        ]
      };
  } },
  { title: "Account types & normal balances 🧭", gen() {
      const pool = [["Cash", "Asset · debit"], ["Accounts Receivable", "Asset · debit"], ["Supplies", "Asset · debit"], ["Prepaid Rent", "Asset · debit"],
        ["Equipment", "Asset · debit"], ["Accounts Payable", "Liability · credit"], ["Notes Payable", "Liability · credit"], ["Unearned Revenue", "Liability · credit"],
        ["Salaries Payable", "Liability · credit"], ["Common Stock", "Equity · credit"], ["Retained Earnings", "Equity · credit"],
        ["Service Revenue", "Revenue · credit"], ["Rent Expense", "Expense · debit"], ["Salaries Expense", "Expense · debit"], ["Dividends", "Dividends · debit"]];
      const opts = ["Asset · debit", "Liability · credit", "Equity · credit", "Revenue · credit", "Expense · debit", "Dividends · debit"];
      const chosen = shuffle(pool).slice(0, 8);
      return { text: "<p>What type of account is each one, and which side increases it?</p>",
        fields: chosen.map(c => S(c[0], opts, c[1])),
        steps: ["DEALER: <strong>D</strong>ividends, <strong>E</strong>xpenses and <strong>A</strong>ssets increase with a debit. <strong>L</strong>iabilities, <strong>E</strong>quity and <strong>R</strong>evenue increase with a credit.",
          ...chosen.map(c => `${c[0]} → <strong>${c[1]}</strong>`)] };
  } },
  { title: "Classified balance sheet & current ratio ⚖️", gen() {
      const items = [["Cash", ri(10, 40) * 1000, "CA"], ["Accounts Receivable", ri(5, 25) * 1000, "CA"], ["Supplies", ri(1, 5) * 1000, "CA"],
        ["Prepaid Insurance", ri(1, 6) * 1000, "CA"], ["Equipment", ri(20, 80) * 1000, "N"], ["Accounts Payable", ri(5, 20) * 1000, "CL"],
        ["Salaries Payable", ri(1, 8) * 1000, "CL"], ["Notes Payable (due in 3 years)", ri(10, 50) * 1000, "N"]];
      const ca = items.filter(i => i[2] === "CA").reduce((s, i) => s + i[1], 0), cl = items.filter(i => i[2] === "CL").reduce((s, i) => s + i[1], 0);
      const cr = ca / cl;
      return {
        text: `<p>Mint & Muse Bakery's year-end balances:</p><table>${shuffle(items).map(i => `<tr><td>${i[0]}</td><td class="num">${$(i[1])}</td></tr>`).join("")}</table>`,
        fields: [N("Total current assets", ca), N("Total current liabilities", cl), N("Current ratio (2 decimals)", round(cr, 2), { tol: 0.01 })],
        steps: [
          "Current assets will be used up or turned into cash within a year: Cash, Accounts Receivable, Supplies, Prepaid Insurance. Equipment is long-term.",
          `Current assets = <strong>${$(ca)}</strong>`,
          "Current liabilities are due within a year: Accounts Payable and Salaries Payable. The note due in 3 years is long-term.",
          `Current liabilities = <strong>${$(cl)}</strong>`,
          `Current ratio = ${$(ca)} ÷ ${$(cl)} = <strong>${round(cr, 2)}</strong>: the company has $${round(cr, 2)} of current assets for each $1 it owes soon. Above 1 means it can likely pay its short-term bills.`
        ]
      };
  } },
  { title: "Quick check: recording transactions 🔁", fixed: true, gen() {
      return { text: "", fields: [
        Q("Which is a transaction that must be recorded?",
          ["Hiring a new employee who starts next month", "Signing a contract to do work later", "Buying supplies on account", "Getting a phone call from a customer"], 2,
          "A transaction is an exchange of assets or services that has a measurable financial effect on the company, right now. Promises and hiring aren't recorded until something is exchanged."),
        Q("The cost principle says assets are recorded at…",
          ["Their current market value", "What was paid for them when acquired", "What they'll be worth in the future", "Their appraised value"], 1,
          "Record assets at the amount paid. Don't change it later just because the market value changes."),
        Q("What is the purpose of a trial balance?",
          ["To prove that total debits equal total credits", "To calculate taxes", "To show net income", "To replace the balance sheet"], 0,
          "It lists every account's balance, in order: assets, liabilities, equity, revenues, expenses. It checks that debits = credits. It won't catch every error, though."),
        Q("A company receives cash for services it already did. Which accounts change?",
          ["Cash ↑ and Service Revenue ↑", "Cash ↑ and Accounts Payable ↑", "Cash ↓ and Expenses ↑", "Nothing changes"], 0,
          "Dr Cash / Cr Service Revenue. Assets go up and equity goes up through revenue.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 3 ------------------------------ */
{ id: "ch3", name: "Ch 3 · Accrual accounting", blurb: "Revenue and expense recognition, accrual vs cash basis, and net profit margin.",
  problems: [
  { title: "Accrual vs cash basis in June 🗓️", gen() {
      const a = ri(8, 20) * 500, b = ri(2, 8) * 500, c = ri(2, 8) * 500, d = ri(2, 6) * 500;
      const rent = ri(10, 25) * 100, julyRent = rent, util = ri(2, 6) * 100, wages = ri(10, 30) * 100;
      const accRev = a + d, accExp = rent + util + wages;
      const cashIn = d + b + c, cashOut = rent + julyRent + wages;
      return {
        text: `<p>Coral Clean Co. has these events in <strong>June</strong>:</p><ol>
          <li>Cleaned offices in June for ${$(a)}. The customer will pay in July.</li>
          <li>Received ${$(b)} cash in June for cleaning it will do in August.</li>
          <li>Received ${$(c)} cash in June for cleaning it did back in May.</li>
          <li>Cleaned a house in June and was paid ${$(d)} cash the same day.</li>
          <li>Paid June's rent of ${$(rent)} in June, and also paid July's rent of ${$(julyRent)} in June.</li>
          <li>Received June's ${$(util)} utility bill, to be paid in July.</li>
          <li>Paid employees ${$(wages)} in June for work done in June.</li></ol>`,
        fields: [N("June revenue (accrual basis)", accRev), N("June expenses (accrual basis)", accExp),
          N("June net income (accrual basis)", accRev - accExp), N("June net income on the CASH basis", cashIn - cashOut)],
        steps: [
          `Revenue recognition: record revenue when the work is DONE, not when cash arrives. June's work: ${$(a)} (#1) + ${$(d)} (#4) = <strong>${$(accRev)}</strong>. #2 is unearned (August), and #3 was May's revenue.`,
          `Expense recognition (matching): record expenses in the period they help earn revenue. June rent ${$(rent)} + June utilities ${$(util)} + June wages ${$(wages)} = <strong>${$(accExp)}</strong>. July's rent is a prepaid asset.`,
          `Accrual net income = ${$(accRev)} − ${$(accExp)} = <strong>${$(accRev - accExp)}</strong>`,
          `Cash basis just counts cash: in ${$(cashIn)} (#2, #3, #4) − out ${$(cashOut)} (both rents + wages) = <strong>${$(cashIn - cashOut)}</strong>. That's why GAAP requires the accrual basis: it shows what was actually earned in June.`
        ]
      };
  } },
  { title: "Revenue & expense journal entries 🧾", gen() {
      const svc = ri(10, 50) * 100, adv = ri(5, 30) * 100, pre = ri(6, 24) * 100, utl = ri(2, 9) * 100, sal = ri(10, 40) * 100;
      const extra = ["Retained Earnings", "Notes Payable", "Rent Expense", "Supplies"];
      return {
        text: `<p>Peony Photography, during July:</p><ol>
          <li>Shoots a wedding for ${$(svc)} on account.</li>
          <li>Receives ${$(adv)} cash from a client for a photo shoot in September.</li>
          <li>Pays ${$(pre)} cash for six months of studio rent in advance.</li>
          <li>Receives a ${$(utl)} utility bill for July, to be paid next month.</li>
          <li>Pays ${$(sal)} in salaries for July.</li></ol>`,
        fields: [
          J("1. Services on account", [["Accounts Receivable", svc, 0], ["Service Revenue", 0, svc]], extra.concat(["Cash", "Unearned Revenue"])),
          J("2. Cash received in advance", [["Cash", adv, 0], [["Unearned Revenue", "Deferred Revenue"], 0, adv]], extra.concat(["Service Revenue", "Accounts Receivable"])),
          J("3. Rent paid in advance", [["Prepaid Rent", pre, 0], ["Cash", 0, pre]], extra.concat(["Accounts Payable"])),
          J("4. Utility bill received", [["Utilities Expense", utl, 0], ["Accounts Payable", 0, utl]], extra.concat(["Cash", "Prepaid Rent"])),
          J("5. Salaries paid", [["Salaries Expense", sal, 0], ["Cash", 0, sal]], extra.concat(["Salaries Payable", "Accounts Payable"]))
        ],
        steps: [
          `1. Earned now, cash later: Dr Accounts Receivable / Cr Service Revenue ${$(svc)}.`,
          `2. Cash now, work later: Dr Cash / Cr Unearned Revenue ${$(adv)}. That's a LIABILITY until the work is done.`,
          `3. Paying ahead buys an ASSET: Dr Prepaid Rent / Cr Cash ${$(pre)}. It becomes an expense month by month.`,
          `4. Used in July, so it's July's expense even though it's unpaid: Dr Utilities Expense / Cr Accounts Payable ${$(utl)}.`,
          `5. Dr Salaries Expense / Cr Cash ${$(sal)}.`
        ]
      };
  } },
  { title: "Net profit margin 💗", gen() {
      const sales = ri(200, 900) * 1000, ni = Math.round(sales * ri(3, 22) / 100 / 1000) * 1000, npm = ni / sales * 100;
      return { text: `<p>Daisy Designs had net sales (revenue) of ${$(sales)} and net income of ${$(ni)}.</p>`,
        fields: [N("Net profit margin (%, 1 decimal)", round(npm, 1), { tol: 0.1 })],
        steps: [`Net profit margin = Net income ÷ Net sales × 100 = ${$(ni)} ÷ ${$(sales)} × 100 = <strong>${round(npm, 1)}%</strong>.
          For every $1 of sales, about ${Math.round(npm)}¢ is profit. Higher is better.`] };
  } },
  { title: "Quick check: accrual accounting ⏰", fixed: true, gen() {
      return { text: "", fields: [
        Q("The time period assumption means…",
          ["A business lasts forever", "A company's life can be split into periods (months, quarters, years) for reporting", "Revenue is recorded when cash is received", "Statements are prepared only when the business closes"], 1,
          "Splitting the company's life into periods lets it report results regularly."),
        Q("Under the revenue recognition principle, revenue is recorded when…",
          ["Cash is received", "The company has done the work (delivered the goods or services)", "The customer signs a contract", "The year ends"], 1,
          "Record revenue when it's earned, whether or not cash has been received yet."),
        Q("The expense recognition (matching) principle says expenses are recorded…",
          ["When they're paid", "In the same period as the revenues they helped earn", "At the end of the year only", "When the bill arrives in the mail"], 1,
          "Match expenses to the revenues they helped earn, in the same period."),
        Q("Which statement about the CASH basis is true?",
          ["It's required by GAAP", "It records revenue when cash comes in and expenses when cash goes out", "It uses prepaid and unearned accounts", "It matches expenses with revenues"], 1,
          "Cash basis is simple, but it can misstate performance, so GAAP requires the accrual basis.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 4 ------------------------------ */
{ id: "ch4", name: "Ch 4 · Adjusting & closing", blurb: "Deferral and accrual adjustments, book value, and closing entries.",
  problems: [
  { title: "Adjusting entries at month-end 🔧", gen() {
      const supBeg = ri(4, 12) * 100, supBuy = ri(4, 12) * 100, supLeft = ri(2, 6) * 100, supUsed = supBeg + supBuy - supLeft;
      const pol = ri(6, 24) * 600, polMonths = 12, prepMonth = pol / polMonths;
      const dep = ri(2, 15) * 100;
      const unearned = ri(6, 30) * 100, earned = Math.round(unearned * ri(25, 75) / 100 / 100) * 100;
      const owedWages = ri(5, 25) * 100;
      const other = ["Cash", "Accounts Payable", "Service Revenue", "Retained Earnings"];
      return {
        text: `<p>On December 31, Lilac Spa adjusts its books for December:</p><ol>
          <li><strong>Supplies:</strong> started with ${$(supBeg)}, bought ${$(supBuy)}, and a count shows ${$(supLeft)} left.</li>
          <li><strong>Insurance:</strong> on December 1 it paid ${$(pol)} for a 12-month policy (recorded as Prepaid Insurance).</li>
          <li><strong>Depreciation:</strong> equipment depreciation for December is ${$(dep)}.</li>
          <li><strong>Unearned revenue:</strong> of ${$(unearned)} received in advance for spa packages, ${$(earned)} was earned in December.</li>
          <li><strong>Wages:</strong> employees earned ${$(owedWages)} in the last days of December that won't be paid until January.</li></ol>`,
        fields: [
          J("1. Supplies used", [["Supplies Expense", supUsed, 0], ["Supplies", 0, supUsed]], other),
          J("2. Insurance expired", [["Insurance Expense", prepMonth, 0], ["Prepaid Insurance", 0, prepMonth]], other),
          J("3. Depreciation", [["Depreciation Expense", dep, 0], ["Accumulated Depreciation", 0, dep]], other.concat(["Equipment"])),
          J("4. Unearned revenue earned", [[["Unearned Revenue", "Deferred Revenue"], earned, 0], ["Service Revenue", 0, earned]], other.slice(0, 2).concat(["Accounts Receivable"])),
          J("5. Wages owed", [["Wages Expense", owedWages, 0], ["Wages Payable", 0, owedWages]], other)
        ],
        steps: [
          `1. Deferral. Used = ${$(supBeg)} + ${$(supBuy)} − ${$(supLeft)} = <strong>${$(supUsed)}</strong>. Dr Supplies Expense / Cr Supplies.`,
          `2. Deferral. One month expired: ${$(pol)} ÷ 12 = <strong>${$(prepMonth)}</strong>. Dr Insurance Expense / Cr Prepaid Insurance.`,
          `3. Dr Depreciation Expense / Cr Accumulated Depreciation ${$(dep)}. Accumulated depreciation is a contra-asset, so equipment's book value = cost − accumulated depreciation.`,
          `4. Deferral. Earned part of the liability: Dr Unearned Revenue / Cr Service Revenue <strong>${$(earned)}</strong>.`,
          `5. Accrual. Used but not paid yet: Dr Wages Expense / Cr Wages Payable <strong>${$(owedWages)}</strong>.`,
          "Two types: DEFERRALS (cash first, then the expense or revenue: #1–4) and ACCRUALS (expense or revenue first, then cash: #5). Adjusting entries happen at the end of the period, before the statements are prepared."
        ]
      };
  } },
  { title: "What if you forget to adjust? 🙈", gen() {
      const cases = [
        ["Prepaid insurance that expired", "Overstated", "Understated", "Overstated", "Assets stay too high (the prepaid asset should go down), expenses are too low, so net income is too high."],
        ["Supplies that were used", "Overstated", "Understated", "Overstated", "Supplies (an asset) are too high and supplies expense is too low, so net income is too high."],
        ["Depreciation for the period", "Overstated", "Understated", "Overstated", "Accumulated depreciation is too low, so assets (book value) are too high and expenses are too low."],
        ["Wages earned but not yet paid", "No effect", "Understated", "Overstated", "Wages payable (a liability) is missing, so assets are unaffected. Expenses are too low and net income too high."]
      ];
      const c = pick(cases), opts = ["Overstated", "Understated", "No effect"];
      return { text: `<p>A company forgets the adjusting entry for: <strong>${c[0]}</strong>. Before the adjustment, how are these affected?</p>`,
        fields: [S("Assets", opts, c[1]), S("Expenses", opts, c[2]), S("Net income", opts, c[3])],
        steps: [c[4], "Overstated = too high. Understated = too low. That's why adjusting entries are needed before the statements are prepared."] };
  } },
  { title: "Closing entries 🚪", gen() {
      const rev = ri(40, 120) * 1000;
      const exps = [["Salaries Expense", Math.round(rev * ri(20, 35) / 100 / 100) * 100], ["Rent Expense", Math.round(rev * ri(8, 15) / 100 / 100) * 100],
        ["Supplies Expense", Math.round(rev * ri(3, 10) / 100 / 100) * 100]];
      const totExp = exps.reduce((s, e) => s + e[1], 0), ni = rev - totExp, div = Math.round(ni * ri(10, 40) / 100 / 100) * 100;
      const begRE = ri(10, 60) * 1000;
      return {
        text: `<p>At year-end, Tulip Tutoring's adjusted trial balance shows: Service Revenue ${$(rev)}, ${exps.map(e => `${e[0]} ${$(e[1])}`).join(", ")},
          Dividends ${$(div)}, and Retained Earnings ${$(begRE)} (its beginning balance).</p>`,
        fields: [
          J("Close revenues and expenses to Retained Earnings", [["Service Revenue", rev, 0], ...exps.map(e => [e[0], 0, e[1]]), ["Retained Earnings", 0, ni]], ["Cash", "Dividends"]),
          J("Close dividends to Retained Earnings", [["Retained Earnings", div, 0], ["Dividends", 0, div]], ["Cash", "Service Revenue", "Dividends Payable"]),
          N("Retained Earnings after closing", begRE + ni - div),
          Q("Which accounts appear on the post-closing trial balance?", ["Only temporary accounts", "Only permanent accounts (assets, liabilities, equity)", "Only revenues and expenses", "All accounts"], 1,
            "After closing, revenues, expenses and dividends are zero, so only permanent balance sheet accounts are left. It proves debits still equal credits as the new year starts.")
        ],
        steps: [
          "TEMPORARY accounts (revenues, expenses, dividends) are reset to zero each year. PERMANENT accounts (assets, liabilities, equity) carry forward.",
          `Debit each revenue to zero it (${$(rev)}), credit each expense to zero it (${$(totExp)} total), and the difference, net income of ${$(ni)}, is credited to Retained Earnings.`,
          `Close dividends: Dr Retained Earnings / Cr Dividends ${$(div)}.`,
          `Retained Earnings = ${$(begRE)} + ${$(ni)} − ${$(div)} = <strong>${$(begRE + ni - div)}</strong>, which matches the statement of retained earnings.`,
          "(Some classes close revenues and expenses in separate entries, or through an Income Summary account. The final Retained Earnings is the same.)"
        ]
      };
  } }
]},

/* ------------------------------ Chapter 5 ------------------------------ */
{ id: "ch5", name: "Ch 5 · Fraud & cash", blurb: "Fraud, internal control, and bank reconciliations.",
  problems: [
  { title: "Bank reconciliation 🏦", gen() {
      const bank = ri(80, 150) * 100, dit = ri(10, 50) * 50, oc = ri(8, 40) * 50;
      const fee = ri(2, 8) * 5, nsf = ri(3, 12) * 50, int = ri(2, 12) * 5;
      const adj = bank + dit - oc, book = adj - int + fee + nsf;
      const opts = ["Add to bank balance", "Subtract from bank balance", "Add to book balance", "Subtract from book balance"];
      const items = shuffle([
        ["Deposit in transit of " + $(dit), opts[0], `Deposit in transit ${$(dit)}: the bank hasn't recorded it yet → add to the bank balance.`],
        ["Outstanding checks totaling " + $(oc), opts[1], `Outstanding checks ${$(oc)}: written but not cleared → subtract from the bank balance.`],
        ["Bank service fee of " + $(fee), opts[3], `Service fee ${$(fee)}: the company didn't know about it → subtract from the book balance.`],
        ["NSF check from a customer, " + $(nsf), opts[3], `NSF check ${$(nsf)}: the customer's check bounced → subtract from the book balance.`],
        ["Interest earned on the account, " + $(int), opts[2], `Interest earned ${$(int)}: the bank added it → add to the book balance.`]
      ]);
      return {
        text: `<p>Glow Cosmetics' bank statement shows an ending balance of <strong>${$(bank)}</strong>.
          Its own books (the cash account) show <strong>${$(book)}</strong>. Sort each item, then find the adjusted balances.</p>`,
        fields: [
          ...items.map(it => S(it[0], opts, it[1])),
          N("Adjusted bank balance", adj),
          N("Adjusted book balance", adj)
        ],
        steps: [
          ...items.map(it => it[2]),
          `Bank side: ${$(bank)} + ${$(dit)} − ${$(oc)} = <strong>${$(adj)}</strong>`,
          `Book side: ${$(book)} + ${$(int)} − ${$(fee)} − ${$(nsf)} = <strong>${$(adj)}</strong>`,
          "Both sides match, so the reconciliation is done. ✔ Only the book-side items need journal entries."
        ]
      };
  } },
  { title: "Quick check: fraud & internal control 🕵️‍♀️", gen() {
      return { text: "", fields: [
        Q("What are the three parts of the fraud triangle?",
          ["Incentive, opportunity, rationalization", "Motive, means, money", "Pressure, profit, permission", "Greed, access, secrecy"], 0,
          "Fraud needs a reason (incentive), a chance (opportunity), and a way to justify it (rationalization)."),
        Q("The employee who receives cash should not also record it in the books. Which control activity is this?",
          ["Restrict access", "Segregate duties", "Document procedures", "Independently verify"], 1,
          "Splitting the job between two people is segregation of duties."),
        Q("Which of these is a LIMITATION of internal control?",
          ["Requiring receipts for every purchase", "Locking the cash register", "Two employees working together to steal", "Assigning one cashier per register"], 2,
          "That's collusion. Controls can also fail because of human error, or because some controls cost more than they're worth."),
        Q("A bank reconciliation is…",
          ["A report the bank sends to the IRS", "A comparison that explains the difference between the bank's cash balance and the company's", "A loan from the bank", "The company's monthly income statement"], 1,
          "It explains the gap between the bank's balance and the book balance, and finds errors and items the company needs to record.")
      ], steps: [] };
  }, fixed: true }
]},

/* ------------------------------ Chapter 6 ------------------------------ */
{ id: "ch6", name: "Ch 6 · Merchandising", blurb: "Net sales, gross profit, periodic vs perpetual, and merchandising entries.",
  problems: [
  { title: "Multi-step income statement 📈", gen() {
      const sales = ri(200, 400) * 1000, ret = ri(5, 20) * 500, disc = ri(2, 10) * 500;
      const net = sales - ret - disc;
      const cogs = Math.round(net * ri(55, 68) / 100 / 100) * 100;
      const gp = net - cogs;
      const sell = Math.round(gp * ri(20, 32) / 100 / 100) * 100;
      const admin = Math.round(gp * ri(15, 28) / 100 / 100) * 100;
      const ops = sell + admin, ifo = gp - ops, gpp = round(gp / net * 100, 1);
      return {
        text: `<p>Bloom Boutique reports: Sales Revenue ${$(sales)}, Sales Returns and Allowances ${$(ret)},
          Sales Discounts ${$(disc)}, Cost of Goods Sold ${$(cogs)}, Selling Expenses ${$(sell)},
          Administrative Expenses ${$(admin)}. Build the statement down to income from operations.</p>`,
        fields: [
          N("Net sales", net), N("Gross profit", gp), N("Total operating expenses", ops),
          N("Income from operations", ifo),
          N("Gross profit percentage (%, 1 decimal)", gpp, { tol: 0.1 })
        ],
        steps: [
          `Net sales = ${$(sales)} − ${$(ret)} − ${$(disc)} = <strong>${$(net)}</strong>`,
          `Gross profit = Net sales − COGS = ${$(net)} − ${$(cogs)} = <strong>${$(gp)}</strong>`,
          `Operating expenses = ${$(sell)} + ${$(admin)} = <strong>${$(ops)}</strong>`,
          `Income from operations = ${$(gp)} − ${$(ops)} = <strong>${$(ifo)}</strong>`,
          `Gross profit % = ${$(gp)} ÷ ${$(net)} × 100 = <strong>${gpp}%</strong>. Bloom keeps about ${Math.round(gpp)}¢ of every sales dollar after paying for the goods.`
        ]
      };
  } },
  { title: "Periodic COGS & shrinkage 🔎", gen() {
      const beg = ri(20, 60) * 500, purch = ri(80, 200) * 500, end = ri(15, 50) * 500;
      const gafs = beg + purch, cogs = gafs - end;
      const rec = ri(30, 80) * 500, shrink = ri(2, 10) * 100, count = rec - shrink;
      return {
        text: `<p><strong>Part A (periodic):</strong> Sparkle Shop started the year with inventory of ${$(beg)}, purchased ${$(purch)}
          of merchandise, and its year-end count shows ${$(end)} on hand.</p>
          <p><strong>Part B (perpetual):</strong> Another store's perpetual records show inventory of ${$(rec)}, but the physical count finds only ${$(count)}.</p>`,
        fields: [
          N("A: Cost of goods available for sale", gafs), N("A: Cost of goods sold", cogs),
          N("B: Inventory shrinkage", shrink),
          J("B: Adjusting entry for shrinkage", [["Cost of Goods Sold", shrink, 0], ["Inventory", 0, shrink]], ["Loss on Inventory", "Purchases", "Cash"])
        ],
        steps: [
          `Goods available = Beginning inventory + Purchases = ${$(beg)} + ${$(purch)} = <strong>${$(gafs)}</strong>`,
          `Periodic COGS = Goods available − Ending inventory = ${$(gafs)} − ${$(end)} = <strong>${$(cogs)}</strong>`,
          `Shrinkage = Records − Count = ${$(rec)} − ${$(count)} = <strong>${$(shrink)}</strong> (lost, stolen or damaged goods)`,
          `Entry: Dr Cost of Goods Sold ${$(shrink)} / Cr Inventory ${$(shrink)} to bring the records down to the count.`
        ]
      };
  } },
  { title: "Buying & selling journal entries (perpetual) 🛍️", gen() {
      const buy = ri(20, 80) * 100, freight = ri(4, 20) * 10, price = ri(30, 90) * 100;
      const cost = Math.round(price * ri(50, 65) / 100 / 10) * 10;
      const accts = ["Purchases", "Freight Expense", "Sales Discounts", "Notes Payable"];
      return {
        text: `<p>Luxe Lashes uses a perpetual system.</p>
          <ol><li>Buys ${$(buy)} of lash kits on account, <strong>FOB shipping point</strong>.</li>
          <li>Pays the ${$(freight)} shipping bill in cash for that purchase.</li>
          <li>Sells kits on account for ${$(price)}. The kits cost ${$(cost)}.</li></ol>`,
        fields: [
          J("1. Purchase on account", [["Inventory", buy, 0], ["Accounts Payable", 0, buy]], accts),
          J("2. Pay freight (FOB shipping point, so the buyer pays)", [["Inventory", freight, 0], ["Cash", 0, freight]], accts),
          J("3. Sale on account (two parts: the sale and its cost)", [
            ["Accounts Receivable", price, 0], ["Sales Revenue", 0, price],
            ["Cost of Goods Sold", cost, 0], ["Inventory", 0, cost]], accts)
        ],
        steps: [
          `1. Inventory goes up and you owe the supplier: Dr Inventory ${$(buy)} / Cr Accounts Payable ${$(buy)}.`,
          `2. FOB shipping point means the buyer owns the goods once they ship, so freight is part of the inventory's cost: Dr Inventory ${$(freight)} / Cr Cash ${$(freight)}.`,
          `3a. Record the sale at selling price: Dr Accounts Receivable ${$(price)} / Cr Sales Revenue ${$(price)}.`,
          `3b. Record the cost of what left the shelf: Dr Cost of Goods Sold ${$(cost)} / Cr Inventory ${$(cost)}. (Revenue and expense recognition: the cost is matched with the sale.)`
        ]
      };
  } },
  { title: "Quick check: merchandising 🧾", fixed: true, gen() {
      return { text: "", fields: [
        Q("Goods are shipped FOB shipping point. Who owns them while they're on the truck?",
          ["The seller", "The buyer", "The shipping company", "Nobody until they arrive"], 1,
          "With FOB shipping point, ownership passes to the buyer the moment the goods leave the seller."),
        Q("Which account does a service company NOT usually have?",
          ["Cash", "Accounts Receivable", "Cost of Goods Sold", "Salaries Expense"], 2,
          "Service companies don't sell products, so they have no inventory and no COGS."),
        Q("In a PERIODIC system, when is COGS figured out?",
          ["Every time a sale is made", "At the end of the period, using a physical count", "Only when goods are returned", "Never"], 1,
          "Periodic: Beginning inventory + Purchases − Ending inventory (from the count) = COGS, calculated at period end."),
        Q("Sales discounts and returns are subtracted to get…",
          ["Gross profit", "Net sales", "Income from operations", "Cost of goods sold"], 1,
          "Sales Revenue − Sales Returns and Allowances − Sales Discounts = Net Sales. They're contra-revenue accounts.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 7 ------------------------------ */
{ id: "ch7", name: "Ch 7 · Inventory", blurb: "FIFO, LIFO, weighted average, ownership, and inventory ratios.",
  problems: [
  { title: "Inventory costing: FIFO, LIFO & weighted average 📦", gen() {
      const c0 = ri(8, 14), c1 = c0 + ri(1, 3), c2 = c1 + ri(1, 3);
      const layers = [["Beginning inventory", ri(10, 30) * 10, c0], ["Purchase, March 10", ri(10, 30) * 10, c1], ["Purchase, August 22", ri(10, 30) * 10, c2]];
      const U = layers.reduce((s, l) => s + l[1], 0);
      const gafs = layers.reduce((s, l) => s + l[1] * l[2], 0);
      const sold = ri(Math.ceil((layers[0][1] + 10) / 10), Math.floor((U - 20) / 10)) * 10;
      const eu = U - sold;
      // Ending inventory = the units left over. FIFO keeps the NEWEST costs, LIFO keeps the OLDEST.
      const costOf = (order, units) => {
        let left = units, total = 0; const parts = [];
        for (const l of order) { const take = Math.min(left, l[1]); if (take > 0) { total += take * l[2]; parts.push(`${take} × $${l[2]}`); left -= take; } }
        return [total, parts.join(" + ")];
      };
      const [fifoEI, fifoW] = costOf([...layers].reverse(), eu);
      const [lifoEI, lifoW] = costOf(layers, eu);
      const avg = round(gafs / U, 4), waEI = round(eu * gafs / U, 2);
      return {
        text: `<p>Pretty Petals (periodic system) has these inventory records for the year:</p>
          <table><tr><th></th><th class="num">Units</th><th class="num">Cost per unit</th></tr>
          ${layers.map(l => `<tr><td>${l[0]}</td><td class="num">${l[1]}</td><td class="num">$${l[2]}</td></tr>`).join("")}</table>
          <p>It sold <strong>${sold} units</strong> during the year.</p>`,
        fields: [
          N("Goods available for sale (units)", U), N("Goods available for sale ($)", gafs),
          N("Ending inventory (units)", eu),
          N("FIFO ending inventory ($)", fifoEI), N("FIFO COGS ($)", gafs - fifoEI),
          N("LIFO ending inventory ($)", lifoEI), N("LIFO COGS ($)", gafs - lifoEI),
          N("Weighted average cost per unit (2 decimals)", round(avg, 2), { tol: 0.01 }),
          N("Weighted average ending inventory ($)", waEI, { tol: 3 }), N("Weighted average COGS ($)", round(gafs - waEI, 2), { tol: 3 })
        ],
        steps: [
          `Units available = ${layers.map(l => l[1]).join(" + ")} = <strong>${U}</strong>. Dollars available = ${layers.map(l => `${l[1]} × $${l[2]}`).join(" + ")} = <strong>${$(gafs)}</strong>.`,
          `Ending units = ${U} − ${sold} sold = <strong>${eu}</strong>.`,
          `FIFO (first in, first out): the OLDEST costs were sold, so ending inventory keeps the NEWEST: ${fifoW} = <strong>${$(fifoEI)}</strong>. COGS = ${$(gafs)} − ${$(fifoEI)} = <strong>${$(gafs - fifoEI)}</strong>.`,
          `LIFO (last in, first out): the NEWEST costs were sold, so ending inventory keeps the OLDEST: ${lifoW} = <strong>${$(lifoEI)}</strong>. COGS = <strong>${$(gafs - lifoEI)}</strong>.`,
          `Weighted average: ${$(gafs)} ÷ ${U} = <strong>$${round(avg, 2)}</strong> per unit. Ending inventory ≈ ${eu} × $${round(avg, 2)} = <strong>${$(waEI)}</strong>, so COGS ≈ <strong>${$(round(gafs - waEI, 2))}</strong>.`,
          "Notice: costs rose all year, so LIFO gives the highest COGS (lowest taxes) and FIFO gives the highest net income."
        ]
      };
  } },
  { title: "Inventory turnover & days to sell ⏱️", gen() {
      const beg = ri(20, 60) * 1000, end = ri(20, 60) * 1000, cogs = ri(150, 500) * 1000;
      const avgInv = (beg + end) / 2, turn = cogs / avgInv, days = 365 / turn;
      return {
        text: `<p>Velvet Home Goods: Cost of goods sold ${$(cogs)}, beginning inventory ${$(beg)}, ending inventory ${$(end)}.</p>`,
        fields: [
          N("Average inventory", avgInv),
          N("Inventory turnover (2 decimals)", round(turn, 2), { tol: 0.01 }),
          N("Days to sell (1 decimal)", round(days, 1), { tol: 0.3 })
        ],
        steps: [
          `Average inventory = (${$(beg)} + ${$(end)}) ÷ 2 = <strong>${$(avgInv)}</strong>`,
          `Inventory turnover = COGS ÷ Average inventory = ${$(cogs)} ÷ ${$(avgInv)} = <strong>${round(turn, 2)} times</strong>`,
          `Days to sell = 365 ÷ ${round(turn, 2)} = <strong>${round(days, 1)} days</strong>. On average, inventory sits about ${Math.round(days)} days before it's sold. Faster is usually better.`
        ]
      };
  } },
  { title: "Quick check: inventory 🏷️", fixed: true, gen() {
      return { text: "", fields: [
        Q("Bella's Bakery sells cupcakes for a local artist on consignment. Who includes the cupcakes in inventory?",
          ["Bella's Bakery (the consignee)", "The artist (the consignor)", "Both", "Neither"], 1,
          "Consigned goods belong to the consignor, the owner, until they're sold, even though they sit in someone else's store."),
        Q("A manufacturer reports three kinds of inventory. Which list is right?",
          ["Merchandise, supplies, cash", "Raw materials, work in process, finished goods", "Land, buildings, equipment", "Receivables, payables, inventory"], 1,
          "Manufacturers track raw materials, work in process and finished goods. Merchandisers just have merchandise inventory."),
        Q("When costs are RISING, which method usually gives the LOWEST income taxes?",
          ["FIFO", "LIFO", "Weighted average", "Specific identification"], 1,
          "LIFO puts the newest (highest) costs into COGS, which lowers net income and taxes."),
        Q("Where is inventory reported?",
          ["Income statement, as an expense", "Balance sheet, as a current asset", "Balance sheet, as a liability", "Statement of cash flows only"], 1,
          "Inventory is a current asset on the balance sheet. Cost of goods sold, what was sold, goes on the income statement."),
        Q("Which is one of the three goals of inventory management?",
          ["Hold as much inventory as possible", "Maintain enough quantity and quality while minimizing costs", "Never sell old inventory", "Avoid counting inventory"], 1,
          "Ensure enough quantity, ensure good quality, and minimize the costs of buying and holding inventory.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 8 ------------------------------ */
{ id: "ch8", name: "Ch 8 · Receivables", blurb: "Bad debts, the allowance, notes receivable, and collection ratios.",
  problems: [
  { title: "Aging of receivables & bad debts ⏳", gen() {
      const buckets = [["0–30 days", ri(40, 120) * 100, pick([1, 2])], ["31–60 days", ri(15, 50) * 100, 5],
        ["61–90 days", ri(5, 25) * 100, pick([10, 15])], ["Over 90 days", ri(2, 15) * 100, pick([30, 40])]];
      const est = buckets.map(b => b[1] * b[2] / 100);
      const ar = buckets.reduce((s, b) => s + b[1], 0), req = est.reduce((s, x) => s + x, 0);
      // An existing credit balance is always smaller than the target, so the expense stays positive.
      const credit = Math.random() < 0.6, bal = Math.max(10, Math.round(req * ri(10, 60) / 100 / 10) * 10);
      const bde = credit ? req - bal : req + bal;
      const wo = ri(2, 9) * 50;
      return {
        text: `<p>At December 31, Charm & Co. ages its accounts receivable:</p>
          <table><tr><th>Age</th><th class="num">Balance</th><th class="num">% uncollectible</th></tr>
          ${buckets.map(b => `<tr><td>${b[0]}</td><td class="num">${$(b[1])}</td><td class="num">${b[2]}%</td></tr>`).join("")}</table>
          <p>Before adjusting, Allowance for Doubtful Accounts has a <strong>${credit ? "credit" : "debit"} balance of ${$(bal)}</strong>.
          In January, the company writes off a customer's ${$(wo)} account.</p>`,
        fields: [
          N("Required ending balance in the allowance", req),
          N("Bad debt expense to record", bde),
          J("Dec 31 adjusting entry", [["Bad Debt Expense", bde, 0], ["Allowance for Doubtful Accounts", 0, bde]], ["Accounts Receivable", "Sales Revenue", "Cash"]),
          N("Net realizable value of receivables (after adjusting)", ar - req),
          J("January write-off", [["Allowance for Doubtful Accounts", wo, 0], ["Accounts Receivable", 0, wo]], ["Bad Debt Expense", "Cash", "Sales Revenue"])
        ],
        steps: [
          `Estimate each group: ${buckets.map((b, i) => `${$(b[1])} × ${b[2]}% = ${$(est[i])}`).join("; ")}.`,
          `Required ending allowance = <strong>${$(req)}</strong>. This is the TARGET balance, not the expense.`,
          credit
            ? `The allowance already has a ${$(bal)} credit, so you only need to add ${$(req)} − ${$(bal)} = <strong>${$(bde)}</strong>.`
            : `The allowance has a ${$(bal)} DEBIT balance (more was written off than estimated), so add ${$(req)} + ${$(bal)} = <strong>${$(bde)}</strong>.`,
          `Entry: Dr Bad Debt Expense ${$(bde)} / Cr Allowance for Doubtful Accounts ${$(bde)}. This matches the expense to the year of the sales.`,
          `Net realizable value = ${$(ar)} − ${$(req)} = <strong>${$(ar - req)}</strong>. The allowance is a contra-asset reported right under A/R.`,
          `Write-off: Dr Allowance ${$(wo)} / Cr Accounts Receivable ${$(wo)}. No expense is recorded here, because it was already estimated last year.`
        ]
      };
  } },
  { title: "Percentage of receivables method 📊", gen() {
      const ar = ri(50, 200) * 1000, pct = pick([2, 3, 4, 5]), req = ar * pct / 100;
      const credit = Math.random() < 0.6, bal = Math.max(10, Math.round(req * ri(10, 60) / 100 / 10) * 10);
      const bde = credit ? req - bal : req + bal;
      return {
        text: `<p>Glitter Gym's year-end Accounts Receivable is ${$(ar)}. It estimates ${pct}% will be uncollectible.
          The allowance has a <strong>${credit ? "credit" : "debit"} balance of ${$(bal)}</strong> before adjusting.</p>`,
        fields: [N("Required ending allowance", req), N("Bad debt expense", bde),
          J("Adjusting entry", [["Bad Debt Expense", bde, 0], ["Allowance for Doubtful Accounts", 0, bde]], ["Accounts Receivable", "Cash"])],
        steps: [
          `Target = ${$(ar)} × ${pct}% = <strong>${$(req)}</strong>`,
          credit ? `Expense = ${$(req)} − ${$(bal)} credit already there = <strong>${$(bde)}</strong>` : `Expense = ${$(req)} + ${$(bal)} debit to fill in = <strong>${$(bde)}</strong>`,
          `Dr Bad Debt Expense / Cr Allowance for Doubtful Accounts for ${$(bde)}.`
        ]
      };
  } },
  { title: "Notes receivable from start to finish 📝", gen() {
      const p = ri(5, 30) * 1000, rate = pick([6, 8, 9, 10, 12]), start = ri(7, 10), term = pick([6, 9, 12]);
      const m1 = 12 - start, accrued = round(p * rate / 100 * m1 / 12), total = round(p * rate / 100 * term / 12), rest = round(total - accrued);
      const matMonth = MONTHS[(start + term) % 12];
      return {
        text: `<p>On ${MONTHS[start]} 1, Rosé Rentals lends a customer ${$(p)} cash, accepting a ${term}-month, ${rate}% note.
          The company's year ends December 31. The customer pays in full on ${matMonth} 1 of next year.</p>`,
        fields: [
          J(`${MONTHS[start]} 1: accept the note`, [["Notes Receivable", p, 0], ["Cash", 0, p]], ["Interest Revenue", "Accounts Receivable", "Interest Receivable"]),
          N("Interest earned by December 31", accrued),
          J("December 31: accrue interest", [["Interest Receivable", accrued, 0], ["Interest Revenue", 0, accrued]], ["Cash", "Notes Receivable", "Interest Expense"]),
          N("Total interest over the life of the note", total),
          J(`${matMonth} 1, next year: collect at maturity`, [["Cash", p + total, 0], ["Notes Receivable", 0, p], ["Interest Receivable", 0, accrued], ["Interest Revenue", 0, rest]], ["Interest Expense", "Accounts Receivable"])
        ],
        steps: [
          `Lending cash for a note: Dr Notes Receivable ${$(p)} / Cr Cash ${$(p)}.`,
          `Interest = Principal × Rate × Time. ${MONTHS[start]} 1 to Dec 31 is ${m1} months: ${$(p)} × ${rate}% × ${m1}/12 = <strong>${$(accrued)}</strong>.`,
          `Dec 31: Dr Interest Receivable ${$(accrued)} / Cr Interest Revenue ${$(accrued)}, because it was earned this year even though it isn't collected yet.`,
          `Total interest = ${$(p)} × ${rate}% × ${term}/12 = <strong>${$(total)}</strong>. The part earned next year is ${$(total)} − ${$(accrued)} = ${$(rest)}.`,
          `Maturity: Dr Cash ${$(p + total)}; Cr Notes Receivable ${$(p)}, Cr Interest Receivable ${$(accrued)}, Cr Interest Revenue ${$(rest)}.`
        ]
      };
  } },
  { title: "A/R turnover & days to collect 💸", gen() {
      const sales = ri(300, 900) * 1000, beg = ri(30, 90) * 1000, end = ri(30, 90) * 1000;
      const avg = (beg + end) / 2, turn = sales / avg, days = 365 / turn;
      return {
        text: `<p>Shimmer Salon Supply: net credit sales ${$(sales)}, beginning net A/R ${$(beg)}, ending net A/R ${$(end)}.</p>`,
        fields: [N("Average net accounts receivable", avg), N("A/R turnover (2 decimals)", round(turn, 2), { tol: 0.01 }),
          N("Days to collect (1 decimal)", round(days, 1), { tol: 0.3 })],
        steps: [
          `Average A/R = (${$(beg)} + ${$(end)}) ÷ 2 = <strong>${$(avg)}</strong>`,
          `A/R turnover = Net credit sales ÷ Average A/R = <strong>${round(turn, 2)} times</strong>`,
          `Days to collect = 365 ÷ ${round(turn, 2)} = <strong>${round(days, 1)} days</strong>, about how long customers take to pay. Lower is better.`
        ]
      };
  } },
  { title: "Quick check: receivables 💳", fixed: true, gen() {
      return { text: "", fields: [
        Q("What kind of account is Allowance for Doubtful Accounts?",
          ["An expense", "A liability", "A contra-asset", "Revenue"], 2,
          "It's a contra-asset with a normal credit balance. It sits under A/R and reduces it to net realizable value."),
        Q("Why do companies estimate bad debts instead of waiting for customers to stop paying?",
          ["To pay less tax", "To match the expense with the sales that caused it (expense recognition)", "Because the bank requires it", "To increase net income"], 1,
          "The allowance method records bad debt expense in the same period as the credit sales: the matching (expense recognition) principle."),
        Q("Factoring receivables means…",
          ["Charging customers interest", "Selling receivables to another company to get cash sooner", "Writing off bad accounts", "Aging the receivables"], 1,
          "The company gets cash right away and pays a fee to the factor."),
        Q("Which is a DISADVANTAGE of extending credit to customers?",
          ["More customers can buy", "Higher sales", "Some customers never pay, and cash comes in later", "Builds customer loyalty"], 2,
          "Credit boosts sales, but it brings bad debts, delayed cash and the cost of tracking receivables."),
        Q("Which would help a company collect faster?",
          ["Longer payment terms", "Offering a discount for early payment", "Raising prices", "Stopping all sales on credit checks"], 1,
          "Early-payment discounts, tighter credit checks, factoring and accepting credit cards all speed up collections.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 9 ------------------------------ */
{ id: "ch9", name: "Ch 9 · Long-lived assets", blurb: "Basket purchases, depreciation, partial years, disposals, and fixed asset turnover.",
  problems: [
  { title: "Basket purchase 🧺", gen() {
      const split = pick([[20, 50, 30], [25, 60, 15], [30, 55, 15], [10, 70, 20], [40, 45, 15], [35, 50, 15]]);
      const k = ri(2, 9) * 1000, apps = split.map(s => s * k);
      const total = ri(30, 90) * 10000, alloc = split.map(s => total * s / 100);
      const names = ["Land", "Building", "Equipment"];
      return {
        text: `<p>Sugar Studio buys a land, building and equipment package for one price: <strong>${$(total)}</strong> cash.
          An appraiser values them separately at: Land ${$(apps[0])}, Building ${$(apps[1])}, Equipment ${$(apps[2])}.</p>`,
        fields: [
          N("Cost assigned to Land", alloc[0]), N("Cost assigned to Building", alloc[1]), N("Cost assigned to Equipment", alloc[2]),
          J("Record the purchase", [["Land", alloc[0], 0], ["Building", alloc[1], 0], ["Equipment", alloc[2], 0], ["Cash", 0, total]], ["Depreciation Expense", "Notes Payable"])
        ],
        steps: [
          `Total appraised value = ${apps.map($).join(" + ")} = ${$(apps[0] + apps[1] + apps[2])}.`,
          `Each asset's share: Land ${split[0]}%, Building ${split[1]}%, Equipment ${split[2]}%.`,
          ...names.map((n, i) => `${n}: ${$(total)} × ${split[i]}% = <strong>${$(alloc[i])}</strong>`),
          `Entry: debit each asset for its share, credit Cash ${$(total)}. You record what you PAID, split by appraised value, not the appraised amounts themselves.`
        ]
      };
  } },
  { title: "Straight-line depreciation with a partial year 📅", gen() {
      const life = pick([4, 5, 8, 10]), annual = ri(2, 10) * 1200, resid = ri(1, 6) * 1000;
      const cost = annual * life + resid, m = ri(1, 9), months1 = 12 - m;
      const y1 = annual * months1 / 12, accum2 = y1 + annual;
      return {
        text: `<p>On ${MONTHS[m]} 1 of Year 1, Bella's Bakery buys a commercial oven for ${$(cost)}. It should last ${life} years
          and be worth ${$(resid)} at the end (residual value). The year ends December 31. Use straight-line.</p>`,
        fields: [
          N("Depreciation for a full year", annual), N("Depreciation for Year 1", y1),
          J("Year 1 depreciation entry", [["Depreciation Expense", y1, 0], ["Accumulated Depreciation", 0, y1]], ["Equipment", "Cash", "Repairs Expense"]),
          N("Accumulated depreciation at the end of Year 2", accum2), N("Book (carrying) value at the end of Year 2", cost - accum2)
        ],
        steps: [
          `Full year = (Cost − Residual) ÷ Life = (${$(cost)} − ${$(resid)}) ÷ ${life} = <strong>${$(annual)}</strong>`,
          `Owned ${MONTHS[m]} 1 to Dec 31 = ${months1} months, so Year 1 = ${$(annual)} × ${months1}/12 = <strong>${$(y1)}</strong>`,
          `Entry: Dr Depreciation Expense / Cr Accumulated Depreciation (a contra-asset) for ${$(y1)}.`,
          `End of Year 2: ${$(y1)} + ${$(annual)} = <strong>${$(accum2)}</strong> accumulated.`,
          `Book value = Cost − Accumulated depreciation = ${$(cost)} − ${$(accum2)} = <strong>${$(cost - accum2)}</strong>`
        ]
      };
  } },
  { title: "Selling an old asset 💰", gen() {
      const cost = ri(20, 60) * 1000, accum = Math.round(cost * ri(30, 80) / 100 / 100) * 100, bv = cost - accum;
      let diff = ri(1, 20) * 100; if (Math.random() < 0.5) diff = -diff;
      const sale = Math.max(100, bv + diff), gl = sale - bv, gain = gl > 0;
      const lines = [["Cash", sale, 0], ["Accumulated Depreciation", accum, 0], ["Equipment", 0, cost]];
      lines.push(gain ? ["Gain on Disposal", 0, gl] : ["Loss on Disposal", -gl, 0]);
      return {
        text: `<p>Pink Pilates sells a reformer machine for <strong>${$(sale)}</strong> cash. The machine cost ${$(cost)}
          and has accumulated depreciation of ${$(accum)} on the date of sale.</p>`,
        fields: [
          N("Book value on the date of sale", bv),
          S("Is there a gain or a loss?", ["Gain", "Loss"], gain ? "Gain" : "Loss"),
          N("Amount of the gain or loss", Math.abs(gl)),
          J("Record the sale", lines, gain ? ["Loss on Disposal", "Depreciation Expense"] : ["Gain on Disposal", "Depreciation Expense"])
        ],
        steps: [
          `Book value = ${$(cost)} − ${$(accum)} = <strong>${$(bv)}</strong>`,
          `Cash received ${$(sale)} vs book value ${$(bv)}: ${gain ? `received MORE, so a <strong>gain of ${$(gl)}</strong>` : `received LESS, so a <strong>loss of ${$(-gl)}</strong>`}.`,
          `Entry: Dr Cash ${$(sale)}, Dr Accumulated Depreciation ${$(accum)}${gain ? "" : `, Dr Loss on Disposal ${$(-gl)}`}; Cr Equipment ${$(cost)}${gain ? `, Cr Gain on Disposal ${$(gl)}` : ""}.`,
          "Both the asset AND its accumulated depreciation come off the books."
        ]
      };
  } },
  { title: "Fixed asset turnover ⚙️", gen() {
      const sales = ri(400, 1200) * 1000, beg = ri(100, 400) * 1000, end = ri(100, 400) * 1000;
      const avg = (beg + end) / 2, t = sales / avg;
      return {
        text: `<p>Ribbon Rentals: net sales ${$(sales)}, net fixed assets ${$(beg)} at the start of the year and ${$(end)} at the end.</p>`,
        fields: [N("Average net fixed assets", avg), N("Fixed asset turnover (2 decimals)", round(t, 2), { tol: 0.01 })],
        steps: [`Average = (${$(beg)} + ${$(end)}) ÷ 2 = ${$(avg)}`,
          `Turnover = Net sales ÷ Average net fixed assets = <strong>${round(t, 2)}</strong>, meaning ${$(round(t, 2))} of sales for every $1 invested in fixed assets. Higher means the assets are used more efficiently.`]
      };
  } },
  { title: "Quick check: long-lived assets 🏗️", fixed: true, gen() {
      return { text: "", fields: [
        Q("Which cost should be CAPITALIZED (added to the asset)?",
          ["Routine oil change on a delivery van", "Shipping and installation for new equipment", "Monthly cleaning of the store", "Replacing a light bulb"], 1,
          "Any cost needed to get an asset ready to use (price, shipping, installation, testing) is capitalized. Routine upkeep is expensed."),
        Q("Replacing a delivery van's engine so it lasts 4 more years is…",
          ["An ordinary repair (expense)", "An extraordinary repair (capitalize)", "Revenue", "A liability"], 1,
          "It extends the asset's life, so it's capitalized. Ordinary repairs just keep it running and are expensed."),
        Q("Which is an INTANGIBLE asset?",
          ["Building", "Delivery truck", "Patent", "Land"], 2,
          "Intangible assets have no physical form: patents, trademarks, copyrights, goodwill."),
        Q("Accumulated depreciation is reported…",
          ["As an expense on the income statement", "On the balance sheet, subtracted from the asset's cost", "As a liability", "In retained earnings"], 1,
          "It's a contra-asset: Cost − Accumulated depreciation = Book (carrying) value.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 10 ----------------------------- */
{ id: "ch10", name: "Ch 10 · Liabilities", blurb: "Sales tax, notes payable, bonds at face, and debt ratios.",
  problems: [
  { title: "Sales tax 🧾", gen() {
      const rev = ri(20, 200) * 100, rate = pick([5, 6, 7, 8]), tax = rev * rate / 100, total = rev + tax;
      return {
        text: `<p>Blush Beauty's register collected <strong>${$(total)}</strong> today. That total INCLUDES ${rate}% sales tax.</p>`,
        fields: [N("Sales revenue", rev), N("Sales tax payable", tax),
          J("Record the day's sales", [["Cash", total, 0], ["Sales Revenue", 0, rev], ["Sales Tax Payable", 0, tax]], ["Sales Tax Expense", "Accounts Receivable"])],
        steps: [
          `Total = Revenue × (1 + rate), so Revenue = ${$(total)} ÷ 1.${String(rate).padStart(2, "0")} = <strong>${$(rev)}</strong>`,
          `Sales tax = ${$(total)} − ${$(rev)} = <strong>${$(tax)}</strong>. It belongs to the state, so it's a liability, not revenue.`,
          `Entry: Dr Cash ${$(total)} / Cr Sales Revenue ${$(rev)} / Cr Sales Tax Payable ${$(tax)}.`
        ]
      };
  } },
  { title: "Notes payable from start to finish 🏦", gen() {
      const p = ri(10, 60) * 1000, rate = pick([6, 8, 9, 10, 12]), start = ri(7, 10), term = pick([6, 9, 12]);
      const m1 = 12 - start, accrued = round(p * rate / 100 * m1 / 12), total = round(p * rate / 100 * term / 12), rest = round(total - accrued);
      const matMonth = MONTHS[(start + term) % 12];
      return {
        text: `<p>On ${MONTHS[start]} 1, Tutu Dance Studio borrows ${$(p)} from the bank on a ${term}-month, ${rate}% note.
          Its year ends December 31. It repays everything on ${matMonth} 1 of next year.</p>`,
        fields: [
          J(`${MONTHS[start]} 1: borrow`, [["Cash", p, 0], ["Notes Payable", 0, p]], ["Interest Expense", "Interest Payable", "Notes Receivable"]),
          N("Interest owed by December 31", accrued),
          J("December 31: accrue interest", [["Interest Expense", accrued, 0], ["Interest Payable", 0, accrued]], ["Cash", "Notes Payable", "Interest Revenue"]),
          J(`${matMonth} 1, next year: repay`, [["Notes Payable", p, 0], ["Interest Payable", accrued, 0], ["Interest Expense", rest, 0], ["Cash", 0, p + total]], ["Interest Revenue", "Notes Receivable"])
        ],
        steps: [
          `Borrowing: Dr Cash / Cr Notes Payable ${$(p)}.`,
          `Interest through Dec 31 = ${$(p)} × ${rate}% × ${m1}/12 = <strong>${$(accrued)}</strong>, recorded as Dr Interest Expense / Cr Interest Payable.`,
          `Total interest = ${$(p)} × ${rate}% × ${term}/12 = ${$(total)}. This year's share is ${$(rest)}.`,
          `Repayment: Dr Notes Payable ${$(p)}, Dr Interest Payable ${$(accrued)}, Dr Interest Expense ${$(rest)} / Cr Cash ${$(p + total)}.`,
          "Reminder: if part of a long-term note is due within the next year, that part is reported as a CURRENT liability (current portion of long-term debt)."
        ]
      };
  } },
  { title: "Bonds issued at face value 📜", gen() {
      const face = ri(1, 10) * 100000, rate = pick([4, 5, 6, 8]), years = pick([5, 10, 20]), semi = face * rate / 100 / 2;
      return {
        text: `<p>On January 1, Pearl Spa issues ${$(face)} of ${years}-year, ${rate}% bonds at face value.
          Interest is paid twice a year, on June 30 and December 31.</p>`,
        fields: [
          J("January 1: issue the bonds", [["Cash", face, 0], ["Bonds Payable", 0, face]], ["Interest Expense", "Notes Payable", "Common Stock"]),
          N("Interest paid each June 30 and December 31", semi),
          J("June 30: pay interest", [["Interest Expense", semi, 0], ["Cash", 0, semi]], ["Bonds Payable", "Interest Revenue"])
        ],
        steps: [
          `Issued at face, so cash received = face: Dr Cash / Cr Bonds Payable ${$(face)}.`,
          `Each payment = Face × Rate × 6/12 = ${$(face)} × ${rate}% ÷ 2 = <strong>${$(semi)}</strong>`,
          `Dr Interest Expense / Cr Cash ${$(semi)}.`,
          `The three key elements: face value (${$(face)}), maturity date (${years} years), and stated interest rate (${rate}%).`
        ]
      };
  } },
  { title: "Times interest earned & debt to assets 📐", gen() {
      const ni = ri(50, 300) * 1000, int = ri(5, 40) * 1000, tax = Math.round(ni * 0.25 / 1000) * 1000;
      const ta = ri(500, 2000) * 1000, tl = Math.round(ta * ri(25, 70) / 100 / 1000) * 1000;
      const tie = (ni + int + tax) / int, da = tl / ta * 100;
      return {
        text: `<p>Lace & Co.: net income ${$(ni)}, interest expense ${$(int)}, income tax expense ${$(tax)},
          total liabilities ${$(tl)}, total assets ${$(ta)}.</p>`,
        fields: [N("Times interest earned (2 decimals)", round(tie, 2), { tol: 0.01 }), N("Debt to assets (%, 1 decimal)", round(da, 1), { tol: 0.1 })],
        steps: [
          `TIE = (Net income + Interest + Taxes) ÷ Interest = (${$(ni)} + ${$(int)} + ${$(tax)}) ÷ ${$(int)} = <strong>${round(tie, 2)} times</strong>. Profit covers interest that many times, and higher is safer.`,
          `Debt to assets = Total liabilities ÷ Total assets = <strong>${round(da, 1)}%</strong>. That share of the assets is financed by debt, and lower means less risk.`
        ]
      };
  } }
]},

/* ------------------------------ Chapter 11 ----------------------------- */
{ id: "ch11", name: "Ch 11 · Stockholders' equity", blurb: "Stock issuance, treasury stock, dividends, preferred stock, EPS, and ROE.",
  problems: [
  { title: "Authorized, issued, outstanding & treasury 🎟️", gen() {
      const auth = ri(5, 20) * 100000, issued = Math.round(auth * ri(30, 80) / 100 / 1000) * 1000, treas = ri(1, 20) * 1000;
      return {
        text: `<p>Velvet Inc.'s charter allows ${num(auth)} shares. It has sold ${num(issued)} shares to investors and later bought back ${num(treas)} of them.</p>`,
        fields: [N("Shares authorized", auth), N("Shares issued", issued), N("Shares in treasury", treas), N("Shares outstanding", issued - treas)],
        steps: [`Authorized = the most the company may ever issue = ${num(auth)}.`, `Issued = sold at some point = ${num(issued)}.`,
          `Treasury = issued shares the company bought back = ${num(treas)}.`, `Outstanding = Issued − Treasury = <strong>${num(issued - treas)}</strong>. These are the shares in investors' hands, and they're the ones that get dividends.`]
      };
  } },
  { title: "Issuing stock & buying treasury stock 💵", gen() {
      const n = ri(5, 50) * 1000, par = pick([0.01, 0.1, 1, 2, 5]), price = ri(8, 40);
      const t = ri(1, 5) * 500, tp = price + ri(1, 6);
      return {
        text: `<p>Petal Corp. issues ${num(n)} shares of $${par} par common stock for $${price} cash per share.
          Months later, it buys back ${num(t)} shares at $${tp} per share.</p>`,
        fields: [
          J("Issue the stock", [["Cash", n * price, 0], ["Common Stock", 0, round(n * par)], ["Additional Paid-in Capital", 0, round(n * (price - par))]], ["Retained Earnings", "Treasury Stock", "Dividends Payable"]),
          J("Buy treasury stock", [["Treasury Stock", t * tp, 0], ["Cash", 0, t * tp]], ["Common Stock", "Retained Earnings", "Additional Paid-in Capital"]),
          Q("Where is Treasury Stock reported?", ["As an asset", "As a liability", "As a contra-equity account that reduces stockholders' equity", "On the income statement"], 2,
            "Treasury stock has a debit balance and is subtracted in the stockholders' equity section.")
        ],
        steps: [
          `Cash = ${num(n)} × $${price} = ${$(n * price)}. Common Stock gets only par: ${num(n)} × $${par} = ${$(round(n * par))}.`,
          `Everything above par goes to Additional Paid-in Capital: ${$(n * price)} − ${$(round(n * par))} = ${$(round(n * (price - par)))}.`,
          `Treasury stock is recorded at cost: ${num(t)} × $${tp} = ${$(t * tp)}. Dr Treasury Stock / Cr Cash.`
        ]
      };
  } },
  { title: "Cash dividends 🎁", gen() {
      const issued = ri(20, 100) * 1000, treas = ri(1, 10) * 1000, d = pick([0.25, 0.4, 0.5, 0.75, 1, 1.5]);
      const out = issued - treas, total = round(out * d);
      return {
        text: `<p>Silk Co. has ${num(issued)} shares issued and ${num(treas)} in treasury. On March 1 its board declares a
          $${d.toFixed(2)} per share cash dividend, payable April 15 to stockholders of record on March 20.</p>`,
        fields: [
          N("Shares that receive the dividend", out), N("Total dividend", total),
          J("March 1: declaration", [[["Retained Earnings", "Dividends"], total, 0], ["Dividends Payable", 0, total]], ["Cash", "Dividend Expense", "Common Stock"]),
          Q("What entry is made on March 20, the date of record?", ["Debit Dividends Payable", "No entry", "Credit Cash", "Debit Retained Earnings"], 1,
            "The record date only decides WHO gets paid. No journal entry."),
          J("April 15: payment", [["Dividends Payable", total, 0], ["Cash", 0, total]], ["Retained Earnings", "Dividend Expense"])
        ],
        steps: [
          `Dividends are NOT paid on treasury stock: ${num(issued)} − ${num(treas)} = <strong>${num(out)}</strong> outstanding shares.`,
          `Total = ${num(out)} × $${d.toFixed(2)} = <strong>${$(total)}</strong>`,
          `Declaration date creates the liability: Dr Retained Earnings (or Dividends) / Cr Dividends Payable. (Some classes debit a Dividends account that closes to Retained Earnings. Either works here.)`,
          "Date of record: no entry. Payment date: Dr Dividends Payable / Cr Cash.",
          "Effect: retained earnings, and so total stockholders' equity, goes DOWN by the dividend. Dividends are not an expense."
        ]
      };
  } },
  { title: "Preferred stock & dividends in arrears ⭐", gen() {
      const n = ri(1, 10) * 1000, par = pick([50, 100]), rate = pick([5, 6, 8]), annual = n * par * rate / 100;
      const years = ri(1, 2), cumulative = Math.random() < 0.65;
      const declared = Math.round(annual * (years + 1 + ri(2, 15) / 10) / 1000) * 1000;
      const arrears = cumulative ? annual * years : 0;
      const pref = Math.min(declared, arrears + annual), common = declared - pref;
      return {
        text: `<p>Ivy Inc. has ${num(n)} shares of ${rate}%, $${par} par <strong>${cumulative ? "cumulative" : "noncumulative"}</strong> preferred stock.
          It paid no dividends for the past ${years} year${years > 1 ? "s" : ""}. This year it declares ${$(declared)} in total dividends.</p>`,
        fields: [N("Preferred dividend for one year", annual), N("Dividends in arrears at the start of this year", arrears),
          N("Paid to preferred stockholders this year", pref), N("Paid to common stockholders this year", common)],
        steps: [
          `One year's preferred dividend = ${num(n)} × $${par} × ${rate}% = <strong>${$(annual)}</strong>`,
          cumulative ? `Cumulative: missed dividends pile up. ${years} year${years > 1 ? "s" : ""} × ${$(annual)} = <strong>${$(arrears)}</strong> in arrears. (Arrears are NOT a liability until declared, just disclosed in the notes.)`
            : "Noncumulative: missed dividends are gone forever, so arrears = <strong>$0</strong>.",
          `Preferred gets paid first: ${cumulative ? `${$(arrears)} + ${$(annual)}` : $(annual)} = <strong>${$(pref)}</strong>.`,
          `Common gets what's left: ${$(declared)} − ${$(pref)} = <strong>${$(common)}</strong>.`
        ]
      };
  } },
  { title: "Earnings per share & return on equity 🌟", gen() {
      const ni = ri(100, 600) * 1000, prefDiv = ri(0, 8) * 5000, shares = ri(50, 300) * 1000;
      const beg = ri(800, 2500) * 1000, end = beg + ri(-100, 300) * 1000;
      const eps = (ni - prefDiv) / shares, roe = ni / ((beg + end) / 2) * 100;
      return {
        text: `<p>Gloss Group: net income ${$(ni)}, preferred dividends ${$(prefDiv)}, average common shares outstanding ${num(shares)},
          total stockholders' equity ${$(beg)} at the start of the year and ${$(end)} at the end.</p>`,
        fields: [N("Earnings per share (2 decimals)", round(eps, 2), { tol: 0.01 }), N("Return on equity (%, 1 decimal)", round(roe, 1), { tol: 0.1 })],
        steps: [
          `EPS = (Net income − Preferred dividends) ÷ Average common shares = (${$(ni)} − ${$(prefDiv)}) ÷ ${num(shares)} = <strong>$${round(eps, 2).toFixed(2)}</strong> earned for each common share.`,
          `ROE = Net income ÷ Average stockholders' equity = ${$(ni)} ÷ ${$((beg + end) / 2)} = <strong>${round(roe, 1)}%</strong>: profit earned for every dollar owners have invested.`
        ]
      };
  } },
  { title: "Quick check: stock 🎀", fixed: true, gen() {
      return { text: "", fields: [
        Q("A 2-for-1 stock split…",
          ["Cuts total stockholders' equity in half", "Doubles the shares and halves par value, but doesn't change any equity account balances", "Moves money from retained earnings to common stock", "Requires paying cash"], 1,
          "A split just slices the same pie into more pieces. No journal entry changes the balances."),
        Q("A small stock dividend…",
          ["Decreases total stockholders' equity", "Moves amounts from retained earnings into common stock and APIC, leaving total equity the same", "Is paid in cash", "Increases liabilities"], 1,
          "Retained earnings goes down and paid-in capital goes up by the same amount."),
        Q("Which is a benefit of owning common stock?",
          ["Guaranteed fixed dividends", "Voting rights and sharing in dividends when declared", "First claim on assets before creditors", "Interest payments"], 1,
          "Common stockholders can vote, receive dividends if declared, and have a residual claim on assets after creditors."),
        Q("Preferred stockholders usually…",
          ["Vote on everything", "Receive dividends before common stockholders", "Never receive dividends", "Are creditors of the company"], 1,
          "Preferred means preference for dividends (and for assets if the company liquidates), usually without voting rights."),
        Q("What does par value represent?",
          ["The stock's market price", "A legal amount per share printed in the charter, used to record Common Stock", "The dividend per share", "The book value per share"], 1,
          "Par is a legal minimum. It has nothing to do with market value, and anything paid above par goes to APIC.")
      ], steps: [] };
  } }
]},

/* ------------------------------ Chapter 12 ----------------------------- */
{ id: "ch12", name: "Ch 12 · Cash flows", blurb: "Classifying cash flows and the indirect method.",
  problems: [
  { title: "Sort the cash flows 🗂️", gen() {
      const pool = [
        ["Collected cash from customers", "Operating"], ["Paid employee salaries", "Operating"], ["Paid interest on a bank loan", "Operating"],
        ["Paid income taxes", "Operating"], ["Bought equipment with cash", "Investing"], ["Sold land for cash", "Investing"],
        ["Bought another company's stock as an investment", "Investing"], ["Lent cash to another company (note receivable)", "Investing"],
        ["Issued common stock for cash", "Financing"], ["Paid cash dividends", "Financing"], ["Repaid the principal on a bank loan", "Financing"],
        ["Bought treasury stock", "Financing"], ["Borrowed cash from the bank", "Financing"],
        ["Bought a building by signing a note payable", "Noncash (disclosed separately)"], ["Converted bonds into common stock", "Noncash (disclosed separately)"]
      ];
      const opts = ["Operating", "Investing", "Financing", "Noncash (disclosed separately)"];
      const chosen = shuffle(pool).slice(0, 8);
      return {
        text: "<p>Where does each item go on the statement of cash flows?</p>",
        fields: chosen.map(c => S(c[0], opts, c[1])),
        steps: [
          "<strong>Operating</strong>: day-to-day business (customers, suppliers, employees, interest, taxes).",
          "<strong>Investing</strong>: buying and selling long-term assets and investments, and lending money.",
          "<strong>Financing</strong>: getting money from or returning it to owners and lenders (stock, dividends, borrowing, repaying principal, treasury stock).",
          "<strong>Noncash</strong>: big investing or financing deals with no cash (like buying with a note) are reported in a separate schedule or note, not in the three sections.",
          ...chosen.map(c => `${c[0]} → <strong>${c[1]}</strong>`)
        ]
      };
  } },
  { title: "Indirect method: cash from operations 💧", gen() {
      const ni = ri(40, 150) * 1000, dep = ri(5, 30) * 1000;
      const gainOrLoss = Math.random() < 0.5 ? ri(1, 8) * 1000 : -ri(1, 8) * 1000; // + gain, − loss
      const ch = () => (Math.random() < 0.5 ? 1 : -1) * ri(1, 12) * 1000;
      const dAR = ch(), dInv = ch(), dPre = ch(), dAP = ch(), dAcc = ch();
      const begs = [ri(30, 80) * 1000, ri(40, 90) * 1000, ri(5, 20) * 1000, ri(20, 60) * 1000, ri(5, 25) * 1000];
      const rows = [["Accounts Receivable", dAR, true], ["Inventory", dInv, true], ["Prepaid Expenses", dPre, true],
        ["Accounts Payable", dAP, false], ["Accrued Liabilities", dAcc, false]];
      const adj = rows.map(r => r[2] ? -r[1] : r[1]);
      const glAdj = -gainOrLoss;
      const total = ni + dep + glAdj + adj.reduce((s, x) => s + x, 0);
      const sign = n => (n >= 0 ? "+" : "−") + $(Math.abs(n)).replace("−", "");
      return {
        text: `<p>Rosy Retail reports net income of <strong>${$(ni)}</strong>, depreciation expense of ${$(dep)}, and a
          <strong>${gainOrLoss > 0 ? "gain" : "loss"} of ${$(Math.abs(gainOrLoss))}</strong> on selling equipment. Current account balances:</p>
          <table><tr><th>Account</th><th class="num">Beginning</th><th class="num">Ending</th></tr>
          ${rows.map((r, i) => `<tr><td>${r[0]}</td><td class="num">${$(begs[i])}</td><td class="num">${$(begs[i] + r[1])}</td></tr>`).join("")}</table>
          <p class="hint">Enter each adjustment with its sign: positive to add, negative (like -2000) to subtract.</p>`,
        fields: [
          N("Depreciation", dep), N(`${gainOrLoss > 0 ? "Gain" : "Loss"} on sale of equipment`, glAdj),
          ...rows.map((r, i) => N(`Change in ${r[0]}`, adj[i])),
          N("Net cash provided by (used in) operating activities", total)
        ],
        steps: [
          `Start with net income ${$(ni)}.`,
          `Add back depreciation ${$(dep)}: it was an expense, but no cash left.`,
          gainOrLoss > 0 ? `Subtract the gain (${$(gainOrLoss)}): the sale's cash goes in investing, so remove the gain from operating.` : `Add back the loss (${$(-gainOrLoss)}): it lowered net income, but it wasn't a cash payment.`,
          "Current ASSETS: an increase means cash was used, so subtract. A decrease means cash came in, so add.",
          "Current LIABILITIES: an increase means you haven't paid yet, so add. A decrease means you paid, so subtract.",
          ...rows.map((r, i) => `${r[0]} ${r[1] > 0 ? "increased" : "decreased"} ${$(Math.abs(r[1]))} → ${sign(adj[i])}`),
          `Total: <strong>${$(total)}</strong> net cash ${total >= 0 ? "provided by" : "used in"} operating activities.`
        ]
      };
  } },
  { title: "Quick check: cash flows 💧", fixed: true, gen() {
      return { text: "", fields: [
        Q("What is the main purpose of the statement of cash flows?",
          ["To show profit", "To explain how cash changed during the period, from operating, investing and financing activities", "To list assets and liabilities", "To show retained earnings"], 1,
          "It explains WHERE cash came from and where it went, which net income alone can't show."),
        Q("Why is depreciation ADDED BACK in the indirect method?",
          ["It's a source of cash", "It reduced net income but didn't use any cash", "It's a financing activity", "It increases assets"], 1,
          "Depreciation is a noncash expense, so you undo it to get from net income to cash."),
        Q("Accounts receivable went UP during the year. In the indirect method you…",
          ["Add the increase", "Subtract the increase", "Ignore it", "Put it in financing"], 1,
          "Revenue was recorded, but the cash hasn't come in yet, so subtract the increase."),
        Q("Buying land by issuing a note payable is reported…",
          ["In investing activities", "In financing activities", "As a significant noncash investing and financing activity, disclosed separately", "In operating activities"], 2,
          "No cash changed hands, so it goes in a separate noncash disclosure.")
      ], steps: [] };
  } }
]}
];
