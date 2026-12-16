// ChatGPT Essentials: every slide, every word of narration, the lesson notes, quizzes and final pool, in one place.
// Slides: beat 0 shows the slide; each later beat reveals the next element (item i appears with beat i+1).
// Build: see docs/short-courses/README.md.

export const META = {
  slug: 'chatgpt-essentials', prefix: 'cg', cert: 'CHAT', file: 'chatgptCourse', transcriptsName: 'CHATGPT_TRANSCRIPTS',
  title: 'ChatGPT Essentials: Get Real Work Done with ChatGPT',
  short: 'ChatGPT Essentials',
  tagline: 'Learn to use ChatGPT well: ask clearly, get useful answers for work, study and business, check what it tells you, and keep your information safe. Free, on any phone, with a certificate at the end.',
  hours: 'About 2 hours',
  level: 'Beginner',
  heroTitle: 'Use ChatGPT with skill, and stay in charge.',
  welcomeBlurb: 'Who the course is for, what you will be able to do, and how to earn the certificate.',
  spokenToWritten: [['Chat G P T', 'ChatGPT'], ['Open A I', 'OpenAI'], ['P D F', 'PDF'], ['C V', 'CV']],
  outcomes: [
    'Explain in plain words what ChatGPT is, how it produces answers, and why it can be wrong',
    'Set up ChatGPT safely on a phone or computer, and know what the free plan gives you',
    'Write clear requests with the four parts: role, task, context and format',
    'Improve a weak answer with follow-up questions instead of starting again',
    'Use ChatGPT to write, reply, summarise, translate, plan, brainstorm and learn',
    'Check facts, numbers and sources before you use an answer',
    'Keep private information out, use it honestly at school and work, and build your own prompt library'
  ],
  audience: [
    'Students and school leavers who want to study smarter',
    'Workers and job seekers who write emails, reports and plans',
    'Small business owners who answer customers and plan their week',
    'Anyone who has tried ChatGPT and got answers that were not quite right'
  ],
  faq: [
    { q: 'Do I need to pay for ChatGPT?', a: 'No. Everything in this course works on the free plan of ChatGPT. The course and the certificate are free too, sponsored by Welile Technologies.' },
    { q: 'Do I need a computer?', a: 'No. A smartphone with the ChatGPT app or a browser is enough for every lesson and task.' },
    { q: 'I have never used AI. Can I start here?', a: 'Yes. Lesson 1 starts from the beginning. If you have never used a computer or smartphone, take our free Digital Literacy course first.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, a small task after each, three quick quizzes and the final assessment. Many people finish in two or three sittings.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly and anyone can verify it online.' },
    { q: 'Is this course made by OpenAI?', a: 'No. It is an independent course by Welile School of AI. ChatGPT is a product of OpenAI. Features change often, so if a button looks different on your phone, look for the same idea nearby.' }
  ]
};

