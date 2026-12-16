// AI for Teachers: Lesson Plans, Tests and Reports
// GENERATED from docs/short-courses/teachers/course.mjs by docs/short-courses/engine/gen.mjs. Edit the source, then re-run gen.
// Free course by Welile School of AI on the same engine as AI Fundamentals: narrated slide videos, a quiz after each part,
// a server-marked final assessment and a verifiable certificate (prefix TEAC).
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseModuleDef } from './aiFundamentals';

export const COURSE = {
    "slug": "ai-for-teachers",
    "title": "AI for Teachers: Lesson Plans, Tests and Reports",
    "short": "AI for Teachers",
    "tagline": "Use AI as a teaching assistant: plan lessons from your syllabus, make notes and worksheets, set fair tests with marking guides, write kind report comments and support every learner. Free, with a certificate.",
    "hours": "2 hours",
    "totalMinutes": 90,
    "level": "Beginner",
    "language": "English",
    "sponsor": "Welile Technologies",
    "unit": "part",
    "heroTitle": "Less time preparing. More time teaching.",
    "trailerUrl": "/video/tc0-l1.mp4",
    "trailerPoster": "/thumb/tc0-l1.jpg",
    "trailerWide": true,
    "quizNote": "A short quiz after every two lessons, then the final assessment.",
    "passModule": 70,
    "passFinal": 80,
    "finalQuestions": 20,
    "finalAttemptsPer24h": 3,
    "outcomes": [
        "Write clear prompts that give you useful teaching material",
        "Draft lesson plans from your syllabus with objectives, activities and assessment",
        "Create notes, local examples and worksheets for your class",
        "Set fair quizzes and tests with marking guides, and check every answer",
        "Write honest, encouraging report comments and support different learners",
        "Protect learners' data and follow your school's rules on AI"
    ],
    "audience": [
        "Primary school teachers",
        "Secondary school teachers",
        "Tutors and instructors",
        "Teacher trainees and head teachers"
    ],
    "faq": [
        {
            "q": "Will AI replace teachers?",
            "a": "No. AI can draft material quickly, but it does not know your learners, cannot manage a class and can be wrong. You decide what is taught and how."
        },
        {
            "q": "Which AI tool do I need?",
            "a": "Any free chatbot works: ChatGPT, Gemini, Meta AI or Claude."
        },
        {
            "q": "Do I need a computer?",
            "a": "A smartphone is enough. A computer helps when you print worksheets or type reports."
        },
        {
            "q": "How long does it take?",
            "a": "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment."
        },
        {
            "q": "How do I get the certificate?",
            "a": "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly."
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
                "id": "tc0-l1",
                "kind": "video",
                "title": "Welcome to AI for Teachers",
                "minutes": 3,
                "videoUrl": "/video/tc0-l1.mp4",
                "audioUrl": "/audio/tc0-l1.m4a"
            },
            {
                "id": "tc0-guide",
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
        "title": "Plan with AI",
        "blurb": "Write strong prompts and turn your syllabus into lesson plans you can teach.",
        "items": [
            {
                "id": "tc1-l1",
                "kind": "video",
                "title": "Lesson 1: Your new teaching assistant",
                "minutes": 4,
                "videoUrl": "/video/tc1-l1.mp4",
                "audioUrl": "/audio/tc1-l1.m4a",
                "summary": "AI chatbots can draft lesson plans, notes, questions and comments, explain ideas in simpler words and suggest activities. They can also be wrong, outdated, unaware of your syllabus or your learners, and confident about mistakes. A strong teaching prompt states your role, class and subject, the topic, the time and class size, your resources, and the format you want. Then refine with follow-ups. Never treat the first answer as final.",
                "points": [
                    "AI drafts plans, notes, questions and comments quickly",
                    "It can be wrong and does not know your learners",
                    "Prompt: role, class, topic, time, class size, resources, format",
                    "Refine with follow-ups",
                    "Check against the syllabus and textbook"
                ],
                "tryIt": {
                    "title": "Your first strong prompt",
                    "steps": [
                        "Choose a topic you will teach this week.",
                        "Write a prompt with class, subject, topic, time, class size and resources.",
                        "Ask one follow-up to make it simpler or more active."
                    ]
                },
                "glossary": [
                    {
                        "term": "Prompt",
                        "meaning": "The instruction you type to an AI tool",
                        "example": "\"Plan a P5 maths lesson on fractions...\""
                    },
                    {
                        "term": "Draft",
                        "meaning": "A first version that you improve",
                        "example": "A lesson plan you edit"
                    },
                    {
                        "term": "Hallucination",
                        "meaning": "AI stating something false confidently",
                        "example": "A made-up fact in notes"
                    }
                ]
            },
            {
                "id": "tc2-l1",
                "kind": "video",
                "title": "Lesson 2: Lesson plans from your syllabus",
                "minutes": 4,
                "videoUrl": "/video/tc2-l1.mp4",
                "audioUrl": "/audio/tc2-l1.m4a",
                "summary": "Start from the official syllabus: paste or type the topic and competences, then ask AI for a plan with objectives, introduction, main activities, assessment and homework, with timings. Say what resources you have. Check that each activity serves an objective, that timings are realistic for your class size, and that content matches the syllabus and textbook. A week or term plan can be drafted the same way, then adjusted for holidays and pace.",
                "points": [
                    "Start from the official syllabus topic and competences",
                    "Ask for objectives, activities, assessment and timings",
                    "State class size and real resources",
                    "Check activities match objectives and timings are realistic",
                    "Draft a week at a time, then adjust"
                ],
                "tryIt": {
                    "title": "One lesson plan",
                    "steps": [
                        "Type one syllabus topic and its objectives into a chatbot.",
                        "Ask for a timed plan using only resources you have.",
                        "Mark what you changed and why."
                    ]
                },
                "glossary": [
                    {
                        "term": "Syllabus",
                        "meaning": "The official plan of what must be taught",
                        "example": "The NCDC syllabus for your class"
                    },
                    {
                        "term": "Competence",
                        "meaning": "What a learner should be able to do",
                        "example": "Measure length with a ruler"
                    },
                    {
                        "term": "Scheme of work",
                        "meaning": "Topics planned across a term",
                        "example": "Weeks 1 to 12"
                    }
                ]
            },
            {
                "id": "tcq1",
                "kind": "quiz",
                "title": "Quiz: Lessons 1 and 2",
                "minutes": 5,
                "questions": [
                    {
                        "id": "tcq1-1",
                        "text": "Which prompt will give the most useful lesson plan?",
                        "options": [
                            "\"Lesson plan\"",
                            "\"Plan a 40-minute P6 science lesson on the water cycle for 60 learners with no projector: objectives, activities, and a quick check\"",
                            "\"Teach water\"",
                            "\"Do my work\""
                        ],
                        "correct": 1,
                        "explanation": "Give class, subject, topic, time, class size and resources."
                    },
                    {
                        "id": "tcq1-2",
                        "text": "What should you check AI lesson material against?",
                        "options": [
                            "Nothing",
                            "Your official syllabus and textbook",
                            "Social media",
                            "A friend's opinion only"
                        ],
                        "correct": 1,
                        "explanation": "The syllabus decides what is taught."
                    },
                    {
                        "id": "tcq1-3",
                        "text": "What is a learning objective?",
                        "options": [
                            "A list of chairs",
                            "What learners should be able to do by the end of the lesson",
                            "The teacher's salary",
                            "The exam date"
                        ],
                        "correct": 1,
                        "explanation": "Objectives guide activities and assessment."
                    },
                    {
                        "id": "tcq1-4",
                        "text": "A plan suggests a video, but your class has no electricity. What do you do?",
                        "options": [
                            "Cancel the lesson",
                            "Ask AI for an activity using chalk, the board and local materials",
                            "Ignore your class",
                            "Show it anyway"
                        ],
                        "correct": 1,
                        "explanation": "Tell AI your real resources."
                    },
                    {
                        "id": "tcq1-5",
                        "text": "Who is responsible for the lesson that is taught?",
                        "options": [
                            "The AI",
                            "The teacher",
                            "Nobody",
                            "The learners"
                        ],
                        "correct": 1,
                        "explanation": "AI drafts; you decide."
                    },
                    {
                        "id": "tcq1-6",
                        "text": "What is a good way to improve a first AI draft?",
                        "options": [
                            "Accept it as final",
                            "Ask follow-ups: shorter, simpler, more activity, local examples",
                            "Delete the chat",
                            "Copy a different subject"
                        ],
                        "correct": 1,
                        "explanation": "Refine until it fits your class."
                    }
                ]
            }
        ]
    },
    {
        "id": "m2",
        "number": 2,
        "title": "Materials and tests",
        "blurb": "Notes, worksheets, quizzes and marking guides that you check before use.",
        "items": [
            {
                "id": "tc3-l1",
                "kind": "video",
                "title": "Lesson 3: Notes, examples and worksheets",
                "minutes": 3,
                "videoUrl": "/video/tc3-l1.mp4",
                "audioUrl": "/audio/tc3-l1.m4a",
                "summary": "Ask AI to write short notes at the class level, explain with examples from learners' daily life, and create worksheets with varied questions and space to answer. Request the reading level and length. Check facts, spelling, calculations and suitability before printing. For pictures and diagrams, ask for a description you can draw on the board. Keep worksheets to what learners can finish, and reuse a good format.",
                "points": [
                    "State the class level and length",
                    "Ask for examples from learners' own lives",
                    "Mix question types on worksheets",
                    "Check every fact and sum before printing",
                    "Ask for simple board drawings"
                ],
                "tryIt": {
                    "title": "One worksheet",
                    "steps": [
                        "Ask for a half-page note and a five-question worksheet on your topic.",
                        "Change two examples to local ones.",
                        "Solve every question yourself before using it."
                    ]
                },
                "glossary": [
                    {
                        "term": "Reading level",
                        "meaning": "How difficult the words and sentences are",
                        "example": "P4 level"
                    },
                    {
                        "term": "Worksheet",
                        "meaning": "A page of tasks for learners",
                        "example": "Five fraction questions"
                    },
                    {
                        "term": "Local example",
                        "meaning": "An example from learners' own world",
                        "example": "Counting matooke bunches"
                    }
                ]
            },
            {
                "id": "tc4-l1",
                "kind": "video",
                "title": "Lesson 4: Tests and marking guides",
                "minutes": 3,
                "videoUrl": "/video/tc4-l1.mp4",
                "audioUrl": "/audio/tc4-l1.m4a",
                "summary": "A fair test matches what was taught, mixes easy, medium and harder questions and covers several objectives. Ask AI for questions with a marking guide and marks per question, specifying the level and types (multiple choice, short answer, structured). Check that each multiple choice question has one correct answer, that wording is clear, and that marks add up. Keep exam papers secure: do not paste confidential papers into unapproved online tools. After marking, use results to find topics to re-teach.",
                "points": [
                    "Test what was taught",
                    "Mix difficulty levels",
                    "Ask for marking guide and marks together",
                    "Check one correct answer and totals",
                    "Keep exams secure",
                    "Use results to re-teach"
                ],
                "tryIt": {
                    "title": "A short test",
                    "steps": [
                        "Ask for a 10-mark test with a marking guide on one topic.",
                        "Sit it yourself and fix unclear questions.",
                        "After learners take it, list the two questions most missed."
                    ]
                },
                "glossary": [
                    {
                        "term": "Marking guide",
                        "meaning": "Answers and how marks are given",
                        "example": "1 mark per correct step"
                    },
                    {
                        "term": "Distractor",
                        "meaning": "A wrong choice in a multiple choice question",
                        "example": "A common mistake"
                    },
                    {
                        "term": "Coverage",
                        "meaning": "How much of the topic a test checks",
                        "example": "Questions from each sub-topic"
                    }
                ]
            },
            {
                "id": "tcq2",
                "kind": "quiz",
                "title": "Quiz: Lessons 3 and 4",
                "minutes": 5,
                "questions": [
                    {
                        "id": "tcq2-1",
                        "text": "What makes a good local example?",
                        "options": [
                            "One from a place learners have never heard of",
                            "One from learners' daily life, such as the market or the garden",
                            "A very long one",
                            "One with difficult words"
                        ],
                        "correct": 1,
                        "explanation": "Familiar examples build understanding."
                    },
                    {
                        "id": "tcq2-2",
                        "text": "Before printing an AI worksheet you should:",
                        "options": [
                            "Print 100 copies immediately",
                            "Read every question and answer and fix errors",
                            "Trust it",
                            "Remove the instructions"
                        ],
                        "correct": 1,
                        "explanation": "AI can be wrong; check first."
                    },
                    {
                        "id": "tcq2-3",
                        "text": "What is a marking guide?",
                        "options": [
                            "A list of learners",
                            "The answers and how marks are awarded",
                            "A timetable",
                            "A classroom rule"
                        ],
                        "correct": 1,
                        "explanation": "It makes marking fair and consistent."
                    },
                    {
                        "id": "tcq2-4",
                        "text": "A good test should:",
                        "options": [
                            "Trick learners",
                            "Match what was taught and mix easy, medium and harder questions",
                            "Only ask one topic",
                            "Be impossible"
                        ],
                        "correct": 1,
                        "explanation": "Fair tests match objectives."
                    },
                    {
                        "id": "tcq2-5",
                        "text": "Where should you never paste a confidential exam paper before it is sat?",
                        "options": [
                            "Your locked drawer",
                            "A shared or public online tool your school has not approved",
                            "Your own notebook",
                            "The staff room safe"
                        ],
                        "correct": 1,
                        "explanation": "Protect exam security."
                    },
                    {
                        "id": "tcq2-6",
                        "text": "AI gives a wrong answer in the marking guide. What do you do?",
                        "options": [
                            "Mark learners with it",
                            "Correct it using your own knowledge and the textbook",
                            "Give everyone zero",
                            "Ignore the question"
                        ],
                        "correct": 1,
                        "explanation": "You are the examiner."
                    }
                ]
            }
        ]
    },
    {
        "id": "m3",
        "number": 3,
        "title": "Reports and every learner",
        "blurb": "Kind, useful report comments, help for different levels, and keeping learners safe.",
        "items": [
            {
                "id": "tc5-l1",
                "kind": "video",
                "title": "Lesson 5: Report comments that help",
                "minutes": 3,
                "videoUrl": "/video/tc5-l1.mp4",
                "audioUrl": "/audio/tc5-l1.m4a",
                "summary": "A helpful report comment names a strength, a specific area to improve and a practical next step, in kind and honest words parents understand. Give AI short, anonymous notes (for example \"Learner A: strong reading, weak times tables, rarely completes homework\") and ask for two or three sentences. Never type full names, health or family details. Edit so it sounds like you and is true for that child. Avoid labels such as lazy or stupid. AI can also draft polite messages to parents.",
                "points": [
                    "Strength + area to improve + next step",
                    "Use anonymous notes, not names",
                    "Kind, honest, plain words",
                    "No labels like lazy",
                    "Edit so it is true for that child"
                ],
                "tryIt": {
                    "title": "Three comments",
                    "steps": [
                        "Write short anonymous notes for three learners.",
                        "Ask AI for a two-sentence comment for each.",
                        "Edit them in your own voice and add names yourself on paper."
                    ]
                },
                "glossary": [
                    {
                        "term": "Anonymous",
                        "meaning": "With no name or identifying detail",
                        "example": "Learner A"
                    },
                    {
                        "term": "Feedback",
                        "meaning": "Information that helps someone improve",
                        "example": "\"Practise spelling daily\""
                    },
                    {
                        "term": "Next step",
                        "meaning": "One clear action",
                        "example": "Read one page each evening"
                    }
                ]
            },
            {
                "id": "tc6-l1",
                "kind": "video",
                "title": "Lesson 6: Every learner, safely and honestly",
                "minutes": 3,
                "videoUrl": "/video/tc6-l1.mp4",
                "audioUrl": "/audio/tc6-l1.m4a",
                "summary": "Use AI to draft one task at three levels (support, core, challenge) without labelling children. Ask for simpler explanations, visual or practical activities and translations, then check translations with a speaker. Teach learners honest use: AI may help explain and quiz, but their work must be their own; assess some understanding in class and orally. Protect learner data, avoid tools that need children's accounts below the tool's age limit, and follow school and ministry policy. Look for bias in examples and images.",
                "points": [
                    "Three levels: support, core, challenge",
                    "Check translations with a speaker",
                    "Assess in class and orally",
                    "Respect age limits and school policy",
                    "Watch for bias in examples"
                ],
                "tryIt": {
                    "title": "Three levels",
                    "steps": [
                        "Take one task and ask AI for support, core and challenge versions.",
                        "Check each version yourself.",
                        "Write one class rule for honest AI use."
                    ]
                },
                "glossary": [
                    {
                        "term": "Differentiation",
                        "meaning": "Adjusting work to different learners",
                        "example": "Three versions of one task"
                    },
                    {
                        "term": "Age limit",
                        "meaning": "The minimum age a tool allows",
                        "example": "Many chatbots require 13 or older"
                    },
                    {
                        "term": "Bias",
                        "meaning": "Unfair leaning in examples or answers",
                        "example": "Only showing men as engineers"
                    }
                ]
            },
            {
                "id": "tcq3",
                "kind": "quiz",
                "title": "Quiz: Lessons 5 and 6",
                "minutes": 5,
                "questions": [
                    {
                        "id": "tcq3-1",
                        "text": "Which report comment is most helpful?",
                        "options": [
                            "\"Poor.\"",
                            "\"Amina reads well. To improve in maths, she should practise times tables for 10 minutes daily.\"",
                            "\"Lazy.\"",
                            "\"See me.\""
                        ],
                        "correct": 1,
                        "explanation": "Name a strength and a clear next step."
                    },
                    {
                        "id": "tcq3-2",
                        "text": "What learner information should you avoid typing into AI?",
                        "options": [
                            "The subject",
                            "Full names, health details and family problems",
                            "The topic",
                            "The class level"
                        ],
                        "correct": 1,
                        "explanation": "Protect children's privacy."
                    },
                    {
                        "id": "tcq3-3",
                        "text": "How can AI help a mixed-ability class?",
                        "options": [
                            "By teaching only the fastest",
                            "By drafting the same task at three levels",
                            "By removing slow learners",
                            "It cannot"
                        ],
                        "correct": 1,
                        "explanation": "Differentiate tasks."
                    },
                    {
                        "id": "tcq3-4",
                        "text": "A learner hands in work clearly written by AI. A good response is:",
                        "options": [
                            "Humiliate them",
                            "Talk with them, restate the rules, and ask them to explain or redo it",
                            "Ignore it",
                            "Give full marks"
                        ],
                        "correct": 1,
                        "explanation": "Teach honest use."
                    },
                    {
                        "id": "tcq3-5",
                        "text": "What does your school's policy on AI decide?",
                        "options": [
                            "Nothing",
                            "When and how AI may be used by staff and learners",
                            "Salaries",
                            "Lunch"
                        ],
                        "correct": 1,
                        "explanation": "Follow school rules."
                    },
                    {
                        "id": "tcq3-6",
                        "text": "Which is a fair way to check real understanding?",
                        "options": [
                            "Only take-home essays",
                            "Some oral questions and in-class work",
                            "Guessing",
                            "No checks"
                        ],
                        "correct": 1,
                        "explanation": "In-class checks show real learning."
                    }
                ]
            }
        ]
    }
];
