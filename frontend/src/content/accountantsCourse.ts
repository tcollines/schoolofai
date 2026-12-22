// AI for Accountants and Finance Officers
// GENERATED from docs/short-courses/accountants/course.mjs by docs/short-courses/engine/gen.mjs. Edit the source, then re-run gen.
// Free course by Welile School of AI on the same engine as AI Fundamentals: narrated slide videos, a quiz after each part,
// a server-marked final assessment and a verifiable certificate (prefix ACCT).
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseModuleDef } from './aiFundamentals';

export const COURSE = {
    "slug": "ai-for-accountants",
    "title": "AI for Accountants and Finance Officers",
    "short": "AI for Accountants",
    "tagline": "Save hours on reconciliations, spreadsheets and reports without risking confidentiality or accuracy. Learn safe use, clear working papers, better commentary and a checking routine you can defend. Free, with a certificate.",
    "hours": "2 hours",
    "totalMinutes": 90,
    "level": "Pro",
    "language": "English",
    "sponsor": "Welile Technologies",
    "unit": "part",
    "heroTitle": "Faster month-ends. Numbers you can defend.",
    "trailerUrl": "/video/ac0-l1.mp4",
    "trailerPoster": "/thumb/ac0-l1.jpg",
    "trailerWide": true,
    "quizNote": "A short quiz after every two lessons, then the final assessment.",
    "passModule": 70,
    "passFinal": 80,
    "finalQuestions": 20,
    "finalAttemptsPer24h": 3,
    "outcomes": [
        "Decide which finance work is safe to do with AI, and which is not",
        "Mask client and staff data before you use it",
        "Use AI to build formulas and reconciliation steps, then test them",
        "Write clear variance commentary based on real causes",
        "Check tax questions with URA and the law, not with AI",
        "Keep a review trail that you and an auditor can follow"
    ],
    "audience": [
        "Accountants and assistants in firms and companies",
        "Finance officers in NGOs, schools and SACCOs",
        "Bookkeepers for small businesses",
        "Accounting students preparing for work"
    ],
    "faq": [
        {
            "q": "Do I need accounting experience?",
            "a": "It helps. The course assumes you know basics such as a cashbook, a bank statement and a trial balance. It does not teach bookkeeping from the beginning."
        },
        {
            "q": "Is this tax advice?",
            "a": "No. The tax examples were checked in December 2026 and tax rules change. Confirm with the Uganda Revenue Authority (URA), the law or a registered tax agent."
        },
        {
            "q": "Can AI do my reconciliation?",
            "a": "It can suggest formulas, steps and likely reasons for differences. You match, investigate, correct and sign."
        },
        {
            "q": "How long does it take?",
            "a": "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment."
        },
        {
            "q": "How do I get the certificate?",
            "a": "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%."
        }
    ],
    "signatories": [
        {
            "name": "Collines Tumwine",
            "title": "CEO, Welile School of AI",
            "signatureUrl": ""
        },
        {
            "name": "Benjamin Muhangzi",
            "title": "CEO, Welile Technologies",
            "signatureUrl": ""
        }
    ]
};

