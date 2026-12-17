// Learn English, French or Swahili with AI. Short course 26 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: "learn-languages-with-ai", prefix: "lg", cert: "LANG", file: "languagesCourse", transcriptsName: "LANGUAGES_TRANSCRIPTS",
  title: "Learn English, French or Swahili with AI",
  short: "Learn a Language with AI",
  tagline: "Turn any chatbot into a patient language tutor: set your level and goal, practise real conversations by voice, fix your writing and learn why, build vocabulary, and follow a four-week routine. Free, with a certificate.",
  hours: "2 hours", level: "Beginner",
  heroTitle: "A patient language tutor, any time of day.",
  spokenToWritten: [["Chat G P T", "ChatGPT"]],
  outcomes: [
    "Set your level and a clear goal for learning a language",
    "Turn an AI chatbot into a patient tutor with one good prompt",
    "Practise real conversations by voice and text, without fear",
    "Get your writing corrected and understand why",
    "Build vocabulary and listening with simple daily habits",
    "Follow a four-week routine and check progress honestly"
  ],
  audience: ["Learners improving English for school or work", "People learning Swahili for East African work and travel", "Traders and workers learning French for Congo, Rwanda or Burundi", "Anyone who wants to speak a new language with confidence"],
  faq: [
    { q: "Which languages can I learn this way?", a: "The course uses English, French and Swahili as examples, but the same method works for most languages that chatbots know well." },
    { q: "Can AI replace a teacher or real conversation?", a: "No. AI is a patient practice partner. Real people, classes and good books are still important, and AI can make mistakes, especially with local expressions." },
    { q: "Do I need a lot of data?", a: "No. Short text chats use little data. Voice practice uses more, so use Wi-Fi when you can." },
    { q: "How long does it take?", a: "About two hours for the course, then fifteen minutes a day of practice with the routine you build." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Your tutor", blurb: "Set your level and goal, then turn a chatbot into a patient tutor.", lessons: [1, 2], quiz: [
    ["Why set a clear goal for learning a language?", ["It tells you what to practise first", "It is not useful", "To impress friends", "To avoid practice"], 0, "A goal guides your practice."],
    ["A beginner who knows a few greetings is roughly level:", ["A1", "C2", "Native", "Expert"], 0, "A1 is the starting level."],
    ["How much daily practice is a realistic start?", ["About 15 minutes every day", "Five hours once a month", "Only before travel", "None"], 0, "Little and often wins."],
    ["What should a good tutor prompt include?", ["The language, your level, your goal, and how to correct you", "Only “hello”", "Your passwords", "Nothing"], 0, "Tell the tutor about you."],
    ["Why ask the AI to explain in a language you know well?", ["So you understand the rules and corrections", "To avoid learning", "It is required", "To use more data"], 0, "Understanding speeds learning."],
    ["The AI starts using words that are too hard. What do you say?", ["“Please use simpler words, I am a beginner”", "Nothing", "Close the app forever", "Switch to another subject"], 0, "Adjust your tutor."]
  ] },
  { title: "Speak and write", blurb: "Practise conversations by voice, and get your writing corrected with reasons.", lessons: [3, 4], quiz: [
    ["What is a role play?", ["Practising a real situation, like buying at the market", "A football match", "A film", "A test with marks"], 0, "Rehearse real life."],
    ["What should you do about mistakes when speaking?", ["Accept them; they are part of learning", "Stop speaking", "Only speak when perfect", "Hide them"], 0, "Mistakes show what to practise."],
    ["Which prompt gives the most useful writing correction?", ["“Correct my text, list each mistake and explain why”", "“Make it perfect”", "“Write it for me”", "“Translate everything”"], 0, "Learn why, not only what."],
    ["What is an error notebook?", ["A list of your common mistakes and the correct forms", "A diary", "A shopping list", "A phone book"], 0, "Review it weekly."],
    ["Why practise with voice mode?", ["It trains listening and speaking together", "It uses no data", "It is silent", "It writes essays"], 0, "Speaking needs speaking practice."],
    ["After the AI corrects your sentence, what helps you remember?", ["Write the correct sentence again and use it in a new one", "Forget it", "Copy without reading", "Delete the chat"], 0, "Use it to keep it."]
  ] },
  { title: "Grow and keep going", blurb: "Vocabulary, listening and pronunciation, and a four-week routine.", lessons: [5, 6], quiz: [
    ["What is spaced repetition?", ["Reviewing words again after growing gaps of time", "Learning 500 words in one night", "Never reviewing", "Only reading"], 0, "Review just before you forget."],
    ["Which words should you learn first?", ["Words you need for your goal and daily life", "The longest words", "Rare poetry words", "Random words"], 0, "Useful words first."],
    ["How can you improve pronunciation?", ["Listen, repeat aloud, and record yourself", "Only read silently", "Avoid speaking", "Speak very fast"], 0, "Hear and compare."],
    ["AI gives you a Swahili expression that local speakers say sounds strange. What do you do?", ["Trust the local speakers and learn their version", "Trust the AI", "Stop learning", "Argue"], 0, "AI can be wrong; people are the standard."],
    ["How do you check progress after four weeks?", ["Record a one-minute talk and compare with week one", "Count the apps you have", "Guess", "Ask nobody"], 0, "Recordings show real progress."],
    ["Why practise with real people too?", ["Real conversation is the goal, and people correct what AI misses", "They are not needed", "To waste time", "AI forbids it"], 0, "Use AI to prepare for people."]
  ] }
];

