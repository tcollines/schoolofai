// Study Smarter with AI: Learn, Revise and Pass Exams. Combines short courses 22 and 23 of the 50-course list
// (study smarter with AI, exam revision with AI). Build: see docs/short-courses/README.md.

export const META = {
  slug: 'study-smarter-with-ai', prefix: 'st', cert: 'STDY', file: 'studySmarterCourse', transcriptsName: 'STUDY_SMARTER_TRANSCRIPTS',
  title: 'Study Smarter with AI: Learn, Revise and Pass Exams',
  short: 'Study Smarter with AI',
  tagline: 'Use AI as an honest study partner: understand hard topics, turn notes into flashcards, plan your week, test yourself, and build a revision plan that gets you ready for exams. Free, with a certificate.',
  hours: '2 hours',
  level: 'Beginner',
  heroTitle: 'Learn it once. Remember it on exam day.',
  spokenToWritten: [['Chat G P T', 'ChatGPT'], ['What\'s App', 'WhatsApp'], ['P D F', 'PDF'], ['U N E B', 'UNEB'], ['U C E', 'UCE'], ['U A C E', 'UACE'], ['P L E', 'PLE']],
  outcomes: [
    'Use the two study habits that science shows work best: testing yourself and spacing your practice',
    'Ask AI to explain any topic at your level, and check the answer against your notes and textbook',
    'Turn your class notes into short summaries and flashcards',
    'Plan a realistic weekly study timetable you can keep',
    'Quiz yourself, find weak spots, and learn from every wrong answer',
    'Break a syllabus into topics and build a revision plan for exam week, honestly and within school rules'
  ],
  audience: [
    'Secondary school students preparing for UCE or UACE',
    'College and university students with tests and exams',
    'Adults returning to study or taking a professional exam',
    'Parents who want to help their children study better'
  ],
  faq: [
    { q: 'Is using AI to study cheating?', a: 'Using AI to understand, practise and test yourself is studying. Handing in AI\'s work as your own, or using it during a test, is cheating. The course teaches the honest way, and asks you to follow your school\'s rules.' },
    { q: 'Which AI tool do I need?', a: 'Any free chatbot works: ChatGPT, Gemini, Meta AI or Claude. If you are new to AI, our free ChatGPT Essentials or AI Fundamentals courses are a good start.' },
    { q: 'Do I need a computer?', a: 'No. A smartphone is enough. Paper and a pen are also very useful for flashcards and practice.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment. The tasks use your own subjects, so you study while you learn.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly.' },
    { q: 'Can AI make mistakes in school subjects?', a: 'Yes. AI can be wrong, especially with numbers, dates and local syllabus details. The course shows you how to check answers against your notes, textbook and teacher.' }
  ]
};

