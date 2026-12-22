// AI for Clinics and Pharmacies: Records, Stock and Messages
// GENERATED from docs/short-courses/clinics/course.mjs by docs/short-courses/engine/gen.mjs. Edit the source, then re-run gen.
// Free course by Welile School of AI on the same engine as AI Fundamentals: narrated slide videos, a quiz after each part,
// a server-marked final assessment and a verifiable certificate (prefix CLIN).
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseModuleDef } from './aiFundamentals';

export const COURSE = {
    "slug": "ai-for-clinics-and-pharmacies",
    "title": "AI for Clinics and Pharmacies: Records, Stock and Messages",
    "short": "AI for Clinics and Pharmacies",
    "tagline": "For owners, administrators and front desk staff of clinics, pharmacies and drug shops: keep stock records that match the shelf, write clear notices and reminder messages, prepare a monthly report, and protect patient privacy. Office work only, never diagnosis or treatment. Free, with a certificate.",
    "hours": "2 hours",
    "totalMinutes": 95,
    "level": "Builder",
    "language": "English",
    "sponsor": "Welile Technologies",
    "unit": "part",
    "heroTitle": "Better records. Clearer messages. Private patients.",
    "trailerUrl": "/video/cl0-l1.mp4",
    "trailerPoster": "/thumb/cl0-l1.jpg",
    "trailerWide": true,
    "quizNote": "A short quiz after every two lessons, then the final assessment.",
    "passModule": 70,
    "passFinal": 80,
    "finalQuestions": 20,
    "finalAttemptsPer24h": 3,
    "outcomes": [
        "Know which office tasks AI can help with, and which decisions stay with qualified health workers",
        "Keep patient details out of public AI tools",
        "Keep stock cards that match the shelf, and use first expiry, first out",
        "Plan reorders from your own monthly use",
        "Write private, clear reminder messages and notices",
        "Prepare a one-page monthly report you have checked"
    ],
    "audience": [
        "Clinic, pharmacy and drug shop owners",
        "Administrators, records and stores staff",
        "Receptionists and front desk staff",
        "Health workers who also do office work"
    ],
    "faq": [
        {
            "q": "Does this course teach diagnosis or treatment?",
            "a": "No. It covers office work only: records, stock, messages and reports. Diagnosis, prescribing, dosing and dispensing decisions belong to qualified and licensed health workers."
        },
        {
            "q": "Is this official Ministry of Health training?",
            "a": "No. It is a skills course by Welile School of AI. Always follow the Ministry of Health, the medicines regulator, your professional council and your facility's own rules. Where they differ from an example here, follow them."
        },
        {
            "q": "Do I need special software?",
            "a": "No. A stock card or notebook, a smartphone, a free spreadsheet and a free AI tool are enough."
        },
        {
            "q": "How long does it take?",
            "a": "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment."
        },
        {
            "q": "How do I get the certificate?",
            "a": "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. It is a course certificate, not a licence to practise."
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
                "id": "cl0-l1",
                "kind": "video",
                "title": "Welcome to AI for Clinics and Pharmacies",
                "minutes": 2,
                "videoUrl": "/video/cl0-l1.mp4",
                "audioUrl": "/audio/cl0-l1.m4a"
            },
            {
                "id": "cl0-guide",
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
        "title": "Safe use and good records",
        "blurb": "What AI may and may not do in a health facility, and stock records you can trust.",
        "items": [
            {
                "id": "cl1-l1",
                "kind": "video",
                "title": "Lesson 1: Safe use: patients come first",
                "minutes": 4,
                "videoUrl": "/video/cl1-l1.mp4",
                "audioUrl": "/audio/cl1-l1.m4a",
                "summary": "AI can help a clinic or pharmacy with office work: drafting notices, laying out tables, adding totals and improving wording. It must not decide on diagnosis, treatment, doses or dispensing. Health information is specially protected in Uganda: the Data Protection and Privacy Act treats health status and medical records as special personal data, and Ministry of Health guidelines require personal health information to stay confidential. So never type names, phone numbers, card numbers, test results or photos of patient files into a public AI tool. Use totals, made-up examples or blank templates. If patient information is exposed, tell the person in charge at once: the law requires organisations to notify the Personal Data Protection Office immediately when they believe data has been accessed by an unauthorised person.",
                "points": [
                    "AI drafts office work, never clinical decisions",
                    "Health status and medical records are special personal data",
                    "No names, numbers, results or file photos in AI",
                    "Use totals, blanks or made-up examples",
                    "Removing a name may not be enough in a small village",
                    "Report a privacy leak to the person in charge at once"
                ],
                "tryIt": {
                    "title": "Your facility's AI rule",
                    "steps": [
                        "Write two lists: tasks AI may help with, and things that must never be typed into it.",
                        "Check the lists with the person in charge.",
                        "Put the agreed page where all staff can see it."
                    ]
                },
                "glossary": [
                    {
                        "term": "Special personal data",
                        "meaning": "Private information the law protects more strongly",
                        "example": "Health status and medical records"
                    },
                    {
                        "term": "Confidential",
                        "meaning": "Kept private and shared only with authorised people",
                        "example": "A test result"
                    },
                    {
                        "term": "Data breach",
                        "meaning": "When private information reaches someone who should not have it",
                        "example": "A lost phone with patient photos"
                    }
                ]
            },
            {
                "id": "cl2-l1",
                "kind": "video",
                "title": "Lesson 2: Stock records that match the shelf",
                "minutes": 4,
                "videoUrl": "/video/cl2-l1.mp4",
                "audioUrl": "/audio/cl2-l1.m4a",
                "summary": "A stock card shows what came in, what went out and what is left for one item. National Medical Stores' procedures for health facilities say to record every change in quantity on the right card, to do a physical count every month, and to store and issue by first expiry, first out. Expired items are taken off the shelf, recorded, kept separately and reported to the supervisor. Items needing a cold chain, such as vaccines, are kept at 2 to 8 degrees Celsius; always follow the manufacturer's storage instructions. AI can design your blank card and help you find arithmetic mistakes, but only a person can count the shelf.",
                "points": [
                    "One card per item, strength and pack size",
                    "Record every movement when it happens",
                    "Balance = opening + in − out",
                    "Count the shelf every month",
                    "First expiry, first out",
                    "Expired stock: remove, record, separate, report"
                ],
                "tryIt": {
                    "title": "Count five items",
                    "steps": [
                        "Choose five items and count what is on the shelf.",
                        "Compare each count with its card, and note any difference and the nearest expiry date.",
                        "Ask AI for a blank stock card table with date, reference, in, out, balance, expiry and initials."
                    ]
                },
                "glossary": [
                    {
                        "term": "Stock card",
                        "meaning": "A record of every movement of one item",
                        "example": "In 50, out 12, balance 38"
                    },
                    {
                        "term": "Physical count",
                        "meaning": "Counting what is really on the shelf",
                        "example": "The monthly count"
                    },
                    {
                        "term": "First expiry, first out",
                        "meaning": "Issue the items that expire soonest first",
                        "example": "March stock before July stock"
                    }
                ]
            },
            {
                "id": "clq1",
                "kind": "quiz",
                "title": "Quiz: Lessons 1 and 2",
                "minutes": 5,
                "questions": [
                    {
                        "id": "clq1-1",
                        "text": "Which task is suitable for AI in a clinic office?",
                        "options": [
                            "Drafting a notice about new opening hours",
                            "Deciding a child's medicine dose",
                            "Diagnosing a rash from a photo",
                            "Choosing a prescription"
                        ],
                        "correct": 0,
                        "explanation": "AI helps with office work. Clinical decisions belong to qualified health workers."
                    },
                    {
                        "id": "clq1-2",
                        "text": "What should you never type into a public AI tool?",
                        "options": [
                            "A patient's name, phone number and test result",
                            "Your opening hours",
                            "A general thank-you message",
                            "A blank table layout"
                        ],
                        "correct": 0,
                        "explanation": "Health information is private and specially protected."
                    },
                    {
                        "id": "clq1-3",
                        "text": "Under Uganda's data protection law, health status is:",
                        "options": [
                            "Special personal data that needs extra care",
                            "Public information",
                            "Only private in hospitals",
                            "Not covered"
                        ],
                        "correct": 0,
                        "explanation": "The Data Protection and Privacy Act treats health status and medical records as special personal data."
                    },
                    {
                        "id": "clq1-4",
                        "text": "When should a stock card be updated?",
                        "options": [
                            "Every time an item comes in or goes out",
                            "Once a year",
                            "Only when stock is finished",
                            "When an inspector visits"
                        ],
                        "correct": 0,
                        "explanation": "Every movement is recorded, so the card always shows the balance."
                    },
                    {
                        "id": "clq1-5",
                        "text": "What does first expiry, first out mean?",
                        "options": [
                            "Use the items that expire soonest first",
                            "Use the newest items first",
                            "Throw away old boxes",
                            "Sell the cheapest first"
                        ],
                        "correct": 0,
                        "explanation": "It reduces waste from expired stock."
                    },
                    {
                        "id": "clq1-6",
                        "text": "The card says 40 packs and the shelf has 34. You should:",
                        "options": [
                            "Investigate, record the difference honestly and tell the person in charge",
                            "Change the card quietly",
                            "Ask AI to guess",
                            "Ignore it"
                        ],
                        "correct": 0,
                        "explanation": "Differences must be explained, not hidden."
                    }
                ]
            }
        ]
    },
    {
        "id": "m2",
        "number": 2,
        "title": "Reordering and patient messages",
        "blurb": "Plan orders from real monthly use, and write reminders that keep health matters private.",
        "items": [
            {
                "id": "cl3-l1",
                "kind": "video",
                "title": "Lesson 3: Reorder before you run out",
                "minutes": 4,
                "videoUrl": "/video/cl3-l1.mp4",
                "audioUrl": "/audio/cl3-l1.m4a",
                "summary": "To plan a reorder, start with average monthly use: add the quantities used in the last three months and divide by three. Check for months when the item was out of stock, or for unusual events, because those make the average misleading. Then compare it with the stock you have to see how many months it will last. A simple order sum is: target stock minus stock on hand. The target depends on your facility, your supplier's delivery time, shelf life and budget; public facilities follow the levels and ordering schedule set for them. AI can lay out the table and check sums, but the responsible qualified person decides the order, and medicines must come from licensed suppliers.",
                "points": [
                    "Average monthly use = last 3 months ÷ 3",
                    "Months of stock = stock on hand ÷ monthly use",
                    "Order = target stock − stock on hand",
                    "Watch for stock-outs and unusual months",
                    "Buy only from licensed suppliers",
                    "The responsible qualified person approves the order"
                ],
                "tryIt": {
                    "title": "A reorder table",
                    "steps": [
                        "Take three items and write down what was used in each of the last three months.",
                        "Work out average monthly use and months of stock left for each one.",
                        "Ask AI to check your sums, then show the table to the person who approves orders."
                    ]
                },
                "glossary": [
                    {
                        "term": "Average monthly use",
                        "meaning": "How much you normally use in a month",
                        "example": "300 packs in 3 months = 100 a month"
                    },
                    {
                        "term": "Months of stock",
                        "meaning": "How long your stock will last",
                        "example": "150 packs at 100 a month = 1.5 months"
                    },
                    {
                        "term": "Lead time",
                        "meaning": "Days between ordering and receiving",
                        "example": "Ten days"
                    }
                ]
            },
            {
                "id": "cl4-l1",
                "kind": "video",
                "title": "Lesson 4: Messages patients can trust",
                "minutes": 4,
                "videoUrl": "/video/cl4-l1.mp4",
                "audioUrl": "/audio/cl4-l1.m4a",
                "summary": "A good reminder says who is writing, the date, the time and what to do next, and nothing about the person's health. Phones are shared, and a message can be read by family, friends or an employer. Ask patients whether and how they want to be contacted, record their answer, and make it easy to stop. Send messages one by one, never in a group that shows other people's numbers. AI can write templates in simple English and draft them in other languages, but a fluent speaker should check translations. If a patient replies with a health question, pass it to a health worker; do not answer it with AI. For an emergency, tell them to go to the nearest health facility at once.",
                "points": [
                    "Who, date, time, next step",
                    "Never name a condition, test or medicine",
                    "Ask permission first and record it",
                    "One person at a time, never in a group",
                    "A fluent speaker checks translations",
                    "Health questions go to a health worker"
                ],
                "tryIt": {
                    "title": "Three safe templates",
                    "steps": [
                        "Ask AI for three short templates: appointment reminder, change of hours, and “please call us”.",
                        "Read each one as if a stranger found the phone. Remove anything about health.",
                        "Ask a health worker and a fluent speaker to check them before use."
                    ]
                },
                "glossary": [
                    {
                        "term": "Template",
                        "meaning": "A ready message with gaps to fill",
                        "example": "“Hello [name], see you on [day]”"
                    },
                    {
                        "term": "Consent",
                        "meaning": "Clear agreement from the person",
                        "example": "“Yes, you may send me SMS reminders”"
                    },
                    {
                        "term": "Opt out",
                        "meaning": "Choosing to stop messages",
                        "example": "“Reply STOP”"
                    }
                ]
            },
            {
                "id": "clq2",
                "kind": "quiz",
                "title": "Quiz: Lessons 3 and 4",
                "minutes": 5,
                "questions": [
                    {
                        "id": "clq2-1",
                        "text": "You used 90, 120 and 90 packs in the last three months. Average monthly use is:",
                        "options": [
                            "100",
                            "300",
                            "90",
                            "120"
                        ],
                        "correct": 0,
                        "explanation": "Add the three months to get 300, then divide by 3."
                    },
                    {
                        "id": "clq2-2",
                        "text": "Why can last month's use be misleading?",
                        "options": [
                            "If the item was out of stock, use looks lower than the real need",
                            "Months have no meaning",
                            "Use never changes",
                            "AI cannot read months"
                        ],
                        "correct": 0,
                        "explanation": "Look for stock-outs and unusual months before you plan."
                    },
                    {
                        "id": "clq2-3",
                        "text": "Who makes the final decision on a medicines order?",
                        "options": [
                            "The responsible qualified person in your facility",
                            "The AI tool",
                            "The delivery rider",
                            "Any customer"
                        ],
                        "correct": 0,
                        "explanation": "AI only helps with the arithmetic and the layout."
                    },
                    {
                        "id": "clq2-4",
                        "text": "Which reminder protects privacy best?",
                        "options": [
                            "Hello, this is a reminder of your appointment on Tuesday at 10 am.",
                            "Hello, come for your HIV results.",
                            "Your pregnancy test is ready.",
                            "Reminder: your ulcer medicine is finished."
                        ],
                        "correct": 0,
                        "explanation": "It gives the time and place, and says nothing about the person's health."
                    },
                    {
                        "id": "clq2-5",
                        "text": "Before you send reminders to patients, you need:",
                        "options": [
                            "Their agreement to be contacted that way",
                            "Nothing",
                            "Their mobile money PIN",
                            "A social media page"
                        ],
                        "correct": 0,
                        "explanation": "Ask, record the answer, and respect a no."
                    },
                    {
                        "id": "clq2-6",
                        "text": "Can you announce patients' names in a WhatsApp group?",
                        "options": [
                            "No, a group shows people's details to others",
                            "Yes, always",
                            "Only at night",
                            "Only for children"
                        ],
                        "correct": 0,
                        "explanation": "Contact each person privately."
                    }
                ]
            }
        ]
    },
    {
        "id": "m3",
        "number": 3,
        "title": "Notices and the monthly report",
        "blurb": "Clear notices, honest health information, and a report you can stand behind.",
        "items": [
            {
                "id": "cl5-l1",
                "kind": "video",
                "title": "Lesson 5: Notices people can read",
                "minutes": 3,
                "videoUrl": "/video/cl5-l1.mp4",
                "audioUrl": "/audio/cl5-l1.m4a",
                "summary": "Good notices have one message, short words and large letters. AI is useful for making a notice simpler and shorter. Any health fact must come from an official source, such as the Ministry of Health, and be checked by a qualified health worker. Never promise a cure. Advertising medicines is regulated in Uganda: Parliament's 2026 law requires the medicines regulator to approve drug advertisements, so ask the regulator before you advertise a medicine. Notices about opening hours, services and queues are simpler, but still need the right date and phone number.",
                "points": [
                    "One notice, one message",
                    "Short words, large letters, a date",
                    "Health facts only from official sources",
                    "A health worker checks before printing",
                    "Never promise a cure",
                    "Ask the regulator before advertising medicines"
                ],
                "tryIt": {
                    "title": "Fix one notice",
                    "steps": [
                        "Find a crowded or unclear notice in your facility.",
                        "Ask AI to rewrite it in under 30 words, in simple English, without adding any new facts.",
                        "Check every word, ask a visitor to read it and tell you what it means, then print it."
                    ]
                },
                "glossary": [
                    {
                        "term": "Plain language",
                        "meaning": "Words most people understand the first time",
                        "example": "“Take off your shoes here”"
                    },
                    {
                        "term": "Official source",
                        "meaning": "The authority responsible for the information",
                        "example": "Ministry of Health"
                    },
                    {
                        "term": "Regulator",
                        "meaning": "The body that licenses and controls a sector",
                        "example": "The medicines regulator"
                    }
                ]
            },
            {
                "id": "cl6-l1",
                "kind": "video",
                "title": "Lesson 6: Your one-page monthly report",
                "minutes": 4,
                "videoUrl": "/video/cl6-l1.mp4",
                "audioUrl": "/audio/cl6-l1.m4a",
                "summary": "A monthly report helps the owner or manager decide what to do next. Put it on one page: a few totals, what changed since last month, problems such as stock-outs and expired items, and two or three actions with names and dates. Give AI totals only, never patient lists, and tell it not to guess at reasons. Check every number against your records. This summary is for running your facility. It does not replace official reports: use the forms, systems and deadlines set by the Ministry of Health, your district health office and your regulator.",
                "points": [
                    "One page: totals, changes, problems, actions",
                    "Totals only, no patient names",
                    "Tell AI not to invent reasons",
                    "Check each number against the record",
                    "Be careful with very small numbers",
                    "Official reports use official forms and deadlines"
                ],
                "tryIt": {
                    "title": "This month's page",
                    "steps": [
                        "Collect five totals from last month, such as visits, items out of stock and expired items.",
                        "Ask AI for a one-page report with totals, changes, problems and actions, using only your numbers.",
                        "Check every number, remove any guesses, and share it with the person in charge."
                    ]
                },
                "glossary": [
                    {
                        "term": "Summary",
                        "meaning": "The main points, made short",
                        "example": "One page for the month"
                    },
                    {
                        "term": "Stock-out",
                        "meaning": "When an item is finished before new stock arrives",
                        "example": "No gloves for four days"
                    },
                    {
                        "term": "Action point",
                        "meaning": "A task with a name and a date",
                        "example": "Grace orders gloves by Friday"
                    }
                ]
            },
            {
                "id": "clq3",
                "kind": "quiz",
                "title": "Quiz: Lessons 5 and 6",
                "minutes": 5,
                "questions": [
                    {
                        "id": "clq3-1",
                        "text": "Where should the health facts in your poster come from?",
                        "options": [
                            "Official sources, checked by a qualified health worker",
                            "Whatever the AI writes",
                            "A forwarded message",
                            "A competitor's page"
                        ],
                        "correct": 0,
                        "explanation": "AI can help with wording. It is not the source."
                    },
                    {
                        "id": "clq3-2",
                        "text": "Before advertising a medicine, you should:",
                        "options": [
                            "Get the approval required from the medicines regulator",
                            "Post it quickly",
                            "Ask AI if it is fine",
                            "Copy another shop's advert"
                        ],
                        "correct": 0,
                        "explanation": "Medicine advertising is regulated in Uganda."
                    },
                    {
                        "id": "clq3-3",
                        "text": "Which claim should never appear on your notice?",
                        "options": [
                            "Guaranteed cure for diabetes",
                            "Open Monday to Saturday",
                            "Please bring your clinic card",
                            "Ask our pharmacist"
                        ],
                        "correct": 0,
                        "explanation": "Promises of a cure mislead and can harm people."
                    },
                    {
                        "id": "clq3-4",
                        "text": "What belongs in a monthly summary you make with AI?",
                        "options": [
                            "Totals, with no patient names",
                            "A list of patients and conditions",
                            "Staff passwords",
                            "Photos of patient files"
                        ],
                        "correct": 0,
                        "explanation": "Use totals only."
                    },
                    {
                        "id": "clq3-5",
                        "text": "AI writes that visits rose because of a new road. You never said that. You should:",
                        "options": [
                            "Remove it, because it is a guess",
                            "Keep it, it sounds good",
                            "Add more guesses",
                            "Send it to the district"
                        ],
                        "correct": 0,
                        "explanation": "Only report what your records show."
                    },
                    {
                        "id": "clq3-6",
                        "text": "Your AI summary and an official form are:",
                        "options": [
                            "Different: official forms must be filled as your authority requires",
                            "The same thing",
                            "Both optional",
                            "Both written by AI"
                        ],
                        "correct": 0,
                        "explanation": "A summary helps you manage. It does not replace required reporting."
                    }
                ]
            }
        ]
    }
];
