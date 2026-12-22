// AI for Accountants and Finance Officers. Short course 44 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).
// Tax facts checked 22 Dec 2026: URA (EFRIS; annual VAT threshold UGX 300 million from 1 July 2026, before that 150 million); monthly returns generally due
// on the 15th of the following month; NSSF 5% employee + 10% employer. Learners are told to confirm at ura.go.ug and nssfug.org.

export const META = {
  slug: "ai-for-accountants", prefix: "ac", cert: "ACCT", file: "accountantsCourse", transcriptsName: "ACCOUNTANTS_TRANSCRIPTS",
  title: "AI for Accountants and Finance Officers",
  short: "AI for Accountants",
  tagline: "Save hours on reconciliations, spreadsheets and reports without risking confidentiality or accuracy. Learn safe use, clear working papers, better commentary and a checking routine you can defend. Free, with a certificate.",
  hours: "2 hours", level: "Pro",
  heroTitle: "Faster month-ends. Numbers you can defend.",
  spokenToWritten: [["Chat G P T", "ChatGPT"], ["U R A", "URA"], ["N S S F", "NSSF"], ["EFRIS", "EFRIS"], ["V A T", "VAT"], ["P A Y E", "PAYE"], ["C S V", "CSV"], ["N G O", "NGO"]],
  outcomes: [
    "Decide which finance work is safe to do with AI, and which is not",
    "Mask client and staff data before you use it",
    "Use AI to build formulas and reconciliation steps, then test them",
    "Write clear variance commentary based on real causes",
    "Check tax questions with URA and the law, not with AI",
    "Keep a review trail that you and an auditor can follow"
  ],
  audience: ["Accountants and assistants in firms and companies", "Finance officers in NGOs, schools and SACCOs", "Bookkeepers for small businesses", "Accounting students preparing for work"],
  faq: [
    { q: "Do I need accounting experience?", a: "It helps. The course assumes you know basics such as a cashbook, a bank statement and a trial balance. It does not teach bookkeeping from the beginning." },
    { q: "Is this tax advice?", a: "No. The tax examples were checked in December 2026 and tax rules change. Confirm with the Uganda Revenue Authority (URA), the law or a registered tax agent." },
    { q: "Can AI do my reconciliation?", a: "It can suggest formulas, steps and likely reasons for differences. You match, investigate, correct and sign." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Safe use and clean data", blurb: "What may go into AI, what may not, and how to prepare data.", lessons: [1, 2], quiz: [
    ["Which task is safest to give to a public AI tool?", ["Explain how a formula works", "Upload the full payroll", "Paste a client's bank statement", "Share the online banking password"], 0, "General questions carry no private data."],
    ["Your employer has no rule about AI. Before using client data you should:", ["Ask for written permission and a policy", "Assume it is allowed", "Use it quietly", "Use a friend's account"], 0, "Confidentiality is a professional duty."],
    ["What is masking?", ["Replacing names and numbers that identify people with codes", "Hiding losses", "Deleting receipts", "Changing the profit"], 0, "The pattern stays, the identity goes."],
    ["AI gives you a total for a long list of numbers. You should:", ["Recalculate it in a spreadsheet", "Trust it", "Round it", "Ask it if it is sure"], 0, "Chat tools can make mistakes in sums."],
    ["Dates appear as 03/04/26 and 4 Mar 2026. What is the first step?", ["Put all dates in one clear format", "Delete them", "Guess", "Send it to the auditor"], 0, "Mixed dates cause false differences."],
    ["Before you clean a data file, you should:", ["Keep an untouched copy of the original", "Delete the original", "Email it to everyone", "Print it"], 0, "You must be able to go back."]
  ] },
  { title: "Reconcile and report", blurb: "Match records with AI-built formulas, then explain the numbers in plain words.", lessons: [3, 4], quiz: [
    ["What does a bank reconciliation explain?", ["The difference between the cashbook and the bank statement", "The price of shares", "Staff attendance", "Customer opinions"], 0, "Each difference needs a reason."],
    ["Cashbook UGX 8,400,000, unpresented payments UGX 600,000, nothing else. The bank should show:", ["UGX 9,000,000", "UGX 7,800,000", "UGX 8,400,000", "UGX 600,000"], 0, "The payments have left the cashbook but not yet the bank: 8,400,000 + 600,000."],
    ["How do you test a formula AI wrote?", ["On a small sample where you already know the answer", "On the final report", "By reading it once", "You do not"], 0, "Test before you trust."],
    ["A small difference will not go away. You should:", ["Investigate and document it", "Add a balancing figure", "Delete a line", "Change the bank statement"], 0, "A forced balance can hide an error or a theft."],
    ["What makes a good variance comment?", ["What changed, by how much, why, and what happens next", "“Costs went up”", "A long paragraph with no number", "A guess from AI"], 0, "It helps the reader decide."],
    ["AI writes that sales fell because of heavy rain. You have no evidence. You should:", ["Find the real reason from sales records and people", "Publish it", "Change rain to sun", "Blame the auditor"], 0, "AI fills gaps with believable stories."]
  ] },
  { title: "Tax, checks and sign-off", blurb: "Check tax at the source, control every number, and sign with confidence.", lessons: [5, 6], quiz: [
    ["Where should you confirm a Ugandan tax rate or threshold?", ["URA and the current law", "An AI answer", "A 2019 slide", "A foreign website"], 0, "Rules change, often on the first of July."],
    ["From 1 July 2026, the annual turnover threshold for VAT registration is:", ["UGX 300 million", "UGX 15 million", "UGX 3 billion", "There is none"], 0, "It was UGX 150 million before. Confirm with URA."],
    ["What is EFRIS?", ["URA's system for electronic receipts and invoices", "A bank", "A type of loan", "A pension"], 0, "Electronic Fiscal Receipting and Invoicing Solution."],
    ["Total employee and employer NSSF contribution is:", ["15%: 5% from the employee and 10% from the employer", "50%", "5% in total", "1%"], 0, "Confirm the current rules with NSSF."],
    ["Who is responsible for a report that AI helped to write?", ["The person who signs it", "The AI company", "Nobody", "The printer"], 0, "Your name, your responsibility."],
    ["Which urgent request must be checked by calling a known number?", ["A message from “the director” to change a supplier's bank account", "A request for a stapler", "A meeting reminder", "A thank-you note"], 0, "This is a very common fraud."]
  ] }
];

