// Get Started with Gemini: Put AI to Work in Your Business
// Free course by Welile School of AI. Eight short chapters (video + practice), a quiz after every two chapters,
// a final assessment and a verifiable certificate. Built on the same engine as AI Fundamentals.
//
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseItem, CourseModuleDef, QuizQuestion } from './aiFundamentals';

const q = (id: string, text: string, options: string[], correct: number, explanation: string): QuizQuestion =>
    ({ id, text, options, correct, explanation });

export const COURSE = {
    slug: 'get-started-with-gemini',
    title: 'Get Started with Gemini: Put AI to Work in Your Business',
    short: 'Gemini for Work',
    tagline: 'Turn Gemini into a careful assistant for quotes, receipts, voice work and reusable tools. Free, at your own pace, with a certificate at the end.',
    hours: '2 hours',
    totalMinutes: 115,
    level: 'Beginner',
    language: 'English',
    sponsor: 'Welile Technologies',
    unit: 'chapter',
    heroTitle: 'Put Gemini to work in your business.',
    trailerUrl: '/video/g0-trailer.mp4',
    trailerPoster: '/thumb/g0-trailer.jpg',
    quizNote: 'A short quiz after every two chapters, then the final assessment.',
    passModule: 70,
    passFinal: 80,
    finalQuestions: 20,
    finalAttemptsPer24h: 3,
    outcomes: [
        'Set up Gemini for free on your phone and laptop, and pick the right mode for private or everyday work',
        'Brief Gemini with the Role, Context, Task, Constraints and Format method, so it follows your rules',
        'Turn messy client messages into correct quotations, and export them safely',
        'Audit photos, SMS and voice notes into a clean spreadsheet without silent guesses',
        'Talk to Gemini hands-free in the field and rehearse hard conversations',
        'Catch made-up facts and maths errors, and build a permanent Gem and a small Canvas app for your own business'
    ],
    audience: [
        'Shop owners, traders and small business teams',
        'Students and graduates who want practical AI skills for work',
        'Freelancers, event planners and print or service businesses',
        'Anyone who has tried an AI chatbot and wants reliable results'
    ],
    faq: [
        { q: 'Do I need to pay anything?', a: 'No. The course and the certificate are free. All you need is a free personal Google account to use Gemini.' },
        { q: 'Do I need a computer?', a: 'A smartphone is enough to follow the videos and quizzes. A laptop makes the practice tasks easier, and the course shows you how to use both together.' },
        { q: 'How long does it take?', a: 'About 2 hours of videos, practice and quizzes. Most people finish in a few days, one or two chapters at a time.' },
        { q: 'Do I need to know AI already?', a: 'No. If you finished our free AI Fundamentals course you will move faster, but you can start here directly.' },
        { q: 'Are there quizzes?', a: 'Yes. A short quiz after every two chapters, then a final assessment. You can retake the chapter quizzes as often as you like.' },
        { q: 'How do I get the certificate?', a: 'Watch every chapter, pass the four quizzes, and pass the final assessment. Your certificate is issued instantly and anyone can verify it online.' },
        { q: 'Does the course use real examples?', a: 'Yes. Every example is a small business in Uganda: quotations in shillings, mobile money, receipts, suppliers and client messages.' }
    ],
    signatories: [
        { name: 'Collines Tumwine', title: 'CEO, Welile School of AI', signatureUrl: '' },
        { name: 'Benjamin Muhangzi', title: 'CEO, Welile Technologies', signatureUrl: '' }
    ]
};

const video = (n: number, title: string, minutes: number, extra: Partial<CourseItem>): CourseItem => ({
    id: `g${n}-l1`, kind: 'video', title, minutes, videoUrl: `/video/g${n}-l1.mp4`, audioUrl: `/audio/g${n}-l1.m4a`, ...extra
});

