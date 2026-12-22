// Automate Your Daily Work with AI
// GENERATED from docs/short-courses/automate/course.mjs by docs/short-courses/engine/gen.mjs. Edit the source, then re-run gen.
// Free course by Welile School of AI on the same engine as AI Fundamentals: narrated slide videos, a quiz after each part,
// a server-marked final assessment and a verifiable certificate (prefix AUTO).
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseModuleDef } from './aiFundamentals';

export const COURSE = {
    "slug": "automate-your-work",
    "title": "Automate Your Daily Work with AI",
    "short": "Automate Your Work",
    "tagline": "Stop doing the same small task fifty times. Find what repeats, set up free automatic replies, forms and reminders, connect two apps, add an AI step, and test it safely. No coding. Free, with a certificate.",
    "hours": "2 hours",
    "totalMinutes": 90,
    "level": "Builder",
    "language": "English",
    "sponsor": "Welile Technologies",
    "unit": "part",
    "heroTitle": "Let the small jobs do themselves.",
    "trailerUrl": "/video/au0-l1.mp4",
    "trailerPoster": "/thumb/au0-l1.jpg",
    "trailerWide": true,
    "quizNote": "A short quiz after every two lessons, then the final assessment.",
    "passModule": 70,
    "passFinal": 80,
    "finalQuestions": 20,
    "finalAttemptsPer24h": 3,
    "outcomes": [
        "Find the tasks that are worth automating",
        "Describe any automation as: when this happens, do that",
        "Set up free helpers in Gmail, Google Forms, Calendar and WhatsApp Business",
        "Connect two apps with a simple automation tool",
        "Add an AI step that sorts, summarises or drafts, with a person approving",
        "Test, watch and switch off an automation safely"
    ],
    "audience": [
        "Office workers and administrators",
        "Small business owners who answer the same questions daily",
        "School, clinic and NGO staff who collect information",
        "Freelancers who want more time"
    ],
    "faq": [
        {
            "q": "Do I need to code?",
            "a": "No. You choose from menus and write clear instructions."
        },
        {
            "q": "Do I have to pay?",
            "a": "No. The main tasks use free features in Gmail, Google Forms, Google Calendar and the WhatsApp Business app. Automation tools such as Zapier have free plans with limits, and these limits change."
        },
        {
            "q": "Will automation take my job?",
            "a": "It takes over small repeated steps. A person who understands the work, notices problems and cares about customers is still needed."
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
                "id": "au0-l1",
                "kind": "video",
                "title": "Welcome to Automate Your Work",
                "minutes": 2,
                "videoUrl": "/video/au0-l1.mp4",
                "audioUrl": "/audio/au0-l1.m4a"
            },
            {
                "id": "au0-guide",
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
        "title": "Find it and describe it",
        "blurb": "Spot the tasks that repeat, and write them as simple rules.",
        "items": [
            {
                "id": "au1-l1",
                "kind": "video",
                "title": "Lesson 1: Find what repeats",
                "minutes": 3,
                "videoUrl": "/video/au1-l1.mp4",
                "audioUrl": "/audio/au1-l1.m4a",
                "summary": "For a few days, write down every small task you do more than once: what, how often, how long. Multiply to see the real cost: 5 minutes, 12 times a day, is an hour. A good first task repeats often, follows clear steps, uses information already on a phone or computer, and does little harm if it goes wrong. Keep with a person anything about money leaving, health, dismissals, complaints, or decisions about people. Clean up the process before you automate it; a messy process only becomes a faster mess. Ask AI to look at your list and suggest what to start with, without private details.",
                "points": [
                    "Write down tasks that repeat",
                    "Time × how often = real cost",
                    "First choice: often, clear, digital, low risk",
                    "People decide on money, health and people",
                    "Simplify before you automate",
                    "Start with one task only"
                ],
                "tryIt": {
                    "title": "Your repeat list",
                    "steps": [
                        "List ten small tasks from this week, with minutes and how often.",
                        "Calculate the time per week for each, and mark the risk: low, medium or high.",
                        "Choose one task that repeats often and has low risk."
                    ]
                },
                "glossary": [
                    {
                        "term": "Automate",
                        "meaning": "Let a machine do a task by itself",
                        "example": "A reminder that sends itself"
                    },
                    {
                        "term": "Process",
                        "meaning": "The steps of a task, in order",
                        "example": "Receive order, write it down, reply"
                    },
                    {
                        "term": "Risk",
                        "meaning": "The harm if something goes wrong",
                        "example": "Low: a late reminder. High: a wrong payment"
                    }
                ]
            },
            {
                "id": "au2-l1",
                "kind": "video",
                "title": "Lesson 2: When this happens, do that",
                "minutes": 3,
                "videoUrl": "/video/au2-l1.mp4",
                "audioUrl": "/audio/au2-l1.m4a",
                "summary": "Every automation is one sentence: when this happens, do that. The first part is the trigger, the second is the action. Sometimes there is a condition in between: only if. Write the sentence in plain words before you touch a tool, then add the details: which information is needed, what happens if something is missing, who is told, and how you stop it. Ask AI to find what could go wrong with your plan. If you cannot explain it in one sentence, split it into two automations.",
                "points": [
                    "Trigger: what starts it",
                    "Action: what it does",
                    "Condition: only if…",
                    "Write it in plain words first",
                    "Plan for missing or wrong information",
                    "Ask AI what could go wrong"
                ],
                "tryIt": {
                    "title": "One sentence, five questions",
                    "steps": [
                        "Write your chosen task as “When…, only if…, do…”.",
                        "Answer: which information, what if it is missing, who is told, how will I know it works, how do I stop it?",
                        "Ask AI for five things that could go wrong, and improve your sentence."
                    ]
                },
                "glossary": [
                    {
                        "term": "Trigger",
                        "meaning": "The event that starts an automation",
                        "example": "A new form answer"
                    },
                    {
                        "term": "Action",
                        "meaning": "What happens next",
                        "example": "Send an email"
                    },
                    {
                        "term": "Condition",
                        "meaning": "A rule that must be true",
                        "example": "Only on working days"
                    }
                ]
            },
            {
                "id": "auq1",
                "kind": "quiz",
                "title": "Quiz: Lessons 1 and 2",
                "minutes": 5,
                "questions": [
                    {
                        "id": "auq1-1",
                        "text": "Which task is best to automate first?",
                        "options": [
                            "Sending the same opening hours to customers every day",
                            "Dismissing a worker",
                            "Comforting a client",
                            "Choosing a new business"
                        ],
                        "correct": 0,
                        "explanation": "It repeats, it is simple, and a mistake does little harm."
                    },
                    {
                        "id": "auq1-2",
                        "text": "A task takes 5 minutes and you do it 12 times a day. That is:",
                        "options": [
                            "One hour a day",
                            "12 minutes a day",
                            "5 hours a day",
                            "2 hours a day"
                        ],
                        "correct": 0,
                        "explanation": "5 × 12 = 60 minutes."
                    },
                    {
                        "id": "auq1-3",
                        "text": "What are the two parts of a simple automation?",
                        "options": [
                            "When something happens, do something",
                            "Buy and sell",
                            "Start and sleep",
                            "Yes and no"
                        ],
                        "correct": 0,
                        "explanation": "A trigger and an action."
                    },
                    {
                        "id": "auq1-4",
                        "text": "“When a parent fills in the form, add a row to the sheet.” What is the trigger?",
                        "options": [
                            "The parent fills in the form",
                            "The row",
                            "The sheet",
                            "The school"
                        ],
                        "correct": 0,
                        "explanation": "The trigger starts it."
                    },
                    {
                        "id": "auq1-5",
                        "text": "Which task should stay with a person?",
                        "options": [
                            "Deciding who gets a loan",
                            "Saving form answers in a sheet",
                            "A weekly reminder",
                            "Sorting newsletters"
                        ],
                        "correct": 0,
                        "explanation": "Decisions about people need a person."
                    },
                    {
                        "id": "auq1-6",
                        "text": "Before automating a messy process, you should:",
                        "options": [
                            "Make the process simple and clear",
                            "Automate it as it is",
                            "Add more steps",
                            "Hide it"
                        ],
                        "correct": 0,
                        "explanation": "Automation makes a mess faster."
                    }
                ]
            }
        ]
    },
    {
        "id": "m2",
        "number": 2,
        "title": "Free helpers and connections",
        "blurb": "Use what you already have, then connect two apps.",
        "items": [
            {
                "id": "au3-l1",
                "kind": "video",
                "title": "Lesson 3: Free helpers you already have",
                "minutes": 3,
                "videoUrl": "/video/au3-l1.mp4",
                "audioUrl": "/audio/au3-l1.m4a",
                "summary": "Before you try a new tool, use the automation inside apps you already have. Gmail: filters put a label on messages, and templates save common replies. Google Forms: answers can go straight into a Google Sheet, so nobody copies them. Google Calendar: repeating events with reminders. WhatsApp Business app: a greeting message, an away message, and quick replies for common questions. Write each message once, well, and let AI help with the wording. Say honestly that it is an automatic message and when a person will answer. Do not send messages to people who did not contact you or agree.",
                "points": [
                    "Gmail filters and templates",
                    "Forms → Sheets: no more copying",
                    "Calendar: repeating reminders",
                    "WhatsApp Business: greeting, away, quick replies",
                    "Say that it is automatic, and when you will answer",
                    "Only message people who agreed"
                ],
                "tryIt": {
                    "title": "Switch on two helpers",
                    "steps": [
                        "Set up a WhatsApp Business away message or a Gmail filter.",
                        "Make a short Google Form linked to a Sheet, and fill it in twice with invented answers.",
                        "Ask a friend to test them, and correct what is unclear."
                    ]
                },
                "glossary": [
                    {
                        "term": "Filter",
                        "meaning": "A rule that sorts messages",
                        "example": "All messages from the bank get a label"
                    },
                    {
                        "term": "Quick reply",
                        "meaning": "A saved answer you can send with a short word",
                        "example": "/price"
                    },
                    {
                        "term": "Away message",
                        "meaning": "An automatic answer when you are closed",
                        "example": "“We open at 8 am”"
                    }
                ]
            },
            {
                "id": "au4-l1",
                "kind": "video",
                "title": "Lesson 4: Connect two apps",
                "minutes": 3,
                "videoUrl": "/video/au4-l1.mp4",
                "audioUrl": "/audio/au4-l1.m4a",
                "summary": "Automation tools such as Zapier and Make connect apps: a new answer in a form can send an email or make a calendar event. They have free plans with limits, for example a small number of runs each month and simple two-step automations, and they may check for new items only every few minutes. Read the current limits before you rely on one. Build in this order: choose the trigger app and event, connect the account, test with invented data, choose the action, match the fields, test again, then switch it on. Give only the access that is needed, use a work account, and disconnect tools you no longer use. For customer, patient or pupil data, get permission from your organisation first.",
                "points": [
                    "Tools such as Zapier and Make connect apps",
                    "Free plans have limits: read them",
                    "Trigger → connect → test → action → fields → test",
                    "Use invented data first",
                    "Give as little access as possible",
                    "Disconnect what you do not use"
                ],
                "tryIt": {
                    "title": "One small connection",
                    "steps": [
                        "Write the sentence: “When a new answer comes into my form, send me an email.”",
                        "Build it in a free automation tool with invented data, or use the email notice inside Google Forms.",
                        "Test it three times, then open the settings and find the off switch."
                    ]
                },
                "glossary": [
                    {
                        "term": "Field",
                        "meaning": "One box of information",
                        "example": "Name, date, phone"
                    },
                    {
                        "term": "Run",
                        "meaning": "One time that an automation works",
                        "example": "One form answer, one run"
                    },
                    {
                        "term": "Access",
                        "meaning": "What an app is allowed to see and do",
                        "example": "Read one sheet, not all your files"
                    }
                ]
            },
            {
                "id": "auq2",
                "kind": "quiz",
                "title": "Quiz: Lessons 3 and 4",
                "minutes": 5,
                "questions": [
                    {
                        "id": "auq2-1",
                        "text": "What can a Gmail filter do?",
                        "options": [
                            "Label or sort messages as they arrive",
                            "Pay invoices",
                            "Call your boss",
                            "Write a book"
                        ],
                        "correct": 0,
                        "explanation": "It works quietly every day."
                    },
                    {
                        "id": "auq2-2",
                        "text": "Where do Google Forms answers go when you link them?",
                        "options": [
                            "Into a Google Sheet",
                            "To the bank",
                            "Into WhatsApp automatically",
                            "Nowhere"
                        ],
                        "correct": 0,
                        "explanation": "Each answer becomes a row."
                    },
                    {
                        "id": "auq2-3",
                        "text": "What is an away message in WhatsApp Business?",
                        "options": [
                            "An automatic reply when you are closed",
                            "A holiday photo",
                            "A goodbye to staff",
                            "A payment request"
                        ],
                        "correct": 0,
                        "explanation": "It tells customers when you will answer."
                    },
                    {
                        "id": "auq2-4",
                        "text": "What does a tool such as Zapier do?",
                        "options": [
                            "Connects apps so one event starts an action in another",
                            "Prints money",
                            "Repairs phones",
                            "Replaces the internet"
                        ],
                        "correct": 0,
                        "explanation": "For example a new form answer sends an email."
                    },
                    {
                        "id": "auq2-5",
                        "text": "Before connecting an app to your account, you should check:",
                        "options": [
                            "What it will be able to see and do",
                            "Its colour",
                            "Its age only",
                            "Nothing"
                        ],
                        "correct": 0,
                        "explanation": "Give only the access it needs."
                    },
                    {
                        "id": "auq2-6",
                        "text": "Why start with invented test data?",
                        "options": [
                            "A mistake then harms nobody",
                            "It is faster to type",
                            "Apps prefer it",
                            "It is required by banks"
                        ],
                        "correct": 0,
                        "explanation": "Test before real customers are involved."
                    }
                ]
            }
        ]
    },
    {
        "id": "m3",
        "number": 3,
        "title": "Add AI, test and watch",
        "blurb": "Let AI sort and draft, keep a person in charge, and know how to stop it.",
        "items": [
            {
                "id": "au5-l1",
                "kind": "video",
                "title": "Lesson 5: Add an AI step",
                "minutes": 3,
                "videoUrl": "/video/au5-l1.mp4",
                "audioUrl": "/audio/au5-l1.m4a",
                "summary": "A normal automation follows exact rules; an AI step can read ordinary language. Use it for three jobs: sort a message into categories, summarise long text, or draft a reply. Give a clear instruction with a fixed list of categories, two or three examples, and a rule for unclear cases: “If you are not sure, write CHECK”. Keep a person in the middle: AI drafts, a person approves and sends. You can begin by hand: paste messages without private details into an AI tool, using a saved instruction. Never let AI promise prices, refunds, medical or legal answers, and do not send personal data to a tool without permission.",
                "points": [
                    "Rules follow; AI reads language",
                    "Three jobs: sort, summarise, draft",
                    "Fixed categories and examples",
                    "“If not sure, write CHECK”",
                    "AI drafts, a person sends",
                    "No private data without permission"
                ],
                "tryIt": {
                    "title": "A sorting assistant",
                    "steps": [
                        "Write ten invented customer messages, including a rude one and an unclear one.",
                        "Write an instruction with four categories, two examples and the CHECK rule.",
                        "Test it, count how many it sorted correctly, and improve the instruction."
                    ]
                },
                "glossary": [
                    {
                        "term": "Category",
                        "meaning": "A group for similar things",
                        "example": "Price, booking, complaint, other"
                    },
                    {
                        "term": "Saved instruction",
                        "meaning": "A prompt you keep and use again",
                        "example": "Stored in your notes"
                    },
                    {
                        "term": "Human in the loop",
                        "meaning": "A person checks before something happens",
                        "example": "You press send"
                    }
                ]
            },
            {
                "id": "au6-l1",
                "kind": "video",
                "title": "Lesson 6: Test it, watch it, stop it",
                "minutes": 3,
                "videoUrl": "/video/au6-l1.mp4",
                "audioUrl": "/audio/au6-l1.m4a",
                "summary": "Test before real people see it: a normal case, an empty one, a wrong one, a strange one, and the same one twice. Start small, with yourself or one friend, then five customers, then everyone. Watch it: look at it every day in the first week, then weekly, and count how many times it ran and how many mistakes it made. Keep a one-page card for each automation: what it does, which accounts it uses, who owns it, how to stop it, and what to do by hand if it fails. If something goes wrong: pause, tell the people affected, repair, test, restart. Review every few months and delete what no longer helps.",
                "points": [
                    "Test: normal, empty, wrong, strange, twice",
                    "Start small, then grow",
                    "Watch daily at first, then weekly",
                    "One-page card for each automation",
                    "Problem: pause, tell, repair, test, restart",
                    "Know how to do it by hand"
                ],
                "tryIt": {
                    "title": "Your automation card",
                    "steps": [
                        "Test your automation with five cases: normal, empty, wrong, strange and twice.",
                        "Write a one-page card: what, accounts, owner, off switch, how to do it by hand.",
                        "Measure for one week how many minutes you saved, and decide: keep, change or stop."
                    ]
                },
                "glossary": [
                    {
                        "term": "Test case",
                        "meaning": "One example you use to check",
                        "example": "A form with no phone number"
                    },
                    {
                        "term": "Pause",
                        "meaning": "Stop it for now without deleting",
                        "example": "The on/off button"
                    },
                    {
                        "term": "Owner",
                        "meaning": "The person responsible for it",
                        "example": "“Ruth, reception”"
                    }
                ]
            },
            {
                "id": "auq3",
                "kind": "quiz",
                "title": "Quiz: Lessons 5 and 6",
                "minutes": 5,
                "questions": [
                    {
                        "id": "auq3-1",
                        "text": "Which AI step is a safe beginning?",
                        "options": [
                            "Drafting a reply that a person approves",
                            "Sending refunds alone",
                            "Dismissing staff",
                            "Changing prices alone"
                        ],
                        "correct": 0,
                        "explanation": "AI drafts, a person sends."
                    },
                    {
                        "id": "auq3-2",
                        "text": "What should an AI step do when it is not sure?",
                        "options": [
                            "Pass the message to a person",
                            "Guess",
                            "Delete the message",
                            "Reply twice"
                        ],
                        "correct": 0,
                        "explanation": "Write this rule into the instruction."
                    },
                    {
                        "id": "auq3-3",
                        "text": "What makes an AI instruction reliable?",
                        "options": [
                            "Clear categories, examples and a rule for unclear cases",
                            "One vague word",
                            "Capital letters",
                            "Threats"
                        ],
                        "correct": 0,
                        "explanation": "Tell it exactly what to choose from."
                    },
                    {
                        "id": "auq3-4",
                        "text": "How many test cases should you try before going live?",
                        "options": [
                            "Several, including strange ones",
                            "None",
                            "One easy one",
                            "Only after a complaint"
                        ],
                        "correct": 0,
                        "explanation": "Test wrong, empty and rude messages too."
                    },
                    {
                        "id": "auq3-5",
                        "text": "What must you know before switching an automation on?",
                        "options": [
                            "How to switch it off",
                            "The name of its inventor",
                            "The colour code",
                            "The weather"
                        ],
                        "correct": 0,
                        "explanation": "You must be able to stop it quickly."
                    },
                    {
                        "id": "auq3-6",
                        "text": "An automation sent 60 customers the same message twice. First:",
                        "options": [
                            "Pause it, then tell people and find the cause",
                            "Send it again",
                            "Delete your account",
                            "Blame the customers"
                        ],
                        "correct": 0,
                        "explanation": "Stop the harm, then repair."
                    }
                ]
            }
        ]
    }
];
