// Farming with AI: Plan, Record and Sell
// GENERATED from docs/short-courses/farming/course.mjs by docs/short-courses/engine/gen.mjs. Edit the source, then re-run gen.
// Free course by Welile School of AI on the same engine as AI Fundamentals: narrated slide videos, a quiz after each part,
// a server-marked final assessment and a verifiable certificate (prefix FARM).
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseModuleDef } from './aiFundamentals';

export const COURSE = {
    "slug": "farming-with-ai",
    "title": "Farming with AI: Plan, Record and Sell",
    "short": "Farming with AI",
    "tagline": "Use AI on your phone to plan the season, record costs and harvest, check market prices, write selling messages, describe crop and animal problems and know when to call an expert. Free, with a certificate.",
    "hours": "2 hours",
    "totalMinutes": 90,
    "level": "Beginner",
    "language": "English",
    "sponsor": "Welile Technologies",
    "unit": "part",
    "heroTitle": "Plan the season. Know your numbers. Sell with confidence.",
    "trailerUrl": "/video/fm0-l1.mp4",
    "trailerPoster": "/thumb/fm0-l1.jpg",
    "trailerWide": true,
    "quizNote": "A short quiz after every two lessons, then the final assessment.",
    "passModule": 70,
    "passFinal": 80,
    "finalQuestions": 20,
    "finalAttemptsPer24h": 3,
    "outcomes": [
        "Ask AI clear farming questions that include your place, crop and season",
        "Plan a season with crops, dates, inputs and expected costs",
        "Record inputs, labour and harvest, and work out profit per crop",
        "Compare market prices and write clear selling messages",
        "Describe a crop or animal problem well and know when to call an expert",
        "Plan for weather risk and protect yourself from fake inputs and scams"
    ],
    "audience": [
        "Small-scale farmers",
        "Farmer group and cooperative members",
        "Young people starting in farming",
        "Families who keep animals or a garden for income"
    ],
    "faq": [
        {
            "q": "Can AI diagnose my sick plants or animals?",
            "a": "No. It can suggest possible causes and questions, but it cannot see your field properly and can be wrong. Ask an extension officer or vet, especially before using any chemical or medicine."
        },
        {
            "q": "Which AI tool do I need?",
            "a": "Any free chatbot works, such as ChatGPT, Gemini or Meta AI on WhatsApp."
        },
        {
            "q": "Do I need a smartphone?",
            "a": "A smartphone helps with the AI tasks. The planning and record methods work with a simple notebook too."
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
                "id": "fm0-l1",
                "kind": "video",
                "title": "Welcome to Farming with AI",
                "minutes": 2,
                "videoUrl": "/video/fm0-l1.mp4",
                "audioUrl": "/audio/fm0-l1.m4a"
            },
            {
                "id": "fm0-guide",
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
        "title": "Ask and plan",
        "blurb": "Ask good questions, then plan your season with dates and costs.",
        "items": [
            {
                "id": "fm1-l1",
                "kind": "video",
                "title": "Lesson 1: Ask farming questions that work",
                "minutes": 3,
                "videoUrl": "/video/fm1-l1.mp4",
                "audioUrl": "/audio/fm1-l1.m4a",
                "summary": "AI answers are only as good as your question. Say where you farm, what you grow or keep, how big the plot is, the season, what you have (tools, money, labour) and what you want to know. Ask it to answer simply and to say what it is unsure about. You can speak or type, in English or your own language, then check important answers with local farmers, an extension officer or an agro-input dealer. Never act on a chemical, medicine or money recommendation without checking.",
                "points": [
                    "Give place, crop or animal, size and season",
                    "Say what you have and what you want",
                    "Ask for simple words and what it is unsure about",
                    "You can use voice or your own language",
                    "Check important answers locally"
                ],
                "tryIt": {
                    "title": "Your first farm question",
                    "steps": [
                        "Choose one crop or animal you care about.",
                        "Write a question with place, size, season and what you have.",
                        "Ask one follow-up, then check the answer with a neighbour or officer."
                    ]
                },
                "glossary": [
                    {
                        "term": "Extension officer",
                        "meaning": "A trained person who advises farmers",
                        "example": "At the sub-county office"
                    },
                    {
                        "term": "Agro-input dealer",
                        "meaning": "A shop selling seeds, fertiliser and chemicals",
                        "example": "A registered shop in town"
                    },
                    {
                        "term": "Follow-up",
                        "meaning": "A second question to improve the answer",
                        "example": "\"Explain in simpler words\""
                    }
                ]
            },
            {
                "id": "fm2-l1",
                "kind": "video",
                "title": "Lesson 2: Plan your season",
                "minutes": 3,
                "videoUrl": "/video/fm2-l1.mp4",
                "audioUrl": "/audio/fm2-l1.m4a",
                "summary": "Before the rains, write a season plan: which crops and how much land, key dates (land preparation, planting, weeding, harvest), inputs needed, labour, expected costs and how you will sell. Ask AI for a calendar and a cost table, then correct it with local knowledge and real prices. Do not put all land or money in one crop; consider intercropping or staggered planting. Check the official weather forecast, and keep some money aside for replanting.",
                "points": [
                    "Crops, land, dates, inputs, labour, costs, market",
                    "Draft with AI, correct with local prices and knowledge",
                    "Spread risk across crops or planting dates",
                    "Use official weather forecasts",
                    "Keep a little money for replanting"
                ],
                "tryIt": {
                    "title": "One-page season plan",
                    "steps": [
                        "List your crops and land for next season.",
                        "Ask AI for a month-by-month calendar and cost table.",
                        "Replace its prices with real local ones and total the cost."
                    ]
                },
                "glossary": [
                    {
                        "term": "Season plan",
                        "meaning": "What you will do and spend across a season",
                        "example": "March to July"
                    },
                    {
                        "term": "Intercropping",
                        "meaning": "Growing two crops together",
                        "example": "Maize and beans"
                    },
                    {
                        "term": "Input",
                        "meaning": "Something you use to farm",
                        "example": "Seed, manure, hoe"
                    }
                ]
            },
            {
                "id": "fmq1",
                "kind": "quiz",
                "title": "Quiz: Lessons 1 and 2",
                "minutes": 5,
                "questions": [
                    {
                        "id": "fmq1-1",
                        "text": "Which question will get the most useful answer?",
                        "options": [
                            "\"Maize?\"",
                            "\"I farm half an acre of maize near Mbale, first rains start in March. What should I prepare and when?\"",
                            "\"How to farm\"",
                            "\"Help\""
                        ],
                        "correct": 1,
                        "explanation": "Give place, crop, size and season."
                    },
                    {
                        "id": "fmq1-2",
                        "text": "AI gives a planting date. What should you do?",
                        "options": [
                            "Plant exactly then without thinking",
                            "Check it with local farmers, an extension officer and the current rains",
                            "Ignore the weather",
                            "Share it as fact"
                        ],
                        "correct": 1,
                        "explanation": "AI does not know your field or this season's weather."
                    },
                    {
                        "id": "fmq1-3",
                        "text": "What goes into a season plan?",
                        "options": [
                            "Only the crop name",
                            "Crops, area, dates, inputs, labour and expected costs",
                            "Only prices",
                            "Only the harvest"
                        ],
                        "correct": 1,
                        "explanation": "A plan covers the whole season."
                    },
                    {
                        "id": "fmq1-4",
                        "text": "Why list costs before planting?",
                        "options": [
                            "It is not needed",
                            "To know whether you can afford it and what price you need",
                            "To impress neighbours",
                            "To get rain"
                        ],
                        "correct": 1,
                        "explanation": "Know before you spend."
                    },
                    {
                        "id": "fmq1-5",
                        "text": "What is one way to reduce risk?",
                        "options": [
                            "Plant one crop on all land",
                            "Mix crops or stagger planting",
                            "Never keep seed",
                            "Borrow the maximum"
                        ],
                        "correct": 1,
                        "explanation": "Do not depend on one thing."
                    },
                    {
                        "id": "fmq1-6",
                        "text": "Which is true about AI and weather?",
                        "options": [
                            "AI always knows tomorrow's rain",
                            "Use official forecasts and local signs; AI may not have live weather",
                            "Weather does not matter",
                            "AI controls rain"
                        ],
                        "correct": 1,
                        "explanation": "Check current forecasts."
                    }
                ]
            }
        ]
    },
    {
        "id": "m2",
        "number": 2,
        "title": "Records and selling",
        "blurb": "Keep simple farm records, then price and sell your produce well.",
        "items": [
            {
                "id": "fm3-l1",
                "kind": "video",
                "title": "Lesson 3: Keep farm records and know your profit",
                "minutes": 3,
                "videoUrl": "/video/fm3-l1.mp4",
                "audioUrl": "/audio/fm3-l1.m4a",
                "summary": "Keep four simple lists for each crop: money spent on inputs, days of labour (including family), harvest quantity (including what the home eats and what is lost), and sales. Profit for a crop is sales plus the value of food kept, minus all costs. Records show which crop pays, help with cooperative loans and next season's plan. AI can turn notes into a table and totals; check the arithmetic.",
                "points": [
                    "Record inputs, labour, harvest, home use, losses and sales",
                    "Count family labour as a real cost",
                    "Profit = value of harvest minus all costs",
                    "Compare crops to decide next season",
                    "Check AI arithmetic"
                ],
                "tryIt": {
                    "title": "Start your farm book",
                    "steps": [
                        "Draw four columns: inputs, labour, harvest, sales.",
                        "Write everything you remember from the last crop.",
                        "Ask AI to total it, then check with a calculator."
                    ]
                },
                "glossary": [
                    {
                        "term": "Yield",
                        "meaning": "How much you harvest from an area",
                        "example": "6 bags from half an acre"
                    },
                    {
                        "term": "Post-harvest loss",
                        "meaning": "Produce lost after harvest",
                        "example": "Weevils in stored maize"
                    },
                    {
                        "term": "Profit",
                        "meaning": "What remains after costs",
                        "example": "900,000 minus 600,000"
                    }
                ]
            },
            {
                "id": "fm4-l1",
                "kind": "video",
                "title": "Lesson 4: Sell well: prices and messages",
                "minutes": 3,
                "videoUrl": "/video/fm4-l1.mp4",
                "audioUrl": "/audio/fm4-l1.m4a",
                "summary": "Check prices from several places: nearby markets, buyers, your cooperative and market information services. AI may not have live prices. Compare selling now with storing, counting storage losses and need for cash. Write selling messages with product, quality, quantity, price, location, delivery and contact; post to WhatsApp status and groups. Sell with a group to get better terms. Protect yourself: confirm money in your own account before releasing goods, and never share PINs.",
                "points": [
                    "Compare prices from several sources",
                    "AI may not know live prices",
                    "Weigh selling now against storing",
                    "Message: product, quantity, price, place, contact",
                    "Sell together where possible",
                    "Confirm money before releasing goods"
                ],
                "tryIt": {
                    "title": "A selling message",
                    "steps": [
                        "Find three current prices for your produce.",
                        "Ask AI to write a short WhatsApp selling message with your details.",
                        "Edit it and share with one buyer or group."
                    ]
                },
                "glossary": [
                    {
                        "term": "Middleman",
                        "meaning": "A trader who buys from farmers to resell",
                        "example": "Buys at the farm gate"
                    },
                    {
                        "term": "Bulking",
                        "meaning": "Farmers selling together",
                        "example": "A cooperative truckload"
                    },
                    {
                        "term": "Grade",
                        "meaning": "The quality level of produce",
                        "example": "Clean, dry maize"
                    }
                ]
            },
            {
                "id": "fmq2",
                "kind": "quiz",
                "title": "Quiz: Lessons 3 and 4",
                "minutes": 5,
                "questions": [
                    {
                        "id": "fmq2-1",
                        "text": "Which should you record?",
                        "options": [
                            "Only sales",
                            "Inputs, labour, harvest, sales and losses",
                            "Only seeds",
                            "Nothing"
                        ],
                        "correct": 1,
                        "explanation": "Records show the real profit."
                    },
                    {
                        "id": "fmq2-2",
                        "text": "Should family labour be noted?",
                        "options": [
                            "No, it is free",
                            "Yes, because it has real value",
                            "Only for tax",
                            "Only if paid"
                        ],
                        "correct": 1,
                        "explanation": "Your time counts."
                    },
                    {
                        "id": "fmq2-3",
                        "text": "Profit for a crop is:",
                        "options": [
                            "All money received",
                            "Sales minus all costs",
                            "Harvest weight",
                            "Price per kilo"
                        ],
                        "correct": 1,
                        "explanation": "Sales are not profit."
                    },
                    {
                        "id": "fmq2-4",
                        "text": "What makes a good selling message?",
                        "options": [
                            "Vague and long",
                            "Product, quantity, price, location and contact",
                            "Only \"buy now\"",
                            "No price"
                        ],
                        "correct": 1,
                        "explanation": "Buyers need the facts."
                    },
                    {
                        "id": "fmq2-5",
                        "text": "Before selling to a new buyer by phone you should:",
                        "options": [
                            "Send the goods first",
                            "Confirm the money in your own account before releasing goods",
                            "Share your PIN",
                            "Trust a screenshot"
                        ],
                        "correct": 1,
                        "explanation": "Fake payment messages are common."
                    },
                    {
                        "id": "fmq2-6",
                        "text": "Why compare prices in more than one place?",
                        "options": [
                            "To waste time",
                            "To avoid selling too low",
                            "To confuse buyers",
                            "It does not help"
                        ],
                        "correct": 1,
                        "explanation": "Know the market."
                    }
                ]
            }
        ]
    },
    {
        "id": "m3",
        "number": 3,
        "title": "Problems, risks and safety",
        "blurb": "Describe problems well, call experts, and protect your farm from fakes and scams.",
        "items": [
            {
                "id": "fm5-l1",
                "kind": "video",
                "title": "Lesson 5: Crop and animal problems",
                "minutes": 3,
                "videoUrl": "/video/fm5-l1.mp4",
                "audioUrl": "/audio/fm5-l1.m4a",
                "summary": "When something is wrong, observe carefully: which plants or animals, what signs, where it started, how fast it spreads, weather, and what you applied. A clear description or photo helps AI list possible causes and questions, but it cannot diagnose. Confirm with an extension officer or vet. Use chemicals and medicines only as advised, follow the label and withdrawal periods, protect yourself, and keep them from children. Call urgently for sudden deaths, fast spread, or chemical poisoning (go to a health facility).",
                "points": [
                    "Observe: signs, where, when, how fast, what changed",
                    "AI suggests possibilities, not a diagnosis",
                    "Confirm with an extension officer or vet",
                    "Follow labels and waiting periods",
                    "Sudden deaths or fast spread: call at once",
                    "Chemical poisoning: go to a health facility"
                ],
                "tryIt": {
                    "title": "Describe it",
                    "steps": [
                        "Pick a problem you have seen.",
                        "Write a description with the five details.",
                        "Ask AI for possible causes and what an officer would check."
                    ]
                },
                "glossary": [
                    {
                        "term": "Symptom",
                        "meaning": "A sign of a problem",
                        "example": "Yellow leaves"
                    },
                    {
                        "term": "Withdrawal period",
                        "meaning": "Days to wait after medicine before eating or selling milk or meat",
                        "example": "As written on the label"
                    },
                    {
                        "term": "Protective gear",
                        "meaning": "Items that protect you while spraying",
                        "example": "Gloves, mask, boots"
                    }
                ]
            },
            {
                "id": "fm6-l1",
                "kind": "video",
                "title": "Lesson 6: Risks, fake inputs and scams",
                "minutes": 3,
                "videoUrl": "/video/fm6-l1.mp4",
                "audioUrl": "/audio/fm6-l1.m4a",
                "summary": "Plan for bad weather and price drops: mixed crops, savings, food stores, and more than one income. Ask about insurance and understand its terms. Buy seed and chemicals from registered dealers, check packaging and expiry, keep receipts and report fakes. Be careful with scams: fake prizes, fake grants that ask for fees, fake buyers. Think carefully before borrowing against a harvest. Join a group for bulk buying and sharing knowledge.",
                "points": [
                    "Spread crops and income; keep a food and money buffer",
                    "Understand any insurance or loan before signing",
                    "Buy inputs from registered dealers; keep receipts",
                    "Pay no fee to receive a prize or grant",
                    "Farmer groups share costs and knowledge"
                ],
                "tryIt": {
                    "title": "Your risk list",
                    "steps": [
                        "List your three biggest farm risks.",
                        "Ask AI for one practical step against each.",
                        "Choose one step to do this month."
                    ]
                },
                "glossary": [
                    {
                        "term": "Buffer",
                        "meaning": "Money or food kept for hard times",
                        "example": "Two sacks stored"
                    },
                    {
                        "term": "Insurance",
                        "meaning": "Paying a little to be covered for a loss",
                        "example": "Weather index cover"
                    },
                    {
                        "term": "Scam",
                        "meaning": "A trick to take your money",
                        "example": "\"Pay to receive free seed\""
                    }
                ]
            },
            {
                "id": "fmq3",
                "kind": "quiz",
                "title": "Quiz: Lessons 5 and 6",
                "minutes": 5,
                "questions": [
                    {
                        "id": "fmq3-1",
                        "text": "Which description helps most with a sick crop?",
                        "options": [
                            "\"It is bad\"",
                            "\"Cassava leaves yellow with brown spots, lower leaves first, started two weeks ago after heavy rain\"",
                            "\"Help crop\"",
                            "\"Disease?\""
                        ],
                        "correct": 1,
                        "explanation": "Say what, where, when and what changed."
                    },
                    {
                        "id": "fmq3-2",
                        "text": "AI names a chemical and dose. What do you do?",
                        "options": [
                            "Spray at once",
                            "Confirm with an extension officer or agro-dealer and read the label",
                            "Double the dose",
                            "Guess"
                        ],
                        "correct": 1,
                        "explanation": "Wrong chemicals harm people and crops."
                    },
                    {
                        "id": "fmq3-3",
                        "text": "When should you call an expert immediately?",
                        "options": [
                            "Never",
                            "When animals die, disease spreads fast or people are exposed to chemicals",
                            "Only next year",
                            "When AI says nothing"
                        ],
                        "correct": 1,
                        "explanation": "Some problems cannot wait."
                    },
                    {
                        "id": "fmq3-4",
                        "text": "How can you avoid fake seeds?",
                        "options": [
                            "Buy the cheapest from anyone",
                            "Buy from registered dealers and keep receipts",
                            "Buy without packaging",
                            "Never check"
                        ],
                        "correct": 1,
                        "explanation": "Buy from trusted sources."
                    },
                    {
                        "id": "fmq3-5",
                        "text": "A message says you won farm inputs, pay a fee first. It is likely:",
                        "options": [
                            "A gift",
                            "A scam",
                            "A loan",
                            "A government rule"
                        ],
                        "correct": 1,
                        "explanation": "Real prizes do not ask for fees."
                    },
                    {
                        "id": "fmq3-6",
                        "text": "Which helps cope with a bad season?",
                        "options": [
                            "Some savings or a food store and more than one income",
                            "Spending all after harvest",
                            "No planning",
                            "Selling all seed"
                        ],
                        "correct": 0,
                        "explanation": "Keep a buffer."
                    }
                ]
            }
        ]
    }
];