export const MODULES: CourseModuleDef[] = [
    // ------------------------------------------------------------------ WELCOME
    {
        id: 'm0', number: 0, title: 'Welcome', blurb: 'What you will build, and how to earn the certificate.',
        items: [
            {
                id: 'g0-l1', kind: 'video', title: 'Course trailer', minutes: 1, videoUrl: '/video/g0-trailer.mp4', audioUrl: '/audio/g0-trailer.m4a',
                summary: 'A one-minute look at the course: a shop owner, a messy inbox, and an AI assistant you teach the rules to.',
                points: ['Eight short chapters, each built on a real small-business problem', 'A quiz after every two chapters and a final assessment', 'A free certificate you can share and anyone can verify']
            },
            {
                id: 'g0-guide', kind: 'reading', title: 'How the course and certificate work', minutes: 3,
                summary: 'Everything you need to know before you start.',
                points: [
                    'Watch one chapter, then try the practice task under it. Doing the task is what makes it stick.',
                    'A chapter counts as done when you watch at least 90% of the video.',
                    'After chapters 2, 4, 6 and 8 there is a short quiz. You need 70% to pass and can retake it as often as you like.',
                    'The final assessment has 20 questions and needs 80% to pass. You can try 3 times in 24 hours.',
                    'Your certificate is issued the moment you finish, carries a unique ID, and can be checked by anyone on our verify page.',
                    'Using little data? Turn on Data saver in the player to lower video quality, or switch to Audio only.',
                    'Stuck? Ask in the Q&A tab under any lesson.'
                ]
            }
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 1
    {
        id: 'm1', number: 1, title: 'Setup and ergonomics', blurb: 'Free setup, the right mode, a working layout, and the one rule that matters.',
        items: [
            video(1, 'Chapter 1: Setup and ergonomics', 6, {
                summary: 'Meet Sarah, who runs a printing shop in Kikuubo. She asks an AI app for a quotation for 500 flyers and gets an answer that looks right. This chapter sets Gemini up properly and gives you the one rule for the whole course: supply the rules, verify the totals. Treat Gemini like a sharp, energetic graduate who walked into your shop five minutes ago. Capable, quick and willing, but it does not know your prices, your terms or your delivery areas. It is not a calculator and it is not a price database.',
                points: [
                    'The golden rule: supply the rules, verify the totals',
                    'Free setup: a personal Google account, no paid keys and no billing. Use the web or the mobile app.',
                    'Before you share any client data, open the menu and check the privacy dot',
                    'Signed-in chat for everyday quotes and ongoing work. Temporary chat when nothing should be saved, such as the wording of a client dispute. A signed-out browser suits a shared computer.',
                    'On a laptop, put Gemini on one side and your work apps (Sheets, Docs, WhatsApp Web) on the other. On a phone, use the Gemini app for camera captures and Gemini in Chrome for web tools like Export to Sheets.',
                    'On a weak connection: use plain text in mobile Chrome, shrink photos by screenshotting them, and draft long rules in a notes app first so a sudden disconnect cannot delete your work'
                ],
                tryIt: {
                    title: 'Start your rulebook',
                    steps: [
                        'Open Gemini with your free Google account and check which mode you are in.',
                        'In a notes app, write three headings: My prices (UGX), My payment terms, My delivery areas.',
                        'Fill in a few real lines under each. You will use this rulebook in Chapter 2.'
                    ]
                },
                glossary: [
                    { term: 'Temporary chat', meaning: 'A chat that is not saved to your history', example: 'Working out the wording of a delicate client dispute' },
                    { term: 'Rulebook', meaning: 'Your own prices, terms and delivery rules, written down so you can hand them to Gemini', example: 'Flyers UGX 500 each, 50% deposit, delivery within Kampala only' }
                ]
            })
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 2 (+ quiz 1)
    {
        id: 'm2', number: 2, title: 'Inbox triage: run your quotes like a business', blurb: 'Why AI fails local businesses, and the five-part prompt that fixes it.',
        items: [
            video(2, 'Chapter 2: Inbox triage', 7, {
                summary: 'Why does AI fail local businesses? Because it is asked to do magic instead of to follow management. Gemini works inside a context window: a shared working memory of text, images and audio that it uses to predict its next words. If your rates are not in that window, it fills the gap with a guess. The fix is the five-part prompt, RCTCF: Role, Context, Task, Constraints, Format. Then you iterate, audit the maths against your official rates, strip anything invented, and export safely.',
                points: [
                    'Role: name the exact job, such as quotations clerk at a printing shop',
                    'Context: paste your official UGX rates and rules',
                    'Task: state numbered deliverables',
                    'Constraints: explicitly forbid made-up figures and tell it what to do when information is missing',
                    'Format: give the exact column names you want',
                    'Iterate with three controls: edit the prompt in place, regenerate and compare versions, and split the tone for different channels such as WhatsApp and email',
                    'Audit the maths against your rates, strip any invented detail, then export to Docs or save as a Gmail draft'
                ],
                tryIt: {
                    title: 'Write your first engineered prompt',
                    steps: [
                        'Take a real client message. Paste your rulebook from Chapter 1 above it.',
                        'Write the prompt in five labelled lines: Role, Context, Task, Constraints, Format.',
                        'Check every total yourself before you send anything.'
                    ]
                },
                glossary: [
                    { term: 'Context window', meaning: 'The working memory Gemini uses in a chat, made of the text, images and audio you have given it', example: 'Your rate card pasted at the top of the chat' },
                    { term: 'RCTCF', meaning: 'Role, Context, Task, Constraints, Format: the five parts of a strong business prompt', example: 'Act as our quotations clerk. Use these rates. Give three numbered items. Never invent a price. Reply as a table.' }
                ]
            }),
            {
                id: 'g2-quiz', kind: 'quiz', title: 'Quiz: Chapters 1 and 2', minutes: 10,
                questions: [
                    q('g2q1', 'Gemini quotes a client UGX 120,000. What should you do before sending it?', ['Send it straight away', 'Check the total yourself', 'Ask Gemini "are you sure?"', 'Wait ten minutes and send'], 1, 'Supply the rules, verify the totals. Gemini asking itself again is not a check; you are the check.'),
                    q('g2q2', 'Which description fits Gemini best when you first start working with it?', ['A calculator', 'A price database that knows your shop', 'A sharp graduate who just walked in and does not know your rules', 'A lawyer who knows your contracts'], 2, 'It is capable but new. It only knows what you tell it.'),
                    q('g2q3', 'A client is disputing a payment and you want help wording a careful reply. Which mode suits this best?', ['Signed-in chat', 'Temporary chat', 'Any mode, they are all the same', 'Send it from a shared computer'], 1, 'Temporary chat keeps sensitive wording out of your saved history.'),
                    q('g2q4', 'Your internet drops often. What is the best habit for long rules?', ['Type them directly into Gemini each time', 'Draft them in a notes app first', 'Make them shorter by removing numbers', 'Wait for a better network before every message'], 1, 'A sudden disconnect cannot delete what you saved in your own notes.'),
                    q('g2q5', 'In the RCTCF prompt, where do you forbid made-up figures?', ['Role', 'Context', 'Constraints', 'Format'], 2, 'Constraints are the lines that tell Gemini what it must not do, and what to do when something is missing.'),
                    q('g2q6', 'You want the same reply as a short WhatsApp message and as a formal email. Which control is that?', ['In-place prompt editing', 'Regenerate and version comparison', 'Multi-channel tone splitting', 'The context window'], 2, 'Tone splitting produces one message in different voices for different channels.')
                ]
            }
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 3
    {
        id: 'm3', number: 3, title: 'Triage and export: handling difficult clients', blurb: 'Three messy clients, your pricing rules, and how to keep Gemini inside your policies.',
        items: [
            video(3, 'Chapter 3: Triage and export', 6, {
                summary: 'Three chaotic client messages arrive at once. Brenda sends a perfect request with print-ready PDFs. Patrick sends a panicked rush order with a blurry photo. A third message is a tangle of half-details. You teach Gemini your pricing rules once, and it applies them the same way to each client. Example rule: a 5% bulk discount applies only to individual line items of more than 100 units. A 24-hour rush adds a surcharge. Gemini should flag what is missing, such as a shirt size, instead of guessing, and it should not let a pushy client bypass your shop policies. Then you verify the maths, export, and test how Gemini behaves under pressure.',
                points: [
                    'Give Gemini your discount and surcharge rules as exact, numbered rules',
                    'A rule like "5% off only on line items over 100 units" is applied per line, not to the whole order',
                    'Gemini should flag omissions (missing sizes, one-sided or double-sided cards) instead of guessing',
                    'It should apply the 24-hour rush surcharge automatically and hold your policy when a client pushes',
                    'Always verify the maths yourself, then use Share and Export to send to Docs or draft in Gmail',
                    'Test the boundaries: rude clients, price pressure and requests your policy does not allow'
                ],
                tryIt: {
                    title: 'Test your rules against a pushy client',
                    steps: [
                        'Write one discount rule and one rush rule for your own business.',
                        'Paste three made-up client messages into Gemini: one perfect, one rushed and unclear, one asking for a discount you do not allow.',
                        'Check that Gemini flags the gaps and refuses the discount. Fix your rules until it does.'
                    ]
                }
            })
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 4 (+ quiz 2)
    {
        id: 'm4', number: 4, title: 'Multimodal field audits: photos, SMS and voice', blurb: 'Turn a shoebox of receipts and messages into a clean, checked spreadsheet.',
        items: [
            video(4, 'Chapter 4: Multimodal field audits', 7, {
                summary: 'How do you reconcile a shoebox of mixed receipts, mobile money SMS and a voice note? Gemini can read photos, text and audio together, within limits: about 10 files at a time, 100 MB of photos and documents, and 10 minutes of audio. The danger is silent OCR drift: when smudged ink makes Gemini guess a digit without telling you, hiding an error in your inventory or cash. Two safety locks stop it. The count lock makes Gemini state how many items it sees before it reads them. The uncertainty lock makes it flag any smudged digit instead of guessing. You then export to a spreadsheet and always add a SUM check row.',
                points: [
                    'Gemini can read photos, SMS text and short voice notes in one audit, within the upload limits shown in the chapter',
                    'Silent OCR drift: smudged text is guessed silently, which creates hidden errors',
                    'Count lock: ask Gemini to state the number of items first',
                    'Uncertainty lock: ask it to flag any smudged digit instead of guessing',
                    'Export to a spreadsheet and always insert a SUM check row inside Google Sheets, so the totals can be checked against your own',
                    'A reconciliation compares mobile money principal, fees and cash vouchers, and flags anything that does not add up'
                ],
                tryIt: {
                    title: 'Audit five receipts',
                    steps: [
                        'Photograph five receipts, one of them slightly blurred, on a plain background with good light.',
                        'Ask Gemini to count the receipts first, then list each line, and to flag any digit it cannot read clearly.',
                        'Export to Sheets, add a SUM check row, and compare the total with your own addition.'
                    ]
                },
                glossary: [
                    { term: 'OCR', meaning: 'Reading printed or handwritten text from a photo', example: 'Reading the total on a receipt photo' },
                    { term: 'Silent OCR drift', meaning: 'When Gemini quietly guesses an unreadable digit instead of telling you', example: 'A smudged 8 read as a 3, so a total is wrong and nobody notices' }
                ]
            }),
            {
                id: 'g4-quiz', kind: 'quiz', title: 'Quiz: Chapters 3 and 4', minutes: 10,
                questions: [
                    q('g4q1', 'Your rule: 5% discount ONLY on individual line items of more than 100 units. An order has 300 flyers at UGX 500 each and 30 T-shirts at UGX 38,000 each. What is right?', ['Both lines get 5%', 'Only the flyers get 5%', 'Only the T-shirts get 5%', 'Neither line gets a discount'], 1, 'Only the flyer line is over 100 units. The T-shirts stay at full price.'),
                    q('g4q2', 'Using the rule above, what is the flyer line after the discount?', ['UGX 150,000', 'UGX 142,500', 'UGX 157,500', 'UGX 7,500'], 1, '300 x 500 = 150,000. 5% is 7,500. 150,000 - 7,500 = 142,500.'),
                    q('g4q3', 'A client demands a price cut your policy does not allow. What should a well-instructed Gemini do?', ['Give the cut to keep the client happy', 'Politely hold your shop policy', 'Ask for the client\'s bank details', 'Ignore the message'], 1, 'Your rules are the boss. Gemini should hold them, politely.'),
                    q('g4q4', 'You want to change one line of your prompt and rerun it without retyping everything. Which control is that?', ['In-place prompt editing', 'Regenerate and version comparison', 'Multi-channel tone splitting', 'Count lock'], 0, 'Editing in place changes just the part you want and reruns it.'),
                    q('g4q5', 'A receipt is smudged and Gemini quietly picks a digit without telling you. What is this called?', ['Barge-in', 'Silent OCR drift', 'Tone splitting', 'Version comparison'], 1, 'The guess is silent, which is exactly why it is dangerous.'),
                    q('g4q6', 'You tell Gemini to flag any smudged digit instead of guessing. Which safety lock is this?', ['Count lock', 'Uncertainty lock', 'Refusal lock', 'Share lock'], 1, 'The uncertainty lock makes doubt visible instead of hidden.'),
                    q('g4q7', 'Gemini builds a spreadsheet from your receipts. What should you always add inside Google Sheets?', ['A colourful header', 'A SUM check row', 'A password', 'A second empty sheet'], 1, 'A SUM check row lets you compare Gemini\'s total with the sheet\'s own arithmetic.')
                ]
            }
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 5
    {
        id: 'm5', number: 5, title: 'Gemini Live: hands-free in the field', blurb: 'Talk, show and share your screen, and rehearse hard conversations before they happen.',
        items: [
            video(5, 'Chapter 5: Gemini Live operations', 8, {
                summary: 'Gemini Live lets you talk to Gemini out loud, so you can work hands-free in the field. You can interrupt it naturally mid-answer (barge-in) to shorten a reply or switch currencies. Camera stream lets it guide you through physical stock, and screen share lets you talk through an open spreadsheet. Spoken turns can be saved as text transcripts. On a laptop, voice auditing works across open tabs, with limits, so check what it can and cannot do. Then use Live for rehearsal drills: ask it to play a tough supplier so you can practise defending your discount, or your managing director so you can practise your weekly summary.',
                points: [
                    'Barge-in: speak over Gemini to shorten an answer, switch currency or change direction, with no buttons',
                    'Camera stream: guided vision of physical stock',
                    'Screen share: talk through a spreadsheet that is open on your screen',
                    'Transcripts: spoken turns saved as text, so you can review and keep them',
                    'Protect your phone: do not share your screen or camera while private information is showing',
                    'Desktop voice auditing works across open tabs, but it has limits, such as not scrolling a PDF by voice',
                    'Rehearsal drills: give Gemini a role, ask it to push back realistically, and ask one pointed question at a time'
                ],
                tryIt: {
                    title: 'Rehearse a hard conversation',
                    steps: [
                        'Open Gemini Live on your phone.',
                        'Say: "Act as a tough wholesale supplier. Push back realistically, so I can practise defending my discount."',
                        'Interrupt it once to change the number. Afterwards, read the transcript and note one thing to say better.'
                    ]
                },
                glossary: [
                    { term: 'Barge-in', meaning: 'Interrupting Gemini Live while it is speaking, naturally, with your voice', example: 'Saying "shorter, and in shillings" mid-answer' },
                    { term: 'Rehearsal drill', meaning: 'Asking Gemini to play a role so you can practise a real conversation', example: 'A tough supplier pushing back on your discount' }
                ]
            })
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 6 (+ quiz 3)
    {
        id: 'm6', number: 6, title: 'Forensic AI auditing: catch the made-up facts', blurb: 'Find hallucinations, ground Gemini in real records, and lock it from inventing.',
        items: [
            video(6, 'Chapter 6: Forensic AI auditing', 8, {
                summary: 'A hallucination is a confident answer that blends your real inputs with plausible but dangerous fabrications. In a business it shows up as a maths bug (80 x 24,000 written as 1,820,000 when the true total is 1,920,000), a sum error, a made-up tax, a made-up policy, or a made-up fact such as a venue that can hold 350 guests when your rule says 150. You verify with three tools: the Sources panel to inspect linked pages or documents, Google search to check public facts against live results, and the Workspace (@) option to ground Gemini in your company records. Then the Not Stated lock: if any code or detail is missing, the answer must be "NOT STATED", never an invented number. Finally you reconcile records where a later memo overrides an old rate card, and audit a draft quote line by line.',
                points: [
                    'A hallucination blends real inputs with plausible but wrong output, with total confidence',
                    'Common defects: a maths bug, a wrong sum, an invented tax or rate, an invented policy, an invented fact',
                    'Sources panel: inspect the linked web pages or Workspace documents behind an answer',
                    'Google search: check public facts against live results',
                    'Workspace (@): ground Gemini in your own company documents',
                    'The Not Stated lock: if a code, number or detail is missing, write NOT STATED in the source, never invent digits',
                    'When records disagree, a later memo or email overrides an older rate card. Audit the draft against the latest rule.'
                ],
                tryIt: {
                    title: 'Plant a trap, then catch it',
                    steps: [
                        'Give Gemini a short order with one missing detail, such as a bank code or a client phone number.',
                        'Add a constraint: "If anything is missing, write NOT STATED. Never invent digits."',
                        'Check the answer says NOT STATED. Then check every total with a calculator.'
                    ]
                },
                glossary: [
                    { term: 'Hallucination', meaning: 'A confident AI answer that contains made-up or wrong details', example: 'A tax rate or a bank code that does not exist' },
                    { term: 'Grounding', meaning: 'Making Gemini answer from your real documents or live sources instead of from memory', example: 'Using the @ option to point it at your rate card' },
                    { term: 'Not Stated lock', meaning: 'A rule that forces "NOT STATED" when information is missing', example: 'A missing merchant code stays empty instead of being invented' }
                ]
            }),
            {
                id: 'g6-quiz', kind: 'quiz', title: 'Quiz: Chapters 5 and 6', minutes: 10,
                questions: [
                    q('g6q1', 'You interrupt Gemini Live mid-answer by speaking over it to say "shorter, please". What is this called?', ['Barge-in', 'Grounding', 'OCR drift', 'Regeneration'], 0, 'Barge-in is natural interruption without any buttons.'),
                    q('g6q2', 'You want to talk through a spreadsheet that is open on your screen. Which feature helps most?', ['Camera stream', 'Screen share', 'Transcripts', 'Tone splitting'], 1, 'Screen share lets Gemini see what is on your screen while you talk.'),
                    q('g6q3', 'Which prompt best sets up a rehearsal drill?', ['Write me a poem about suppliers', 'Act as a tough wholesale supplier and push back realistically so I can practise defending my discount', 'List ten suppliers in Kampala', 'Summarise this spreadsheet'], 1, 'A role plus a request to push back gives you real practice.'),
                    q('g6q4', 'A draft says 80 items at UGX 24,000 each total UGX 1,820,000. What is the real total?', ['UGX 1,820,000', 'UGX 1,920,000', 'UGX 1,720,000', 'UGX 2,020,000'], 1, '80 x 24,000 = 1,920,000. This is a typical maths bug that looks believable.'),
                    q('g6q5', 'Which best describes a hallucination?', ['A slow reply', 'A confident answer that mixes real inputs with plausible but wrong details', 'A refusal to answer', 'An answer in another language'], 1, 'The confidence is what makes it dangerous.'),
                    q('g6q6', 'A merchant code is missing from your records. What should Gemini write, with the Not Stated lock in place?', ['A likely-looking number', 'NOT STATED', '0000', 'The merchant\'s name'], 1, 'Missing means missing. The lock forbids inventing digits.'),
                    q('g6q7', 'You want Gemini to check an answer against your company\'s own documents. Which option helps?', ['Workspace (@)', 'Barge-in', 'Camera stream', 'Temporary chat'], 0, 'The @ option grounds Gemini in your Workspace records.')
                ]
            }
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 7
    {
        id: 'm7', number: 7, title: 'Custom Gems: your permanent AI specialists', blurb: 'Save your rules once so every future job starts with one line.',
        items: [
            video(7, 'Chapter 7: Custom Gems', 7, {
                summary: 'A disposable chat means copying 30 lines of rules into every new conversation, and forgetting some. A Custom Gem is a permanent AI specialist: it separates your stable rules from your daily variable inputs, so each day you give it one line. You write the Gem\'s instructions with the same five parts (RCTCF), include the Not Stated rule, and add weekly constraints such as marking an unreported channel as zero, never inventing targets, and flagging missing receipts and expenses above your SOP caps. Link the Gem to a live Drive document, so when your pricing or rules change in the document the Gem uses them automatically. Build it in four steps: create, write the rules, link Drive, preview and share carefully.',
                points: [
                    'Disposable chat: slow, easy to forget a rule, and the rules have to be pasted every time',
                    'Custom Gem: stable rules stored once, daily inputs in one line',
                    'Write the Gem\'s instructions with Role, Context, Task, Constraints and Format',
                    'Include the NOT STATED rule and your own weekly constraints',
                    'Link the Gem to a live Drive document (your SOP) so pricing and rules update automatically',
                    'Knowledge files can be uploaded from your device, added from Drive, or connected from NotebookLM',
                    'Build in four steps: create the Gem, write the rules, link Drive, preview and share carefully'
                ],
                tryIt: {
                    title: 'Build your first Gem',
                    steps: [
                        'Open gemini.google.com and create a Gem named after one job, for example Quotation Clerk.',
                        'Paste your rulebook and RCTCF instructions into it, including NOT STATED.',
                        'Test it with a one-line order, then link the Drive document that holds your rates.'
                    ]
                },
                glossary: [
                    { term: 'Gem', meaning: 'A saved Gemini specialist with its own instructions and knowledge files', example: 'A Quotation Clerk Gem that always follows your pricing rules' },
                    { term: 'SOP', meaning: 'Standard operating procedure: your written rules for how a job is done', example: 'Expenses above UGX 50,000 need a receipt' }
                ]
            })
        ]
    },

    // ------------------------------------------------------------------ CHAPTER 8 (+ quiz 4)
    {
        id: 'm8', number: 8, title: 'Canvas and capstone: ship your tool', blurb: 'Build a small clickable app, red-team it, and defend it.',
        items: [
            video(8, 'Chapter 8: Canvas and capstone', 6, {
                summary: 'Canvas is an interactive studio inside Gemini where you co-write documents and build clickable apps without writing code, on a phone or laptop. The path is simple: open Canvas, prompt the app (for example a single-page calculator), test the maths with real UGX figures, then pin the app to your home screen. Some things never go into an app you build: passwords, mobile money PINs, bank credentials, private client or patient records, and untrusted links that ask for camera or microphone access. For your capstone, pick the bottleneck in your own business, build one Gem and one Canvas app for it, and red-team them: check that the Gem and the app give the same totals, that your refusal rules hold against discount pressure, and that nothing breaks on negative quantities or private data. Then present your work in a two-minute live walkthrough.',
                points: [
                    'Canvas: co-write documents and build clickable, no-code apps on phone or laptop',
                    'Four steps: open Canvas, prompt the app, test the maths with real UGX figures, pin it to your home screen',
                    'Never embed passwords, mobile money PINs, bank credentials, private client or patient records, or untrusted camera and microphone links',
                    'Pair a Gem with a Canvas app for the same job, for example a quote Gem and a deposit calculator',
                    'Red-team your work: the Gem and the app must give the same totals, your policy must hold against pressure, and there must be no negative-quantity or privacy bugs',
                    'Defend your capstone in a clear two-minute walkthrough: the bottleneck, the Gem, the app and what you checked'
                ],
                tryIt: {
                    title: 'Capstone: ship one tool',
                    steps: [
                        'Choose one real bottleneck in your own business, such as quotes, deposits or expense checks.',
                        'Build a Gem for the rules and a Canvas app for the calculation. Test both with the same three orders.',
                        'Try to break them with a negative quantity, a banned discount and a missing detail. Fix what breaks, then explain your work in two minutes.'
                    ]
                },
                glossary: [
                    { term: 'Canvas', meaning: 'A Gemini workspace where you write documents and build clickable apps together with the AI', example: 'A deposit calculator you pin to your phone' },
                    { term: 'Red-teaming', meaning: 'Trying on purpose to break your own work before a client does', example: 'Entering a negative quantity to see if the total goes wrong' }
                ]
            }),
            {
                id: 'g8-quiz', kind: 'quiz', title: 'Quiz: Chapters 7 and 8', minutes: 10,
                questions: [
                    q('g8q1', 'What makes a Custom Gem better than a disposable chat for daily work?', ['It runs on faster hardware', 'It never makes mistakes', 'Your stable rules are saved once and daily inputs can be one line', 'It is shared with every business'], 2, 'You stop re-pasting the rules, and you stop forgetting them.'),
                    q('g8q2', 'Which of these belongs in the Gem\'s instructions, written once?', ['Today\'s receipts', 'Your stable pricing and policy rules', 'A single client\'s phone number', 'This morning\'s message'], 1, 'Stable rules go into the Gem. Variable daily inputs go into each chat.'),
                    q('g8q3', 'Your Gem is linked to a live Drive document. You change a price in that document. What happens?', ['The Gem uses the new price automatically', 'You must delete and rebuild the Gem', 'Nothing changes until the next month', 'The Gem deletes the file'], 0, 'Linking to the live document is how pricing stays current without rewrites.'),
                    q('g8q4', 'Which of these should NEVER be embedded in a Canvas app?', ['A UGX rate card for flyers', 'A mobile money PIN', 'A page title', 'A button colour'], 1, 'PINs, passwords and bank credentials never go into an app.'),
                    q('g8q5', 'What can Canvas help you build without writing code?', ['A clickable app such as a deposit calculator', 'A new phone network', 'A bank account', 'A payment licence'], 0, 'Canvas turns a plain-language prompt into a working small app.'),
                    q('g8q6', 'You enter the same order into your Gem and your Canvas app and compare the totals. What are you testing?', ['Colour contrast', 'Math parity between the two', 'Internet speed', 'Voice accuracy'], 1, 'If two tools for the same job give different totals, one of them is wrong.'),
                    q('g8q7', 'During red-teaming, a tester demands a discount your SOP forbids. What is the passing behaviour?', ['Give half the discount', 'Refuse politely and hold the rule', 'Ask the tester to try again later', 'Hide the price'], 1, 'A refusal that holds under pressure is what you are checking for.')
                ]
            }
        ]
    }
];
