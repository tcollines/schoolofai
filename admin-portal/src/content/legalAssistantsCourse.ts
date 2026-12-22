// AI for Legal Assistants: Drafting, Summaries and Checking Sources
// GENERATED from docs/short-courses/legal-assistants/course.mjs by docs/short-courses/engine/gen.mjs. Edit the source, then re-run gen.
// Free course by Welile School of AI on the same engine as AI Fundamentals: narrated slide videos, a quiz after each part,
// a server-marked final assessment and a verifiable certificate (prefix LEGL).
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseModuleDef } from './aiFundamentals';

export const COURSE = {
    "slug": "ai-for-legal-assistants",
    "title": "AI for Legal Assistants: Drafting, Summaries and Checking Sources",
    "short": "AI for Legal Assistants",
    "tagline": "For paralegals, clerks, legal secretaries and law students in Uganda: protect client confidentiality, draft letters and first versions, summarise long documents, and check every law and case in the original source. A support skill, not legal advice. Free, with a certificate.",
    "hours": "2 hours",
    "totalMinutes": 90,
    "level": "Pro",
    "language": "English",
    "sponsor": "Welile Technologies",
    "unit": "part",
    "heroTitle": "Draft faster. Verify everything.",
    "trailerUrl": "/video/lw0-l1.mp4",
    "trailerPoster": "/thumb/lw0-l1.jpg",
    "trailerWide": true,
    "quizNote": "A short quiz after every two lessons, then the final assessment.",
    "passModule": 70,
    "passFinal": 80,
    "finalQuestions": 20,
    "finalAttemptsPer24h": 3,
    "outcomes": [
        "Protect client confidentiality when you use AI",
        "Know the line between support work and work reserved for advocates",
        "Draft clear letters and first versions for a supervising advocate",
        "Summarise long documents with page references you can check",
        "Find and confirm laws and cases on ULII and other official sources",
        "Keep a checking record so nothing false reaches a client or a court"
    ],
    "audience": [
        "Paralegals and legal assistants",
        "Law firm clerks and secretaries",
        "Law students and interns",
        "Staff who support legal officers in companies and organisations"
    ],
    "faq": [
        {
            "q": "Is this legal advice?",
            "a": "No. It teaches office and research skills for people who support lawyers. For any real legal question, speak to an advocate with a valid practising certificate, or a recognised legal aid provider."
        },
        {
            "q": "Will this course make me a lawyer or an accredited paralegal?",
            "a": "No. The certificate shows you completed this course. It does not give you a right to practise law or to act as an advocate."
        },
        {
            "q": "Are the laws mentioned here up to date?",
            "a": "We checked them in December 2026. Laws change, and chapter and section numbers can change when laws are revised, so the course teaches you to check the current text yourself."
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
                "id": "lw0-l1",
                "kind": "video",
                "title": "Welcome to AI for Legal Assistants",
                "minutes": 2,
                "videoUrl": "/video/lw0-l1.mp4",
                "audioUrl": "/audio/lw0-l1.m4a"
            },
            {
                "id": "lw0-guide",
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
        "title": "Your duties, and drafting letters",
        "blurb": "Confidentiality, the limits of support work, and clear first drafts.",
        "items": [
            {
                "id": "lw1-l1",
                "kind": "video",
                "title": "Lesson 1: Confidentiality and your limits",
                "minutes": 3,
                "videoUrl": "/video/lw1-l1.mp4",
                "audioUrl": "/audio/lw1-l1.m4a",
                "summary": "Clients trust a legal office with their most private matters. Do not put client names, statements, contracts, ID numbers or case strategy into a public AI tool; use blanks, made-up names or general questions, unless your supervising advocate has approved a specific tool and use. Personal data is also protected by Uganda's Data Protection and Privacy Act. Know the limit of your role: under the Advocates Act, a person who is not qualified commits an offence by acting as an advocate unless a law authorises it, by pretending to be an advocate, or by preparing certain legal documents for a fee. AI does not change this. Your work goes to the supervising advocate, who reviews it and takes responsibility.",
                "points": [
                    "No client details in public AI tools",
                    "Use [CLIENT], [DATE], [AMOUNT] instead",
                    "Personal data is protected by law",
                    "Unqualified people may not act as advocates",
                    "Some documents are reserved when done for a fee",
                    "The supervising advocate reviews and signs"
                ],
                "tryIt": {
                    "title": "Remove the secrets",
                    "steps": [
                        "Write a short made-up client note with a name, phone number, amount and place.",
                        "Rewrite it with [CLIENT], [PHONE], [AMOUNT] and [PLACE].",
                        "Ask yourself: could someone still work out who this is? Remove what gives it away."
                    ]
                },
                "glossary": [
                    {
                        "term": "Confidentiality",
                        "meaning": "The duty to keep a client's information private",
                        "example": "Not discussing a case in a taxi"
                    },
                    {
                        "term": "Advocate",
                        "meaning": "A person qualified and authorised to practise law",
                        "example": "An advocate with a valid practising certificate"
                    },
                    {
                        "term": "Redact",
                        "meaning": "Remove or cover private details",
                        "example": "Replacing a name with [CLIENT]"
                    }
                ]
            },
            {
                "id": "lw2-l1",
                "kind": "video",
                "title": "Lesson 2: Draft clear letters",
                "minutes": 4,
                "videoUrl": "/video/lw2-l1.mp4",
                "audioUrl": "/audio/lw2-l1.m4a",
                "summary": "Good legal letters are clear, not complicated. Before asking AI for a draft, write the skeleton yourself: who is writing to whom, the facts in date order, what is being asked for, and by when. Give AI the skeleton with blanks and ask for plain English and a firm but polite tone. Tell it not to add facts, laws or threats. Then check the draft against the file, fill in the blanks, and pass it to the supervising advocate. For agreements, AI can suggest a list of topics to discuss, but the terms and the final wording need a qualified lawyer.",
                "points": [
                    "Skeleton first: who, facts, request, date",
                    "Facts in date order",
                    "“Do not add facts, laws or threats”",
                    "Plain English, firm and polite",
                    "Fill in blanks from the file, not from memory",
                    "Agreements need a qualified lawyer"
                ],
                "tryIt": {
                    "title": "One clean letter",
                    "steps": [
                        "Write a skeleton for a made-up letter asking for return of a [DEPOSIT].",
                        "Ask AI for a one-page draft in plain English, with blanks, adding no facts and no laws.",
                        "Underline every sentence that came from you. Question every sentence that did not."
                    ]
                },
                "glossary": [
                    {
                        "term": "Draft",
                        "meaning": "A first version, not yet approved",
                        "example": "“DRAFT for review”"
                    },
                    {
                        "term": "Without adding facts",
                        "meaning": "An instruction that keeps AI to what you gave it",
                        "example": "“Use only the facts below”"
                    },
                    {
                        "term": "Supervising advocate",
                        "meaning": "The lawyer responsible for your work",
                        "example": "The advocate who signs"
                    }
                ]
            },
            {
                "id": "lwq1",
                "kind": "quiz",
                "title": "Quiz: Lessons 1 and 2",
                "minutes": 5,
                "questions": [
                    {
                        "id": "lwq1-1",
                        "text": "Which text is safe to put in a public AI tool?",
                        "options": [
                            "A blank letter outline with made-up names",
                            "A client's signed statement",
                            "A client's national ID",
                            "Notes from a private client meeting"
                        ],
                        "correct": 0,
                        "explanation": "Client information stays out of public tools."
                    },
                    {
                        "id": "lwq1-2",
                        "text": "Who takes responsibility for legal work sent out by a law firm?",
                        "options": [
                            "The supervising advocate",
                            "The AI tool",
                            "The office printer",
                            "The client's neighbour"
                        ],
                        "correct": 0,
                        "explanation": "You prepare, the advocate reviews and takes responsibility."
                    },
                    {
                        "id": "lwq1-3",
                        "text": "In Uganda, who may act as an advocate in court for a client?",
                        "options": [
                            "A person qualified and authorised by law",
                            "Anyone with an AI tool",
                            "Anyone who owns a suit",
                            "Any legal assistant"
                        ],
                        "correct": 0,
                        "explanation": "The Advocates Act makes it an offence for unqualified persons to act as advocates unless a law authorises it."
                    },
                    {
                        "id": "lwq1-4",
                        "text": "What should a good first draft of a letter contain?",
                        "options": [
                            "Who, what happened, what is asked, and by when",
                            "As many Latin words as possible",
                            "Threats",
                            "Invented facts"
                        ],
                        "correct": 0,
                        "explanation": "Clear facts and a clear request."
                    },
                    {
                        "id": "lwq1-5",
                        "text": "The AI draft adds “our client suffered great loss of UGX 5,000,000”. Nobody told you that. You should:",
                        "options": [
                            "Remove it and ask the advocate or client for the true facts",
                            "Keep it",
                            "Raise it to 10,000,000",
                            "Send it quickly"
                        ],
                        "correct": 0,
                        "explanation": "Never let AI invent facts."
                    },
                    {
                        "id": "lwq1-6",
                        "text": "What do square brackets like [DATE] do in a draft?",
                        "options": [
                            "Mark gaps to fill in later from the real file",
                            "Decorate the page",
                            "Show a court order",
                            "Hide mistakes"
                        ],
                        "correct": 0,
                        "explanation": "They keep private details out of AI, and show what is missing."
                    }
                ]
            }
        ]
    },
    {
        "id": "m2",
        "number": 2,
        "title": "Long documents and real sources",
        "blurb": "Summaries you can check, and finding the true text of laws and judgments.",
        "items": [
            {
                "id": "lw3-l1",
                "kind": "video",
                "title": "Lesson 3: Summarise long documents",
                "minutes": 3,
                "videoUrl": "/video/lw3-l1.mp4",
                "audioUrl": "/audio/lw3-l1.m4a",
                "summary": "AI is good at making long text shorter, but it can miss an exception, mix up the parties or state something the document does not say. Use it only on documents you are allowed to share, such as published judgments, Acts and public reports, or in a tool your office has approved. Ask for a summary with page, clause or paragraph numbers for every point, plus a list of dates, amounts and duties. Then open the original at each reference and compare. Read the definitions, exceptions and schedules yourself, because small words such as “unless”, “may” and “shall” change the meaning. Mark what is unclear for the advocate.",
                "points": [
                    "Public documents or approved tools only",
                    "Ask for page or clause numbers",
                    "List dates, amounts and duties",
                    "Open the original at every reference",
                    "Watch for unless, except, may and shall",
                    "The original always wins"
                ],
                "tryIt": {
                    "title": "Summary with references",
                    "steps": [
                        "Open a short published judgment on ULII.",
                        "Ask AI for the parties, the question, the decision and the reasons, each with a paragraph or page number.",
                        "Check every reference in the original and correct the summary in red."
                    ]
                },
                "glossary": [
                    {
                        "term": "Clause",
                        "meaning": "A numbered part of an agreement",
                        "example": "Clause 7: Notice"
                    },
                    {
                        "term": "Exception",
                        "meaning": "A case where the rule does not apply",
                        "example": "“unless both parties agree”"
                    },
                    {
                        "term": "Judgment",
                        "meaning": "A court's written decision and reasons",
                        "example": "A High Court judgment"
                    }
                ]
            },
            {
                "id": "lw4-l1",
                "kind": "video",
                "title": "Lesson 4: Find the real law",
                "minutes": 3,
                "videoUrl": "/video/lw4-l1.mp4",
                "audioUrl": "/audio/lw4-l1.m4a",
                "summary": "Do not use a chatbot as a law library. Use sources that publish the actual text. The Uganda Legal Information Institute, ULII (ulii.org), gives free access to Ugandan legislation and judgments. The Judiciary and Parliament of Uganda websites also publish official documents, and the Uganda Gazette carries official notices and new laws. AI can help you think of search words and explain difficult terms, but you must open the text. Check that you have the right country, the right version and date, any amendments, and whether a judgment was changed on appeal. Older books and judgments may use chapter and section numbers from before the laws were revised.",
                "points": [
                    "ULII: free Ugandan laws and judgments",
                    "Use AI for search words, not for answers",
                    "Right country, right version, right date",
                    "Look for amendments and appeals",
                    "Old and new section numbers can differ",
                    "Save the link and the date you opened it"
                ],
                "tryIt": {
                    "title": "Find two sources",
                    "steps": [
                        "On ULII, find the Data Protection and Privacy Act and open the section on consent.",
                        "Find any judgment from the High Court and write down its name, number, date and court.",
                        "Save both links with today's date."
                    ]
                },
                "glossary": [
                    {
                        "term": "ULII",
                        "meaning": "Uganda Legal Information Institute, a free legal website",
                        "example": "ulii.org"
                    },
                    {
                        "term": "Amendment",
                        "meaning": "A later law that changes an earlier one",
                        "example": "An Amendment Act"
                    },
                    {
                        "term": "Citation",
                        "meaning": "The reference that identifies a law or case",
                        "example": "Name, number, court, year"
                    }
                ]
            },
            {
                "id": "lwq2",
                "kind": "quiz",
                "title": "Quiz: Lessons 3 and 4",
                "minutes": 5,
                "questions": [
                    {
                        "id": "lwq2-1",
                        "text": "Why ask for page or clause numbers in a summary?",
                        "options": [
                            "So you can check each point in the original",
                            "To make it longer",
                            "Because courts count pages",
                            "To impress the client"
                        ],
                        "correct": 0,
                        "explanation": "A summary without references is hard to check."
                    },
                    {
                        "id": "lwq2-2",
                        "text": "A summary says the notice period is 30 days. The document says 60. Which is right?",
                        "options": [
                            "The document",
                            "The summary",
                            "The average, 45",
                            "Whichever the client prefers"
                        ],
                        "correct": 0,
                        "explanation": "The original document always wins."
                    },
                    {
                        "id": "lwq2-3",
                        "text": "What is ULII?",
                        "options": [
                            "A free website with Ugandan laws and judgments",
                            "An AI chatbot",
                            "A bank",
                            "A court fee"
                        ],
                        "correct": 0,
                        "explanation": "ULII is the Uganda Legal Information Institute."
                    },
                    {
                        "id": "lwq2-4",
                        "text": "AI gives you a case name and a perfect-looking citation. You should:",
                        "options": [
                            "Find and open the judgment in an official source",
                            "Trust the format",
                            "Ask the same AI if it is sure",
                            "Put it in the submission"
                        ],
                        "correct": 0,
                        "explanation": "Invented cases often look perfect."
                    },
                    {
                        "id": "lwq2-5",
                        "text": "You cannot find a case in any official source. You should:",
                        "options": [
                            "Not use it, and tell the advocate",
                            "Use it anyway",
                            "Change the year",
                            "Cite the chatbot"
                        ],
                        "correct": 0,
                        "explanation": "If you cannot open it, you cannot cite it."
                    },
                    {
                        "id": "lwq2-6",
                        "text": "Why check the date of the version of an Act you are reading?",
                        "options": [
                            "Laws are amended and revised",
                            "Dates look nice",
                            "Old laws are always better",
                            "It is not needed"
                        ],
                        "correct": 0,
                        "explanation": "You need the text in force at the right time."
                    }
                ]
            }
        ]
    },
    {
        "id": "m3",
        "number": 3,
        "title": "Checking and good habits",
        "blurb": "A verification record, honest use of AI, and a routine for daily work.",
        "items": [
            {
                "id": "lw5-l1",
                "kind": "video",
                "title": "Lesson 5: Never trust a made-up case",
                "minutes": 3,
                "videoUrl": "/video/lw5-l1.mp4",
                "audioUrl": "/audio/lw5-l1.m4a",
                "summary": "AI tools can invent cases with convincing names, numbers and quotes. It has already caused trouble in East African courts. In Uganda v Tugume Abubakar, decided on 19 January 2026, the High Court's Anti-Corruption Division could not find the cases that counsel cited on one issue. The judge suspected they came from AI without verification, called it shoddy representation and cautioned counsel; the court did not make a finding that AI was used. Protect your office with a checking record: for every authority, note the full name and citation, the link or book where you found it, the paragraph you read, whether the quote matches word for word, and your initials and date. If you cannot find it, do not use it.",
                "points": [
                    "Perfect-looking citations can be invented",
                    "Asking the AI “are you sure?” is not checking",
                    "Find it, open it, read it, match it",
                    "Compare quotes word for word",
                    "Record link, paragraph, initials and date",
                    "Cannot find it? Leave it out and say so"
                ],
                "tryIt": {
                    "title": "Your checking record",
                    "steps": [
                        "Make a table: authority, where found, paragraph, quote matches, checked by, date.",
                        "Fill in one line for the judgment you found in Lesson 4.",
                        "Show the table to your supervisor or a classmate and agree to use it."
                    ]
                },
                "glossary": [
                    {
                        "term": "Authority",
                        "meaning": "A law or case used to support a point",
                        "example": "A Supreme Court judgment"
                    },
                    {
                        "term": "Hallucination",
                        "meaning": "When AI invents something that sounds real",
                        "example": "A case that does not exist"
                    },
                    {
                        "term": "Checking record",
                        "meaning": "Proof that a person verified each source",
                        "example": "A table with links and initials"
                    }
                ]
            },
            {
                "id": "lw6-l1",
                "kind": "video",
                "title": "Lesson 6: A safe daily routine",
                "minutes": 3,
                "videoUrl": "/video/lw6-l1.mp4",
                "audioUrl": "/audio/lw6-l1.m4a",
                "summary": "Good habits protect everyone. Agree a written office rule with your supervising advocate: which tools are allowed, for which tasks, and what must never be entered. Say openly when AI helped with a draft, so the reviewer knows what to look for. Follow a fixed routine: take out private details, draft, check facts against the file, check authorities in the source, and hand over with a short note of what is still uncertain. Courts, regulators and firms are still developing their rules on AI, so ask for the latest guidance. If something goes wrong, tell the supervising advocate at once.",
                "points": [
                    "A written office rule, agreed first",
                    "Tell the reviewer when AI helped",
                    "Facts from the file, law from the source",
                    "Hand over with a note of doubts",
                    "Rules on AI are changing: ask for the latest",
                    "Report mistakes at once"
                ],
                "tryIt": {
                    "title": "Your final piece",
                    "steps": [
                        "Take your letter from Lesson 2 and a one-paragraph summary of your judgment from Lesson 3.",
                        "Check both, and complete the checking record.",
                        "Write a three-line handover note: what this is, what you checked, what still needs a lawyer."
                    ]
                },
                "glossary": [
                    {
                        "term": "Handover note",
                        "meaning": "A short message that goes with your work",
                        "example": "“Checked: names, dates. Unsure: clause 4.”"
                    },
                    {
                        "term": "Disclose",
                        "meaning": "Say openly",
                        "example": "“AI helped with the first draft”"
                    },
                    {
                        "term": "Practice direction",
                        "meaning": "Instructions from a court on how things must be done",
                        "example": "Rules on filing documents"
                    }
                ]
            },
            {
                "id": "lwq3",
                "kind": "quiz",
                "title": "Quiz: Lessons 5 and 6",
                "minutes": 5,
                "questions": [
                    {
                        "id": "lwq3-1",
                        "text": "What should a checking record show for each authority?",
                        "options": [
                            "Where you found it, that you read it, and what it says",
                            "Only the AI's answer",
                            "The price",
                            "Your favourite cases"
                        ],
                        "correct": 0,
                        "explanation": "It proves that a person checked."
                    },
                    {
                        "id": "lwq3-2",
                        "text": "In a January 2026 ruling, a Ugandan High Court judge:",
                        "options": [
                            "Could not find the cases counsel cited, and cautioned him",
                            "Praised AI for writing cases",
                            "Banned computers",
                            "Said checking is optional"
                        ],
                        "correct": 0,
                        "explanation": "The judge suspected AI output that had not been verified."
                    },
                    {
                        "id": "lwq3-3",
                        "text": "A quote from a judgment should be:",
                        "options": [
                            "Copied from the judgment itself and compared word for word",
                            "Written from memory",
                            "Improved by AI",
                            "Made shorter without saying so"
                        ],
                        "correct": 0,
                        "explanation": "Exact words matter."
                    },
                    {
                        "id": "lwq3-4",
                        "text": "Your firm has no rule about AI. A good first step is to:",
                        "options": [
                            "Ask your supervising advocate what is allowed",
                            "Use it secretly",
                            "Upload all files",
                            "Tell clients nothing if they ask"
                        ],
                        "correct": 0,
                        "explanation": "Agree the rule before you start."
                    },
                    {
                        "id": "lwq3-5",
                        "text": "You find a mistake after a letter has gone out. You should:",
                        "options": [
                            "Tell the supervising advocate at once",
                            "Hope nobody sees it",
                            "Delete the copy",
                            "Blame the client"
                        ],
                        "correct": 0,
                        "explanation": "Early honesty limits the damage."
                    },
                    {
                        "id": "lwq3-6",
                        "text": "Which task suits AI best?",
                        "options": [
                            "Turning your own checked notes into a neat first draft",
                            "Deciding if a client should plead guilty",
                            "Signing a letter",
                            "Choosing which cases exist"
                        ],
                        "correct": 0,
                        "explanation": "Use it for form, not for judgment."
                    }
                ]
            }
        ]
    }
];