export const MODULES: CourseModuleDef[] = [
    {
        "id": "m0",
        "number": 0,
        "title": "Welcome",
        "blurb": "Who the course is for, what you will learn, and how to earn the certificate.",
        "items": [
            {
                "id": "ac0-l1",
                "kind": "video",
                "title": "Welcome to AI for Accountants",
                "minutes": 2,
                "videoUrl": "/video/ac0-l1.mp4",
                "audioUrl": "/audio/ac0-l1.m4a"
            },
            {
                "id": "ac0-guide",
                "kind": "reading",
                "title": "How the course and certificate work",
                "minutes": 2,
                "summary": "Everything you need to know before you start.",
                "points": [
                    "Watch one lesson, then do the short \"Try it\" task under it. Doing is how the skill sticks.",
                    "A lesson counts as done when you watch at least 90% of the video.",
                    "There are 3 short quizzes along the way. You need 70% to pass and can retake each one as often as you like.",
                    "The final assessment has 20 questions drawn from a larger pool and needs 80% to pass. You can try 3 times in 24 hours.",
                    "Your certificate is issued the moment you pass, carries a unique ID, and anyone can check it on our verify page.",
                    "Using little data? Turn on Data saver in the player, or switch to Audio only. Every lesson also has written notes and a transcript."
                ]
            }
        ]
    },
    {
        "id": "m1",
        "number": 1,
        "title": "Safe use and clean data",
        "blurb": "What may go into AI, what may not, and how to prepare data.",
        "items": [
            {
                "id": "ac1-l1",
                "kind": "video",
                "title": "Lesson 1: What is safe to give to AI",
                "minutes": 3,
                "videoUrl": "/video/ac1-l1.mp4",
                "audioUrl": "/audio/ac1-l1.m4a",
                "summary": "Finance staff hold some of the most private information in any organisation. Sort tasks into three groups. Safe: general questions, formulas, templates and made-up examples. Only with permission and an approved tool: masked data and internal documents. Never in a public tool: payroll, bank statements, customer lists, passwords and unpublished results. Financial information is specially protected under Uganda's Data Protection and Privacy Act, and professional codes require confidentiality. Ask your employer or client for a written rule: which tool, which data, who approves. If data has been shared by mistake, report it at once.",
                "points": [
                    "Safe: general questions, formulas, templates",
                    "With permission: masked data in an approved tool",
                    "Never: payroll, bank statements, passwords",
                    "Financial data has special legal protection",
                    "Get a written rule from your employer",
                    "Report mistakes at once"
                ],
                "tryIt": {
                    "title": "Sort your week",
                    "steps": [
                        "List ten finance tasks you did this week.",
                        "Mark each: safe, only with permission, or never.",
                        "Draft a half-page AI rule for your office and show it to your manager."
                    ]
                },
                "glossary": [
                    {
                        "term": "Confidentiality",
                        "meaning": "The duty to keep information private",
                        "example": "Not discussing a client's sales"
                    },
                    {
                        "term": "Approved tool",
                        "meaning": "Software your employer allows for work",
                        "example": "A business account with a contract"
                    },
                    {
                        "term": "Policy",
                        "meaning": "A written rule for the organisation",
                        "example": "“No payroll in public AI tools”"
                    }
                ]
            },
            {
                "id": "ac2-l1",
                "kind": "video",
                "title": "Lesson 2: Mask it and tidy it",
                "minutes": 3,
                "videoUrl": "/video/ac2-l1.mp4",
                "audioUrl": "/audio/ac2-l1.m4a",
                "summary": "Good data preparation prevents most errors. Keep an untouched original, work on a copy and write down each change. Mask before sharing: replace names with codes such as C001, remove phone, account and ID numbers, and keep the key in a separate protected file. Masking small groups is not always enough, because a person can still be recognised by a unique amount or role. Then tidy: one row per transaction, one type of information per column, one date format, amounts as numbers, no merged cells. Ask AI for the steps or formulas, run them in your spreadsheet, and compare the count and total before and after.",
                "points": [
                    "Keep an untouched original",
                    "Codes for names, key stored separately",
                    "Unique amounts can still reveal a person",
                    "One row per transaction, one format for dates",
                    "Amounts as numbers, not text",
                    "Compare count and total before and after"
                ],
                "tryIt": {
                    "title": "Clean a small file",
                    "steps": [
                        "Make a practice file with 15 invented transactions, mixed date formats and one duplicate.",
                        "Ask AI for steps to fix dates, find duplicates and turn text into numbers in your spreadsheet.",
                        "Compare the number of rows and the total before and after, and explain the difference."
                    ]
                },
                "glossary": [
                    {
                        "term": "Masking",
                        "meaning": "Replacing identifying details with codes",
                        "example": "“Nile Hotel” becomes C001"
                    },
                    {
                        "term": "Duplicate",
                        "meaning": "The same item entered twice",
                        "example": "One invoice posted twice"
                    },
                    {
                        "term": "Control total",
                        "meaning": "A total used to check nothing was lost",
                        "example": "UGX 12,450,000 before and after"
                    }
                ]
            },
            {
                "id": "acq1",
                "kind": "quiz",
                "title": "Quiz: Lessons 1 and 2",
                "minutes": 5,
                "questions": [
                    {
                        "id": "acq1-1",
                        "text": "Which task is safest to give to a public AI tool?",
                        "options": [
                            "Explain how a formula works",
                            "Upload the full payroll",
                            "Paste a client's bank statement",
                            "Share the online banking password"
                        ],
                        "correct": 0,
                        "explanation": "General questions carry no private data."
                    },
                    {
                        "id": "acq1-2",
                        "text": "Your employer has no rule about AI. Before using client data you should:",
                        "options": [
                            "Ask for written permission and a policy",
                            "Assume it is allowed",
                            "Use it quietly",
                            "Use a friend's account"
                        ],
                        "correct": 0,
                        "explanation": "Confidentiality is a professional duty."
                    },
                    {
                        "id": "acq1-3",
                        "text": "What is masking?",
                        "options": [
                            "Replacing names and numbers that identify people with codes",
                            "Hiding losses",
                            "Deleting receipts",
                            "Changing the profit"
                        ],
                        "correct": 0,
                        "explanation": "The pattern stays, the identity goes."
                    },
                    {
                        "id": "acq1-4",
                        "text": "AI gives you a total for a long list of numbers. You should:",
                        "options": [
                            "Recalculate it in a spreadsheet",
                            "Trust it",
                            "Round it",
                            "Ask it if it is sure"
                        ],
                        "correct": 0,
                        "explanation": "Chat tools can make mistakes in sums."
                    },
                    {
                        "id": "acq1-5",
                        "text": "Dates appear as 03/04/26 and 4 Mar 2026. What is the first step?",
                        "options": [
                            "Put all dates in one clear format",
                            "Delete them",
                            "Guess",
                            "Send it to the auditor"
                        ],
                        "correct": 0,
                        "explanation": "Mixed dates cause false differences."
                    },
                    {
                        "id": "acq1-6",
                        "text": "Before you clean a data file, you should:",
                        "options": [
                            "Keep an untouched copy of the original",
                            "Delete the original",
                            "Email it to everyone",
                            "Print it"
                        ],
                        "correct": 0,
                        "explanation": "You must be able to go back."
                    }
                ]
            }
        ]
    },
    {
        "id": "m2",
        "number": 2,
        "title": "Reconcile and report",
        "blurb": "Match records with AI-built formulas, then explain the numbers in plain words.",
        "items": [
            {
                "id": "ac3-l1",
                "kind": "video",
                "title": "Lesson 3: Reconcile with confidence",
                "minutes": 3,
                "videoUrl": "/video/ac3-l1.mp4",
                "audioUrl": "/audio/ac3-l1.m4a",
                "summary": "Reconciliation compares two records of the same thing: cashbook and bank statement, mobile money report and sales, supplier statement and ledger. Let the spreadsheet match by reference and amount, using a formula such as XLOOKUP or COUNTIFS that AI can help you write. Test each formula on a few rows where you know the answer. Then study what is left: timing differences, bank or mobile money charges, missing entries, swapped digits and duplicates. A difference divisible by 9 may be a swapped digit. Never add a figure just to make it balance. Document each difference, who corrects it and by when, and have a second person review.",
                "points": [
                    "Match by reference and amount",
                    "AI helps write the formula, you test it",
                    "Timing, charges, missing, swapped, duplicate",
                    "Divisible by 9? Look for swapped digits",
                    "Never force a balance",
                    "Document it, and let a second person review"
                ],
                "tryIt": {
                    "title": "Reconcile a small month",
                    "steps": [
                        "Create ten cashbook lines and ten bank lines, with one charge, one late payment and one swapped digit.",
                        "Ask AI for a matching formula, test it, and list what does not match.",
                        "Write a reconciliation statement with a reason for every difference."
                    ]
                },
                "glossary": [
                    {
                        "term": "Unpresented payment",
                        "meaning": "Paid in the cashbook but not yet in the bank",
                        "example": "A cheque not yet cashed"
                    },
                    {
                        "term": "Transposition",
                        "meaning": "Two digits swapped",
                        "example": "54,000 written as 45,000"
                    },
                    {
                        "term": "Ledger",
                        "meaning": "The record of accounts",
                        "example": "The supplier's account"
                    }
                ]
            },
            {
                "id": "ac4-l1",
                "kind": "video",
                "title": "Lesson 4: Reports people understand",
                "minutes": 3,
                "videoUrl": "/video/ac4-l1.mp4",
                "audioUrl": "/audio/ac4-l1.m4a",
                "summary": "Managers and boards need meaning, not only tables. For each important variance write four things: what changed, by how much in shillings and percent, why, and what happens next. Decide first what is important, for example more than 10% and more than UGX 1,000,000. Calculate variances in the spreadsheet. Collect the real reasons from documents and people, and only then ask AI to turn your notes into clear sentences, using only your facts. AI may invent a believable cause, so check each reason. Say what you do not know yet. Keep a one-page summary first and detailed tables behind it, and remove identifying data unless the tool is approved.",
                "points": [
                    "What changed, how much, why, what next",
                    "Set a limit for what is important",
                    "Calculate in the spreadsheet",
                    "Real reasons come from documents and people",
                    "AI improves the wording only",
                    "One page first, tables behind"
                ],
                "tryIt": {
                    "title": "Three honest comments",
                    "steps": [
                        "Make a small invented budget-and-actual table with five lines and calculate the variances.",
                        "Write short notes on the real cause of two of them, and mark one “not yet known”.",
                        "Ask AI to turn your notes into three sentences, then remove anything you did not say."
                    ]
                },
                "glossary": [
                    {
                        "term": "Variance",
                        "meaning": "The difference between the plan and what happened",
                        "example": "Fuel UGX 1.2 million over budget"
                    },
                    {
                        "term": "Commentary",
                        "meaning": "Words that explain the numbers",
                        "example": "“Fuel rose because…”"
                    },
                    {
                        "term": "Material",
                        "meaning": "Big enough to matter to the reader",
                        "example": "Over 10% and over 1,000,000"
                    }
                ]
            },
            {
                "id": "acq2",
                "kind": "quiz",
                "title": "Quiz: Lessons 3 and 4",
                "minutes": 5,
                "questions": [
                    {
                        "id": "acq2-1",
                        "text": "What does a bank reconciliation explain?",
                        "options": [
                            "The difference between the cashbook and the bank statement",
                            "The price of shares",
                            "Staff attendance",
                            "Customer opinions"
                        ],
                        "correct": 0,
                        "explanation": "Each difference needs a reason."
                    },
                    {
                        "id": "acq2-2",
                        "text": "Cashbook UGX 8,400,000, unpresented payments UGX 600,000, nothing else. The bank should show:",
                        "options": [
                            "UGX 9,000,000",
                            "UGX 7,800,000",
                            "UGX 8,400,000",
                            "UGX 600,000"
                        ],
                        "correct": 0,
                        "explanation": "The payments have left the cashbook but not yet the bank: 8,400,000 + 600,000."
                    },
                    {
                        "id": "acq2-3",
                        "text": "How do you test a formula AI wrote?",
                        "options": [
                            "On a small sample where you already know the answer",
                            "On the final report",
                            "By reading it once",
                            "You do not"
                        ],
                        "correct": 0,
                        "explanation": "Test before you trust."
                    },
                    {
                        "id": "acq2-4",
                        "text": "A small difference will not go away. You should:",
                        "options": [
                            "Investigate and document it",
                            "Add a balancing figure",
                            "Delete a line",
                            "Change the bank statement"
                        ],
                        "correct": 0,
                        "explanation": "A forced balance can hide an error or a theft."
                    },
                    {
                        "id": "acq2-5",
                        "text": "What makes a good variance comment?",
                        "options": [
                            "What changed, by how much, why, and what happens next",
                            "“Costs went up”",
                            "A long paragraph with no number",
                            "A guess from AI"
                        ],
                        "correct": 0,
                        "explanation": "It helps the reader decide."
                    },
                    {
                        "id": "acq2-6",
                        "text": "AI writes that sales fell because of heavy rain. You have no evidence. You should:",
                        "options": [
                            "Find the real reason from sales records and people",
                            "Publish it",
                            "Change rain to sun",
                            "Blame the auditor"
                        ],
                        "correct": 0,
                        "explanation": "AI fills gaps with believable stories."
                    }
                ]
            }
        ]
    },
    {
        "id": "m3",
        "number": 3,
        "title": "Tax, checks and sign-off",
        "blurb": "Check tax at the source, control every number, and sign with confidence.",
        "items": [
            {
                "id": "ac5-l1",
                "kind": "video",
                "title": "Lesson 5: Tax questions: check the source",
                "minutes": 3,
                "videoUrl": "/video/ac5-l1.mp4",
                "audioUrl": "/audio/ac5-l1.m4a",
                "summary": "AI often mixes countries and years, so never take a tax rate, deadline or threshold from it. Use AI to understand an idea and to prepare questions; confirm with the Uganda Revenue Authority (URA), the current law or a registered tax agent. Examples checked in December 2026: the annual VAT registration threshold rose from UGX 150 million to UGX 300 million from 1 July 2026; URA uses EFRIS for electronic receipts and invoices; many monthly returns, including PAYE and VAT, are due by the 15th of the following month; NSSF contributions are 5% from the employee and 10% from the employer. Rules can change each July. Keep a tax calendar, and write the source and date beside every rate in your working papers.",
                "points": [
                    "AI mixes countries and years",
                    "Use AI to understand and prepare questions",
                    "Confirm with URA, the law or a tax agent",
                    "VAT threshold: UGX 300 million from 1 July 2026",
                    "Many monthly returns: by the 15th",
                    "Write source and date beside every rate"
                ],
                "tryIt": {
                    "title": "Prove one rate",
                    "steps": [
                        "Ask AI one Ugandan tax question and note its answer.",
                        "Find the answer on ura.go.ug or ask URA, and compare.",
                        "Add the rate, the source and today's date to a one-page tax calendar for your office."
                    ]
                },
                "glossary": [
                    {
                        "term": "EFRIS",
                        "meaning": "Electronic Fiscal Receipting and Invoicing Solution, URA's system for e-receipts and e-invoices",
                        "example": "An e-invoice to a customer"
                    },
                    {
                        "term": "PAYE",
                        "meaning": "Pay As You Earn: income tax an employer deducts from pay",
                        "example": "Paid to URA every month"
                    },
                    {
                        "term": "Threshold",
                        "meaning": "The level at which a rule begins",
                        "example": "Annual sales of UGX 300 million for VAT"
                    }
                ]
            },
            {
                "id": "ac6-l1",
                "kind": "video",
                "title": "Lesson 6: Review, fraud signs and sign-off",
                "minutes": 3,
                "videoUrl": "/video/ac6-l1.mp4",
                "audioUrl": "/audio/ac6-l1.m4a",
                "summary": "Before you sign, review in layers. Totals: do they add up and agree with the ledger? Sense: is anything too big, too small, too round or new? Source: pick a sample and trace it to the document. Second person: someone who did not prepare it reviews it. Keep a short note of where AI helped, what you checked and who approved. Fraudsters use AI too: fake invoices, cloned voices and urgent messages from “the director”. Never change bank details or make an urgent payment from a message alone; call back on a number you already have, and require two approvals. AI does not sign. You do.",
                "points": [
                    "Totals, sense, source, second person",
                    "Trace a sample to the documents",
                    "Note where AI helped and what you checked",
                    "Call back on a known number",
                    "Two people approve payments",
                    "The person who signs is responsible"
                ],
                "tryIt": {
                    "title": "Your sign-off list",
                    "steps": [
                        "Write a checklist of eight points you will use before signing any report.",
                        "Take one old report and trace five numbers back to their documents.",
                        "Agree a call-back rule for changes in bank details with your team."
                    ]
                },
                "glossary": [
                    {
                        "term": "Audit trail",
                        "meaning": "Records that show how a number was made",
                        "example": "File, formula, document, approval"
                    },
                    {
                        "term": "Segregation of duties",
                        "meaning": "Different people do, approve and record",
                        "example": "The cashier does not reconcile"
                    },
                    {
                        "term": "Call back",
                        "meaning": "Confirm by phoning a number you already have",
                        "example": "Calling the supplier on the contract number"
                    }
                ]
            },
            {
                "id": "acq3",
                "kind": "quiz",
                "title": "Quiz: Lessons 5 and 6",
                "minutes": 5,
                "questions": [
                    {
                        "id": "acq3-1",
                        "text": "Where should you confirm a Ugandan tax rate or threshold?",
                        "options": [
                            "URA and the current law",
                            "An AI answer",
                            "A 2019 slide",
                            "A foreign website"
                        ],
                        "correct": 0,
                        "explanation": "Rules change, often on the first of July."
                    },
                    {
                        "id": "acq3-2",
                        "text": "From 1 July 2026, the annual turnover threshold for VAT registration is:",
                        "options": [
                            "UGX 300 million",
                            "UGX 15 million",
                            "UGX 3 billion",
                            "There is none"
                        ],
                        "correct": 0,
                        "explanation": "It was UGX 150 million before. Confirm with URA."
                    },
                    {
                        "id": "acq3-3",
                        "text": "What is EFRIS?",
                        "options": [
                            "URA's system for electronic receipts and invoices",
                            "A bank",
                            "A type of loan",
                            "A pension"
                        ],
                        "correct": 0,
                        "explanation": "Electronic Fiscal Receipting and Invoicing Solution."
                    },
                    {
                        "id": "acq3-4",
                        "text": "Total employee and employer NSSF contribution is:",
                        "options": [
                            "15%: 5% from the employee and 10% from the employer",
                            "50%",
                            "5% in total",
                            "1%"
                        ],
                        "correct": 0,
                        "explanation": "Confirm the current rules with NSSF."
                    },
                    {
                        "id": "acq3-5",
                        "text": "Who is responsible for a report that AI helped to write?",
                        "options": [
                            "The person who signs it",
                            "The AI company",
                            "Nobody",
                            "The printer"
                        ],
                        "correct": 0,
                        "explanation": "Your name, your responsibility."
                    },
                    {
                        "id": "acq3-6",
                        "text": "Which urgent request must be checked by calling a known number?",
                        "options": [
                            "A message from “the director” to change a supplier's bank account",
                            "A request for a stapler",
                            "A meeting reminder",
                            "A thank-you note"
                        ],
                        "correct": 0,
                        "explanation": "This is a very common fraud."
                    }
                ]
            }
        ]
    }
];