export const LESSONS = [
{
  id: "ac0-l1", n: 0, mod: "Welcome", title: "Welcome to AI for Accountants", icon: "👋", line: "Faster, and still correct",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "AI for Accountants", sub: "And for finance officers and bookkeepers", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am glad you are here.", "This is A I for Accountants and Finance Officers, a free course from Welile School of A I. If you have ever sat in the office at eight in the evening, looking for a difference of four thousand shillings, this course is for you. In about two hours, you will learn where A I can save you time, and where it must not touch your work."] },
    { type: "big", eyebrow: "Why this course", title: "AI is good with words and patterns. It is careless with sums.", emoji: "🧮", lines: ["Use it for the first. Guard the second."],
      beats: ["A I assistants are good with words and patterns. They can explain a formula, suggest a format, or improve a comment. But they can be careless with sums, and they can sound very sure when they are wrong.", "So use them for the first, and guard the second. This is not a reason to stay away. It is a reason to work like the professional you are."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [["Safe use", "What may go in, and what may not"], ["Clean data", "Mask it and tidy it"], ["Reconcile", "Formulas, matches, differences"], ["Report", "Clear comments, real causes"], ["Tax questions", "Check at the source"], ["Review and sign", "A trail you can defend"]],
      beats: ["Here is our journey.", "First, safe use. What may go into A I, and what may not.", "Then, clean data. Mask it, and tidy it.", "Then, reconcile, with formulas, matches and differences.", "Then, report, with clear comments and real causes.", "Then, tax questions, checked at the source.", "And finally, review and sign, with a trail that you can defend."] },
    { type: "big", eyebrow: "Our one rule", title: "If you cannot explain a number, <span class=\"violet\">you cannot sign it.</span>", lines: ["No matter who, or what, produced it."],
      beats: ["Before we begin, our one rule. If you cannot explain a number, you cannot sign it.", "It does not matter whether it came from a colleague, a system or an A I. The auditor will ask you, not the machine. Let us begin."] }
  ]
},
{
  id: "ac1-l1", n: 1, mod: "Lesson 1", title: "What is safe to give to AI", icon: "🔐", line: "Confidential means confidential",
  summary: "Finance staff hold some of the most private information in any organisation. Sort tasks into three groups. Safe: general questions, formulas, templates and made-up examples. Only with permission and an approved tool: masked data and internal documents. Never in a public tool: payroll, bank statements, customer lists, passwords and unpublished results. Financial information is specially protected under Uganda's Data Protection and Privacy Act, and professional codes require confidentiality. Ask your employer or client for a written rule: which tool, which data, who approves. If data has been shared by mistake, report it at once.",
  points: ["Safe: general questions, formulas, templates", "With permission: masked data in an approved tool", "Never: payroll, bank statements, passwords", "Financial data has special legal protection", "Get a written rule from your employer", "Report mistakes at once"],
  tryIt: { title: "Sort your week", steps: ["List ten finance tasks you did this week.", "Mark each: safe, only with permission, or never.", "Draft a half-page AI rule for your office and show it to your manager."] },
  glossary: [["Confidentiality", "The duty to keep information private", "Not discussing a client's sales"], ["Approved tool", "Software your employer allows for work", "A business account with a contract"], ["Policy", "A written rule for the organisation", "“No payroll in public AI tools”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "What is safe to give to AI", sub: "Confidential means confidential",
      beats: ["Welcome to lesson one. An accountant is like a doctor for money. People show you what they show nobody else. So before we talk about speed, we talk about trust."] },
    { type: "cards", eyebrow: "Three groups", title: "Sort the task first", cols: 3, cards: [["🟢", "Safe", "General questions, formulas, templates"], ["🟠", "With permission", "Masked data, in an approved tool"], ["🔴", "Never", "Payroll, bank statements, passwords"]],
      beats: ["Sort every task into one of three groups.", "Safe. General questions, formulas, templates, and made up examples. How do I match two columns in Excel? Ask freely.", "Only with permission. Masked data and internal documents, in a tool that your employer has approved.", "And never, in a public tool. Payroll, bank statements, customer lists, passwords, and results that are not yet published."] },
    { type: "big", eyebrow: "The law", title: "Financial information is specially protected in Uganda.", emoji: "⚖️", lines: ["Data Protection and Privacy Act. Your professional code adds the duty of confidentiality."],
      beats: ["This is not only good manners. Uganda's Data Protection and Privacy Act lists financial information among the special kinds of personal data, which need extra care.", "Professional codes for accountants add a duty of confidentiality. So, I was only trying to save time, is not a defence."] },
    { type: "list", eyebrow: "Ask your employer", title: "A rule needs only four lines", items: [["Which tools", "Named, with a work account"], ["Which data", "Allowed, and never allowed"], ["Who approves", "One named person"], ["What we check", "Before anything is used"]],
      beats: ["Many offices have no rule yet. You can help to write one. It needs only four lines.", "Which tools. Named, and with a work account, not a personal one.", "Which data. What is allowed, and what is never allowed.", "Who approves. One named person.", "And what we check, before anything is used. Half a page is enough to protect the whole organisation."] },
    { type: "compare", eyebrow: "The same help, safely", title: "Ask about the method, not the client", left: ["🔴", "Risky", "Uploading a hotel's bank statement: “Find the errors.”"], right: ["🟢", "Safe", "“What usually causes differences between a cashbook and a bank statement?”"],
      beats: ["You can often get the same help safely.", "Risky. Uploading a hotel's bank statement, and asking A I to find the errors.", "Safe. What usually causes differences between a cashbook and a bank statement? Give me a checklist, with the most common first. You learn the method, and the client stays private."] },
    { type: "big", eyebrow: "If something goes wrong", title: "Report it the same day.", emoji: "🚨", lines: ["A quick report can be repaired. A hidden one grows."],
      beats: ["And if you share something by mistake? Report it to your manager the same day.", "The organisation may have to inform the Personal Data Protection Office, and it can take steps to limit the damage. A quick report can be repaired. A hidden one grows."] },
    { type: "try", eyebrow: "Your task", title: "Sort your week", items: ["List ten finance tasks", "Mark each: safe, permission, never", "Draft a four-line AI rule for your office"],
      beats: ["Your task. Pause the video.", "List ten finance tasks that you did this week.", "Mark each one. Safe, only with permission, or never.", "Then draft a rule of four lines for your office, and show it to your manager."] }
  ]
},
{
  id: "ac2-l1", n: 2, mod: "Lesson 2", title: "Mask it and tidy it", icon: "🧹", line: "Clean data, fewer surprises",
  summary: "Good data preparation prevents most errors. Keep an untouched original, work on a copy and write down each change. Mask before sharing: replace names with codes such as C001, remove phone, account and ID numbers, and keep the key in a separate protected file. Masking small groups is not always enough, because a person can still be recognised by a unique amount or role. Then tidy: one row per transaction, one type of information per column, one date format, amounts as numbers, no merged cells. Ask AI for the steps or formulas, run them in your spreadsheet, and compare the count and total before and after.",
  points: ["Keep an untouched original", "Codes for names, key stored separately", "Unique amounts can still reveal a person", "One row per transaction, one format for dates", "Amounts as numbers, not text", "Compare count and total before and after"],
  tryIt: { title: "Clean a small file", steps: ["Make a practice file with 15 invented transactions, mixed date formats and one duplicate.", "Ask AI for steps to fix dates, find duplicates and turn text into numbers in your spreadsheet.", "Compare the number of rows and the total before and after, and explain the difference."] },
  glossary: [["Masking", "Replacing identifying details with codes", "“Nile Hotel” becomes C001"], ["Duplicate", "The same item entered twice", "One invoice posted twice"], ["Control total", "A total used to check nothing was lost", "UGX 12,450,000 before and after"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Mask it and tidy it", sub: "Clean data, fewer surprises",
      beats: ["Welcome to lesson two. Cooks say that good food begins with a clean kitchen. Good accounts begin with clean data."] },
    { type: "flow", eyebrow: "Four safe steps", title: "Before any analysis", steps: [["📁", "COPY", "Keep the original"], ["🎭", "MASK", "Codes, not names"], ["🧹", "TIDY", "One format"], ["🔢", "COMPARE", "Count and total"]],
      beats: ["There are four safe steps.", "Copy. Keep the original file untouched, and work on a copy.", "Mask. Replace the names with codes.", "Tidy. Put everything in one format.", "And compare. The number of rows, and the total, before and after. If they changed, you must know why."] },
    { type: "list", eyebrow: "Masking", title: "Hide the person, keep the pattern", items: [["Names become codes", "Nile Hotel becomes C001"], ["Remove numbers that identify", "Phone, account, TIN, NIN"], ["Keep the key apart", "In a separate, protected file"], ["Look for giveaways", "A single huge salary still says “director”"]],
      beats: ["Masking means that you hide the person, and keep the pattern.", "Names become codes. Nile Hotel becomes C zero zero one.", "Remove numbers that identify. Phone numbers, account numbers, tax numbers and national I D numbers.", "Keep the key, the list that explains the codes, in a separate and protected file.", "And look for giveaways. In a small office, one very large salary still says, this is the director. So payroll stays out, even when it is masked, unless your employer has approved the tool and the purpose."] },
    { type: "compare", eyebrow: "Tidy data", title: "What a computer can read", left: ["🌪️", "Messy", "“3/4/26”, “4 Mar”, “UGX 45,000/=”, merged cells"], right: ["📐", "Tidy", "2026-03-04 in one column, 45000 in another"],
      beats: ["What does tidy look like?", "Messy data has three kinds of dates, amounts mixed with letters, and merged cells. Is the third of the fourth in March, or in April? Nobody knows.", "Tidy data has one row for each transaction, one kind of information in each column, one date format, and amounts as plain numbers."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“In Excel, column B has dates as text in the form 04/03/2026, day first. Give me a formula that turns them into real dates, and explain it.”", lines: ["You describe the problem. No client data needed."],
      beats: ["Now see how you can ask for help without sharing any data. In Excel, column B has dates as text, with the day first. Give me a formula that turns them into real dates, and explain it.", "You only described the problem. Test the formula on five rows, and look at the results with your own eyes, before you copy it down to five thousand."] },
    { type: "big", eyebrow: "The control total", title: "Same count? Same total? Then continue.", emoji: "⚖️", lines: ["15 rows became 14? One duplicate removed, and written down."],
      beats: ["Finally, the control total. Is the count the same? Is the total the same? Then continue.", "If fifteen rows became fourteen, you should be able to say, I removed one duplicate, invoice two zero seven, and here is my note. This small habit has saved many careers."] },
    { type: "try", eyebrow: "Your task", title: "Clean a small file", items: ["Invent 15 messy transactions", "Ask AI for the cleaning steps", "Compare count and total, and explain"],
      beats: ["Your task. Pause the video.", "Make a practice file, with fifteen invented transactions, mixed dates, and one duplicate.", "Ask A I for the steps to clean it in your spreadsheet, and follow them.", "Then compare the count and the total, before and after, and explain the difference in one line."] }
  ]
},
{
  id: "ac3-l1", n: 3, mod: "Lesson 3", title: "Reconcile with confidence", icon: "🔗", line: "Every difference has a reason",
  summary: "Reconciliation compares two records of the same thing: cashbook and bank statement, mobile money report and sales, supplier statement and ledger. Let the spreadsheet match by reference and amount, using a formula such as XLOOKUP or COUNTIFS that AI can help you write. Test each formula on a few rows where you know the answer. Then study what is left: timing differences, bank or mobile money charges, missing entries, swapped digits and duplicates. A difference divisible by 9 may be a swapped digit. Never add a figure just to make it balance. Document each difference, who corrects it and by when, and have a second person review.",
  points: ["Match by reference and amount", "AI helps write the formula, you test it", "Timing, charges, missing, swapped, duplicate", "Divisible by 9? Look for swapped digits", "Never force a balance", "Document it, and let a second person review"],
  tryIt: { title: "Reconcile a small month", steps: ["Create ten cashbook lines and ten bank lines, with one charge, one late payment and one swapped digit.", "Ask AI for a matching formula, test it, and list what does not match.", "Write a reconciliation statement with a reason for every difference."] },
  glossary: [["Unpresented payment", "Paid in the cashbook but not yet in the bank", "A cheque not yet cashed"], ["Transposition", "Two digits swapped", "54,000 written as 45,000"], ["Ledger", "The record of accounts", "The supplier's account"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Reconcile with confidence", sub: "Every difference has a reason",
      beats: ["Welcome to lesson three. Two records of the same money should tell the same story. When they do not, there is always a reason. Our job is to find it."] },
    { type: "flow", eyebrow: "The method", title: "Match, then investigate", steps: [["🔗", "MATCH", "By reference and amount"], ["🗂️", "SORT", "Group what is left"], ["🔍", "EXPLAIN", "A reason for each"]],
      beats: ["The method has three steps.", "Match, by reference and amount. The spreadsheet is very fast at this.", "Sort what is left into groups.", "And explain. Find a reason for each difference. The matching is for the machine. The explaining is for you."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“Sheet Bank has references in A and amounts in C. Sheet Cash has the same. Give me a formula that says ‘match’ when both agree, and ‘check’ when not. Explain each part.”", lines: ["Then test it on five rows you already know."],
      beats: ["Ask A I for the formula, like this. Sheet Bank has references in column A, and amounts in column C. Sheet Cash has the same. Give me a formula that says match when both agree, and check when they do not. Explain each part.", "Then test it on five rows that you already know. Include one that should fail. A formula that says match to everything is worse than no formula."] },
    { type: "list", eyebrow: "What is left", title: "Five usual reasons", items: [["Timing", "Paid today, in the bank on Monday"], ["Charges", "Bank or mobile money fees"], ["Missing entry", "In one record only"], ["Swapped digits", "54,000 and 45,000"], ["Duplicate", "Posted twice"]],
      beats: ["What is left usually has one of five reasons.", "Timing. You paid today, and it reaches the bank on Monday.", "Charges. Bank fees, or mobile money fees, that nobody has recorded yet.", "A missing entry. It is in one record only.", "Swapped digits. Fifty four thousand, and forty five thousand. The difference is nine thousand. When a difference can be divided by nine, look for swapped digits.", "And a duplicate. The same item, posted twice."] },
    { type: "list", eyebrow: "A worked example", title: "From cashbook to bank", items: [["Cashbook balance", "8,400,000"], ["Add: payment not yet at the bank", "+ 600,000"], ["Less: charges not yet recorded", "− 25,000"], ["Bank statement shows", "8,975,000"]],
      beats: ["Here is a small example, in shillings.", "The cashbook balance is eight million, four hundred thousand.", "Add a payment that has not yet reached the bank. Six hundred thousand.", "Take away bank charges that we have not yet recorded. Twenty five thousand.", "The bank statement should show eight million, nine hundred and seventy five thousand. It does. Now record the charges in the cashbook, and check next month that the payment has cleared."] },
    { type: "big", eyebrow: "Never", title: "Never add a number just to make it balance.", emoji: "🛑", lines: ["A small forced balance can hide a large mistake, or a theft."],
      beats: ["It is late, and the difference is only four thousand. It is tempting. But never add a number just to make it balance.", "A small difference can be two large mistakes that almost cancel each other. Or it can be the first sign of a theft. Write it down as unexplained, tell your supervisor, and continue looking tomorrow, with fresh eyes."] },
    { type: "try", eyebrow: "Your task", title: "Reconcile a small month", items: ["Create ten lines in two invented records", "Ask AI for a formula and test it", "Write a reason for every difference"],
      beats: ["Your task. Pause the video.", "Create ten cashbook lines, and ten bank lines, all invented. Hide one charge, one late payment, and one swapped digit.", "Ask A I for a matching formula, test it, and list what does not match.", "Then write a short statement, with a reason for every difference."] }
  ]
},
{
  id: "ac4-l1", n: 4, mod: "Lesson 4", title: "Reports people understand", icon: "📊", line: "What changed, why, what next",
  summary: "Managers and boards need meaning, not only tables. For each important variance write four things: what changed, by how much in shillings and percent, why, and what happens next. Decide first what is important, for example more than 10% and more than UGX 1,000,000. Calculate variances in the spreadsheet. Collect the real reasons from documents and people, and only then ask AI to turn your notes into clear sentences, using only your facts. AI may invent a believable cause, so check each reason. Say what you do not know yet. Keep a one-page summary first and detailed tables behind it, and remove identifying data unless the tool is approved.",
  points: ["What changed, how much, why, what next", "Set a limit for what is important", "Calculate in the spreadsheet", "Real reasons come from documents and people", "AI improves the wording only", "One page first, tables behind"],
  tryIt: { title: "Three honest comments", steps: ["Make a small invented budget-and-actual table with five lines and calculate the variances.", "Write short notes on the real cause of two of them, and mark one “not yet known”.", "Ask AI to turn your notes into three sentences, then remove anything you did not say."] },
  glossary: [["Variance", "The difference between the plan and what happened", "Fuel UGX 1.2 million over budget"], ["Commentary", "Words that explain the numbers", "“Fuel rose because…”"], ["Material", "Big enough to matter to the reader", "Over 10% and over 1,000,000"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Reports people understand", sub: "What changed, why, what next",
      beats: ["Welcome to lesson four. You spent days on the numbers. Then the manager looks at the page and asks, so, are we fine? Let us answer that question before it is asked."] },
    { type: "list", eyebrow: "A good comment", title: "Four parts, two sentences", items: [["What changed", "Fuel"], ["How much", "1,200,000 over, 24%"], ["Why", "Four extra trips to Moroto"], ["What next", "Trips are now shared, back on plan in March"]],
      beats: ["A good comment has four parts, in about two sentences.", "What changed? Fuel.", "By how much? One million two hundred thousand over budget, or twenty four percent.", "Why? Four extra field trips to Moroto, approved in January.", "And what next? From now on, trips are shared, and we expect to be back on plan in March. The reader knows everything, and can decide."] },
    { type: "big", eyebrow: "What is important?", title: "Choose a limit first, for example: more than 10% and more than 1,000,000 shillings.", emoji: "📏", lines: ["Agree it with the people who read the report."],
      beats: ["You do not need to comment on every line. Choose a limit first. For example, more than ten percent, and more than one million shillings.", "Agree on it with the people who read the report. Then they know that, if there is no comment, there is no surprise."] },
    { type: "compare", eyebrow: "Where the reason comes from", title: "Do not let AI guess the cause", left: ["🎲", "A guess", "“Sales fell, probably due to economic conditions.”"], right: ["🧾", "A reason", "“Sales fell because the Lira branch closed for nine days for repairs.”"],
      beats: ["Be careful with the why.", "If you give A I only the numbers, it will guess. Sales fell, probably due to economic conditions. It sounds professional, and it means nothing.", "A real reason comes from a document, or from a person. Sales fell because the Lira branch was closed for nine days, for repairs. You found that with one phone call. No A I could know it."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“Turn these notes into two clear sentences for a board that has no accountants. Use only my facts. Do not add causes.”", lines: ["Leave out names, unless the tool is approved for them."],
      beats: ["Once you have the facts, A I is a good editor. Turn these notes into two clear sentences, for a board that has no accountants. Use only my facts. Do not add causes.", "That last sentence is important. Then read the result beside your notes, and delete anything that you did not say."] },
    { type: "list", eyebrow: "The report itself", title: "One page first", items: [["The answer", "Are we fine? Yes, no, or almost"], ["Three key numbers", "Income, costs, cash in the bank"], ["What needs a decision", "And by when"], ["Tables behind", "For those who want details"]],
      beats: ["Put one page first.", "Begin with the answer. Are we fine? Yes, no, or almost.", "Then three key numbers. Income, costs, and cash in the bank.", "Then, what needs a decision, and by when.", "And the tables go behind, for those who want the details. And if you do not know something yet, say so. Not yet known is an honest answer. A nice guess is not."] },
    { type: "try", eyebrow: "Your task", title: "Three honest comments", items: ["Invent a five-line budget and actual table", "Note two real causes, and one “not yet known”", "Let AI improve the wording, then check"],
      beats: ["Your task. Pause the video.", "Invent a table with five lines, budget and actual, and calculate the variances yourself.", "Write short notes on the cause of two of them, and mark one as not yet known.", "Then let A I improve the wording, and remove anything that you did not say."] }
  ]
},
{
  id: "ac5-l1", n: 5, mod: "Lesson 5", title: "Tax questions: check the source", icon: "🏛️", line: "URA first, AI second",
  summary: "AI often mixes countries and years, so never take a tax rate, deadline or threshold from it. Use AI to understand an idea and to prepare questions; confirm with the Uganda Revenue Authority (URA), the current law or a registered tax agent. Examples checked in December 2026: the annual VAT registration threshold rose from UGX 150 million to UGX 300 million from 1 July 2026; URA uses EFRIS for electronic receipts and invoices; many monthly returns, including PAYE and VAT, are due by the 15th of the following month; NSSF contributions are 5% from the employee and 10% from the employer. Rules can change each July. Keep a tax calendar, and write the source and date beside every rate in your working papers.",
  points: ["AI mixes countries and years", "Use AI to understand and prepare questions", "Confirm with URA, the law or a tax agent", "VAT threshold: UGX 300 million from 1 July 2026", "Many monthly returns: by the 15th", "Write source and date beside every rate"],
  tryIt: { title: "Prove one rate", steps: ["Ask AI one Ugandan tax question and note its answer.", "Find the answer on ura.go.ug or ask URA, and compare.", "Add the rate, the source and today's date to a one-page tax calendar for your office."] },
  glossary: [["EFRIS", "Electronic Fiscal Receipting and Invoicing Solution, URA's system for e-receipts and e-invoices", "An e-invoice to a customer"], ["PAYE", "Pay As You Earn: income tax an employer deducts from pay", "Paid to URA every month"], ["Threshold", "The level at which a rule begins", "Annual sales of UGX 300 million for VAT"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Tax: check the source", sub: "URA first, AI second",
      beats: ["Welcome to lesson five. A wrong word in a report is embarrassing. A wrong tax rate costs money, and penalties. So for tax, we work more slowly."] },
    { type: "big", eyebrow: "The danger", title: "AI mixes countries, and it mixes years.", emoji: "🌍", lines: ["A Kenyan rate, or last year's threshold, can look perfectly Ugandan."],
      beats: ["Here is the danger. A I mixes countries, and it mixes years. It has read more about Kenya, Britain and America than about Uganda.", "So a Kenyan rate, or a threshold from last year, can look perfectly Ugandan. It will not warn you, because it does not know."] },
    { type: "list", eyebrow: "A true example", title: "One number that changed", items: [["Before 1 July 2026", "VAT threshold: 150 million a year"], ["From 1 July 2026", "300 million a year"], ["What an old answer says", "150 million, very confidently"], ["What you do", "Check with URA, note the date"]],
      beats: ["Here is a true example.", "Before the first of July twenty twenty six, a business had to register for V A T when its yearly sales passed one hundred and fifty million shillings.", "From that date, it is three hundred million.", "An A I that learnt from older pages may still tell you one hundred and fifty, very confidently.", "So you check with the Uganda Revenue Authority, and you write the date beside the number. Businesses below the new level can ask U R A about leaving V A T, or staying in voluntarily."] },
    { type: "list", eyebrow: "Checked in December 2026", title: "Four facts for your calendar", items: [["PAYE, VAT and withholding tax", "Usually by the 15th of the next month"], ["NSSF", "5% employee + 10% employer, also monthly"], ["EFRIS", "Electronic receipts and invoices"], ["Each July", "New tax laws often begin"]],
      beats: ["Here are four facts for your calendar. We checked them in December twenty twenty six.", "P A Y E, V A T and withholding tax are usually due by the fifteenth of the following month.", "The social security fund, N S S F. Five percent from the employee, and ten percent from the employer, also every month.", "EFRIS is the U R A system for electronic receipts and invoices.", "And each July, new tax laws often begin. So put a reminder in your calendar, every June, to read what is changing."] },
    { type: "compare", eyebrow: "Use AI the right way", title: "Understand with AI, decide with URA", left: ["💡", "Good use", "“Explain withholding tax simply, and list questions to ask URA.”"], right: ["⛔", "Bad use", "“What is the rate? I am filing now.”"],
      beats: ["So how should you use A I for tax?", "Good use. Explain withholding tax in simple words, and list the questions that I should ask U R A. Now you go to the source, well prepared.", "Bad use. What is the rate? I am filing now. For rates, dates and decisions, use U R A's website, its toll free line, the law, or a registered tax agent."] },
    { type: "big", eyebrow: "In your working papers", title: "Rate, source, date.", emoji: "🖊️", lines: ["Three words beside every tax figure."],
      beats: ["In your working papers, write three things beside every tax figure. The rate, the source, and the date you checked it.", "Next year, when someone asks why you used that number, the answer is already on the page."] },
    { type: "try", eyebrow: "Your task", title: "Prove one rate", items: ["Ask AI one Ugandan tax question", "Check it with URA and compare", "Start a one-page tax calendar"],
      beats: ["Your task. Pause the video.", "Ask A I one question about tax in Uganda, and write down its answer.", "Find the true answer at U R A, and compare the two.", "Then start a one page tax calendar for your office. The tax, the date, the source, and the day you checked."] }
  ]
},
{
  id: "ac6-l1", n: 6, mod: "Lesson 6", title: "Review, fraud signs and sign-off", icon: "🖋️", line: "A trail you can defend",
  summary: "Before you sign, review in layers. Totals: do they add up and agree with the ledger? Sense: is anything too big, too small, too round or new? Source: pick a sample and trace it to the document. Second person: someone who did not prepare it reviews it. Keep a short note of where AI helped, what you checked and who approved. Fraudsters use AI too: fake invoices, cloned voices and urgent messages from “the director”. Never change bank details or make an urgent payment from a message alone; call back on a number you already have, and require two approvals. AI does not sign. You do.",
  points: ["Totals, sense, source, second person", "Trace a sample to the documents", "Note where AI helped and what you checked", "Call back on a known number", "Two people approve payments", "The person who signs is responsible"],
  tryIt: { title: "Your sign-off list", steps: ["Write a checklist of eight points you will use before signing any report.", "Take one old report and trace five numbers back to their documents.", "Agree a call-back rule for changes in bank details with your team."] },
  glossary: [["Audit trail", "Records that show how a number was made", "File, formula, document, approval"], ["Segregation of duties", "Different people do, approve and record", "The cashier does not reconcile"], ["Call back", "Confirm by phoning a number you already have", "Calling the supplier on the contract number"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Review and sign", sub: "A trail you can defend",
      beats: ["Welcome to the final lesson. The report is ready, and there is a line at the bottom for your name. Let us make sure that your hand is calm when you sign."] },
    { type: "flow", eyebrow: "Review in layers", title: "Four looks", steps: [["➕", "TOTALS", "Do they add up?"], ["🤔", "SENSE", "Is it strange?"], ["🧾", "SOURCE", "Trace a sample"], ["👥", "SECOND", "Another person"]],
      beats: ["Review in four layers.", "Totals. Do they add up, and do they agree with the ledger?", "Sense. Is anything strange? Too big, too small, too round, or completely new?", "Source. Pick a few numbers, and trace them back to the invoice, the receipt or the contract.", "And a second person, who did not prepare the report. We are all blind to our own mistakes."] },
    { type: "list", eyebrow: "Leave a trail", title: "A note of four lines", items: [["Where AI helped", "“Formula for matching, wording of page one”"], ["What I checked", "“20 matches traced, totals agreed”"], ["What is still open", "“4,000 not yet explained”"], ["Who approved", "Name and date"]],
      beats: ["Then leave a trail. A note of four lines is enough.", "Where A I helped. For example, the matching formula, and the wording of page one.", "What I checked. Twenty matches traced, and totals agreed.", "What is still open. Four thousand, not yet explained.", "And who approved it, with a name and a date. An auditor will love you for this."] },
    { type: "cards", eyebrow: "Fraudsters use AI too", title: "Signs to take seriously", cols: 4, cards: [["⏰", "Urgent", "“Pay before noon”"], ["🤫", "Secret", "“Tell nobody”"], ["🏦", "New account", "“Our bank details changed”"], ["🎙️", "A familiar voice", "It can be copied"]],
      beats: ["Please remember that fraudsters use A I too. Take these signs seriously.", "Urgent. Pay before noon.", "Secret. Tell nobody.", "A new account. Our bank details have changed.", "And a familiar voice. Today, a voice can be copied from a short recording. So a voice note from the director is not proof."] },
    { type: "big", eyebrow: "The defence", title: "Call back on a number you already have. Two people approve.", emoji: "☎️", lines: ["Not the number in the message. Every time, also for the boss."],
      beats: ["The defence is simple. Call back, on a number that you already have, and not on the number in the message. And two people approve every payment.", "Do it every time, also when the message comes from the boss. A good director will thank you. Agree on this rule now, on a quiet day, before you need it."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass"],
      beats: ["You can now use A I safely, prepare clean data, reconcile, explain the numbers, check tax at the source, and sign with confidence.", "Take the last short quiz, then the final assessment, twenty questions, with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "Your sign-off list", items: ["Write eight checks before signing", "Trace five numbers in an old report", "Agree a call-back rule with your team"],
      beats: ["Your last task. Pause the video.", "Write a list of eight checks, that you will use before you sign any report.", "Take one old report, and trace five numbers back to their documents.", "Then agree on a call back rule with your team. Well done. May your next month end finish before dark."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