export const LESSONS = [
{
  id: "lg0-l1", n: 0, mod: "Welcome", title: "Welcome to Learn a Language with AI", icon: "👋", line: "A patient tutor, any time of day",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Learn a Language with AI", sub: "English, French or Swahili, with a patient tutor", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. Karibu. Bienvenue. I am happy you are here.", "This is Learn English, French or Swahili with A I, a free course from Welile School of A I. In about two hours, you will learn to turn any chatbot on your phone into a patient language tutor, one that never gets tired, never laughs at your mistakes, and is ready at six in the morning or at midnight. We will use English, French and Swahili as examples, but the same method works for many languages."] },
    { type: "big", eyebrow: "Why it matters", title: "A new language opens new doors.", emoji: "🌍", lines: ["Better jobs, new customers, travel, and new friends across East Africa and beyond."],
      beats: ["A new language opens new doors. Better English can help with school, interviews and office work. Swahili connects you to over a hundred million speakers across East Africa, for business, travel and the East African Community. French opens trade with Congo, Rwanda, Burundi and much of Africa.", "In the past, practising a language meant finding a teacher, paying for classes, or being brave enough to practise with strangers. Now, you can practise speaking every day, privately, until you are ready for real conversations. That changes everything."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [
        ["Your level and goal", "Know where you are going"], ["Your AI tutor", "One prompt that sets it up"], ["Conversation practice", "Speak without fear"], ["Fix your writing", "And learn why"], ["Words and listening", "Vocabulary and pronunciation"], ["A four-week routine", "And checking real progress"]],
      beats: ["Here is our journey.", "First, your level and your goal.", "Then, setting up your A I tutor with one good prompt.", "Then, conversation practice by voice, without fear.", "Then, fixing your writing, and understanding why.", "Then, building vocabulary, listening and pronunciation.", "And finally, a four week routine, and how to check that you are really improving."] },
    { type: "big", eyebrow: "Our one rule", title: "Practise a little <span class=\"violet\">every day.</span>", lines: ["Fifteen minutes daily beats three hours once a week. And real people are the final teachers."],
      beats: ["Before we begin, our one rule. Practise a little, every day. Fifteen minutes daily beats three hours once a week, because language is a habit, not an event. And remember, A I helps you prepare, but real people are the final teachers. A I can make mistakes, especially with local expressions. Keep a chatbot open, and let us begin."] }
  ]
},
{
  id: "lg1-l1", n: 1, mod: "Lesson 1", title: "Your level and goal", icon: "🎯", line: "Know where you are going",
  summary: "Language levels are often described from A1 (beginner) and A2 (elementary) through B1 and B2 (independent) to C1 and C2 (advanced). Estimate your level honestly, or ask AI to test you with a short conversation and a few questions. Then set one clear, practical goal with a time frame, such as “introduce myself and my business in Swahili in four weeks” or “answer job interview questions in English”. List the situations you need and the words that go with them. Commit to about fifteen minutes a day, at the same time.",
  points: ["Levels: A1, A2, B1, B2, C1, C2", "Estimate honestly, or ask AI to test you", "One clear goal with a time frame", "List the situations you need", "15 minutes a day, same time"],
  tryIt: { title: "Your level and goal", steps: ["Ask AI: “Test my level in Swahili with five short questions, then tell me my level.”", "Write one goal for the next four weeks.", "List three situations where you need the language."] },
  glossary: [["Level", "How well you can use a language", "A2: simple everyday talk"], ["Goal", "What you want to be able to do, by when", "Introduce my business in 4 weeks"], ["Situation", "A real moment when you use the language", "Buying at the market"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Your level and goal", sub: "Know where you are going",
      beats: ["Welcome to lesson one. Before any journey, you need two things: where you are now, and where you want to go. Learning a language is the same. When you know both, every practice session has a direction, and you can feel yourself moving forward."] },
    { type: "flow", eyebrow: "Language levels", title: "From beginner to advanced", steps: [["🌱", "A1 · A2", "Beginner: greetings, simple needs"], ["🌿", "B1 · B2", "Independent: daily life and work"], ["🌳", "C1 · C2", "Advanced: almost anything"]],
      beats: ["Teachers often describe language levels with letters and numbers.", "A one and A two are beginner levels. You can greet people, introduce yourself, and say simple needs, like how much is this, or where is the bus park.", "B one and B two are independent levels. You can handle daily life and many work situations, tell a story, and explain your opinion.", "C one and C two are advanced. You can understand almost anything and express yourself fluently. Most learners do not need to reach C two. You need the level that serves your goal."] },
    { type: "big", eyebrow: "Find your level", title: "“Test my level in Swahili. Ask me five short questions, one at a time, then tell me my level and what to work on.”", lines: ["Honest answers, no help from other apps."],
      beats: ["If you are not sure of your level, ask A I to test you. Try: test my level in Swahili. Ask me five short questions, one at a time, then tell me my level, and what to work on first.", "Answer honestly, without looking up words. The result is only an estimate, but it gives you a starting point. You can repeat this test at the end of the four weeks, and see how far you have come."] },
    { type: "compare", eyebrow: "Your goal", title: "Vague, or clear", left: ["😶", "Vague", "“I want to know French.”"], right: ["🎯", "Clear", "“In four weeks, I can greet customers, give prices and agree on delivery in French.”"],
      beats: ["Now, your goal.", "I want to know French is a wish, not a goal. It never ends, so you never feel progress.", "A clear goal says what you will be able to do, and by when. In four weeks, I can greet customers, give prices and agree on delivery in French. Or, in four weeks, I can answer five common interview questions in English with confidence. Then list the situations you need: the market, a phone call, an interview, a meeting. These tell your tutor exactly what to practise."] },
    { type: "try", eyebrow: "Your task", title: "Your level and goal", items: ["Ask AI to test your level", "Write one four-week goal", "List three situations you need"],
      beats: ["Your task. Pause the video.", "Ask A I to test your level, in the language you want to learn.", "Write one clear goal for the next four weeks.", "And list three situations where you need the language. Choose a time of day for your fifteen minutes, and write that down too. Morning before work, at lunch, or in the evening before sleep. The best time is the one you can keep every day."] }
  ]
},
{
  id: "lg2-l1", n: 2, mod: "Lesson 2", title: "Your AI tutor", icon: "🧑‍🏫", line: "One prompt that sets it up",
  summary: "A good tutor prompt tells the AI: the language you are learning, your level, your goal and situations, the language to explain in, and how to correct you (for example, gently after each answer, with a short reason). Ask it to use short sentences at your level, to ask you questions instead of giving long lectures, and to end each session with five new words. Save your prompt and reuse it every day. If the tutor is too hard, too easy or too fast, say so and it will adjust.",
  points: ["Say the language, level, goal and situations", "Choose the language for explanations", "Ask for gentle corrections with short reasons", "Short sentences, questions, not lectures", "End with five new words", "Save and reuse your prompt"],
  tryIt: { title: "Set up your tutor", steps: ["Write your tutor prompt using the five parts.", "Have a five-minute chat with your new tutor.", "Save the prompt in your notes to reuse tomorrow."] },
  glossary: [["Tutor prompt", "Instructions that set up the AI as your teacher", "“You are my patient Swahili tutor...”"], ["Correction", "Showing the right form of a mistake", "“Nimeenda, not Nimeenda kwa”"], ["Native language", "The first language you learnt", "Luganda, Lusoga, Acholi"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Your AI tutor", sub: "One prompt that sets it up",
      beats: ["Welcome to lesson two. A chatbot is not a language tutor until you tell it to be one. Today you write one prompt that turns it into a patient, personal teacher. You will reuse this prompt every day. Think of it as hiring a private teacher, and giving them a clear brief on the first day."] },
    { type: "list", eyebrow: "Five parts", title: "A strong tutor prompt", items: [["The language and your level", "“I am learning Swahili, level A2”"], ["Your goal and situations", "“To talk with customers at my shop”"], ["The language for explanations", "“Explain in English”"], ["How to correct you", "“Gently, after each answer, with a short reason”"], ["The style", "“Short sentences, ask me questions, end with 5 new words”"]],
      beats: ["A strong tutor prompt has five parts.", "The language and your level. I am learning Swahili, and I am about level A two.", "Your goal and situations. My goal is to talk with customers at my shop.", "The language for explanations. Explain grammar in English, or in a language you understand well. If you are learning English, you can ask for explanations in Luganda or Swahili. Check that the explanations make sense.", "How to correct you. Correct me gently, after each answer, with a short reason.", "And the style. Use short sentences at my level, ask me questions instead of giving long lectures, and end each session with five new words."] },
    { type: "big", eyebrow: "Copy and adapt", title: "“You are my patient Swahili tutor. I am A2. I want to talk with customers at my shop. Explain in English. Ask me one question at a time, correct me gently with a short reason, and end with five new words.”", lines: ["Save it. Reuse it every day."],
      beats: ["Here it is, all together. You are my patient Swahili tutor. I am level A two. I want to talk with customers at my shop. Explain in English. Ask me one question at a time, correct me gently with a short reason, and end with five new words.", "Copy it, change the language and the goal to yours, and save it in your phone notes. Every day, paste it into a new chat, and your tutor is ready."] },
    { type: "cards", eyebrow: "Adjust your tutor", title: "Tell it what you need", cols: 3, cards: [["🐢", "“Slower, please”", "Shorter sentences"], ["🧗", "“Make it harder”", "When it is too easy"], ["🗣️", "“Only speak Swahili now”", "When you are ready"]],
      beats: ["Your tutor adjusts when you tell it what you need.", "If it is too fast or too hard, say, slower please, use shorter sentences and simpler words.", "If it is too easy, say, make it harder. You learn most when the practice is a little difficult, but not impossible.", "And when you feel ready, say, now only speak Swahili with me, unless I ask for help in English. This is a big step, and it brings fast progress."] },
    { type: "try", eyebrow: "Your task", title: "Set up your tutor", items: ["Write your five-part prompt", "Chat for five minutes", "Save the prompt"],
      beats: ["Your task. Pause the video.", "Write your tutor prompt, using the five parts.", "Have a five minute chat with your new tutor. Do not worry about mistakes.", "And save the prompt in your notes, ready for tomorrow. You now have a personal tutor in your pocket. Notice how it feels to make mistakes with no one watching. That freedom is one of the biggest gifts of practising with A I."] }
  ]
},
{
  id: "lg3-l1", n: 3, mod: "Lesson 3", title: "Conversation practice", icon: "🗣️", line: "Speak without fear",
  summary: "Speaking needs speaking practice. Use your chatbot's voice mode, or type if you prefer at first. Ask for role plays of real situations from your goal: buying at the market, a phone call with a customer, a job interview, asking directions. Ask the AI to play the other person, keep its lines short, and give feedback at the end. Repeat the same role play on different days until it feels easy, then change the details. Mistakes are normal and useful. Speak aloud even when typing, and try to answer in full sentences.",
  points: ["Use voice mode to speak and listen", "Role-play real situations from your goal", "AI plays the other person, short lines", "Feedback at the end", "Repeat until easy, then change details", "Mistakes are part of learning"],
  tryIt: { title: "Your first role play", steps: ["Choose a situation from your goal.", "Ask AI to role-play it with you by voice for five minutes.", "Ask for three things you did well and three to improve."] },
  glossary: [["Voice mode", "Talking to the chatbot by speaking instead of typing", "The microphone or headphone button"], ["Role play", "Practising a real situation by acting it out", "A market conversation"], ["Fluency", "Speaking smoothly without long stops", "Talking for a minute without stopping"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Conversation practice", sub: "Speak without fear",
      beats: ["Welcome to lesson three. Many people study a language for years and still freeze when someone speaks to them. Why? Because they read and wrote, but never practised speaking. Today, we speak. Out loud, every day, even if only for five minutes. Your mouth needs practice, just like your mind."] },
    { type: "big", eyebrow: "Voice mode", title: "Tap the microphone or headphone button, and talk.", emoji: "🎙️", lines: ["Speaking and listening, together. No one else hears you."],
      beats: ["Most chatbots now have a voice mode. Look for a microphone, or a headphones button. Tap it, and you can speak, and the A I speaks back.", "This trains speaking and listening together, which is exactly what a real conversation needs. And no one else hears your mistakes. Voice mode uses more data than typing, so use Wi Fi when you can. If voice is not possible, type, but say every sentence aloud as you type it."] },
    { type: "cards", eyebrow: "Role plays", title: "Practise real situations", cols: 4, cards: [["🛒", "The market", "Prices and bargaining"], ["📞", "A phone call", "With a customer"], ["💼", "An interview", "About your experience"], ["🗺️", "Directions", "In a new town"]],
      beats: ["The best practice is a role play, where you act out a real situation from your goal.", "The market. Asking prices, bargaining politely, and paying.", "A phone call with a customer, who asks about delivery.", "A job interview, where you describe your experience.", "Or asking directions in a new town. Choose situations you will really meet. When the real moment comes, it will feel familiar."] },
    { type: "big", eyebrow: "Try this", title: "“Let us role-play. You are a customer at my shop in Kampala, speaking French. Keep your lines short. After ten exchanges, give me feedback.”", lines: ["You lead the role play. It plays the other person."],
      beats: ["Try this: let us role play. You are a customer at my shop in Kampala, speaking French. Keep your lines short and at my level. After ten exchanges, stop and give me feedback: three things I did well, and three to improve.", "Then repeat the same role play on another day. The second time is easier. The third time, change the details: a different product, an angry customer, a bigger order. That is how fluency grows."] },
    { type: "compare", eyebrow: "Mistakes", title: "Fear them, or use them", left: ["😰", "Fear them", "Stay silent until perfect. Never improve."], right: ["🌱", "Use them", "Every mistake shows exactly what to practise next."],
      beats: ["Finally, mistakes.", "If you fear mistakes, you stay silent until your sentences are perfect. And they never become perfect, because you never practise.", "If you use mistakes, every one shows you exactly what to practise next. Even native speakers make mistakes. Your goal is to be understood, kindly and clearly, not to be perfect."] },
    { type: "try", eyebrow: "Your task", title: "Your first role play", items: ["Choose a situation from your goal", "Role-play it by voice for five minutes", "Ask for feedback"],
      beats: ["Your task. Pause the video.", "Choose a situation from your goal.", "Ask A I to role play it with you, by voice if you can, for five minutes.", "Then ask for three things you did well, and three to improve. Write the three improvements in your notebook. Tomorrow, repeat the same role play and try to fix at least one of them."] }
  ]
},
{
  id: "lg4-l1", n: 4, mod: "Lesson 4", title: "Fix your writing", icon: "✏️", line: "Correct it, and learn why",
  summary: "Write short texts in the language you are learning: a message, a short email, a paragraph about your day. Ask the AI to correct your text, list each mistake with the correct form and a short reason, and give a corrected version. Do not ask it to rewrite everything in a different style, or you will not see your own mistakes. Keep an error notebook of your common mistakes and review it weekly. Rewrite the corrected sentences by hand, then use the same pattern in new sentences of your own.",
  points: ["Write short, real texts", "Ask for each mistake, the correct form and why", "Avoid full rewrites in a new style", "Keep an error notebook", "Rewrite corrected sentences by hand", "Use the pattern in new sentences"],
  tryIt: { title: "Correct and learn", steps: ["Write five sentences about your day in your new language.", "Ask AI to list each mistake, the correct form and why.", "Add your top two mistakes to an error notebook."] },
  glossary: [["Grammar", "The rules for how words go together", "Verb tenses"], ["Error notebook", "A list of your repeated mistakes and their correct forms", "“I am agree” → “I agree”"], ["Pattern", "A sentence shape you can reuse", "“I would like to…”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Fix your writing", sub: "Correct it, and learn why",
      beats: ["Welcome to lesson four. Writing helps you slow down and notice how a language works. And with A I, you can get your writing corrected in seconds, with an explanation, like having a teacher mark your work every day. Writing also prepares you for speaking, because the sentences you write today become the sentences you say tomorrow."] },
    { type: "big", eyebrow: "Write short and real", title: "A message to a customer. A short email. Five sentences about your day.", lines: ["Real texts you will actually need."],
      beats: ["Start by writing short, real texts. A message to a customer. A short email to a colleague. Five sentences about your day.", "Short is good. It is easier to see your mistakes, and easier to learn from them. And real is good, because you will actually need these texts in life."] },
    { type: "compare", eyebrow: "Ask the right way", title: "Rewrite it, or correct it", left: ["🪄", "“Make it perfect.”", "A beautiful new text. You cannot see your own mistakes."], right: ["🔍", "“Correct it and explain.”", "Each mistake, the correct form, and a short reason why."],
      beats: ["Now, how you ask matters a lot.", "If you say, make it perfect, the A I often rewrites everything in a new, beautiful style. It looks wonderful, but you cannot see your own mistakes, so you learn very little.", "Instead, ask: correct my text. List each mistake, the correct form, and a short reason why. Then show the corrected version, keeping my words where they were correct. Now you see exactly what to fix, and why."] },
    { type: "list", eyebrow: "Make it stick", title: "Three habits", items: [["Error notebook", "Your repeated mistakes and their fixes"], ["Rewrite by hand", "The corrected sentences"], ["Use the pattern again", "In a new sentence of your own"]],
      beats: ["Three habits make corrections stick.", "Keep an error notebook. When the same mistake appears twice, write it down with the correct form. Review the notebook once a week. Many learners repeat the same five mistakes for years, until they write them down.", "Rewrite the corrected sentences by hand. Writing by hand helps memory.", "And use the same pattern in a new sentence of your own. If you learnt, I would like to order, then write, I would like to visit, and I would like to pay. Ask your tutor to check them."] },
    { type: "try", eyebrow: "Your task", title: "Correct and learn", items: ["Write five sentences about your day", "Ask for mistakes, fixes and reasons", "Start your error notebook"],
      beats: ["Your task. Pause the video.", "Write five sentences about your day, in the language you are learning.", "Ask A I to list each mistake, the correct form, and why.", "And add your top two mistakes to a new error notebook. Tomorrow, try to write five new sentences without those mistakes. Small daily wins like this build real confidence."] }
  ]
},
{
  id: "lg5-l1", n: 5, mod: "Lesson 5", title: "Words and listening", icon: "🎧", line: "Vocabulary, listening and pronunciation",
  summary: "Learn the words you need for your goal first, about five to ten new words a day, in short phrases rather than alone. Use spaced repetition: review new words after one day, three days, a week and a month, with flashcards on paper or in a free app. Ask AI for example sentences and short quizzes on your words. For listening, use radio, songs, videos and podcasts at your level, and ask AI to make simple listening stories. For pronunciation, listen, repeat aloud, record yourself and compare. Check unusual expressions with real speakers.",
  points: ["Useful words first, 5–10 a day", "Learn words in phrases", "Spaced repetition: 1 day, 3 days, a week, a month", "AI makes example sentences and quizzes", "Listen to radio, songs, videos at your level", "Repeat aloud, record, compare"],
  tryIt: { title: "Ten useful words", steps: ["Ask AI for ten words and phrases for one situation from your goal.", "Make flashcards and review them tomorrow.", "Record yourself saying the phrases and listen back."] },
  glossary: [["Vocabulary", "The words you know in a language", "500 words"], ["Spaced repetition", "Reviewing at growing intervals so you remember", "Day 1, 3, 7, 30"], ["Pronunciation", "How words sound when spoken", "Stress and vowels"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Words and listening", sub: "Vocabulary, listening and pronunciation",
      beats: ["Welcome to lesson five. Grammar helps you build sentences. But without words, there is nothing to build with. Today, we grow your vocabulary, sharpen your listening, and improve how you sound. These three skills grow together, a little every day."] },
    { type: "big", eyebrow: "Which words?", title: "“Give me the 10 most useful Swahili phrases for selling clothes at a market, with English meanings.”", lines: ["Useful words first, in phrases, 5 to 10 a day."],
      beats: ["Learn the words you need for your goal first. Ask A I: give me the ten most useful Swahili phrases for selling clothes at a market, with English meanings.", "Notice the word phrases. Words are easier to remember and use inside phrases, such as, how much is it, or, we deliver tomorrow. Five to ten new phrases a day is plenty. More than that, and most of them disappear by next week."] },
    { type: "flow", eyebrow: "Spaced repetition", title: "Review just before you forget", steps: [["1️⃣", "DAY 1", "Learn"], ["3️⃣", "DAY 3", "Review"], ["7️⃣", "DAY 7", "Review"], ["📅", "DAY 30", "Review"]],
      beats: ["Here is the secret of remembering: spaced repetition. We forget new words quickly, unless we review them at the right time.", "Learn them on day one.", "Review on day three.", "Review again after a week.", "And after a month. Each time, the memory gets stronger. Make simple flashcards on paper, with the word on one side and a sentence on the other. Or use a free flashcard app. Ask your tutor, quiz me on these ten phrases, and it will test you."] },
    { type: "cards", eyebrow: "Listening and sound", title: "Train your ears and mouth", cols: 3, cards: [["📻", "Listen daily", "Radio, songs, videos at your level"], ["🔁", "Repeat aloud", "Copy the rhythm"], ["🎙️", "Record yourself", "Listen back and compare"]],
      beats: ["Now train your ears and your mouth.", "Listen daily. Radio in Swahili, songs in French, English news or videos at your level. You can also ask A I to write a short, simple story at your level, and read it aloud to you in voice mode.", "Repeat aloud. Copy the rhythm and the music of the sentences, not only the words. This is called shadowing.", "And record yourself with your phone's voice recorder. Listen back, and compare with the original. It feels strange at first, but it is one of the fastest ways to improve. And when a local expression from A I sounds unusual, check it with a real speaker. They are the true standard."] },
    { type: "try", eyebrow: "Your task", title: "Ten useful words", items: ["Ask for ten phrases for one situation", "Make flashcards, review tomorrow", "Record yourself and listen back"],
      beats: ["Your task. Pause the video.", "Ask A I for ten words and phrases for one situation from your goal.", "Make flashcards, and review them tomorrow.", "Then record yourself saying the phrases, and listen back. Mark the ones to practise again. In a week, you will be surprised how many of these phrases come to you without thinking."] }
  ]
},
{
  id: "lg6-l1", n: 6, mod: "Lesson 6", title: "A four-week routine", icon: "🗓️", line: "Keep going, and check real progress",
  summary: "Ask AI to build a four-week plan for your goal, with about fifteen minutes a day: a mix of conversation, writing, vocabulary review and listening, and a role play of your main situation every week. Record a one-minute talk in week one and again in week four, and ask AI for feedback on both. Practise with real people as soon as you can: friends, colleagues, customers or a language group. Remember AI can be wrong, especially with local expressions and slang. Celebrate progress and set a new goal.",
  points: ["Four-week plan, 15 minutes a day", "Mix speaking, writing, words and listening", "Weekly role play of your main situation", "Record a one-minute talk in week 1 and week 4", "Practise with real people", "Celebrate, then set the next goal"],
  tryIt: { title: "Your four-week plan", steps: ["Ask AI for a four-week, 15-minutes-a-day plan for your goal.", "Record a one-minute talk about yourself today.", "Put your daily practice time in your phone calendar."] },
  glossary: [["Routine", "Something done at the same time each day", "7 a.m. practice"], ["Progress", "Getting better over time", "Speaking longer without stopping"], ["Language partner", "A person you practise with", "A colleague who speaks French"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "A four-week routine", sub: "Keep going, and check real progress",
      beats: ["Welcome to the final lesson. You now have a tutor, a method for speaking, writing, words and listening. What turns these tools into real progress is a routine. Today we build yours. A routine means you do not have to decide every day whether to practise. You just do it, like brushing your teeth."] },
    { type: "big", eyebrow: "Ask for a plan", title: "“Build me a four-week plan, 15 minutes a day, to reach this goal. Mix conversation, writing, vocabulary review and listening. Include a weekly role play.”", lines: ["Then fit it to your real day."],
      beats: ["Ask A I to build a plan. For example: build me a four week plan, fifteen minutes a day, to reach this goal: greet customers, give prices and agree on delivery in French. Mix conversation, writing, vocabulary review and listening. Include a role play of my main situation every week.", "Then fit it to your real day. Maybe Monday is speaking, Tuesday is writing, and Sunday is a longer role play. Put your daily practice time in your phone calendar, with a reminder."] },
    { type: "compare", eyebrow: "Check progress", title: "Week one, and week four", left: ["🎙️", "Week 1", "Record a one-minute talk about yourself. Ask AI for feedback."], right: ["🏆", "Week 4", "Record the same talk again. Listen to both. Hear the difference."],
      beats: ["How do you know you are really improving? Record yourself.", "In week one, record a one minute talk about yourself and your work. Ask A I to transcribe it, and give feedback. Keep the recording.", "In week four, record the same talk again. Listen to both. Most learners are surprised. They hear more words, fewer pauses, and more confidence. That is your real progress, and nobody can take it away from you."] },
    { type: "list", eyebrow: "Beyond AI", title: "Real people, real practice", items: [["Friends and colleagues", "Who speak the language"], ["Customers and neighbours", "Brave, short conversations"], ["Language groups", "Clubs, church, online groups"], ["Check AI with people", "Especially local expressions"]],
      beats: ["Finally, go beyond A I, as soon as you can.", "Practise with friends and colleagues who speak the language. Ask them to correct you.", "Have brave, short conversations with customers and neighbours. A greeting and two sentences is a great start.", "Join a language group, at a club, a church, or online.", "And check A I with people, especially local expressions and slang. A I learnt from the internet, not from the streets of Mombasa or Kinshasa. People will teach you what it misses."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass", "Then fifteen minutes, every day."],
      beats: ["You have learnt to set a level and a goal, build a tutor, practise conversations, fix your writing, grow your vocabulary, and build a routine. Take the last short quiz, then the final assessment, twenty questions with eighty percent to pass.", "Then, fifteen minutes, every day. Hongera. Félicitations. Congratulations."] },
    { type: "try", eyebrow: "Your task", title: "Your four-week plan", items: ["Ask AI for a four-week plan", "Record your one-minute talk today", "Put practice time in your calendar"],
      beats: ["Your last task. Pause the video.", "Ask A I for a four week, fifteen minutes a day plan for your goal.", "Record a one minute talk about yourself, today, and keep it safe.", "And put your daily practice time in your phone calendar. In four weeks, record again, and enjoy the difference. Then set your next goal, and keep going. Every language you learn makes your world a little bigger."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