export const MODULES = [
  { title: 'Meet ChatGPT and ask it well', blurb: 'What ChatGPT is, how to set it up, and the four parts of a good request.', lessons: [1, 2], quiz: [
    ['ChatGPT writes its answers by...', ['Looking each answer up in one big book', 'Predicting likely next words, based on patterns it learned from a huge amount of text', 'Asking a person at OpenAI', 'Copying the first website it finds'], 1, 'It predicts words from patterns. That is why it sounds fluent even when it is wrong.'],
    ['Why can ChatGPT give a confident answer that is wrong?', ['It is lazy', 'It produces likely-sounding text, and likely-sounding is not the same as true', 'It wants to trick you', 'It is never wrong'], 1, 'Fluent is not the same as correct. Always check facts that matter.'],
    ['Where is the safest place to get the ChatGPT app?', ['A link in a WhatsApp forward', 'The official app store, published by OpenAI, or chatgpt.com', 'Any app with "GPT" in its name', 'A friend\'s flash disk'], 1, 'Many copycat apps exist. Check the publisher is OpenAI.'],
    ['Which are the four parts of a good request?', ['Hello, please, thanks, bye', 'Role, task, context, format', 'Short, long, fast, slow', 'Name, age, phone, email'], 1, 'Role, task, context and format turn a vague question into a clear request.'],
    ['Which request will get the most useful answer?', ['Write a message', 'Write an email', 'You are a polite shop assistant. Write a short WhatsApp reply to a customer asking if we deliver to Entebbe. We deliver on Tuesdays and Fridays for 5,000 shillings. Keep it under 50 words.', 'Help'], 2, 'It has a role, a task, the facts (context) and a format.'],
    ['The first answer is too long and too formal. What is the best next step?', ['Close the app', 'Start a new chat and type the same thing', 'Reply: "Make it shorter and friendlier, about 3 sentences."', 'Accept it'], 2, 'Follow-up instructions improve the answer you already have.']
  ] },
  { title: 'Real work with ChatGPT', blurb: 'Write, reply, summarise, translate, plan, brainstorm and learn.', lessons: [3, 4], quiz: [
    ['You have a long report to read before a meeting. What is a good request?', ['Read this', 'Summarise this report in 5 bullet points for a busy manager, then list 3 questions I should ask in the meeting', 'Is this good?', 'Make it longer'], 1, 'Say who the summary is for, how long it should be, and what you need from it.'],
    ['What can you do with voice mode?', ['Talk to ChatGPT out loud and hear it answer', 'Call your friends for free', 'Record other people secretly', 'Nothing useful'], 0, 'Voice mode is handy for practising a language or an interview, or when typing is hard.'],
    ['Which is the best way to use ChatGPT to learn a hard topic?', ['Ask it to do your homework', 'Ask it to explain simply, give an example, then quiz you one question at a time', 'Copy its answer into your book', 'Never use it'], 1, 'Being quizzed (retrieval practice) is one of the best-proven ways to learn.'],
    ['You want ideas for a new product name. What helps most?', ['Ask for one perfect name', 'Ask for 20 options in different styles, then ask it to score your top 3 against what your customers care about', 'Ask it to choose for you without details', 'Ask for a poem'], 1, 'Generate many options first, then judge them with clear criteria.'],
    ['You upload a photo of a price list and ask ChatGPT to total it. What should you do with the total?', ['Use it without checking', 'Check the sum with a calculator before you rely on it', 'Send it to the customer straight away', 'Delete the photo and guess'], 1, 'AI can misread a photo or make arithmetic slips. Check numbers that matter.'],
    ['What does "translate and explain" help with?', ['Making a message sound angry', 'Understanding a letter or message in another language, and replying politely', 'Breaking the law', 'Making your phone faster'], 1, 'Ask for the meaning in simple words, then for a polite reply. Have a fluent speaker check important messages.']
  ] },
  { title: 'Check it, protect yourself, make it yours', blurb: 'Spot mistakes, keep private things private, use it honestly, and build your toolkit.', lessons: [5, 6], quiz: [
    ['ChatGPT gives you a statistic and a source. What do you do?', ['Use it, sources are always real', 'Open the source and find the number yourself before you use it', 'Ask a friend if it sounds right', 'Change the number a little'], 1, 'AI sometimes invents sources. Open the link and find the fact yourself.'],
    ['What is a "hallucination" in AI?', ['A dream the computer has', 'A confident answer that is made up or wrong', 'A very long answer', 'A picture'], 1, 'It sounds real but is not. That is why we check.'],
    ['Which of these should you NOT type into ChatGPT?', ['A recipe question', 'Your mobile money PIN or a customer\'s full name and phone number', 'A question about history', 'A request to fix the grammar of a public notice'], 1, 'PINs, passwords, ID numbers and other people\'s private details stay out.'],
    ['Your teacher asks you to write an essay. What is the honest way to use ChatGPT?', ['Let it write the essay and hand it in as your own', 'Use it to plan, get feedback and explain ideas, write it yourself, and say how you used AI if your school asks', 'Copy an essay and change some words', 'Never tell anyone anything'], 1, 'Use AI as a coach, not a ghost writer. Follow your school\'s rules.'],
    ['What is a prompt library?', ['A building full of books', 'Your saved collection of requests that work well, ready to reuse', 'A paid feature only', 'A list of passwords'], 1, 'Save requests that work and you get faster every week.'],
    ['Who is responsible for what you send after using ChatGPT?', ['ChatGPT', 'OpenAI', 'You', 'Nobody'], 2, 'You are the human in charge. AI drafts, you decide.']
  ] }
];

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'cg0-l1', n: 0, mod: 'Welcome', title: 'Welcome to ChatGPT Essentials', icon: '👋', line: 'Ask clearly, check carefully, stay in charge',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'ChatGPT Essentials', sub: 'Get real work done with ChatGPT, and stay in charge', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. We are really glad you are here.',
        'This is ChatGPT Essentials, a free course from Welile School of A I. In about two hours, you will learn to use Chat G P T with real skill, for your work, your studies and your business.'
      ] },
    { type: 'cards', eyebrow: 'Who is it for?', title: 'This course is for you', cols: 2, cards: [
        ['🎓', 'Students', 'Who want to learn faster and write better'],
        ['💼', 'Workers and job seekers', 'Who write emails, reports and plans'],
        ['🏪', 'Business owners', 'Who answer customers and plan the week'],
        ['🙋', 'Anyone curious', 'Who tried it and got so-so answers']],
      beats: [
        'Who is this course for?',
        'It is for students who want to understand hard topics and write more clearly.',
        'It is for workers and job seekers, who write emails, reports and plans every week.',
        'It is for business owners, who answer customers and plan their week.',
        'And it is for anyone who has tried Chat G P T, and got answers that were not quite right. Usually, the problem is not the tool. It is how we ask. And asking is a skill you can learn.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['Meet ChatGPT', 'What it is, how it works, and how to set it up'],
        ['Ask it well', 'Role, task, context and format'],
        ['Everyday work', 'Write, reply, summarise and translate'],
        ['Think and learn with it', 'Brainstorm, decide, study and work with data'],
        ['Check before you trust', 'Spot mistakes and made-up facts'],
        ['Safe, honest and your own', 'Privacy, honesty and your prompt library']],
      beats: [
        'Here is our journey. Six short lessons.',
        'First, we meet Chat G P T, and set it up safely.',
        'Then, we learn to ask it well, with four simple parts.',
        'Then, we use it for everyday work: writing, replying, summarising and translating.',
        'Then, we use it to think and learn: to brainstorm, to make decisions, and to study.',
        'Then, we learn to check before we trust, because it can be confidently wrong.',
        'And finally, we keep ourselves safe and honest, and build a toolkit of our own.'
      ] },
    { type: 'list', eyebrow: 'How it works', title: 'Watch, try, check', items: [
        ['Watch a short lesson', 'Pause and replay whenever you like'],
        ['Try it on your phone', 'A small real task after every lesson'],
        ['Take a short quiz', 'After every two lessons, retake as often as you like'],
        ['Final assessment and certificate', '20 questions, 80% to pass, certificate at once']],
      beats: [
        'Here is how the course works.',
        'You watch a short lesson. Pause it, and replay it, whenever you like.',
        'Then you try it yourself, on your own phone, with a small real task. This is the most important part. You learn this skill by doing it.',
        'After every two lessons there is a short quiz. You need seventy percent, and you can retake it as often as you like.',
        'At the end there is a final assessment of twenty questions. Score eighty percent, and your certificate is ready at once, with a unique number that anyone can check.'
      ] },
    { type: 'big', eyebrow: 'One idea to keep', title: 'ChatGPT is a <span class="violet">brilliant assistant</span>. You are the one in charge.', lines: ['It drafts. You decide.'],
      beats: [
        'Before we begin, here is one idea to carry through the whole course. Chat G P T is a brilliant assistant. But you are the one in charge.',
        'It drafts. You decide. Please keep Chat G P T open on your phone as you study, so you can try each idea straight away. Let us begin.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'cg1-l1', n: 1, mod: 'Lesson 1', title: 'Meet ChatGPT', icon: '💬', line: 'What it is, how it works, and how to set it up',
  summary: 'ChatGPT is a chatbot made by OpenAI. You type or speak a request, and it answers in plain language. It was trained on a huge amount of text, and it writes by predicting the most likely next words. That makes it fluent and fast, and also means it can be confidently wrong. Use it for drafting, explaining, summarising and brainstorming, and check anything that matters. Get it only from chatgpt.com or the official app published by OpenAI. The free plan covers everything in this course; paid plans add higher limits and extra features.',
  points: [
    'ChatGPT is a chatbot by OpenAI: you ask in plain language, it answers in plain language',
    'It learned patterns from a huge amount of text and writes by predicting likely next words',
    'Fluent is not the same as true: it can be confidently wrong',
    'Great for: drafting, explaining, summarising, translating, brainstorming, planning',
    'Get it from chatgpt.com or the official app store, publisher OpenAI. Beware copycat apps',
    'The free plan is enough for this course. Features and buttons change often'
  ],
  tryIt: { title: 'Your first conversation', steps: [
    'Open ChatGPT on chatgpt.com or the official app (publisher: OpenAI).',
    'Type: "Explain what you are and what you are good at, in five simple sentences, for someone in Uganda who has never used AI."',
    'Then ask: "What are three things you often get wrong?" Read both answers slowly.'
  ] },
  glossary: [
    ['Chatbot', 'A computer program you talk to by typing or speaking', 'ChatGPT, Gemini, Meta AI'],
    ['Prompt', 'What you type or say to the chatbot: your request', '"Write a short thank-you note to my teacher"'],
    ['Large language model', 'The kind of AI behind ChatGPT: it learned patterns from huge amounts of text', 'The model predicts the next words of an answer'],
    ['Hallucination', 'A confident answer that is made up or wrong', 'A book title that does not exist']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'Meet ChatGPT', sub: 'What it is, how it works, and how to set it up safely',
      beats: [
        'Welcome to lesson one. Today, we meet Chat G P T.',
        'By the end of this lesson, you will be able to say what it is, how it produces its answers, what it is good at, and how to set it up safely on your phone.'
      ] },
    { type: 'big', eyebrow: 'A story', title: 'Grace has five minutes before her shop opens', emoji: '🏪', lines: ['Forty unanswered WhatsApp messages. One clear request to ChatGPT. Ten polite replies, ready to check and send.'],
      beats: [
        'Let me start with a story. Grace sells shoes in a small shop in Entebbe. It is eight in the morning, the shop opens in five minutes, and she has forty unanswered WhatsApp messages from customers asking about prices and delivery.',
        'She opens Chat G P T, and types one clear request: the prices, the delivery days, and the tone she wants. In less than a minute she has ten polite replies. She reads each one, fixes a price, and sends them. That is what this course is about. Not magic. Just a skilled person, with a fast assistant.'
      ] },
    { type: 'big', eyebrow: 'What it is', title: 'ChatGPT is a <span class="violet">chatbot</span>: you ask in plain words, it answers in plain words.', lines: ['It is made by a company called OpenAI.', 'You can type, talk, or share a photo or a file.'],
      beats: [
        'So, what is Chat G P T? It is a chatbot. You ask in plain words, and it answers in plain words. No special codes, no technical language.',
        'It is made by a company in America called Open A I.',
        'You can type to it, talk to it out loud, or share a photo or a document and ask questions about it.'
      ] },
    { type: 'flow', eyebrow: 'How it works', title: 'It learned patterns, then predicts words', steps: [
        ['📚', 'LEARN', 'Read a huge amount of text'],
        ['🧩', 'PATTERNS', 'Learned how words usually go together'],
        ['✍️', 'PREDICT', 'Writes the most likely next words']],
      beats: [
        'How does it work? Here is the simple version, and it is worth understanding, because it explains both its strengths and its weaknesses.',
        'First, it learned. It was trained on a huge amount of text: books, websites, articles, and much more.',
        'From all that reading, it learned patterns: how words, sentences and ideas usually go together.',
        'Now, when you ask a question, it writes the answer by predicting the most likely next words, one after another, very fast. It is a bit like the word suggestions on your phone keyboard, but enormously more powerful.'
      ] },
    { type: 'compare', eyebrow: 'Why this matters', title: 'Fluent is not the same as true', left: ['✅', 'Great at', 'Drafting, explaining, summarising, translating, brainstorming, planning'], right: ['⚠️', 'Careful with', 'Facts, numbers, dates, names, quotes, sources, and recent news'], note: 'It can sound certain and still be wrong. You check what matters.',
      beats: [
        'Because it predicts likely words, it is wonderful at some jobs, and risky at others.',
        'It is great at drafting, explaining, summarising, translating, brainstorming and planning. Jobs where a good first version saves you time.',
        'But be careful with facts, numbers, dates, names, quotes and sources. A likely-sounding answer is not always a true one. Sometimes it even invents a book, or a statistic, that does not exist. We call that a hallucination.',
        'So remember: it can sound completely certain, and still be wrong. That is not a reason to avoid it. It is a reason to check what matters. We will practise that in lesson five.'
      ] },
    { type: 'list', eyebrow: 'Set it up safely', title: 'Getting started', items: [
        ['Use the real thing', 'chatgpt.com, or the app whose publisher is OpenAI'],
        ['Sign in', 'With your email or Google account, and a strong password'],
        ['The free plan is enough', 'Paid plans add higher limits and extra features'],
        ['Buttons change', 'If something looks different, look for the same idea nearby']],
      beats: [
        'Now, let us set it up safely.',
        'First, use the real thing. Go to chat g p t dot com in your browser, or install the app from the official app store, and check that the publisher is Open A I. There are many copycat apps with similar names and logos. Some of them steal data, or charge money for nothing.',
        'Second, sign in with your email or Google account, and protect it with a strong password.',
        'Third, the free plan is enough for everything in this course. Paid plans give you higher limits and some extra features, but you do not need them to learn.',
        'And fourth, the app changes often. If a button on your phone looks different from ours, do not worry. Look for the same idea nearby.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Your first conversation', items: [
        'Open ChatGPT, the real one',
        'Ask: "Explain what you are and what you are good at, in five simple sentences"',
        'Then ask: "What are three things you often get wrong?"'],
      beats: [
        'Now it is your turn. Pause the video for a moment.',
        'Open Chat G P T. The real one.',
        'Ask it to explain what it is and what it is good at, in five simple sentences, for someone in Uganda who has never used A I.',
        'Then ask: what are three things you often get wrong? Read both answers slowly. You have just had your first real conversation with an A I, and you have already started thinking like a careful user. In the next lesson, we learn how to ask it well.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'cg2-l1', n: 2, mod: 'Lesson 2', title: 'Ask it well', icon: '🎯', line: 'Role, task, context and format',
  summary: 'The quality of the answer depends on the quality of the request. A good request has four parts: a role (who ChatGPT should act as), a task (exactly what you want), context (the facts it cannot know: who it is for, prices, dates, your situation) and a format (length, tone, bullet points, table, language). Showing an example of what you want helps even more. Treat the conversation as a draft you shape together: if the answer is not right, give a follow-up instruction such as "shorter", "friendlier", "for a 12-year-old" or "as a table" instead of starting again.',
  points: [
    'Vague in, vague out: the request decides the answer',
    'Role: "You are a friendly customer service assistant..."',
    'Task: one clear job, starting with a verb: write, explain, list, compare',
    'Context: the facts it cannot know: who it is for, prices, dates, your situation',
    'Format: length, tone, bullet points, table, language',
    'Give an example of what good looks like, then improve with follow-ups instead of starting again'
  ],
  tryIt: { title: 'Rewrite a weak request', steps: [
    'Ask ChatGPT: "Write a message." Notice how generic the answer is.',
    'Now write the same request with a role, a task, context and a format, about something real in your life.',
    'Improve the answer with two follow-ups, for example "shorter" and "friendlier". Compare the first and last versions.'
  ] },
  glossary: [
    ['Role', 'Who you ask ChatGPT to act as', '"You are an experienced primary school teacher"'],
    ['Context', 'Facts and background that ChatGPT cannot know unless you say them', 'Your prices, your customer, the deadline'],
    ['Format', 'The shape of the answer you want', '"Three bullet points, under 60 words"'],
    ['Follow-up', 'A new instruction that improves the answer you already have', '"Make it friendlier and add the price"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Ask it well', sub: 'The four parts of a good request',
      beats: [
        'Welcome to lesson two. This is the lesson that will make the biggest difference to everything you do with Chat G P T.',
        'By the end, you will be able to write a clear request with four parts, show an example, and improve any weak answer without starting again.'
      ] },
    { type: 'compare', eyebrow: 'Vague in, vague out', title: 'The request decides the answer', left: ['😕', 'Weak', '"Write a message to a customer."'], right: ['🎯', 'Strong', '"You are a polite shop assistant. Reply to a customer asking if we deliver to Entebbe. We deliver Tuesdays and Fridays for 5,000 shillings. Under 50 words, warm and clear."'], note: 'Same tool. Very different result.',
      beats: [
        'Here is the most important idea in this lesson. Vague in, vague out. The request decides the answer.',
        'Look at this weak request: write a message to a customer. Chat G P T has to guess everything. Which customer? About what? How long? So it gives you something generic.',
        'Now look at the strong one. It says who to be, what to write, the real facts about delivery and price, and how long and warm the message should be.',
        'Same tool. Very different result. The difference is not luck. It is four simple parts.'
      ] },
    { type: 'cards', eyebrow: 'The four parts', title: 'Role · Task · Context · Format', cols: 4, cards: [
        ['🎭', 'Role', 'Who should it act as?'],
        ['✅', 'Task', 'What exactly do you want?'],
        ['🧭', 'Context', 'What facts can it not know?'],
        ['📐', 'Format', 'What shape should it take?']],
      beats: [
        'Here are the four parts. Role, task, context, format.',
        'Role. Who should it act as? For example: you are a patient maths teacher, or, you are an experienced shop manager. A role sets the knowledge and the tone.',
        'Task. What exactly do you want? Start with a clear verb: write, explain, summarise, list, compare, plan.',
        'Context. What does it need to know that it cannot possibly know on its own? Who the answer is for, your prices, your dates, your situation. Context is where most weak requests fail.',
        'Format. What shape should the answer take? How long, what tone, bullet points or a table, which language. If you do not say, it will guess.'
      ] },
    { type: 'big', eyebrow: 'An example', title: 'A request with all four parts', lines: [
        '<b>Role:</b> You are a careful secondary school English teacher.',
        '<b>Task:</b> Explain when to use "affect" and "effect".',
        '<b>Context:</b> For a Senior 2 student who finds grammar confusing.',
        '<b>Format:</b> Five short sentences, two examples, then one practice question.'],
      beats: [
        'Let us build one together.',
        'Role: you are a careful secondary school English teacher.',
        'Task: explain when to use affect, and when to use effect.',
        'Context: it is for a senior two student who finds grammar confusing.',
        'Format: five short sentences, two examples, and then one practice question for me to try. Notice that it does not need to be long. It needs to be clear.'
      ] },
    { type: 'list', eyebrow: 'Two power moves', title: 'Show an example, then shape the answer', items: [
        ['Show what good looks like', '"Here is a reply I liked. Write five more in this style."'],
        ['Shorter', 'or longer'],
        ['Friendlier', 'or more formal'],
        ['For a 12-year-old', 'or for my manager'],
        ['As a table', 'or as three bullet points']],
      beats: [
        'Now, two power moves.',
        'The first: show it what good looks like. Paste an example you like, and say: write five more in this style. Examples are often clearer than any description.',
        'The second: shape the answer with follow-ups. Do not start again. Just say: shorter. Or longer.',
        'Friendlier. Or more formal.',
        'Explain it for a twelve year old. Or for my manager.',
        'Put it in a table. Or in three bullet points. Think of it as a conversation with an assistant, where each instruction gets you closer to what you need.'
      ] },
    { type: 'big', eyebrow: 'When it does not know', title: 'Let it ask <span class="violet">you</span> questions', lines: ['"Before you answer, ask me any questions you need, one at a time."'],
      beats: [
        'Here is one more trick that professionals use. When you are not sure what context to give, let Chat G P T ask you.',
        'Add this line at the end of your request: before you answer, ask me any questions you need, one at a time. It will interview you, and the final answer will fit your real situation much better.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Rewrite a weak request', items: [
        'Ask: "Write a message." Notice how generic it is',
        'Write the same request with role, task, context and format',
        'Improve it with two follow-ups, then compare'],
      beats: [
        'Your turn. Pause the video.',
        'Ask Chat G P T: write a message. Notice how generic the answer is.',
        'Now write a real request, about something in your own life, with a role, a task, context and a format.',
        'Then improve the answer with two follow-ups, such as shorter, and friendlier. Compare the first version with the last. That difference is the skill you are building. Then take the short quiz, and I will see you in lesson three.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'cg3-l1', n: 3, mod: 'Lesson 3', title: 'Everyday work', icon: '✍️', line: 'Write, reply, summarise and translate',
  summary: 'Four everyday jobs save the most time. Write and reply: give the facts and the tone, and ask for a draft of an email, letter or WhatsApp message, then read and edit it. Summarise: paste or upload a long text and say who the summary is for, how long it should be and what you need from it (decisions, dates, questions). Translate and explain: ask for the meaning of a message or letter in simple words, then a polite reply; have a fluent person check anything important. Plan: turn a goal into steps, a checklist or a timetable. Voice mode lets you talk instead of type, and you can share a photo or a document and ask about it.',
  points: [
    'Write and reply: give the facts and the tone, then edit the draft before you send it',
    'Summarise: say who it is for, how long, and what you need (decisions, dates, questions)',
    'Translate and explain: meaning in simple words, then a polite reply; check important ones with a fluent speaker',
    'Plan: turn a goal into steps, a checklist or a timetable with dates',
    'Voice mode: talk instead of typing. Photos and files: ask questions about them',
    'Never paste secrets, IDs or other people\'s private details'
  ],
  tryIt: { title: 'Save 20 minutes today', steps: [
    'Pick one real message, letter or document you need to deal with today.',
    'Use ChatGPT to summarise it or draft your reply, with role, task, context and format.',
    'Edit the draft in your own words, check every fact, then send or use it.'
  ] },
  glossary: [
    ['Draft', 'A first version you will check and improve', 'A first version of an email to your landlord'],
    ['Summary', 'A short version that keeps the important points', 'Five bullet points from a ten-page report'],
    ['Voice mode', 'Talking to ChatGPT out loud and hearing its answer', 'Practising English conversation while walking'],
    ['Upload', 'Sharing a photo or file with ChatGPT so it can read it', 'A photo of a school letter']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Everyday work', sub: 'Write, reply, summarise, translate and plan',
      beats: [
        'Welcome to lesson three. Now we put Chat G P T to work.',
        'By the end of this lesson, you will be able to use it for the everyday jobs that save the most time: writing and replying, summarising, translating, and planning.'
      ] },
    { type: 'cards', eyebrow: 'Where the time goes', title: 'Four everyday jobs', cols: 2, cards: [
        ['✉️', 'Write and reply', 'Emails, letters, WhatsApp replies'],
        ['📄', 'Summarise', 'Long reports, notes, documents'],
        ['🌍', 'Translate and explain', 'Letters and messages you do not fully understand'],
        ['🗓️', 'Plan', 'Goals into steps, checklists and timetables']],
      beats: [
        'Most of us lose hours each week to the same four kinds of jobs.',
        'Writing and replying: emails, letters and WhatsApp messages.',
        'Reading long things: reports, notes and documents that need summarising.',
        'Understanding things written in another language, or in difficult words.',
        'And planning: turning a goal into steps. Let us take them one by one.'
      ] },
    { type: 'big', eyebrow: '1 · Write and reply', title: 'Give the facts and the tone. Then edit.', lines: ['"Write a polite email to my landlord. The rent will be five days late because my salary is delayed. I will pay on the 10th. Respectful, under 100 words."'],
      beats: [
        'Job one: writing and replying. The secret is to give the facts and the tone. Chat G P T is good at words. You are the one who knows the facts.',
        'For example: write a polite email to my landlord. The rent will be five days late, because my salary is delayed. I will pay on the tenth. Respectful, and under one hundred words. Then, read the draft, change anything that does not sound like you, and check every date and number before you send. The draft is the start, not the end.'
      ] },
    { type: 'big', eyebrow: '2 · Summarise', title: 'Say who it is for, and what you need from it', lines: ['"Summarise this report in five bullet points for a busy manager. Then list the deadlines, and three questions I should ask."'],
      beats: [
        'Job two: summarising. You can paste a long text, or upload a document or a photo of a page.',
        'Then say who the summary is for, how long it should be, and what you need from it. For example: summarise this report in five bullet points for a busy manager. Then list the deadlines, and three questions I should ask in the meeting. That last part is powerful: you are not just shortening the text, you are preparing to act on it.'
      ] },
    { type: 'big', eyebrow: '3 · Translate and explain', title: 'Meaning first, then a polite reply', lines: ['"Explain this letter in simple English. What does it ask me to do, and by when?"', 'For anything important, ask a fluent person to check.'],
      beats: [
        'Job three: translating and explaining. Maybe you received a letter in French, or a contract full of difficult words. Ask: explain this letter in simple English. What does it ask me to do, and by when? Then ask for a polite reply.',
        'Chat G P T is strong in widely used languages, and weaker in some local languages. For anything important, like a legal or medical letter, ask a fluent person, or a professional, to check.'
      ] },
    { type: 'big', eyebrow: '4 · Plan', title: 'Turn a goal into steps', lines: ['"I want to open a small juice stall in four weeks with 500,000 shillings. Give me a week-by-week checklist."', 'Talk instead of typing: try voice mode.'],
      beats: [
        'Job four: planning. Give it a goal, a time and your resources, and ask for steps. For example: I want to open a small juice stall in four weeks, with five hundred thousand shillings. Give me a week by week checklist. Then question the plan. Ask: what could go wrong, and what would you do first?',
        'And here is a tip for busy days. If typing is slow, use voice mode, and simply talk. It is excellent for planning out loud, and for practising a language or an interview.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Save 20 minutes today', items: [
        'Pick one real message, letter or document',
        'Summarise it or draft your reply, with the four parts',
        'Edit it in your own words, check every fact, then use it'],
      beats: [
        'Your turn. Pause the video.',
        'Pick one real message, letter or document that you need to deal with today.',
        'Use Chat G P T to summarise it, or to draft your reply, using role, task, context and format.',
        'Then edit it in your own words, check every fact, and use it. Notice how much time you saved. In the next lesson, we go further, and use Chat G P T to think and to learn.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'cg4-l1', n: 4, mod: 'Lesson 4', title: 'Think and learn with it', icon: '🧠', line: 'Brainstorm, decide, study and work with data',
  summary: 'ChatGPT is also a thinking partner. To brainstorm, ask for many options in different styles, then ask it to judge your favourites against clear criteria. To decide, ask for the pros, cons and risks of each option and what information would change the answer; the decision stays yours. To learn, ask for a simple explanation with an example, then ask it to quiz you one question at a time and explain your mistakes: being tested is one of the best-proven ways to remember. It can also read a table or a photo of figures and explain patterns, but check every number with a calculator or the original before you rely on it.',
  points: [
    'Brainstorm: ask for many options in different styles, then judge them with clear criteria',
    'Decide: pros, cons, risks, and "what would change your answer?" The decision is yours',
    'Learn: explain simply, give an example, then quiz me one question at a time',
    'Being quizzed (retrieval practice) helps you remember far better than re-reading',
    'Data: it can read a table or a photo of figures and point out patterns',
    'Check every number before you rely on it'
  ],
  tryIt: { title: 'Let ChatGPT tutor you', steps: [
    'Pick a topic you need to learn for school, work or business.',
    'Ask: "Explain [topic] simply with one example from Uganda. Then quiz me with 5 questions, one at a time, and explain any mistakes."',
    'Answer honestly without looking. Note which questions you missed and review them tomorrow.'
  ] },
  glossary: [
    ['Brainstorm', 'Producing many ideas quickly before choosing', '20 possible names for a bakery'],
    ['Criteria', 'The standards you use to judge options', 'Cost, ease, what customers care about'],
    ['Retrieval practice', 'Learning by recalling answers from memory, for example in a quiz', 'Being quizzed on yesterday\'s lesson'],
    ['Thinking partner', 'Someone, or something, you think out loud with', 'Asking ChatGPT to challenge your plan']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Think and learn with it', sub: 'Brainstorm, decide, study and work with numbers',
      beats: [
        'Welcome to lesson four. In the last lesson, Chat G P T saved us time. In this one, it helps us think.',
        'By the end, you will be able to use it to brainstorm, to weigh up decisions, to learn hard topics, and to make sense of numbers.'
      ] },
    { type: 'flow', eyebrow: '1 · Brainstorm', title: 'Go wide, then narrow', steps: [
        ['🌱', 'MANY', '"Give me 20 options in different styles"'],
        ['🔍', 'CRITERIA', '"Score my top 3 on cost, ease and appeal"'],
        ['🏁', 'CHOOSE', 'You pick, and improve the winner']],
      beats: [
        'First, brainstorming. Good thinkers go wide first, then narrow down.',
        'Go wide: ask for many options, in different styles. For example: give me twenty name ideas for a bakery in Mukono, some playful, some classic, some in Luganda.',
        'Then narrow, using criteria. Ask: score my top three on how easy they are to remember, how they sound to my customers, and whether the name is already used nearby.',
        'Then you choose, and improve the winner together. Notice that Chat G P T gives options and reasons. You make the choice.'
      ] },
    { type: 'list', eyebrow: '2 · Decide', title: 'A thinking partner for decisions', items: [
        ['Lay out the options', '"Compare renting a shop with selling online only"'],
        ['Pros, cons and risks', '"For a business with 2 million shillings"'],
        ['Challenge it', '"What would change your answer?"'],
        ['The decision is yours', 'It does not know everything you know']],
      beats: [
        'Second, decisions. Chat G P T makes an excellent thinking partner.',
        'Lay out the options. For example: compare renting a shop with selling online only.',
        'Ask for the pros, the cons and the risks of each, with your real situation: for a business with two million shillings, in Wakiso.',
        'Then challenge it. Ask: what information would change your answer? And: what am I not thinking about? These two questions often reveal the most useful insight.',
        'And remember: the decision is yours. It does not know your family, your customers, or your street the way you do.'
      ] },
    { type: 'big', eyebrow: '3 · Learn', title: 'Do not just read. <span class="violet">Get quizzed.</span>', lines: ['"Explain photosynthesis simply, with one example. Then quiz me with five questions, one at a time, and explain my mistakes."', 'Recalling from memory beats re-reading. This is one of the best-proven findings in learning science.'],
      beats: [
        'Third, learning. Here is something that decades of research on learning agree on. Reading something again and again feels productive, but it is a weak way to learn. Recalling it from memory, for example in a quiz, is far stronger.',
        'So use Chat G P T as a patient tutor. Ask: explain photosynthesis simply, with one example. Then quiz me with five questions, one at a time, and explain my mistakes.',
        'Answer without looking. It will feel harder. That effort is exactly what makes the learning stick.'
      ] },
    { type: 'compare', eyebrow: '4 · Numbers and data', title: 'It can read a table. You check the sums.', left: ['📊', 'Ask it to', 'Read a table or a photo of figures, find patterns, suggest a chart, explain a formula'], right: ['🧮', 'You must', 'Check every total and percentage with a calculator or the original'], note: 'A misread digit can turn a profit into a loss.',
      beats: [
        'Fourth, numbers. You can paste a small table, or share a photo of your sales book, and ask questions about it.',
        'Ask it to find patterns: which product sells best on which day, what changed from last month, or how to set up a formula in a spreadsheet.',
        'But you must check every total and every percentage, with a calculator or with the original figures. A photo can be misread, and a sum can be wrong.',
        'One misread digit can turn a profit into a loss. Use it for insight, and check the arithmetic yourself.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Let ChatGPT tutor you', items: [
        'Pick a topic you need to learn',
        'Ask for a simple explanation, then 5 quiz questions, one at a time',
        'Answer without looking. Review your misses tomorrow'],
      beats: [
        'Your turn. Pause the video.',
        'Pick a topic you need to learn, for school, for work, or for your business.',
        'Ask Chat G P T to explain it simply with one example from Uganda, then to quiz you with five questions, one at a time, and explain any mistakes.',
        'Answer honestly, without looking. Note the questions you missed, and come back to them tomorrow. Then take the second quiz, and I will see you in lesson five.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'cg5-l1', n: 5, mod: 'Lesson 5', title: 'Check before you trust', icon: '🔍', line: 'Spot mistakes, made-up facts and bias',
  summary: 'ChatGPT can be confidently wrong. It can invent facts, quotes, books, laws and links (hallucinations), misread numbers, be out of date, and repeat bias from the text it learned from. Use a simple habit before you rely on an answer: ask where it came from and open the source yourself; confirm important facts in two trusted places; recalculate numbers; and ask ChatGPT to check itself ("What in your answer might be wrong?"). The higher the stakes (health, money, law, grades, your reputation), the more carefully you check, and for health, legal or financial decisions you talk to a qualified person.',
  points: [
    'Hallucination: a confident answer that is made up. It can invent books, laws, quotes and links',
    'Other risks: misread numbers, out-of-date information, and bias from its training text',
    'Open the source yourself. A link that does not say what ChatGPT claims is a red flag',
    'Confirm important facts in two trusted places; recalculate numbers',
    'Ask it: "What in your answer might be wrong or uncertain?"',
    'Higher stakes, more checking. Health, legal and money decisions: ask a qualified person'
  ],
  tryIt: { title: 'Catch a mistake', steps: [
    'Ask ChatGPT for three facts with sources about a topic you know well.',
    'Open every source. Does it exist? Does it say what ChatGPT claimed?',
    'Ask: "What in your answer might be wrong?" Note anything you caught.'
  ] },
  glossary: [
    ['Source', 'Where a piece of information comes from', 'A government website, a textbook, a newspaper'],
    ['Verify', 'To check that something is true', 'Finding the same fact on two trusted sites'],
    ['Bias', 'An unfair leaning for or against a group, idea or option', 'Assuming every nurse is a woman'],
    ['High stakes', 'When a mistake would cause real harm', 'A medicine dose, a contract, a loan']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Check before you trust', sub: 'Spot mistakes, made-up facts and bias',
      beats: [
        'Welcome to lesson five. This lesson is what separates a careless user from a skilled one.',
        'By the end, you will know the main ways Chat G P T gets things wrong, and a simple habit to catch them before they cause harm.'
      ] },
    { type: 'big', eyebrow: 'A true kind of story', title: 'A lawyer cited six court cases. None of them existed.', emoji: '⚖️', lines: ['The AI invented them. The lawyer did not check. The judge did.'],
      beats: [
        'Here is a story that has happened, in different forms, in several countries. A lawyer used a chatbot to help write a court document. It listed six earlier court cases to support the argument, complete with names and dates.',
        'None of those cases existed. The A I had invented them, in a perfectly confident tone. The lawyer did not check. The judge did, and the lawyer was fined and embarrassed in public. The lesson is not that A I is useless. The lesson is: check what matters.'
      ] },
    { type: 'cards', eyebrow: 'How it goes wrong', title: 'Four things to watch for', cols: 2, cards: [
        ['🌀', 'Made-up facts', 'Books, laws, quotes, links that do not exist'],
        ['🔢', 'Wrong numbers', 'Misread figures and slipped sums'],
        ['📅', 'Out of date', 'Prices, rules and news change'],
        ['⚖️', 'Bias', 'Unfair assumptions learned from its training text']],
      beats: [
        'Here are four things to watch for.',
        'One: made-up facts. Books, laws, quotes, statistics and links that simply do not exist. We call these hallucinations.',
        'Two: wrong numbers. A misread figure, or a sum that slipped.',
        'Three: information that is out of date. Prices, rules, fees and news change, and its knowledge may be older than you think, even when it searches the web.',
        'Four: bias. It learned from human writing, and human writing contains unfair assumptions. For example, it might assume a doctor is a man and a nurse is a woman, or describe some places only through poverty. Notice it, and correct it.'
      ] },
    { type: 'list', eyebrow: 'The checking habit', title: 'Four quick checks', items: [
        ['Ask for the source, then open it', 'Does it exist? Does it say that?'],
        ['Confirm in two trusted places', 'Official sites, textbooks, known newspapers'],
        ['Recalculate the numbers', 'Use a calculator or the original'],
        ['Ask it to check itself', '"What in your answer might be wrong?"']],
      check: true,
      beats: [
        'So here is the checking habit. Four quick checks.',
        'One: ask for the source, and then open it yourself. Does the page exist? Does it actually say what Chat G P T claimed? If not, that is a red flag.',
        'Two: confirm important facts in two trusted places, such as an official government website, a textbook, or a well known newspaper.',
        'Three: recalculate the numbers, with a calculator or the original figures.',
        'Four: ask it to check itself. Say: what in your answer might be wrong, or uncertain? It will often point to its own weak spots.'
      ] },
    { type: 'big', eyebrow: 'How much to check', title: 'The higher the stakes, the more you check', lines: ['A birthday poem: read it once.', 'A price for a customer: check the figures.', 'Health, law or money decisions: ask a qualified person.'],
      beats: [
        'How much should you check? It depends on the stakes. That means: how much harm would a mistake cause?',
        'A birthday poem for your friend? Read it once, and enjoy it.',
        'A price list for a customer? Check every figure.',
        'A medicine, a contract, a loan or an exam? Use Chat G P T to understand and to prepare your questions, and then talk to a qualified person: a pharmacist, a lawyer, a bank officer or your teacher.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Catch a mistake', items: [
        'Ask for three facts with sources, on a topic you know well',
        'Open every source. Does it exist? Does it agree?',
        'Ask: "What in your answer might be wrong?"'],
      beats: [
        'Your turn. Pause the video.',
        'Ask Chat G P T for three facts, with sources, about a topic you know well, such as your town, your job, or your favourite sport.',
        'Open every source. Does it exist? Does it agree with what Chat G P T said?',
        'Then ask it: what in your answer might be wrong? If you caught a mistake, well done. That is the checking habit doing its job. In the last lesson, we protect your information, and make Chat G P T truly your own.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'cg6-l1', n: 6, mod: 'Lesson 6', title: 'Safe, honest and your own', icon: '🛡️', line: 'Privacy, honesty and your prompt library',
  summary: 'Keep private things private: never type passwords, PINs, ID or bank numbers, medical details or other people\'s personal information into ChatGPT; remove names and numbers from documents before you share them. Look at the data controls in Settings, use a temporary chat for sensitive topics, and manage what memory keeps about you. Use it honestly: at school, follow your school\'s rules and use AI as a coach, not a ghost writer; at work, follow your employer\'s policy and say when AI helped. Finally, make it your own: save the requests that work in a prompt library, use them every week, and keep a 30-day habit.',
  points: [
    'Never type: passwords, PINs, ID and bank numbers, medical details, other people\'s private information',
    'Remove names and numbers before you paste a document',
    'Check Settings: data controls, temporary chat, and what memory keeps about you',
    'School: follow the rules. Use AI as a coach, not a ghost writer. Say how you used it',
    'Work: follow your employer\'s policy, keep company secrets out, and say when AI helped',
    'Build a prompt library of requests that work, and practise for 30 days'
  ],
  tryIt: { title: 'Your prompt library', steps: [
    'Open the Notes app (or a notebook) and make a page called "My prompts".',
    'Write five requests you will reuse, each with role, task, context and format.',
    'Use one every day this week, and improve each one after you use it.'
  ] },
  glossary: [
    ['Personal data', 'Information that identifies a person', 'A name with a phone number or ID number'],
    ['Temporary chat', 'A chat that is not saved to your history or used for memory', 'For a sensitive question you do not want kept'],
    ['Memory', 'What ChatGPT can remember about you between chats', '"I run a bakery in Mukono"'],
    ['Prompt library', 'Your saved collection of requests that work well', 'A note with your five best prompts']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Safe, honest and your own', sub: 'Protect your information, use it with integrity, and build your toolkit',
      beats: [
        'Welcome to the final lesson. You can now ask well, use Chat G P T for real work, and check what it tells you.',
        'In this lesson, we protect your information, we use it honestly, and we make it truly your own, so the skill lasts long after this course.'
      ] },
    { type: 'cards', eyebrow: 'Never type these', title: 'Keep private things private', cols: 3, cards: [
        ['🔑', 'Passwords and PINs', 'Not even "just to check"'],
        ['🪪', 'ID and bank numbers', 'National ID, account, card'],
        ['🏥', 'Medical details', 'Yours or anyone else\'s'],
        ['👥', 'Other people\'s data', 'Names with phones, addresses'],
        ['🏢', 'Company secrets', 'Unreleased plans, client lists'],
        ['✂️', 'Remove before pasting', 'Replace names with "Customer A"']],
      beats: [
        'First, privacy. Here is a simple rule: if you would not write it on a public notice board, do not type it into a chatbot.',
        'Never type passwords or PINs. Not even to check them.',
        'Never type national I D numbers, bank account or card numbers.',
        'Keep medical details out, yours or anyone else\'s.',
        'Do not paste other people\'s private information, such as a customer\'s name together with their phone number or address.',
        'Keep company secrets out: unreleased plans, client lists, private figures.',
        'And when you do need help with a real document, remove the names and numbers first. Replace them with words like customer A, or the amount. It works just as well.'
      ] },
    { type: 'list', eyebrow: 'Your settings', title: 'Three settings worth a look', items: [
        ['Data controls', 'Choose whether your chats may be used to improve the models'],
        ['Temporary chat', 'For sensitive topics: not saved to your history'],
        ['Memory', 'See, edit or delete what it remembers about you']],
      beats: [
        'Next, take two minutes to look at your settings. Names change from time to time, but look for these three ideas.',
        'Data controls. Here you can choose whether your conversations may be used to improve the models.',
        'Temporary chat. Use it for sensitive topics. It is not saved to your history.',
        'And memory. Chat G P T can remember things about you between chats, such as your job or your business. That can be helpful. You can see what it remembers, edit it, or delete it at any time.'
      ] },
    { type: 'compare', eyebrow: 'Use it honestly', title: 'A coach, not a ghost writer', left: ['🎓', 'At school', 'Follow your school\'s rules. Plan, get feedback and learn with AI, then write it yourself. Say how you used it.'], right: ['💼', 'At work', 'Follow your employer\'s policy. Keep secrets out. Check everything, and say when AI helped.'], note: 'Your name on it means you stand behind every word.',
      beats: [
        'Now, honesty. The best way to think about it: Chat G P T should be your coach, not your ghost writer.',
        'At school, follow your school\'s rules, because they differ. A good default: use A I to plan, to explain, and to give feedback, then write the work yourself, and say how you used A I if you are asked. Handing in A I writing as your own is cheating, and it also robs you of the learning.',
        'At work, follow your employer\'s policy, keep company secrets out, check everything, and be open when A I helped. Most employers value people who use A I well, and honestly.',
        'Remember: when your name is on it, you stand behind every word.'
      ] },
    { type: 'list', eyebrow: 'Make it yours', title: 'Your prompt library and a 30-day habit', items: [
        ['Save what works', 'Keep your best requests in a note'],
        ['Reuse and improve', 'Change the details, keep the structure'],
        ['One real task a day', 'For 30 days'],
        ['Share with your team', 'Teach one person what you learned']],
      beats: [
        'Finally, make it yours. People who get the most from A I are not the cleverest. They are the most consistent.',
        'Save the requests that work in a note on your phone. That is your prompt library.',
        'Reuse them, change the details, and improve them each time.',
        'Use Chat G P T for one real task every day for thirty days. By the end of the month, it will feel natural.',
        'And teach one person what you learned. Teaching is one of the best ways to remember.'
      ] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment and earn your certificate', lines: ['20 questions · 80% to pass · 3 tries in 24 hours', 'Thank you for learning with us. Ask clearly. Check carefully. Stay in charge.'],
      beats: [
        'Here is how you finish. Make your prompt library, take the last short quiz, and then the final assessment. It has twenty questions, you need eighty percent, and you can try three times in twenty four hours, so there is no need to feel pressure. When you pass, your certificate is issued straight away, with a number anyone can verify.',
        'Thank you for learning with us. Ask clearly. Check carefully. And stay in charge. Then come back for our other free courses, including Meta A I, and Social Media Marketing for small business.'
      ] }
  ]
}
];

export const FINAL = [
  ['ChatGPT is best described as...', ['A search engine that only shows links', 'A chatbot that answers in plain language, made by OpenAI', 'A social media app', 'A calculator'], 1, 'It is a chatbot by OpenAI: you ask in plain words and it answers in plain words.'],
  ['How does ChatGPT produce its answers?', ['It copies them from one website', 'It predicts likely next words, using patterns learned from a huge amount of text', 'A team of people types them', 'It reads your mind'], 1, 'Pattern-based prediction makes it fluent, but not always correct.'],
  ['What is a "hallucination"?', ['A very creative poem', 'A confident answer that is made up or wrong', 'A slow internet connection', 'A long answer'], 1, 'It sounds real but is invented, such as a book or law that does not exist.'],
  ['Which of these jobs is ChatGPT generally good at?', ['Giving you a guaranteed correct medicine dose', 'Drafting a polite email for you to check', 'Telling you today\'s exact exchange rate without checking', 'Signing contracts for you'], 1, 'Drafting is a strength. You still check before you send.'],
  ['How can you tell you have the real ChatGPT app?', ['It has the most stars', 'The publisher in the official app store is OpenAI, or you use chatgpt.com', 'It was sent in a WhatsApp group', 'It asks for your mobile money PIN'], 1, 'Copycat apps exist. Check the publisher.'],
  ['Do you need a paid plan to learn and use the skills in this course?', ['Yes, always', 'No, the free plan is enough', 'Only on Sundays', 'Only for students'], 1, 'Every task in this course works on the free plan.'],
  ['Which list shows the four parts of a good request?', ['Role, task, context, format', 'Who, when, why, bye', 'Short, polite, fast, free', 'Title, body, footer, link'], 0, 'Role, task, context and format.'],
  ['In a request, what is "context"?', ['The font size', 'Facts and background ChatGPT cannot know unless you tell it', 'The colour of the app', 'The time of day'], 1, 'Prices, dates, who it is for, your situation.'],
  ['Which part of this request is the FORMAT? "Explain fractions to a P5 pupil in three short sentences with one example."', ['Explain fractions', 'to a P5 pupil', 'in three short sentences with one example', 'There is no format'], 2, 'Format is the shape: length, structure, examples.'],
  ['The answer is good but too formal for WhatsApp. What should you do?', ['Start a brand-new chat', 'Reply: "Make it friendlier and shorter, for WhatsApp."', 'Give up', 'Copy it anyway'], 1, 'A follow-up instruction reshapes the answer you already have.'],
  ['Why is it helpful to paste an example of what you want?', ['It makes ChatGPT slower', 'An example shows the style and shape more clearly than a description', 'It is required by law', 'It is not helpful'], 1, 'Examples are often the clearest instruction.'],
  ['You are not sure what details to give. What can you add to your request?', ['"Answer quickly."', '"Before you answer, ask me any questions you need, one at a time."', '"Do not ask anything."', '"Use big words."'], 1, 'Letting it interview you produces an answer that fits your situation.'],
  ['What is the best way to use a ChatGPT summary of a long report?', ['Forward it as the official report', 'Use it to prepare, and check key points and numbers in the original', 'Delete the original', 'Assume nothing was left out'], 1, 'Summaries can leave things out or slip. Check what matters in the original.'],
  ['You receive a letter in French. What is a sensible request?', ['"French."', '"Explain this letter in simple English: what does it ask me to do and by when? Then draft a polite reply."', '"Is this good?"', '"Make it longer."'], 1, 'Ask for the meaning, the actions and deadlines, then a reply.'],
  ['For an important translation (for example a legal letter), what should you do?', ['Trust the AI completely', 'Have a fluent person or professional check it', 'Translate it twice with AI and pick one', 'Ignore the letter'], 1, 'AI translation can miss meaning, especially in less common languages.'],
  ['What is voice mode useful for?', ['Recording other people secretly', 'Talking to ChatGPT out loud, for example to practise a language or an interview', 'Free phone calls', 'Charging your phone'], 1, 'Talk instead of typing, and hear the answer.'],
  ['Which is the best way to brainstorm with ChatGPT?', ['Ask for one perfect idea', 'Ask for many options in different styles, then judge your favourites with clear criteria', 'Let it choose without any details', 'Never brainstorm with AI'], 1, 'Go wide, then narrow with criteria. You choose.'],
  ['Which question helps most when using ChatGPT for a decision?', ['"Decide for me."', '"What information would change your answer?"', '"Are you sure?" with no details', '"Say yes."'], 1, 'It reveals hidden assumptions and what to find out.'],
  ['According to learning research, which study method helps you remember best?', ['Re-reading notes many times', 'Being quizzed and recalling answers from memory', 'Highlighting every line', 'Copying the textbook'], 1, 'Retrieval practice is one of the best-supported findings in learning science.'],
  ['ChatGPT totals a photo of your sales book. What do you do before using the total?', ['Nothing, AI is good at maths', 'Check it with a calculator or the original figures', 'Round it up', 'Ask a customer'], 1, 'Photos can be misread and sums can slip.'],
  ['ChatGPT gives a link as its source. What is the right next step?', ['Trust it, links are always correct', 'Open it and confirm it exists and says what was claimed', 'Share it immediately', 'Ignore all sources'], 1, 'Invented or mismatched sources are a known problem.'],
  ['Which is an example of bias in an AI answer?', ['A spelling mistake', 'Assuming all doctors are men', 'A long answer', 'Using bullet points'], 1, 'Bias is an unfair assumption about a group.'],
  ['When should you check an answer most carefully?', ['When the answer is short', 'When a mistake could cause real harm, such as health, money or law', 'Only on weekends', 'Never'], 1, 'Higher stakes, more checking, and ask a qualified person.'],
  ['What is a good question to ask ChatGPT about its own answer?', ['"Why are you so slow?"', '"What in your answer might be wrong or uncertain?"', '"Can you be longer?"', '"Are you a robot?"'], 1, 'It often points to its own weak spots.'],
  ['Which of these is safe to type into ChatGPT?', ['Your mobile money PIN', 'Your national ID number', 'A public notice you want to make clearer', 'A customer\'s name and phone number'], 2, 'Public information is fine. Private details stay out.'],
  ['You need help with a real customer complaint letter. What should you do first?', ['Paste it with all names and numbers', 'Remove names and contact details, replacing them with "Customer A"', 'Post it online', 'Ignore the customer'], 1, 'Remove personal data first. The help is just as good.'],
  ['What is a temporary chat for?', ['Chats that are not saved to your history, for sensitive topics', 'Chats that cost money', 'Talking to other users', 'Faster typing'], 0, 'Use it when you do not want a conversation kept.'],
  ['What is the honest way to use ChatGPT for a school essay?', ['Submit its essay as your own', 'Use it to plan, explain and give feedback, write it yourself, and follow your school\'s rules', 'Ask it to change a friend\'s essay', 'Never mention it, even if asked'], 1, 'A coach, not a ghost writer.'],
  ['At work, which is good practice?', ['Paste client lists to save time', 'Follow your employer\'s AI policy, keep secrets out, check everything and be open when AI helped', 'Let AI send emails without reading them', 'Hide that you used AI if asked'], 1, 'Policy, privacy, checking and openness.'],
  ['What is a prompt library?', ['A shop that sells prompts', 'Your saved collection of requests that work well, ready to reuse', 'A list of passwords', 'A type of virus'], 1, 'Saving what works makes you faster every week.'],
  ['Who is responsible for a message you send after ChatGPT drafted it?', ['ChatGPT', 'OpenAI', 'You', 'Your phone company'], 2, 'AI drafts. You decide, and you are responsible.'],
  ['What is the best habit for getting good at ChatGPT?', ['Use it once and stop', 'Use it for one real task every day, save what works, and keep checking', 'Only read about it', 'Use it only for jokes'], 1, 'Consistent practice on real tasks builds the skill.']
];