export const MODULES = [
  { title: 'Learn the smart way', blurb: 'How memory really works, and how to make AI explain anything at your level.', lessons: [1, 2], quiz: [
    ['Which study habit helps you remember the most?', ['Reading your notes again and again', 'Testing yourself: trying to recall before you look', 'Highlighting every line', 'Studying with music very loud'], 1, 'Pulling information out of memory makes it stronger.'],
    ['What is spaced practice?', ['Studying everything the night before', 'Coming back to a topic several times over days and weeks', 'Leaving spaces in your notes', 'Studying only on Sundays'], 1, 'Short, repeated sessions beat one long cram.'],
    ['What is the honest way to use AI for study?', ['Copy its answers into your homework', 'Use it to explain, quiz you and give feedback, while you do the thinking', 'Use it during a test', 'Ask it to write your exam'], 1, 'AI is a study partner, not a stand-in.'],
    ['Which prompt is best for understanding photosynthesis?', ['"Photosynthesis"', '"I am in Senior 2. Explain photosynthesis in simple words with an everyday example, then ask me two questions to check I understood."', '"Do my homework"', '"Tell me everything about plants"'], 1, 'Give your level, ask for an example, and ask it to check you.'],
    ['AI gives you a date in history that is different from your textbook. What should you do?', ['Trust the AI', 'Check your textbook and ask your teacher; AI can be wrong', 'Use both dates', 'Ignore history'], 1, 'Your syllabus materials and teacher come first.'],
    ['What is the "explain it back" method?', ['Asking AI to explain twice', 'Explaining the topic in your own words, then asking AI to spot gaps', 'Reading aloud from the book', 'Copying the explanation'], 1, 'If you can explain it, you understand it.']
  ] },
  { title: 'Notes and plans', blurb: 'Turn notes into summaries and flashcards, then plan a study week you can keep.', lessons: [3, 4], quiz: [
    ['What makes a good flashcard?', ['A whole page of notes on one card', 'One clear question on the front, a short answer on the back', 'Only pictures', 'The answer on both sides'], 1, 'One idea per card.'],
    ['You give AI your class notes to summarise. What must you do next?', ['Nothing, it is perfect', 'Check the summary against your notes and fix anything wrong or missing', 'Delete your notes', 'Share it as your own essay'], 1, 'You are responsible for what you study.'],
    ['How should you use flashcards?', ['Look at the answer first', 'Try to answer, then check, and put cards you miss in a "practise again" pile', 'Read them once and stop', 'Only use them the night before'], 1, 'Testing and repeating is what makes it work.'],
    ['What makes a study timetable realistic?', ['Ten hours every day', 'Short sessions at times you are really free, with breaks and rest days', 'No breaks at all', 'Only your favourite subjects'], 1, 'A plan you can keep beats a perfect plan you drop.'],
    ['What is a good study session length for most students?', ['Five hours without a break', 'About 25 to 45 minutes, then a short break', 'Two minutes', 'All night'], 1, 'Focused sessions with breaks work best.'],
    ['Where should the hardest subjects go in your week?', ['Never', 'At the times you are most alert, more than once a week', 'Only on Friday night', 'At the end of the term'], 1, 'Give hard topics your best energy, and space them.']
  ] },
  { title: 'Revise and pass', blurb: 'Quiz yourself, learn from mistakes, and build a calm plan for exam week.', lessons: [5, 6], quiz: [
    ['Why should you study your wrong answers?', ['They do not matter', 'They show exactly what to fix, so your next practice is more useful', 'To feel bad', 'To show your friends'], 1, 'Mistakes are a map of what to study next.'],
    ['How can AI help with past papers?', ['Write your answers to hand in', 'Explain the marking points and give feedback on the answer you wrote', 'Leak the exam', 'Guess the questions for sure'], 1, 'Write it yourself, then ask for feedback.'],
    ['What is the first step in revising a whole subject?', ['Start at page one and read everything', 'Break the syllabus into topics and rate how confident you are in each', 'Choose the easiest topic only', 'Wait for the exam timetable'], 1, 'A topic list shows where your time should go.'],
    ['What is a revision pack?', ['A bag', 'Your short notes, flashcards, practice questions and marking points for one subject, in one place', 'A pack of pens', 'Someone else\'s notes'], 1, 'Everything you need to revise one subject.'],
    ['Which is best the night before an exam?', ['Stay up all night learning new topics', 'Light review of key points, prepare your materials, and sleep well', 'Do nothing and worry', 'Drink energy drinks'], 1, 'Sleep helps memory. New topics at midnight do not.'],
    ['Your school does not allow AI for a homework task. What should you do?', ['Use it secretly', 'Follow the rule, and use AI only where it is allowed', 'Ask a friend to use it', 'Argue with the teacher'], 1, 'Honesty and rules come first.']
  ] }
];

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'st0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Study Smarter with AI', icon: '👋', line: 'Learn it once, remember it on exam day',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Study Smarter with AI', sub: 'Learn, revise and pass exams, with AI as your study partner', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. It is good to have you here.',
        'This is Study Smarter with A I, a free course from Welile School of A I. In about two hours, you will learn how memory really works, and how to use A I as an honest study partner, so that what you learn stays with you on exam day.'
      ] },
    { type: 'big', eyebrow: 'Why this course', title: 'Many students study hard. Fewer study in the way that makes it stick.', emoji: '📚', lines: ['How you study matters as much as how long you study.'],
      beats: [
        'Here is why this course matters. Many students work very hard. They read their notes again and again, late into the night. And still, on exam day, the answers will not come.',
        'The problem is usually not effort. It is method. Research on learning shows that some ways of studying work much better than others. In this course, you will learn those ways, and use A I to make them easier.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['How learning really works', 'Test yourself, and space it out'],
        ['Make AI explain anything', 'At your level, then check it'],
        ['Notes to summaries and flashcards', 'Less to read, more to remember'],
        ['Plan your study week', 'A timetable you can keep'],
        ['Quiz yourself, fix weak spots', 'Learn from every wrong answer'],
        ['Revise and pass', 'Syllabus, revision pack, exam week']],
      beats: [
        'Here is our journey. Six short lessons.',
        'First, how learning really works, and the two habits that make memory strong.',
        'Then, how to make A I explain any topic at your level, and how to check what it says.',
        'Then, turning your notes into short summaries and flashcards.',
        'Then, planning a study week that you can really keep.',
        'Then, quizzing yourself, and learning from every wrong answer.',
        'And finally, revision: breaking a syllabus into topics, building a revision pack, and planning a calm exam week.'
      ] },
    { type: 'list', eyebrow: 'How it works', title: 'Study your real subjects as you go', items: [
        ['Watch a short lesson', 'Pause and replay whenever you like'],
        ['Do the task with your own subject', 'You study while you learn'],
        ['A short quiz after every two lessons', '70% to pass, retake as often as you like'],
        ['Final assessment and certificate', 'Issued instantly when you pass']],
      beats: [
        'Here is how it works.',
        'You watch a short lesson.',
        'Then you do a task with one of your own subjects. So while you learn how to study, you are already studying.',
        'After every two lessons there is a short quiz. You need seventy percent, and you can retake it as often as you like.',
        'At the end, a final assessment. Pass with eighty percent, and your certificate is ready straight away.'
      ] },
    { type: 'big', eyebrow: 'Our one rule', title: 'AI helps you learn. <span class="violet">It never does the learning for you.</span>', lines: ['Follow your school\'s rules. Keep any chatbot open: ChatGPT, Gemini, Meta AI or Claude.'],
      beats: [
        'Before we begin, our one rule. A I helps you learn. It never does the learning for you. Using A I to explain, to quiz you and to give feedback is studying. Handing in its work as yours, or using it in a test, is cheating, and it robs you of the skill.',
        'Always follow your school\'s rules about A I. Keep a chatbot open as you study. Chat G P T, Gemini, Meta A I or Claude, any of them will do. Let us begin.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'st1-l1', n: 1, mod: 'Lesson 1', title: 'How learning really works', icon: '🧠', line: 'Test yourself, and space it out',
  summary: 'Re-reading and highlighting feel productive but help memory very little. Two habits work much better. Retrieval practice: close the book and try to recall, answer questions or explain, because pulling information out of memory makes it stronger. Spaced practice: return to a topic several times over days and weeks instead of cramming once. Mixing related topics and explaining ideas in your own words also help. Sleep, short breaks and a phone-free desk protect your focus. AI fits in as a study partner that explains, asks questions and gives feedback, while you do the thinking.',
  points: [
    'Re-reading and highlighting feel good but help memory little',
    'Retrieval practice: close the book and recall, answer or explain',
    'Spaced practice: come back to a topic over days and weeks',
    'Explain ideas in your own words to find the gaps',
    'Sleep, breaks and a phone-free desk protect focus',
    'AI is a study partner that asks and explains; you do the thinking'
  ],
  tryIt: { title: 'Your first recall test', steps: [
    'Choose one topic you studied this week.',
    'Close your book and write down everything you remember in five minutes.',
    'Open the book, mark what you missed, and ask a chatbot for three questions on the missing parts.'
  ] },
  glossary: [
    ['Retrieval practice', 'Recalling information from memory instead of re-reading it', 'Covering your notes and writing what you remember'],
    ['Spaced practice', 'Studying a topic several times with gaps in between', 'Monday, Thursday, then next Tuesday'],
    ['Cramming', 'Trying to learn everything in one long session just before a test', 'Studying all night before the exam'],
    ['Study partner', 'Someone, or a tool, that helps you practise and checks your understanding', 'A chatbot that quizzes you']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'How learning really works', sub: 'The two habits that make memory strong',
      beats: [
        'Welcome to lesson one. Before we use any A I, let us understand how learning works, because the best tool in the world cannot help if the method is wrong.',
        'By the end of this lesson, you will know the two study habits that research shows work best, and how A I can support them.'
      ] },
    { type: 'compare', eyebrow: 'Feels good, works little', title: 'Reading again is not remembering', left: ['📖', 'Re-reading', 'The page looks familiar, so it feels like learning. But familiar is not the same as remembered.'], right: ['✍️', 'Recalling', 'Close the book and try to bring it back. It feels harder, and that effort is what builds memory.'],
      beats: [
        'Let us start with a surprise. The most common way of studying, reading your notes again and again, is one of the least effective.',
        'When you re-read, the page looks familiar, so it feels like you know it. But familiar is not the same as remembered. In the exam room, there is no page to look at.',
        'Recalling is different. You close the book and try to bring the information back from memory. It feels harder. And that effort is exactly what makes the memory stronger.'
      ] },
    { type: 'cards', eyebrow: 'The two habits', title: 'What works best', cols: 2, cards: [
        ['🎯', 'Test yourself', 'Recall, answer questions, explain from memory'],
        ['📅', 'Space it out', 'Come back to each topic over days and weeks']],
      beats: [
        'Two habits stand out in the research on learning.',
        'The first is testing yourself. Teachers call it retrieval practice. Close the book, and write down what you remember, answer practice questions, or explain the idea out loud. Every time you pull information out, it gets easier to find next time.',
        'The second is spacing. Instead of studying a topic once for three hours, study it for forty minutes on Monday, again on Thursday, and again next week. Short, repeated visits beat one long cram, and the learning lasts much longer.'
      ] },
    { type: 'list', eyebrow: 'Helpful extras', title: 'Three more habits', items: [
        ['Explain it in your own words', 'If you can teach it, you know it'],
        ['Mix related topics', 'Practise choosing the right method'],
        ['Protect your brain', 'Sleep, short breaks, phone away']],
      beats: [
        'Three more habits help.',
        'Explain ideas in your own words, as if teaching a younger brother or sister. Where you get stuck, that is your gap.',
        'Mix related topics when you practise. For example, in mathematics, mix questions from different chapters, so you practise choosing the right method, just like in the exam.',
        'And protect your brain. Sleep is when memories settle, so all-night study often backfires. Take short breaks, and keep your phone away from your desk while you focus.'
      ] },
    { type: 'flow', eyebrow: 'Where AI fits', title: 'Your study partner', steps: [
        ['💡', 'EXPLAIN', 'When a topic is confusing'],
        ['❓', 'QUIZ', 'Questions to test yourself'],
        ['📝', 'FEEDBACK', 'On answers you wrote yourself']],
      beats: [
        'So where does A I fit? Think of it as a patient study partner who is awake at any hour.',
        'It can explain, when a topic in your notes is confusing.',
        'It can quiz you, by making questions for you to answer from memory. That is retrieval practice, made easy.',
        'And it can give feedback on answers you wrote yourself. Notice the pattern. In every case, you do the thinking. A I supports it.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your first recall test', items: [
        'Pick one topic from this week',
        'Close the book: write all you remember in 5 minutes',
        'Check, then ask AI for 3 questions on what you missed'],
      beats: [
        'Your task. Pause the video.',
        'Pick one topic you studied this week.',
        'Close your book, and write down everything you remember, for five minutes.',
        'Then open the book, and mark what you missed. Ask a chatbot for three questions on the parts you missed, and answer them. You have just done your first round of retrieval practice.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'st2-l1', n: 2, mod: 'Lesson 2', title: 'Make AI explain anything', icon: '💡', line: 'At your level, then check it',
  summary: 'A good study prompt has four parts: your level (for example Senior 3 or first-year university), the topic, how you want it explained (simple words, a local example, steps) and a check (ask it to quiz you afterwards). Ask follow-up questions until it makes sense, and ask for a different explanation if the first one does not work. Use the explain-it-back method: write the idea in your own words and ask AI to find gaps or mistakes. AI can be wrong, especially with numbers, dates, formulas and syllabus details, so always check against your notes, textbook and teacher. Keep personal information out of your prompts.',
  points: [
    'Prompt: your level + topic + how to explain + "then quiz me"',
    'Ask follow-ups, and ask for a different example if it does not click',
    'Explain it back in your own words and ask AI to find the gaps',
    'For maths, ask for the steps, then try a similar question yourself',
    'Check AI against your notes, textbook and teacher',
    'Keep personal information out of prompts'
  ],
  tryIt: { title: 'Explain, then explain back', steps: [
    'Pick a topic you find confusing.',
    'Ask a chatbot to explain it at your level with an everyday example, then to quiz you with two questions.',
    'Write the idea in your own words and ask the chatbot to point out any gaps or mistakes. Check one fact in your textbook.'
  ] },
  glossary: [
    ['Prompt', 'The instruction or question you type to an AI tool', '"I am in Senior 2. Explain..."'],
    ['Follow-up', 'A further question that builds on the answer', '"Can you give an example from farming?"'],
    ['Explain it back', 'Putting an idea in your own words to test your understanding', 'Writing a short paragraph without looking'],
    ['Hallucination', 'When AI states something false confidently', 'A wrong date or a made-up formula']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Make AI explain anything', sub: 'At your level, then check it',
      beats: [
        'Welcome to lesson two. Every student meets a topic that just does not make sense. Today, you learn to get a clear explanation, at your level, any time.',
        'By the end of this lesson, you will write strong study prompts, use the explain it back method, and check what A I tells you.'
      ] },
    { type: 'flow', eyebrow: 'A strong study prompt', title: 'Four parts', steps: [
        ['🎓', 'LEVEL', '"I am in Senior 3"'],
        ['📌', 'TOPIC', '"Explain osmosis"'],
        ['🗣️', 'HOW', '"Simple words, an everyday example"'],
        ['✅', 'CHECK', '"Then ask me two questions"']],
      beats: [
        'A strong study prompt has four parts.',
        'Your level. I am in Senior three. Or, I am a first-year nursing student. This changes everything about the answer.',
        'The topic. Explain osmosis.',
        'How you want it. In simple words, with an everyday example, in short steps.',
        'And a check. Then ask me two questions to see if I understood. That last part turns an explanation into practice.'
      ] },
    { type: 'compare', eyebrow: 'See the difference', title: 'Vague in, vague out', left: ['😕', 'Weak', '"Osmosis"'], right: ['😀', 'Strong', '"I am in Senior 3. Explain osmosis in simple words, using an example from cooking or the garden. Then ask me two questions to check I understood."'],
      beats: [
        'See the difference. A weak prompt is just one word: osmosis. You get a long, textbook-style answer that may be at the wrong level.',
        'A strong prompt: I am in Senior three. Explain osmosis in simple words, using an example from cooking or the garden. Then ask me two questions to check I understood. Now the answer fits you, and it ends with practice.'
      ] },
    { type: 'list', eyebrow: 'Keep going', title: 'Follow-up questions', items: [
        ['"Explain it a different way."', 'When the first explanation does not click'],
        ['"Show me the steps."', 'For maths, physics and chemistry'],
        ['"Give me a similar question to try."', 'Then do it yourself'],
        ['"What do students usually get wrong here?"', 'Avoid common mistakes']],
      beats: [
        'Do not stop at the first answer. Keep the conversation going.',
        'If it does not click, say: explain it a different way. Or, use a story.',
        'For mathematics and sciences, ask: show me the steps, one at a time.',
        'Then ask: give me a similar question to try. And do it yourself, before you ask for the answer.',
        'And a very useful one: what do students usually get wrong about this topic?'
      ] },
    { type: 'big', eyebrow: 'Explain it back', title: '"Here is my explanation. What is missing or wrong?"', lines: ['If you can explain it in your own words, you understand it.'],
      beats: [
        'Now the most powerful method in this lesson: explain it back.',
        'Close the chat. Write the idea in your own words, in three or four sentences. Then paste it back and ask: here is my explanation, what is missing or wrong? This shows you exactly where your understanding is weak, and it is your thinking, not the A I\'s, that gets stronger.'
      ] },
    { type: 'cards', eyebrow: 'Stay careful', title: 'Check before you trust', cols: 3, cards: [
        ['🔢', 'Numbers and formulas', 'Work them through yourself'],
        ['📅', 'Dates and names', 'Check your textbook'],
        ['📘', 'Your syllabus', 'Your teacher knows what is examined']],
      beats: [
        'Finally, stay careful. A I can be wrong, and it says wrong things confidently.',
        'Numbers and formulas: work them through yourself.',
        'Dates, names and facts: check them in your textbook.',
        'And your syllabus: only your teacher and your official syllabus know exactly what will be examined. And one more thing: keep personal information, like your full name, school and phone number, out of your prompts.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Explain, then explain back', items: [
        'Pick a confusing topic',
        'Ask: level, topic, how, then "quiz me"',
        'Explain it back and ask AI to find the gaps'],
      beats: [
        'Your task. Pause the video.',
        'Pick one topic that confuses you.',
        'Write a four-part prompt: your level, the topic, how you want it explained, and ask it to quiz you. Answer its questions.',
        'Then explain the idea back in your own words, and ask it to find any gaps or mistakes. Check one fact in your textbook.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'st3-l1', n: 3, mod: 'Lesson 3', title: 'Notes to summaries and flashcards', icon: '🗂️', line: 'Less to read, more to remember',
  summary: 'Long notes are hard to revise. Turn each topic into a one-page summary: key ideas, key terms, one diagram or example. You can paste or type your own notes into a chatbot and ask for a summary in bullet points at your level, then check it against your notes and fix anything wrong or missing. Then make flashcards: one clear question on the front, a short answer on the back, one idea per card. AI can draft question-and-answer pairs from your notes, but you check and edit them. Use flashcards by trying to answer before you look, keeping a "practise again" pile for cards you miss, and reviewing that pile more often. Paper cards, a notebook folded in half, or a free flashcard app all work.',
  points: [
    'One page per topic: key ideas, key terms, one example',
    'Ask AI to summarise your own notes, then check and fix it',
    'Flashcards: one question on the front, a short answer on the back',
    'Ask AI to draft cards from your notes; you edit them',
    'Answer before you look; keep a "practise again" pile',
    'Paper, a folded notebook page or a free app all work'
  ],
  tryIt: { title: 'Ten flashcards', steps: [
    'Choose one page of your class notes.',
    'Ask a chatbot to summarise it in five bullet points at your level, then fix anything wrong.',
    'Ask for ten flashcard questions and answers from the same notes, edit them, and test yourself.'
  ] },
  glossary: [
    ['Summary', 'A short version that keeps only the main ideas', 'Five bullet points for one chapter'],
    ['Flashcard', 'A card with a question on one side and the answer on the other', 'Front: "What is osmosis?" Back: short answer'],
    ['Key term', 'An important word you must know and define', '"Photosynthesis", "democracy"'],
    ['Practise-again pile', 'The cards you got wrong, to review more often', 'Cards you missed today']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Notes to summaries and flashcards', sub: 'Less to read, more to remember',
      beats: [
        'Welcome to lesson three. Your exercise books are full of notes. Today, we turn those notes into tools that make revision faster and memory stronger.',
        'By the end of this lesson, you will make one-page summaries and flashcards, with A I helping you draft them.'
      ] },
    { type: 'list', eyebrow: 'One page per topic', title: 'A good summary has', items: [
        ['The key ideas', 'Three to seven short bullet points'],
        ['The key terms', 'With short definitions in your words'],
        ['One example or diagram', 'Something that makes it memorable']],
      beats: [
        'First, summaries. Aim for one page per topic.',
        'A good summary has the key ideas, three to seven short bullet points.',
        'The key terms, each with a short definition in your own words.',
        'And one example or diagram that makes the topic memorable. One page is much easier to revise than ten pages of notes.'
      ] },
    { type: 'compare', eyebrow: 'Let AI draft', title: 'AI drafts. You check.', left: ['🤖', 'Ask', '"Here are my notes on the causes of the First World War. Summarise them in six bullet points for a Senior 4 student, and list the key terms."'], right: ['🔍', 'Then check', 'Compare with your notes. Is anything wrong? Missing? Fix it before you study it.'],
      beats: [
        'A I can draft a summary for you. Type or paste your own notes, and ask, for example: here are my notes on the causes of the First World War. Summarise them in six bullet points for a Senior four student, and list the key terms.',
        'Then check. Compare the summary with your notes. Is anything wrong? Is anything important missing? Fix it, before you study it. A summary with a mistake will teach you the mistake.'
      ] },
    { type: 'cards', eyebrow: 'Flashcards', title: 'Rules for good cards', cols: 3, cards: [
        ['1️⃣', 'One idea', 'One question per card'],
        ['❓', 'A real question', '"Why...?", "What is...?", "How...?"'],
        ['✂️', 'Short answer', 'A few words or one sentence']],
      beats: [
        'Next, flashcards. They are retrieval practice in your pocket.',
        'One idea per card. Not a whole chapter.',
        'A real question on the front. Why, what is, how.',
        'And a short answer on the back, a few words or one sentence. Ask A I: make ten flashcard questions and answers from these notes. Then edit them, so every card is correct and clear.'
      ] },
    { type: 'flow', eyebrow: 'How to use them', title: 'Try, check, sort', steps: [
        ['🤔', 'TRY', 'Answer before you look'],
        ['👀', 'CHECK', 'Turn the card over'],
        ['📥', 'SORT', 'Missed? Practise-again pile']],
      beats: [
        'How you use flashcards matters.',
        'Try to answer before you look. Say it, or write it.',
        'Then check, by turning the card over.',
        'Then sort. If you got it right, it goes to the known pile. If you missed it, it goes to the practise again pile, which you review more often. Over a few days, the practise again pile gets smaller. That is learning you can see.'
      ] },
    { type: 'big', eyebrow: 'No special tools needed', title: 'Paper cards, a folded notebook page, or a free app.', lines: ['Question on the left, answer on the right. Fold and test.'],
      beats: [
        'You do not need special tools. Small paper cards work well. Or fold a notebook page down the middle: questions on the left, answers on the right. Fold it, and test yourself. A free flashcard app on your phone also works. Choose whatever you will actually use.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Ten flashcards', items: [
        'Pick one page of class notes',
        'AI summary in 5 bullets, then fix it',
        '10 flashcards: edit them, then test yourself'],
      beats: [
        'Your task. Pause the video.',
        'Choose one page of your class notes.',
        'Ask a chatbot to summarise it in five bullet points at your level, and fix anything wrong or missing.',
        'Then ask for ten flashcard questions and answers from the same notes. Edit them, then test yourself, and start your practise again pile.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'st4-l1', n: 4, mod: 'Lesson 4', title: 'Plan your study week', icon: '📅', line: 'A timetable you can keep',
  summary: 'A study plan works only if it fits your real life. First list your fixed times: school or classes, travel, chores, work, prayer, meals and sleep. Then find realistic free slots and plan short focused sessions of about 25 to 45 minutes with short breaks. Put hard subjects at the times you are most alert, and space each subject across the week instead of one long block. Every session needs a clear goal ("20 flashcards on cells", "two past-paper questions"), not just "study biology". Ask AI to draft a weekly timetable from your list, then adjust it. Keep one rest period each week, review the plan every Sunday, and use a simple tick sheet to see your progress. Protect focus: phone away or on silent during sessions.',
  points: [
    'Start from your real week: classes, travel, chores, sleep',
    'Short sessions of 25 to 45 minutes, with breaks',
    'Hard subjects at your most alert times, spaced across the week',
    'Every session has a clear goal, not just "study"',
    'Ask AI to draft the timetable, then adjust it to your life',
    'Rest, review the plan weekly, and tick off what you did'
  ],
  tryIt: { title: 'Your study week', steps: [
    'Write your fixed times for one week: classes, travel, chores, meals, sleep.',
    'Ask a chatbot to draft a realistic study timetable around them, with clear goals for each session.',
    'Adjust it, put it where you can see it, and tick off each session you complete.'
  ] },
  glossary: [
    ['Timetable', 'A plan that shows what you will study and when', 'Monday 5:00 to 5:40 pm: chemistry flashcards'],
    ['Session goal', 'A specific, small target for one study session', '"Two past-paper questions on trigonometry"'],
    ['Focus block', 'A period of study with no distractions', '40 minutes with the phone in another room'],
    ['Weekly review', 'A short check of what worked and what to change', 'Every Sunday evening, 10 minutes']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Plan your study week', sub: 'A timetable that fits your real life',
      beats: [
        'Welcome to lesson four. You now know how to study. Today, we decide when.',
        'By the end of this lesson, you will have a weekly study timetable that is realistic, spaced out, and easy to keep.'
      ] },
    { type: 'list', eyebrow: 'Start with real life', title: 'First, your fixed times', items: [
        ['Classes and travel', 'When you are not free'],
        ['Home duties and work', 'Chores, the family shop, a job'],
        ['Meals, prayer and sleep', 'Sleep is not optional']],
      beats: [
        'Many study plans fail because they are written for a perfect student with no other life. So start with your real week.',
        'Write down your fixed times: classes and travel.',
        'Home duties and work: chores, helping in the family shop, a part-time job.',
        'And meals, prayer and sleep. Sleep is not optional. It is when your brain stores what you learned.'
      ] },
    { type: 'cards', eyebrow: 'Good sessions', title: 'Short, spaced and specific', cols: 3, cards: [
        ['⏱️', 'Short', '25 to 45 minutes, then a break'],
        ['📆', 'Spaced', 'Each subject on several days'],
        ['🎯', 'Specific', 'A clear goal for each session']],
      beats: [
        'Now fill the free slots with good sessions. Three rules.',
        'Short. Twenty-five to forty-five minutes, then a five or ten minute break. Focus drops in long sessions.',
        'Spaced. Put each subject on several days, not one long block. Remember lesson one.',
        'Specific. Every session has a clear goal. Not, study biology. But, twenty flashcards on cells, and one past paper question. You will know when you are done.'
      ] },
    { type: 'big', eyebrow: 'Let AI draft it', title: '"Here are my fixed times and subjects. Draft a realistic weekly study timetable with short sessions and clear goals."', lines: ['Then adjust it until it fits you.'],
      beats: [
        'A I can draft the timetable for you. Give it your fixed times, your subjects, and which subjects are hardest for you. Ask it to draft a realistic weekly timetable with short sessions, breaks, one rest period, and a clear goal for each session. Ask it to put hard subjects at the times you are most alert.',
        'Then adjust it. You know your life better than any A I. If a slot looks impossible, move it now, not after you have failed it three times.'
      ] },
    { type: 'list', eyebrow: 'Make it stick', title: 'Keep the plan alive', items: [
        ['Put it where you see it', 'Wall, door, or phone wallpaper'],
        ['Tick each session', 'Progress you can see'],
        ['Protect focus', 'Phone on silent, or in another room'],
        ['Review every Sunday', '10 minutes: what worked, what to change']],
      beats: [
        'Finally, keep the plan alive.',
        'Put it where you can see it: on the wall, on the door, or as your phone wallpaper.',
        'Tick each session when you finish. Seeing your ticks grow is motivating.',
        'Protect your focus. Phone on silent, or in another room, during each session.',
        'And review every Sunday for ten minutes. What worked? What needs to change? A plan that adjusts is a plan that lasts.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your study week', items: [
        'Write your fixed times for one week',
        'Ask AI to draft your timetable',
        'Adjust it, post it, and tick as you go'],
      beats: [
        'Your task. Pause the video.',
        'Write your fixed times for one week.',
        'Ask a chatbot to draft a realistic study timetable around them, with clear goals for each session.',
        'Adjust it, put it where you can see it, and start ticking off each session you complete.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'st5-l1', n: 5, mod: 'Lesson 5', title: 'Quiz yourself, fix weak spots', icon: '🎯', line: 'Learn from every wrong answer',
  summary: 'Regular self-quizzing is the core of strong revision. Ask AI to quiz you one question at a time at your level, and answer before you see the solution; ask for a mix of question types like the real exam (multiple choice, short answer, structured, essay plans). Past papers are gold: attempt them yourself under time, then compare with marking guides, and ask AI to explain the marking points and give feedback on the answer you wrote. Keep a mistakes log: the question, your wrong answer, why it was wrong, and the right method. Review the log often, and turn mistakes into new flashcards. Rate each topic red, amber or green to see where to spend time.',
  points: [
    'Ask AI to quiz you one question at a time, at your level',
    'Answer first, then check: never peek',
    'Past papers: attempt under time, then compare with marking guides',
    'Ask AI to explain marking points and give feedback on your answer',
    'Keep a mistakes log: question, error, reason, correct method',
    'Rate topics red, amber, green and study the red ones first'
  ],
  tryIt: { title: 'Quiz and log', steps: [
    'Ask a chatbot to quiz you on one topic, one question at a time, at your level.',
    'Answer ten questions before looking at any solution.',
    'Write each mistake in a mistakes log with the reason and the correct method, and rate the topic red, amber or green.'
  ] },
  glossary: [
    ['Past paper', 'A real exam from a previous year, used for practice', 'Last year\'s chemistry paper'],
    ['Marking guide', 'What examiners award marks for', 'Key words or steps that earn marks'],
    ['Mistakes log', 'A record of your errors and how to fix them', 'A notebook page per subject'],
    ['Red, amber, green', 'A simple way to rate how well you know a topic', 'Red: weak, amber: so-so, green: strong']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Quiz yourself, fix weak spots', sub: 'Learn from every wrong answer',
      beats: [
        'Welcome to lesson five. This is where revision becomes powerful. We practise like the exam, and we learn from every mistake.',
        'By the end of this lesson, you will quiz yourself with A I, use past papers well, and keep a mistakes log that shows you exactly what to study.'
      ] },
    { type: 'big', eyebrow: 'AI as quiz master', title: '"Quiz me on cell division for Senior 3. One question at a time. Wait for my answer, then tell me if I am right and why."', lines: ['Answer before you see the solution. Every time.'],
      beats: [
        'Start with A I as your quiz master. Try this prompt: quiz me on cell division for Senior three. One question at a time. Wait for my answer, then tell me if I am right and why.',
        'The rule is simple. Always answer before you see the solution. Even a wrong guess helps you remember the right answer better afterwards. Ask for a mix of question types, like the real exam: multiple choice, short answers, and structured questions.'
      ] },
    { type: 'flow', eyebrow: 'Past papers', title: 'Do, compare, improve', steps: [
        ['⏱️', 'DO', 'Attempt it yourself, under time'],
        ['📋', 'COMPARE', 'With the marking guide'],
        ['💬', 'IMPROVE', 'Ask AI for feedback on your answer']],
      beats: [
        'Past papers are gold, because they show you how questions are really asked.',
        'Do: attempt the paper yourself, under time, without notes.',
        'Compare: check your answers against the marking guide or your teacher\'s marks.',
        'Improve: paste the question and your own answer, and ask A I: what marking points did I miss, and how can I improve this answer? Notice, you write first. A I gives feedback. Never the other way round.'
      ] },
    { type: 'list', eyebrow: 'The mistakes log', title: 'Four columns', items: [
        ['The question', 'Or a short note of it'],
        ['What I wrote', 'Your wrong answer'],
        ['Why it was wrong', 'Did not know? Careless? Misread?'],
        ['The right method', 'In your own words']],
      beats: [
        'Now, the most useful page in your notebook: the mistakes log. It has four columns.',
        'The question.',
        'What you wrote.',
        'Why it was wrong. Was it something you did not know, a careless slip, or did you misread the question? Each needs a different fix.',
        'And the right method, written in your own words. Read your mistakes log often, and turn each mistake into a new flashcard. Your mistakes become your best teachers.'
      ] },
    { type: 'cards', eyebrow: 'Where to spend time', title: 'Rate every topic', cols: 3, cards: [
        ['🔴', 'Red', 'Weak: study first, most often'],
        ['🟠', 'Amber', 'So-so: practise regularly'],
        ['🟢', 'Green', 'Strong: quick reviews only']],
      beats: [
        'Finally, rate every topic: red, amber or green.',
        'Red means weak. Study these first, and most often.',
        'Amber means so-so. Practise them regularly.',
        'Green means strong. Quick reviews are enough. Many students spend most of their time on topics they already know, because it feels good. Spend your time on the red.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Quiz and log', items: [
        'AI quizzes you, one question at a time',
        'Answer 10 before seeing any solution',
        'Log each mistake; rate the topic'],
      beats: [
        'Your task. Pause the video.',
        'Ask a chatbot to quiz you on one topic, one question at a time, at your level.',
        'Answer ten questions before you look at any solution.',
        'Write each mistake in your mistakes log, with the reason and the right method. Then rate the topic red, amber or green.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'st6-l1', n: 6, mod: 'Lesson 6', title: 'Revise and pass', icon: '🏁', line: 'Syllabus, revision pack and exam week',
  summary: 'Start revision from the official syllabus or topic list, not from page one of your notes. Break each subject into topics, rate each red, amber or green, and count the weeks left. Build a revision pack for each subject: one-page summaries, flashcards, a mistakes log, past-paper questions and marking points, all in one place. Plan backwards from the exam date: cover all topics once, then revisit red and amber topics with spaced practice, and finish with full timed papers. In exam week, review lightly, prepare materials, eat and sleep well, and avoid learning big new topics late at night. In the exam, read every question carefully, plan your time by marks, and answer what is asked. Use AI only where your school allows, and never during a test.',
  points: [
    'Start from the official syllabus or topic list',
    'Rate each topic, and count the weeks left',
    'Revision pack: summaries, flashcards, mistakes log, past papers',
    'Plan backwards: cover everything once, then revisit red and amber',
    'Exam week: light review, sleep, food, materials ready',
    'In the exam: read carefully, time by marks, answer what is asked'
  ],
  tryIt: { title: 'Your revision pack', steps: [
    'Get the syllabus or topic list for one subject and rate every topic red, amber or green.',
    'Ask a chatbot to draft a revision plan from today to your exam date, with spaced reviews of red topics.',
    'Start a revision pack for that subject: summaries, flashcards, mistakes log and three past-paper questions.'
  ] },
  glossary: [
    ['Syllabus', 'The official list of what can be examined', 'The UCE biology syllabus'],
    ['Revision pack', 'All your revision materials for one subject in one place', 'A folder with summaries and cards'],
    ['Plan backwards', 'Planning from the exam date back to today', 'Week 6: full papers; week 1: all topics once'],
    ['Exam technique', 'Skills for the exam room itself', 'Reading carefully and timing by marks']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Revise and pass', sub: 'From syllabus to exam day, calmly',
      beats: [
        'Welcome to the final lesson. Everything comes together here: a clear plan from today to exam day.',
        'By the end of this lesson, you will break a syllabus into topics, build a revision pack, and plan a calm exam week.'
      ] },
    { type: 'flow', eyebrow: 'Start from the syllabus', title: 'Know the whole map', steps: [
        ['📘', 'LIST', 'Every topic in the syllabus'],
        ['🚦', 'RATE', 'Red, amber or green'],
        ['📆', 'COUNT', 'Weeks until the exam']],
      beats: [
        'Do not start revision on page one of your notes. Start from the official syllabus, or your teacher\'s topic list. That is the map of what can be examined.',
        'List every topic.',
        'Rate each one red, amber or green, like in lesson five.',
        'And count the weeks until the exam. Now you can see the whole job, and where your time should go. A I can help you turn a long syllabus document into a clear topic list. Then check it with your teacher.'
      ] },
    { type: 'cards', eyebrow: 'One subject, one pack', title: 'Your revision pack', cols: 2, cards: [
        ['📄', 'Summaries', 'One page per topic'],
        ['🗂️', 'Flashcards', 'With a practise-again pile'],
        ['📒', 'Mistakes log', 'Read it often'],
        ['📝', 'Past papers', 'With marking points']],
      beats: [
        'For each subject, build a revision pack. Everything you need, in one folder or one section of a notebook.',
        'Your one-page summaries.',
        'Your flashcards, with the practise again pile.',
        'Your mistakes log.',
        'And past paper questions with their marking points. When everything is in one place, every study session starts quickly.'
      ] },
    { type: 'list', eyebrow: 'Plan backwards', title: 'From exam day to today', items: [
        ['First pass', 'Cover every topic once'],
        ['Second pass', 'Spaced reviews of red and amber topics'],
        ['Final weeks', 'Full timed papers and the mistakes log']],
      beats: [
        'Now plan backwards from the exam date. Ask A I to help: here is my topic list with ratings, and my exam is in six weeks. Draft a revision plan with spaced reviews.',
        'First pass: cover every topic once, so nothing is a surprise.',
        'Second pass: spaced reviews of your red and amber topics, again and again.',
        'Final weeks: full, timed past papers, and your mistakes log. Practise the exam itself.'
      ] },
    { type: 'compare', eyebrow: 'Exam week', title: 'Calm beats cramming', left: ['😰', 'Cramming', 'Up all night, new topics, no food, panic.'], right: ['😌', 'Calm', 'Light review of key points, materials ready, good food and sleep.'],
      beats: [
        'Then, exam week. Calm beats cramming.',
        'Cramming means staying up all night, trying to learn new topics, skipping meals, and arriving tired and panicked.',
        'The calm way: a light review of key points and flashcards, your pens, calculator and documents ready the night before, good food, water, and a full night\'s sleep. Your brain works best rested.'
      ] },
    { type: 'list', eyebrow: 'In the exam room', title: 'Exam technique', items: [
        ['Read every question carefully', 'Underline the command word: explain, describe, compare'],
        ['Plan time by marks', 'More marks, more time'],
        ['Answer what is asked', 'Not everything you know'],
        ['Check at the end', 'Names, numbers, units']],
      beats: [
        'Finally, in the exam room.',
        'Read every question carefully. Underline the command word: explain, describe, compare, calculate. Each asks for something different.',
        'Plan your time by marks. A ten mark question deserves more time than a two mark question.',
        'Answer what is asked, not everything you know about the topic.',
        'And leave a few minutes to check: your name, your numbers, and your units.'
      ] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment, then keep studying the smart way.', lines: ['20 questions · 80% to pass · 3 tries in 24 hours', 'Thank you for learning with us. Test yourself, space it out, and go and pass.'],
      beats: [
        'Here is how you finish. Take the last short quiz, and then the final assessment. Twenty questions, eighty percent to pass, three tries in twenty-four hours. When you pass, your certificate is ready straight away.',
        'Thank you for learning with us. Remember the two habits: test yourself, and space it out. Follow your school\'s rules, use A I honestly, and go and pass those exams.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your revision pack', items: [
        'Rate every topic in one syllabus',
        'Ask AI to draft a plan to your exam date',
        'Start the revision pack for that subject'],
      beats: [
        'One last task. Pause the video.',
        'Get the syllabus or topic list for one subject, and rate every topic red, amber or green.',
        'Ask a chatbot to draft a revision plan from today to your exam date, with spaced reviews of your red topics.',
        'And start your revision pack for that subject. Well done. You now study like a professional learner.'
      ] }
  ]
}
];

export const FINAL = [
  ['Which study habit builds memory most?', ['Re-reading notes many times', 'Testing yourself by recalling before you look', 'Highlighting whole pages', 'Copying notes neatly'], 1, 'Retrieval practice makes memories stronger.'],
  ['Why does re-reading feel like learning?', ['Because it is the best method', 'Because the page looks familiar, but familiar is not the same as remembered', 'Because it is fast', 'Because teachers say so'], 1, 'In the exam there is no page to look at.'],
  ['What does spaced practice mean?', ['One long session before the test', 'Returning to a topic several times over days and weeks', 'Leaving gaps in your notes', 'Studying while walking'], 1, 'Short, repeated visits last longer.'],
  ['Why is sleep important for studying?', ['It is not', 'Sleep helps the brain store what you learned', 'It replaces studying', 'Only for young children'], 1, 'All-night study often backfires.'],
  ['Which is the honest way to use AI for schoolwork?', ['Submit AI\'s answers as your own', 'Use AI to explain, quiz you and give feedback while you do the thinking', 'Use AI during a test', 'Ask AI to do your exam'], 1, 'AI is a study partner, not a stand-in.'],
  ['Which four parts make a strong study prompt?', ['Name, school, phone, class', 'Your level, the topic, how to explain it, and a check', 'Only the topic', 'A greeting and a thank-you'], 1, 'Level, topic, how, check.'],
  ['The first explanation from AI does not make sense to you. What should you do?', ['Give up on the topic', 'Ask it to explain in a different way or with another example', 'Copy it anyway', 'Switch subjects forever'], 1, 'Keep the conversation going.'],
  ['What is the "explain it back" method?', ['Reading the explanation twice', 'Writing the idea in your own words and asking AI to find gaps or mistakes', 'Asking a friend to explain', 'Recording the teacher'], 1, 'Your own words show what you really understand.'],
  ['AI gives a formula different from your textbook. What do you do?', ['Use the AI formula', 'Check the textbook and ask your teacher', 'Average the two', 'Skip the topic'], 1, 'AI can be wrong; your materials and teacher come first.'],
  ['Which should you keep out of AI prompts?', ['The topic', 'Your level', 'Personal details like your full name, school and phone number', 'The subject'], 2, 'Protect your privacy.'],
  ['What makes a good one-page summary?', ['Every sentence from your notes', 'Key ideas, key terms and one example or diagram', 'Only pictures', 'Only the title'], 1, 'Short enough to revise quickly.'],
  ['After AI summarises your notes, what must you do?', ['Trust it fully', 'Check it against your notes and fix anything wrong or missing', 'Throw away your notes', 'Hand it in'], 1, 'A summary with a mistake teaches the mistake.'],
  ['Which is a well-made flashcard?', ['A page of notes on one card', 'Front: "What is osmosis?" Back: a one-sentence answer', 'The answer on both sides', 'A card with no question'], 1, 'One idea, a real question, a short answer.'],
  ['How should you use flashcards?', ['Read the answer first', 'Try to answer, check, then put missed cards in a practise-again pile', 'Read them once', 'Only on exam day'], 1, 'Try, check, sort.'],
  ['Which cards should you review most often?', ['The ones you always get right', 'The practise-again pile', 'None', 'The longest ones'], 1, 'Spend time where you are weak.'],
  ['What should you write first when planning a study week?', ['Ten hours of study per day', 'Your fixed times: classes, travel, chores, meals and sleep', 'Only your favourite subject', 'Nothing, just start'], 1, 'Start from your real life.'],
  ['What is a good length for a focused study session?', ['About 25 to 45 minutes, then a short break', 'Five hours without stopping', 'Two minutes', 'All night'], 0, 'Short sessions with breaks keep focus.'],
  ['Which session goal is best?', ['"Study biology"', '"20 flashcards on cells and one past-paper question"', '"Do some work"', '"Read"'], 1, 'Specific goals tell you when you are done.'],
  ['Where should hard subjects go in your timetable?', ['At your most alert times, spread over several days', 'Late at night only', 'Once a month', 'Nowhere'], 0, 'Best energy, and spaced.'],
  ['Why review your study plan every week?', ['To make it longer', 'To see what worked and adjust it so you keep going', 'Teachers require it', 'It is not useful'], 1, 'A plan that adjusts is a plan that lasts.'],
  ['How should you use AI as a quiz master?', ['Ask it for all answers at once', 'One question at a time, answer before seeing the solution', 'Let it answer for you', 'Only read its questions'], 1, 'Answer first, then check.'],
  ['What is the right order when using a past paper?', ['Read the marking guide first, then copy it', 'Attempt it yourself under time, compare with the marking guide, then ask for feedback', 'Ask AI to write the answers', 'Skip past papers'], 1, 'Do, compare, improve.'],
  ['What goes in a mistakes log?', ['Only correct answers', 'The question, your answer, why it was wrong, and the right method', 'Your friends\' marks', 'Nothing'], 1, 'Mistakes become your best teachers.'],
  ['You keep making careless slips in maths. What does the mistakes log help you do?', ['Ignore them', 'Notice the pattern and add a checking step', 'Stop doing maths', 'Blame the teacher'], 1, 'Different errors need different fixes.'],
  ['What does a "red" topic mean?', ['You know it well', 'It is weak, so study it first and most often', 'It is not in the exam', 'It is your favourite'], 1, 'Spend your time on the red.'],
  ['Where should revision start?', ['Page one of your notes', 'The official syllabus or topic list', 'The last chapter', 'A friend\'s notes'], 1, 'The syllabus is the map of what can be examined.'],
  ['What belongs in a revision pack?', ['Summaries, flashcards, mistakes log and past-paper questions', 'Only textbooks', 'Snacks', 'Your timetable only'], 0, 'Everything for one subject in one place.'],
  ['What does planning backwards mean?', ['Studying the last chapter first', 'Planning from the exam date back to today', 'Reading notes backwards', 'Revising after the exam'], 1, 'Cover everything once, revisit weak topics, finish with full papers.'],
  ['What is best the night before an exam?', ['Learn several new topics until 3 am', 'Light review, materials ready, food and a full night\'s sleep', 'Energy drinks and no sleep', 'Worry all night'], 1, 'Calm beats cramming.'],
  ['In the exam, what should you underline in each question?', ['Your name', 'The command word, such as explain, describe or compare', 'Every word', 'Nothing'], 1, 'Each command word asks for something different.'],
  ['How should you share your time in an exam?', ['Equal time for every question', 'More time for questions with more marks', 'All the time on the first question', 'Finish as fast as possible'], 1, 'Plan time by marks.'],
  ['Your school says AI is not allowed for an assignment. What should you do?', ['Use AI secretly', 'Follow the rule and do the work yourself', 'Ask a friend to use AI', 'Change the assignment'], 1, 'Honesty and school rules come first.']
];
