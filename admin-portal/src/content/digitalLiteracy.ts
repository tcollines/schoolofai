// Digital Literacy: Meet the Computer, the Internet and AI
// Free course by Welile School of AI for people who have never used a computer, written for P7 pupils (about 12 years old)
// and just as useful for parents, grandparents and workers. Six short lessons (slides + narration), a quiz after every
// two lessons, a final assessment and a verifiable certificate. Built on the same engine as AI Fundamentals.
// Videos, slides and narration are built from docs/digital-literacy (see README.md there).
//
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseItem, CourseModuleDef, QuizQuestion } from './aiFundamentals';

const q = (id: string, text: string, options: string[], correct: number, explanation: string): QuizQuestion =>
    ({ id, text, options, correct, explanation });

export const COURSE = {
    slug: 'digital-literacy',
    title: 'Digital Literacy: Meet the Computer, the Internet and AI',
    short: 'Digital Literacy',
    tagline: 'Never used a computer? Start here. Learn the computer, the internet and how to stay safe online, then take your first look at AI. Free, made for P7 pupils and anyone starting out, with a certificate at the end.',
    hours: '1½ hours',
    totalMinutes: 90,
    level: 'Absolute beginner',
    language: 'English',
    sponsor: 'Welile Technologies',
    unit: 'lesson',
    heroTitle: 'Your first steps with computers, the internet and AI.',
    trailerUrl: '/video/d0-l1.mp4',
    trailerPoster: '/thumb/d0-l1.jpg',
    trailerWide: true,
    quizNote: 'A short quiz after every two lessons, then the final assessment.',
    passModule: 70,
    passFinal: 80,
    finalQuestions: 20,
    finalAttemptsPer24h: 3,
    outcomes: [
        'Say what a computer is and how every computer works: in, think, out',
        'Tell hardware from software, and name the main parts of a computer and a phone',
        'Use a mouse, a keyboard and a touch screen, and switch a computer on and off safely',
        'Make a file, save it in a folder with a good name, and find it again',
        'Search the internet with good keywords and check whether what you find is true',
        'Keep private things private, make a strong password, spot tricks, and be kind online',
        'Explain what AI is and how it learns, and follow four golden rules for using it wisely'
    ],
    audience: [
        'P7 pupils getting ready for secondary school',
        'Parents and grandparents who never had the chance to learn',
        'Traders and workers who want to use a phone or computer with confidence',
        'Anyone who has never used a computer before'
    ],
    faq: [
        { q: 'Do I need to pay anything?', a: 'No. The course and the certificate are free, sponsored by Welile Technologies.' },
        { q: 'I have never touched a computer. Is this for me?', a: 'Yes. The course starts from the very beginning: what a computer is, how to switch it on, and how to use a mouse.' },
        { q: 'Is it suitable for children?', a: 'Yes. It is written for P7 pupils, about 12 years old, with simple words and everyday Ugandan examples. Younger children can follow it with a parent.' },
        { q: 'Do I need a computer?', a: 'A smartphone is enough to watch the lessons and take the quizzes. A computer at home, at school or at a café helps with the practice tasks, but a phone works for most of them.' },
        { q: 'How long does it take?', a: 'About an hour and a half: six short lessons of about six minutes, small practice tasks and quizzes. Many people finish in one or two sittings.' },
        { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes, and pass the final assessment. Your certificate is issued instantly and anyone can verify it online.' },
        { q: 'What comes after this course?', a: 'When you are ready, continue with our free AI Fundamentals course.' }
    ],
    signatories: [
        { name: 'Collines Tumwine', title: 'CEO, Welile School of AI', signatureUrl: '' },
        { name: 'Benjamin Muhangzi', title: 'CEO, Welile Technologies', signatureUrl: '' }
    ]
};

const video = (n: number, title: string, minutes: number, extra: Partial<CourseItem>): CourseItem => ({
    id: `d${n}-l1`, kind: 'video', title, minutes, videoUrl: `/video/d${n}-l1.mp4`, audioUrl: `/audio/d${n}-l1.m4a`, ...extra
});

export const MODULES: CourseModuleDef[] = [
    // ------------------------------------------------------------------ WELCOME
    {
        id: 'm0', number: 0, title: 'Welcome', blurb: 'Who the course is for, what you will learn, and how to earn the certificate.',
        items: [
            video(0, 'Welcome to Digital Literacy', 3, {
                summary: 'A warm welcome to the course. It is for P7 pupils, parents and grandparents, traders and workers, and anyone who has never used a computer. In six short lessons you meet the computer, take your first steps with the mouse, keyboard and touch screen, learn about files and folders, explore the internet, learn to stay safe and kind online, and take a first look at AI.',
                points: [
                    'Six short lessons, each about six minutes',
                    'Watch, try it yourself, then check with a short quiz after every two lessons',
                    'A final quiz, then a free certificate with your name on it',
                    'There are no silly questions. Go slowly, pause, and watch again whenever you like'
                ]
            }),
            {
                id: 'd0-guide', kind: 'reading', title: 'How the course and certificate work', minutes: 2,
                summary: 'Everything you need to know before you start.',
                points: [
                    'Watch one lesson, then do the small "Try it" task under it. Doing is how we learn.',
                    'A lesson counts as done when you watch at least 90% of the video.',
                    'After lessons 2, 4 and 6 there is a short quiz. You need 70% to pass and can retake it as often as you like.',
                    'The final assessment has 20 questions and needs 80% to pass. You can try 3 times in 24 hours.',
                    'Your certificate is issued the moment you finish, carries a unique ID, and can be checked by anyone on our verify page.',
                    'Children: ask a parent or teacher to sit with you for the practice tasks, especially on the internet.',
                    'Using little data? Turn on Data saver in the player, or switch to Audio only.'
                ]
            }
        ]
    },

    // ------------------------------------------------------------------ LESSON 1
    {
        id: 'm1', number: 1, title: 'Meet the computer', blurb: 'What a computer is, how every computer works, and its main parts.',
        items: [
            video(1, 'Lesson 1: Meet the computer', 6, {
                summary: 'Amina, twelve, goes to the mobile money agent to send money to her grandmother in Masaka. The agent types the number and the amount, the phone works it out, and a message says the money is sent. Amina has just used a computer. A computer is a machine that follows instructions. It is very fast and never gets tired, but it does not think like a person: it does exactly what it is told. Every computer works in three steps: in, think, out. Computers are everywhere: phones, ATMs, supermarket tills, TV decoders and hospital machines. A computer has hardware, the parts you can touch, and software, the instructions inside that you cannot touch.',
                points: [
                    'A computer is a machine that follows instructions',
                    'In, think, out: you give it something, the processor works on it, and it gives you an answer',
                    'A smartphone, an ATM, a supermarket till and a TV decoder are all computers',
                    'Hardware is what you can touch. Software is the instructions inside, such as apps and games',
                    'Main parts: screen, keyboard, mouse, processor (the brain), memory (the top of your desk) and storage (the cupboard)',
                    'A phone has all these parts too. Its screen is also its keyboard'
                ],
                tryIt: {
                    title: 'Find three computers',
                    steps: [
                        'At home or on the road, find three things that are computers.',
                        'For each one, say what goes in and what comes out.',
                        'Bonus: find one that is not a laptop or a phone.'
                    ]
                },
                glossary: [
                    { term: 'Computer', meaning: 'A machine that follows instructions', example: 'A phone, a laptop, an ATM' },
                    { term: 'Processor', meaning: 'The part that does the thinking, like the brain of the computer', example: 'It works out the answer when you press = on a calculator' },
                    { term: 'Hardware', meaning: 'The parts of a computer you can touch', example: 'The screen, keyboard and mouse' },
                    { term: 'Software', meaning: 'The instructions inside a computer that you cannot touch', example: 'WhatsApp, a game, the camera app' }
                ]
            })
        ]
    },

    // ------------------------------------------------------------------ LESSON 2 (+ quiz 1)
    {
        id: 'm2', number: 2, title: 'Your first steps', blurb: 'Switch on, use the mouse, keyboard and touch screen, and switch off safely.',
        items: [
            video(2, 'Lesson 2: Your first steps', 5, {
                summary: 'Press the power button once and wait patiently; type the password if asked and press Enter. With the mouse you point, click (choose), double click (open) and drag (hold, move, let go). On a phone your finger is the mouse: tap, press and hold, swipe to scroll, and pinch to zoom. Start with five things on the keyboard: the space bar, Enter, Backspace, Shift and the letters and numbers. The blinking line is the cursor. Keep good habits: clean dry hands, no food or drink, sit up straight, rest your eyes every 20 minutes, and be gentle. Switch off safely: save your work, choose Shut down, and never just pull the plug.',
                points: [
                    'Press the power button once, then wait. Do not press it again and again',
                    'Mouse: point, click to choose, double click to open, drag to move',
                    'Touch screen: tap, press and hold, swipe, pinch',
                    'Keys: space bar (gap), Enter (new line or go), Backspace (rub out), Shift (capital letter)',
                    'The cursor is the blinking line that shows where your next letter goes',
                    'Good habits: clean hands, no food or drink, sit straight, rest your eyes every 20 minutes',
                    'Switch off safely with Shut down. Never just pull the plug'
                ],
                tryIt: {
                    title: 'Your first instructions',
                    steps: [
                        'Switch on a computer, or open a phone.',
                        'Open something with a double click, or a tap.',
                        'Type your first name with a capital letter, then a space, then your age.',
                        'Use Backspace to fix one mistake.'
                    ]
                },
                glossary: [
                    { term: 'Double click', meaning: 'Two quick presses of the left mouse button, to open something', example: 'Opening the writing app from its icon' },
                    { term: 'Cursor', meaning: 'The blinking line that shows where your next letter will go', example: 'It moves along as you type your name' },
                    { term: 'Swipe', meaning: 'Sliding your finger on a touch screen to move through a page', example: 'Scrolling through WhatsApp messages' }
                ]
            }),
            {
                id: 'd2-quiz', kind: 'quiz', title: 'Quiz: Lessons 1 and 2', minutes: 5,
                questions: [
                    q('d2q1', 'A computer is a machine that...', ['makes food for us', 'follows instructions', 'thinks and feels like a person', 'only works on the internet'], 1, 'A computer follows instructions, very fast, but it does not think or feel like a person.'),
                    q('d2q2', 'What are the three steps of how every computer works?', ['Start, play, stop', 'Type, print, save', 'In, think, out', 'Open, shut, sleep'], 2, 'You give it something (in), the processor works on it (think), and it gives an answer (out).'),
                    q('d2q3', 'Which one is software?', ['The keyboard', 'The screen', 'WhatsApp', 'The mouse'], 2, 'Software is the instructions inside that you cannot touch, like apps.'),
                    q('d2q4', 'Which part of a computer does the thinking?', ['The processor', 'The speaker', 'The screen', 'The mouse'], 0, 'The processor is like the brain of the computer.'),
                    q('d2q5', 'What does a double click usually do?', ['Switches off the computer', 'Opens something', 'Deletes a file', 'Makes a capital letter'], 1, 'Two quick presses of the left button open things, like opening a door.'),
                    q('d2q6', 'Which key rubs out the letter before the cursor?', ['Enter', 'Shift', 'Backspace', 'Space bar'], 2, 'Backspace removes the letter just before the blinking cursor.'),
                    q('d2q7', 'What is the safe way to switch off a computer?', ['Pull out the plug', 'Close the lid and walk away', 'Save your work, then choose Shut down', 'Press the power button many times'], 2, 'Save first, then Shut down, and wait for the screen to go dark.')
                ]
            }
        ]
    },

    // ------------------------------------------------------------------ LESSON 3
    {
        id: 'm3', number: 3, title: 'Files, folders and apps', blurb: 'Make something, keep it safe, and find it again.',
        items: [
            video(3, 'Lesson 3: Files, folders and apps', 4, {
                summary: 'An app, or program, is a tool for one kind of job, just as a hoe is for digging and a pen is for writing. Each app has an icon you double click or tap. A file is one thing you made and kept, such as a letter, a photo or a song. A folder holds files together, like a school bag holds exercise books, and a folder can hold other folders. If you do not save your work you can lose it, because memory is cleared when the power goes off; saving puts your work into storage. Give every file a clear name, and keep a second copy (a backup) of work that matters.',
                points: [
                    'An app (application or program) is a tool for one kind of job',
                    'A file is one thing you made and kept. A folder holds files together',
                    'A folder can hold other folders: School, then English, Maths and Science',
                    'Save early and save often. Unsaved work can be lost when the power goes off',
                    'Give files clear names, like "Amina English letter", not "Document 1"',
                    'Keep a backup of important work, on a flash disk or saved online'
                ],
                tryIt: {
                    title: 'Make, save and find',
                    steps: [
                        'Make a folder called School.',
                        'Type three sentences about your family in a writing app.',
                        'Save it in your School folder with a clear name.',
                        'Close everything, then find your file and open it again.'
                    ]
                },
                glossary: [
                    { term: 'App', meaning: 'A program on a computer or phone for one kind of job', example: 'A calculator app, a camera app' },
                    { term: 'File', meaning: 'One thing you made and kept on a computer', example: 'A letter, a photo, a song' },
                    { term: 'Folder', meaning: 'A place that holds files together', example: 'A folder called School with your English work inside' },
                    { term: 'Backup', meaning: 'A second copy of important work, kept somewhere else', example: 'A copy of your project on a flash disk' }
                ]
            })
        ]
    },

    // ------------------------------------------------------------------ LESSON 4 (+ quiz 2)
    {
        id: 'm4', number: 4, title: 'The internet', blurb: 'How computers talk to each other, and how to find good information.',
        items: [
            video(4, 'Lesson 4: The internet', 5, {
                summary: 'The internet is millions of computers around the world joined together to share information, like the roads that join every town in Uganda. Information travels in small pieces and is put back together at the other end. You join through mobile data (bundles) or Wi-Fi. A browser, such as Chrome, is like a taxi that takes you to websites, and every website has its own address. A search engine such as Google finds pages that match your keywords, so choose clear words. Anyone can put anything online, so check: who wrote it, can you find it in two other good places, is it an advert, and does it sound too amazing? Email is a letter over the internet; messaging apps like WhatsApp are for short messages, only with people you know.',
                points: [
                    'The internet: millions of computers joined together, sharing information',
                    'Join with mobile data or Wi-Fi. Watch videos on Wi-Fi when you can',
                    'A browser takes you to websites. Every website has an address, like welileschoolofai.org',
                    'Search with clear keywords: "how to grow beans in Uganda in the rainy season", not just "beans"',
                    'Check before you believe: who wrote it, two other good sources, is it an advert, is it too amazing?',
                    'Email addresses look like name@gmail.com. Message only people you know and trust'
                ],
                tryIt: {
                    title: 'Search like a pro',
                    steps: [
                        'With a grown-up nearby, open a browser.',
                        'Search: "three facts about the source of the Nile".',
                        'Find one fact on two different good websites.',
                        'Say who wrote each website.'
                    ]
                },
                glossary: [
                    { term: 'Internet', meaning: 'Millions of computers joined together to share information', example: 'Sending a photo to a cousin in Gulu' },
                    { term: 'Browser', meaning: 'The app that takes you to websites', example: 'Chrome' },
                    { term: 'Search engine', meaning: 'A website that finds pages matching your words', example: 'Google' },
                    { term: 'Keywords', meaning: 'The words you type to search', example: 'grow beans Uganda rainy season' }
                ]
            }),
            {
                id: 'd4-quiz', kind: 'quiz', title: 'Quiz: Lessons 3 and 4', minutes: 5,
                questions: [
                    q('d4q1', 'What is a folder?', ['A kind of keyboard', 'A place that holds files together', 'A website', 'A type of password'], 1, 'A folder holds files together, like a school bag holds exercise books.'),
                    q('d4q2', 'Why should you save your work often?', ['It makes the computer faster', 'Unsaved work can be lost when the power goes off', 'Saving sends it to your teacher', 'Saving makes the letters bigger'], 1, 'Memory is cleared when the power goes off. Saving puts your work into storage.'),
                    q('d4q3', 'Which is the best name for a file?', ['Document 1', 'aaaa', 'Brian Maths homework week 3', 'New file'], 2, 'A good name tells you what is inside, so you can find it later.'),
                    q('d4q4', 'What is the internet?', ['One very big computer in Kampala', 'A TV channel', 'Millions of computers joined together to share information', 'A kind of battery'], 2, 'The internet joins millions of computers, like roads join towns.'),
                    q('d4q5', 'What is a browser?', ['An app that takes you to websites', 'A part inside the computer', 'A kind of password', 'A printer'], 0, 'A browser such as Chrome is like a taxi that takes you to websites.'),
                    q('d4q6', 'Which search will give the most useful results?', ['beans', 'how to grow beans in Uganda in the rainy season', 'plants', 'help'], 1, 'Clear keywords give clear results.'),
                    q('d4q7', 'You read an amazing fact on one website. What should you do?', ['Believe it straight away', 'Share it with everyone', 'Check it in two other good places', 'Forget it'], 2, 'Anyone can put anything online, so check before you believe.')
                ]
            }
        ]
    },

    // ------------------------------------------------------------------ LESSON 5
    {
        id: 'm5', number: 5, title: 'Safe and kind online', blurb: 'Protect your private things, spot tricks, and treat people well.',
        items: [
            video(5, 'Lesson 5: Safe and kind online', 4, {
                summary: 'Some things are private and never shared with strangers online: your home address, school name, phone number, passwords and mobile money PIN, photos of yourself, and your full name with your birthday. A strong password is long and easy to remember, such as three or four random words and a number (blue-goat-dances-7); weak ones are 12345, your name or your birthday. Tricksters send messages like "You have won a prize", "I sent you money by mistake", or "Hurry, your account closes today", and people online can pretend to be anyone. When something feels wrong: Stop, Think, Tell a trusted grown-up. Be kind online: think before you post, because the internet remembers, and never forward hurtful things.',
                points: [
                    'Never share your address, school, phone number, passwords, PIN or photos with strangers online',
                    'Strong password: three or four random words and a number, like blue-goat-dances-7',
                    'Never share your password or PIN, not even with your best friend',
                    'Common tricks: a prize you never entered, money "sent by mistake", "hurry, your account closes today"',
                    'Stop. Think. Tell a parent, teacher or trusted grown-up. You will never be in trouble for asking',
                    'Think before you post: it is like paint that never comes off. Be kind, and block and report bullies'
                ],
                tryIt: {
                    title: 'Make your own passphrase',
                    steps: [
                        'Think of three random words that make a funny picture together.',
                        'Add a number you will remember.',
                        'Say it in your head a few times. Do not write it where others can see it.',
                        'Tell a grown-up about one trick message you or your family have seen.'
                    ]
                },
                glossary: [
                    { term: 'Private information', meaning: 'Things that belong only to you and your family', example: 'Your home address, your PIN' },
                    { term: 'Passphrase', meaning: 'A password made of several random words, long and easy to remember', example: 'blue-goat-dances-7' },
                    { term: 'Scam', meaning: 'A trick to take your money or your information', example: '"I sent you money by mistake, send it back"' },
                    { term: 'Cyberbullying', meaning: 'Being unkind to someone online again and again', example: 'Posting hurtful comments about a classmate' }
                ]
            })
        ]
    },

    // ------------------------------------------------------------------ LESSON 6 (+ quiz 3)
    {
        id: 'm6', number: 6, title: 'A first look at AI', blurb: 'What AI is, how it learns, where you meet it, and how to use it wisely.',
        items: [
            video(6, 'Lesson 6: A first look at AI', 5, {
                summary: 'AI, artificial intelligence, is a computer that has learned from examples, so it can do jobs that normally need human thinking. It learns the way a child learns what a mango is: by seeing many examples, finding the pattern, and then making a good guess about something new. But a guess can be wrong. You already meet AI in Google Maps, translation apps, face unlock, crop doctor apps, mobile money fraud checks and chatbots like ChatGPT and Gemini. Ask AI clearly: say what you want, how much, and who it is for. Four golden rules: AI can be wrong, so check; keep private things private; let AI help you learn, not think for you; and not every picture or voice is real. AI is a tool, and you are in charge.',
                points: [
                    'AI (artificial intelligence) is a computer that has learned from examples',
                    'It learns like a child learns what a mango is: many examples, find the pattern, make a good guess',
                    'Everyday AI: Google Maps, translation, face unlock, crop doctor apps, fraud checks, chatbots',
                    'Ask clearly: "Tell me three facts about elephants, in simple words, for a P7 pupil."',
                    'Rule 1: AI can be wrong. Check with a teacher, a book or two good websites',
                    'Rule 2: never type your name, address, school or passwords into AI',
                    'Rule 3: let AI help you learn, not do your homework. Rule 4: AI can make fake pictures and voices',
                    'AI is a tool. You are in charge'
                ],
                tryIt: {
                    title: 'Ask a good question',
                    steps: [
                        'With a grown-up, open a chatbot such as ChatGPT or Gemini (or write your question on paper).',
                        'Ask: "Tell me three facts about the Uganda Kob, in simple words, for a P7 pupil."',
                        'Check one of the facts in a book or on two good websites. Was the AI right?'
                    ]
                },
                glossary: [
                    { term: 'AI', meaning: 'Artificial intelligence: a computer that learned from examples to do jobs that need thinking', example: 'Google Maps finding the quickest road' },
                    { term: 'Chatbot', meaning: 'An AI app you type a question to, and it answers', example: 'ChatGPT, Gemini' },
                    { term: 'Fake (deepfake)', meaning: 'A picture, video or voice made by AI that looks or sounds real', example: 'A video of a famous person saying something they never said' }
                ]
            }),
            {
                id: 'd6-quiz', kind: 'quiz', title: 'Quiz: Lessons 5 and 6', minutes: 5,
                questions: [
                    q('d6q1', 'Which is the strongest password?', ['12345', 'My own name', 'My birthday', 'blue-goat-dances-7'], 3, 'Random words and a number are long, hard to guess and easy to remember.'),
                    q('d6q2', 'A message says: "You have won a prize! Click here." What do you do?', ['Click quickly', 'Send it to ten friends', 'Stop, do not click, and tell a grown-up', 'Type my phone number'], 2, 'Stop. Think. Tell. You cannot win a game you never entered.'),
                    q('d6q3', 'Which of these is safe to share with a stranger online?', ['Your home address', 'Your mobile money PIN', 'Your favourite colour', 'Your school name'], 2, 'Your address, school and PIN are private. A favourite colour cannot be used to find you or trick you.'),
                    q('d6q4', 'Posting something online is like...', ['Writing in sand', 'Writing on a wall in paint that never comes off', 'Whispering a secret', 'Drawing on a chalkboard'], 1, 'Even if you delete it, someone may have kept a copy. Think before you post.'),
                    q('d6q5', 'How does AI learn?', ['It goes to school', 'From lots and lots of examples', 'A person types every answer by hand', 'It does not learn'], 1, 'Like a child learning what a mango is, AI learns from many examples.'),
                    q('d6q6', 'A chatbot gives you a fact for your homework. What should you do?', ['Copy it without reading', 'Check it with a teacher, a book or two good websites', 'Believe it, because computers are always right', 'Share it online'], 1, 'AI can be wrong, and can even make up facts. Always check.'),
                    q('d6q7', 'Which is the best way to use AI for homework?', ['Let it write all your answers', 'Ask it to explain a hard idea, then do the work yourself', 'Give it your teacher\'s phone number', 'Never read what it says'], 1, 'Let AI help you learn, not think for you.')
                ]
            }
        ]
    }
];
