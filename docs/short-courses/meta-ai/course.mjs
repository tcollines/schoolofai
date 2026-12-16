// Meta AI: Use the AI inside WhatsApp, Facebook and Instagram. Slides, narration, notes, quizzes and final pool.
// Slides: beat 0 shows the slide; each later beat reveals the next element (item i appears with beat i+1).
// Build: see docs/short-courses/README.md.

export const META = {
  slug: 'meta-ai', prefix: 'ma', cert: 'META', file: 'metaAiCourse', transcriptsName: 'META_AI_TRANSCRIPTS',
  title: 'Meta AI: Use the AI Inside WhatsApp, Facebook and Instagram',
  short: 'Meta AI',
  tagline: 'The AI assistant is already inside the apps you use every day. Learn to ask it well, create images, use it for your family and your business, and keep your chats private and safe. Free, on your phone, with a certificate.',
  hours: 'About 2 hours',
  level: 'Beginner',
  heroTitle: 'The AI already in your WhatsApp, used well.',
  spokenToWritten: [['Meta A I', 'Meta AI'], ['What\'s App', 'WhatsApp'], ['Wi-Fi', 'Wi-Fi']],
  outcomes: [
    'Find Meta AI in WhatsApp, Facebook, Instagram and Messenger, and know what it can and cannot do',
    'Ask clear questions in a one-to-one chat, and use Meta AI carefully in group chats',
    'Create and edit images with Meta AI, and label AI images honestly',
    'Use Meta AI to write posts, product descriptions and customer replies for a small business',
    'Check answers before you rely on them, and spot AI fakes',
    'Understand what Meta AI can see, keep private information out, and build a weekly routine'
  ],
  audience: [
    'Anyone who uses WhatsApp, Facebook or Instagram every day',
    'Small business owners who sell and talk to customers on WhatsApp',
    'Parents and students who want quick, careful help with questions',
    'People who have seen the Meta AI circle and wondered what it does'
  ],
  faq: [
    { q: 'Does Meta AI cost money?', a: 'Meta AI is free inside WhatsApp, Facebook, Instagram and Messenger. Normal data charges apply. The course and the certificate are free too, sponsored by Welile Technologies.' },
    { q: 'I cannot see Meta AI on my phone. What do I do?', a: 'Update WhatsApp from the official app store. Meta is rolling Meta AI out gradually, so some people get it later than others, even in the same country. You can still follow the course and try the tasks at meta.ai in a browser.' },
    { q: 'Can Meta AI read my private chats?', a: 'No. Your personal messages stay end-to-end encrypted. Meta AI only sees the messages you send to it, or the messages in a group that mention @Meta AI. Lesson 5 explains this in detail.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, a small task after each, three quick quizzes and the final assessment.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly and anyone can verify it online.' },
    { q: 'Is this course made by Meta?', a: 'No. It is an independent course by Welile School of AI. Meta AI, WhatsApp, Facebook and Instagram are products of Meta. Features change often and vary by country, so if something looks different on your phone, look for the same idea nearby.' }
  ]
};

export const MODULES = [
  { title: 'Find it and talk to it', blurb: 'Where Meta AI lives, what it is good at, and how to chat with it well.', lessons: [1, 2], quiz: [
    ['Where can you find Meta AI?', ['Only on a computer', 'Inside WhatsApp, Facebook, Instagram and Messenger, and at meta.ai', 'Only on TV', 'Only in the Play Store as a separate paid app'], 1, 'It is built into the apps you already use.'],
    ['You cannot see Meta AI in your WhatsApp. What is the first thing to do?', ['Download a different app from a link', 'Update WhatsApp from the official app store; it may also not have reached you yet', 'Buy a new phone', 'Send your PIN to WhatsApp support'], 1, 'Meta rolls it out gradually. Update first, and be patient.'],
    ['Meta AI is powered by...', ['A team of people typing answers', 'A large language model made by Meta, called Llama', 'Google search only', 'Your phone\'s calculator'], 1, 'It predicts answers from patterns, like other chatbots, so it can be wrong.'],
    ['Which question will get the most useful answer?', ['Food', 'Recipe', 'I have rice, beans, tomatoes and onions. Give me a cheap dinner idea for four people with simple steps.', 'Help'], 2, 'Give it the details it cannot know.'],
    ['In a WhatsApp group, what can Meta AI see?', ['Every message in the group', 'Only the messages that mention @Meta AI, plus a little context you share', 'All your other chats', 'Your contacts\' photos'], 1, 'It only sees what you deliberately send to it.'],
    ['Before you use Meta AI in a family or work group, it is polite to...', ['Use it without telling anyone', 'Let the group know, and avoid sharing other people\'s private details with it', 'Add strangers', 'Forward its answers to everyone you know'], 1, 'Respect the group: be open and protect people\'s privacy.']
  ] },
  { title: 'Create and do business', blurb: 'Make images, and use Meta AI for posts, products and customer replies.', lessons: [3, 4], quiz: [
    ['How do you ask Meta AI for a picture?', ['Send it your camera roll', 'Describe the picture in words, for example "Imagine a bright juice stall at sunrise, watercolour style"', 'It cannot make pictures', 'Pay for each picture'], 1, 'Describe the subject, the setting and the style.'],
    ['Which is a responsible use of an AI image?', ['A fake photo of a real politician saying something', 'A clearly labelled illustration for a poster about your bakery', 'A fake receipt', 'A picture of your neighbour doing something they never did'], 1, 'Create, do not deceive. Never fake real people or documents.'],
    ['Why should you label AI images as AI?', ['It is not necessary', 'So people are not misled into thinking they are real photos', 'To make them load faster', 'To get more likes'], 1, 'Honesty builds trust with your customers.'],
    ['A good request for a product description includes...', ['Only the product name', 'What it is, who it is for, the price, and the tone and length you want', 'Your mobile money PIN', 'Nothing, it will guess'], 1, 'Role, task, context and format work here too.'],
    ['Meta AI drafts a reply for a customer. What should you do before sending it?', ['Send it straight away', 'Read it, check the price and details, and make it sound like you', 'Send it to all your contacts', 'Delete the customer\'s chat'], 1, 'You are responsible for what you send.'],
    ['Which is a good use of Meta AI for a small business?', ['Writing fake customer reviews', 'Planning a week of posts and drafting captions you then check', 'Copying a competitor\'s photos', 'Sending messages to people who never agreed to hear from you'], 1, 'Use it to plan and draft honest content.']
  ] },
  { title: 'Stay safe and make it a habit', blurb: 'Check answers, protect privacy, spot fakes and build your routine.', lessons: [5, 6], quiz: [
    ['Meta AI gives you a fact about a medicine. What should you do?', ['Follow it exactly', 'Use it to prepare questions, and confirm with a pharmacist, nurse or doctor', 'Share it in all your groups', 'Double the dose to be safe'], 1, 'For health, money and law, talk to a qualified person.'],
    ['Are your normal WhatsApp chats with friends shared with Meta AI?', ['Yes, all of them', 'No. Personal messages stay end-to-end encrypted; Meta AI only sees what you send to it or mention it in', 'Only on Sundays', 'Only voice notes'], 1, 'You choose what Meta AI sees.'],
    ['Which of these should you NOT send to Meta AI?', ['A question about how to grow tomatoes', 'Your mobile money PIN, ID number or a friend\'s private details', 'A request for a birthday message', 'A question about history'], 1, 'Private information stays out of every AI chat.'],
    ['A video shows a famous person promising to double your money. What is the safest response?', ['Send money quickly before the offer ends', 'Treat it as a likely AI fake or scam, do not pay, and check official sources', 'Forward it to family', 'Reply with your account details'], 1, 'Deepfakes of famous people are a common scam.'],
    ['What makes a good weekly Meta AI routine?', ['Using it for everything without checking', 'A few real tasks each week, saved requests that work, and checking what matters', 'Never using it', 'Only using it for jokes'], 1, 'Small, regular, checked use builds skill.'],
    ['Who is responsible for what you post or send after Meta AI helped?', ['Meta', 'Meta AI', 'You', 'Nobody'], 2, 'AI drafts. You decide.']
  ] }
];

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'ma0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Meta AI', icon: '👋', line: 'The AI already inside your favourite apps',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Meta AI', sub: 'Use the AI inside WhatsApp, Facebook and Instagram, wisely', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. We are really glad you are here.',
        'This is Meta A I, a free course from Welile School of A I. In about two hours, you will learn to use the A I assistant that is already inside the apps you use every day: What\'s App, Facebook, Instagram and Messenger.'
      ] },
    { type: 'big', eyebrow: 'Why this course', title: 'Millions already have AI in their pocket. Few use it well.', emoji: '📱', lines: ['No new app. No new account. Just the right skills.'],
      beats: [
        'Here is why this course matters. Millions of people in Uganda use What\'s App every single day. Many of them already have an A I assistant inside it, shown as a small coloured circle. But very few people know how to use it well, or how to use it safely.',
        'You do not need a new app, or a new account. You need the right skills. That is what we will build together.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['Meet Meta AI', 'Where it lives and what it can do'],
        ['Chat with it well', 'Clear questions, and group chats'],
        ['Create images', 'Imagine, edit, and label honestly'],
        ['Meta AI for your business', 'Posts, products and replies'],
        ['Privacy, checking and fakes', 'What it sees, and what to check'],
        ['Your Meta AI routine', 'Make it a habit that helps']],
      beats: [
        'Here is our journey. Six short lessons.',
        'First, we meet Meta A I, and find it on your phone.',
        'Then, we learn to chat with it well, including in group chats.',
        'Then, we create images, and learn to label them honestly.',
        'Then, we use it for a small business: posts, product descriptions and customer replies.',
        'Then, we look carefully at privacy, at checking answers, and at spotting fakes.',
        'And finally, we build a simple routine, so it keeps helping you after the course.'
      ] },
    { type: 'list', eyebrow: 'How it works', title: 'Watch, try, check', items: [
        ['Watch a short lesson', 'Pause and replay whenever you like'],
        ['Try it on your phone', 'A small real task after every lesson'],
        ['Take a short quiz', 'After every two lessons, retake as often as you like'],
        ['Final assessment and certificate', '20 questions, 80% to pass, certificate at once']],
      beats: [
        'Here is how the course works.',
        'You watch a short lesson. Pause and replay it whenever you like.',
        'Then you try it yourself, on your own phone, with a small real task. That is where the learning happens.',
        'After every two lessons there is a short quiz. You need seventy percent, and you can retake it as often as you like.',
        'At the end, a final assessment of twenty questions. Score eighty percent, and your certificate is ready at once, with a number anyone can verify.'
      ] },
    { type: 'big', eyebrow: 'Before we start', title: 'Update WhatsApp, and keep it open as you learn.', lines: ['Meta AI arrives gradually. If you do not see it yet, you can use meta.ai in your browser.'],
      beats: [
        'Before we start, please update What\'s App from the official app store, and keep it open as you study.',
        'Meta is adding Meta A I to phones gradually, so some people get it later than others, even in the same town. If you do not see it yet, do not worry. You can follow along at meta dot A I in your browser. Let us begin.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'ma1-l1', n: 1, mod: 'Lesson 1', title: 'Meet Meta AI', icon: '🔵', line: 'Where it lives and what it can do',
  summary: 'Meta AI is an AI assistant made by Meta, the company behind WhatsApp, Facebook, Instagram and Messenger. It appears as a blue and purple circle in the chats screen of WhatsApp and in the search bars of Facebook, Instagram and Messenger, and also at meta.ai and in the Meta AI app. It is powered by Meta\'s large language model, Llama, which learned patterns from huge amounts of text and writes by predicting likely words: fast and fluent, but sometimes wrong. It can answer questions, explain, write and rewrite, translate, plan, create images, and search the web for some answers. It is rolled out gradually, so update the app and be patient if you do not see it yet.',
  points: [
    'Meta AI is an assistant made by Meta, inside WhatsApp, Facebook, Instagram and Messenger',
    'Look for the blue and purple circle, or the search bar; also meta.ai and the Meta AI app',
    'It runs on Meta\'s Llama model: it predicts likely words, so it can be confidently wrong',
    'Good at: questions, explaining, writing, translating, planning, images',
    'It is free; normal data charges apply',
    'Not there yet? Update the app from the official store; it arrives gradually'
  ],
  tryIt: { title: 'Find it and say hello', steps: [
    'Update WhatsApp, then look for the blue and purple circle on the Chats screen (or open meta.ai).',
    'Ask: "What can you help me with? Give me five examples for someone in Uganda."',
    'Ask: "What are you not good at?" Read both answers carefully.'
  ] },
  glossary: [
    ['Meta', 'The company that owns WhatsApp, Facebook, Instagram and Messenger', 'Meta made Meta AI'],
    ['AI assistant', 'A program you chat with that answers, writes and creates', 'Meta AI, ChatGPT, Gemini'],
    ['Llama', 'The large language model, made by Meta, that powers Meta AI', 'Meta AI uses Llama to write its answers'],
    ['Roll-out', 'When a new feature reaches people gradually, not all at once', 'Your friend has it today, you get it next month']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'Meet Meta AI', sub: 'Where it lives, how it works, and what it can do',
      beats: [
        'Welcome to lesson one. Today we meet Meta A I.',
        'By the end of this lesson, you will know where to find it, how it produces its answers, and what it is good at.'
      ] },
    { type: 'big', eyebrow: 'A story', title: 'Joseph wanted a recipe. He found a helper.', emoji: '🍲', lines: ['He tapped the coloured circle in WhatsApp, listed what was in his kitchen, and had a dinner plan in seconds.'],
      beats: [
        'Let me start with a story. Joseph is a student in Mbarara. It is evening, he is hungry, and all he has is rice, beans, two tomatoes and an onion.',
        'He notices a small coloured circle on his What\'s App chats screen, taps it, and types what is in his kitchen. In a few seconds he has a simple dinner plan, with steps. That circle is Meta A I. And he did not install anything new.'
      ] },
    { type: 'cards', eyebrow: 'Where it lives', title: 'Look for the circle', cols: 2, cards: [
        ['💬', 'WhatsApp', 'The blue and purple circle on the Chats screen'],
        ['📘', 'Facebook and Messenger', 'In the search bar and in chats'],
        ['📸', 'Instagram', 'In search and in direct messages'],
        ['🌐', 'meta.ai and its app', 'In any browser, or the Meta AI app']],
      beats: [
        'So where does Meta A I live? Look for a small blue and purple circle.',
        'In What\'s App, it sits on the Chats screen, usually at the bottom right, above the new chat button. Tap it to start a chat.',
        'In Facebook and Messenger, you will find it in the search bar, and in chats.',
        'In Instagram, it is in search and in direct messages.',
        'And you can also use it in any browser at meta dot A I, or in the Meta A I app. The exact place can move when the apps update, so if it is not where we said, look nearby.'
      ] },
    { type: 'flow', eyebrow: 'How it works', title: 'Like other chatbots, it predicts words', steps: [
        ['📚', 'LEARN', 'Trained on a huge amount of text'],
        ['🦙', 'LLAMA', 'Meta\'s own language model'],
        ['✍️', 'PREDICT', 'Writes the most likely next words']],
      beats: [
        'How does it work? Meta A I is a chatbot, like Chat G P T or Gemini.',
        'It was trained on a huge amount of text, and learned patterns from it.',
        'It runs on Meta\'s own language model, called Llama.',
        'When you ask a question, it writes the answer by predicting the most likely next words. That makes it fast and fluent. But it also means it can sound certain and still be wrong. Keep that in mind, and we will practise checking in lesson five.'
      ] },
    { type: 'cards', eyebrow: 'What it can do', title: 'Six things to try', cols: 3, cards: [
        ['❓', 'Answer', 'Questions, explained simply'],
        ['✍️', 'Write', 'Messages, posts, captions'],
        ['🌍', 'Translate', 'Between widely used languages'],
        ['🗓️', 'Plan', 'Meals, trips, study, events'],
        ['🎨', 'Create', 'Images from your words'],
        ['🔎', 'Look things up', 'Some answers from the web']],
      beats: [
        'What can it do? Here are six things to try.',
        'Answer questions, and explain things simply.',
        'Write and rewrite: messages, posts and captions.',
        'Translate, especially between widely used languages like English, French and Swahili. It is weaker in some local languages, so check important translations with a fluent speaker.',
        'Plan: meals, trips, study timetables and events.',
        'Create images from your words. We will do that in lesson three.',
        'And look some things up on the web. Even then, check important facts yourself.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Find it and say hello', items: [
        'Update WhatsApp, then tap the coloured circle (or open meta.ai)',
        'Ask: "What can you help me with? Give five examples for someone in Uganda."',
        'Ask: "What are you not good at?"'],
      beats: [
        'Now it is your turn. Pause the video.',
        'Update What\'s App, and tap the coloured circle on the Chats screen. Or open meta dot A I in your browser.',
        'Ask: what can you help me with? Give me five examples, for someone in Uganda.',
        'Then ask: what are you not good at? Read both answers carefully. You have taken your first step. In the next lesson, we learn to ask it well.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'ma2-l1', n: 2, mod: 'Lesson 2', title: 'Chat with it well', icon: '💬', line: 'Clear questions, follow-ups and group chats',
  summary: 'Meta AI gives better answers when you give it what it cannot know: who it is for, your situation, the facts, and the shape you want (length, tone, language, list or steps). Treat the chat as a conversation: improve a weak answer with follow-ups such as "shorter", "simpler", "for a P6 child", "in Swahili" or "as a checklist". In a group chat you can type @Meta AI to ask it something; only messages that mention it (and what you choose to share) are sent to Meta AI, not the rest of the group\'s messages. Tell the group before you use it, never share other people\'s private details with it, and remember others will see its answer.',
  points: [
    'Give it the details it cannot know: who, your situation, the facts',
    'Say the shape you want: length, tone, language, list, steps or table',
    'Improve with follow-ups: shorter, simpler, friendlier, in Swahili, as a checklist',
    'In a group, type @Meta AI to ask it; only those messages go to Meta AI',
    'Tell the group, keep other people\'s private details out, and remember everyone sees the answer',
    'You can use voice to talk, and in some places it can reply by voice'
  ],
  tryIt: { title: 'Ask, then improve', steps: [
    'Ask Meta AI a real question from your life, with the details and the shape you want.',
    'Improve the answer with two follow-ups, for example "simpler" and "as a checklist".',
    'Optional: in a group where everyone agrees, try @Meta AI with a harmless question, like a quiz for a family game night.'
  ] },
  glossary: [
    ['Follow-up', 'A new instruction that improves the answer you already have', '"Make it shorter and friendlier"'],
    ['@mention', 'Typing @ and a name to call someone into a group chat', '@Meta AI, suggest a menu for Saturday'],
    ['Context', 'Details and background the AI cannot know unless you say them', 'Your budget, the number of people'],
    ['End-to-end encryption', 'Only the people in the chat can read the messages, not even WhatsApp', 'Your personal chats with friends']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Chat with it well', sub: 'Clear questions, follow-ups, and group chats',
      beats: [
        'Welcome to lesson two. Today we learn to talk to Meta A I in a way that gets genuinely useful answers.',
        'By the end, you will be able to ask clear questions, improve weak answers, and use Meta A I respectfully in group chats.'
      ] },
    { type: 'compare', eyebrow: 'The secret', title: 'Give it what it cannot know', left: ['😕', 'Vague', '"Give me a budget."'], right: ['🎯', 'Clear', '"I earn 600,000 shillings a month and pay 200,000 rent. Make a simple monthly budget for a single person in Kampala, with savings, as a short list."'], note: 'Who, your situation, the facts, and the shape you want.',
      beats: [
        'Here is the secret to good answers: give Meta A I the things it cannot possibly know.',
        'A vague question, like: give me a budget, gets a vague answer, because it has to guess everything.',
        'A clear question says who it is for, the real numbers, and the shape you want: I earn six hundred thousand shillings a month, and pay two hundred thousand in rent. Make a simple monthly budget for a single person in Kampala, with savings, as a short list.',
        'So remember four things. Who it is for. Your situation. The facts. And the shape you want.'
      ] },
    { type: 'list', eyebrow: 'Shape the answer', title: 'Follow-ups that work', items: [
        ['Shorter', 'or with more detail'],
        ['Simpler', 'or for a P6 child'],
        ['Friendlier', 'or more formal'],
        ['In Swahili', 'or in French'],
        ['As a checklist', 'or as steps, or a table']],
      beats: [
        'You do not need a perfect question the first time. Think of it as a conversation. If the answer is not right, shape it with a follow-up.',
        'Say: shorter. Or: give me more detail.',
        'Say: simpler. Or: explain it for a primary six child.',
        'Say: friendlier. Or: more formal, for my manager.',
        'Say: in Swahili. Or: in French.',
        'Or say: as a checklist, as steps, or as a table. Each follow-up gets you closer to exactly what you need.'
      ] },
    { type: 'big', eyebrow: 'In group chats', title: 'Type <span class="violet">@Meta AI</span> to ask it in a group', lines: ['Only the messages that mention it are sent to Meta AI.', 'The rest of the group\'s chat stays private.'],
      beats: [
        'Now, group chats. In many groups you can type at, Meta A I, and then your question. For example: at Meta A I, suggest five fun questions for our family quiz night.',
        'Here is what is important to understand. Only the messages that mention Meta A I are sent to it.',
        'The rest of the group\'s conversation stays private, protected by end-to-end encryption, like your other chats.'
      ] },
    { type: 'list', eyebrow: 'Group manners', title: 'Be a good group member', items: [
        ['Say you are using it', 'Some people prefer not to'],
        ['Keep others\' details out', 'No names with phone numbers, no private stories'],
        ['Everyone sees the answer', 'Check it before people act on it']],
      check: true,
      beats: [
        'Because a group is shared, use Meta A I with good manners.',
        'Tell the group you are using it. Some people are not comfortable with A I, and that is their right.',
        'Never share other people\'s private details with it: no names with phone numbers, no private family stories, no photos of people who did not agree.',
        'And remember that everyone in the group sees its answer. If it gives a date, a price or a fact that people will act on, check it first.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Ask, then improve', items: [
        'Ask a real question, with the details and the shape you want',
        'Improve it with two follow-ups',
        'Optional: try @Meta AI in a group where everyone agrees'],
      beats: [
        'Your turn. Pause the video.',
        'Ask Meta A I a real question from your life, with the details and the shape you want.',
        'Improve the answer with two follow-ups, such as: simpler, and as a checklist.',
        'And if you like, in a group where everyone agrees, try at Meta A I with a harmless question, like a quiz for family games night. Then take the first short quiz, and I will see you in lesson three.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'ma3-l1', n: 3, mod: 'Lesson 3', title: 'Create images', icon: '🎨', line: 'Imagine, edit, and label honestly',
  summary: 'Meta AI can create images from a description. In a chat, describe the picture: the subject, the setting, the style and the mood, for example "Imagine a bright juice stall at sunrise in Entebbe, watercolour style, happy and fresh." Improve it with follow-ups ("make the colours warmer", "add mangoes"), and in some places you can edit a photo you share. Use images to illustrate posters, posts, stories and lessons. Create, never deceive: do not make images of real people doing things they never did, fake documents, or fake product photos that mislead buyers. Label AI images as AI-made, and check that text inside images is spelled correctly.',
  points: [
    'Describe four things: subject, setting, style, mood',
    'Example: "Imagine a bright juice stall at sunrise in Entebbe, watercolour style, happy and fresh"',
    'Improve with follow-ups: warmer colours, add mangoes, make it square for a post',
    'Great for posters, posts, stories, invitations and lesson pictures',
    'Never fake real people, documents, receipts or misleading product photos',
    'Label AI images, and check any words inside the image'
  ],
  tryIt: { title: 'Make a poster picture', steps: [
    'Think of a real use: a poster, a post, a birthday card or a lesson.',
    'Ask Meta AI to imagine it, with subject, setting, style and mood.',
    'Improve it twice with follow-ups, then save the best one and write "AI image" in your caption when you use it.'
  ] },
  glossary: [
    ['Imagine', 'A request that tells Meta AI to create a picture', '"Imagine a lion reading a book in a library"'],
    ['Style', 'How a picture looks: photo, cartoon, watercolour, poster', 'A watercolour style poster'],
    ['Deepfake', 'A fake image, video or voice made with AI to look real', 'A video of a leader saying words they never said'],
    ['Label', 'A note that tells people an image was made with AI', '"Image made with AI"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Create images', sub: 'Imagine, improve, and label honestly',
      beats: [
        'Welcome to lesson three. Today we create pictures with words.',
        'By the end, you will be able to describe an image clearly, improve it, and use A I images honestly.'
      ] },
    { type: 'cards', eyebrow: 'Describe four things', title: 'Subject · Setting · Style · Mood', cols: 4, cards: [
        ['🧃', 'Subject', 'What is in the picture?'],
        ['🌅', 'Setting', 'Where, and when?'],
        ['🖌️', 'Style', 'Photo, cartoon, watercolour?'],
        ['😊', 'Mood', 'Calm, happy, serious?']],
      beats: [
        'A good image request describes four things.',
        'The subject: what is in the picture? For example, a juice stall with fresh mangoes and passion fruit.',
        'The setting: where, and when? On a busy street in Entebbe, at sunrise.',
        'The style: should it look like a photo, a cartoon, a watercolour painting, or a poster?',
        'And the mood: calm, happy, energetic or serious? Put the four together, and you get a far better picture.'
      ] },
    { type: 'big', eyebrow: 'An example', title: '"Imagine a bright juice stall at sunrise in Entebbe, with fresh mangoes, watercolour style, happy and fresh."', lines: ['Then: "Make the colours warmer." "Add a smiling seller." "Make it square for a post."'],
      beats: [
        'Here is an example. In a Meta A I chat, type: imagine a bright juice stall at sunrise in Entebbe, with fresh mangoes, watercolour style, happy and fresh. In many places, starting with the word imagine tells it you want a picture.',
        'Then improve it, just as you did with words. Make the colours warmer. Add a smiling seller. Make it square, for an Instagram post. In some places you can also share your own photo and ask it to change the background or the style.'
      ] },
    { type: 'compare', eyebrow: 'Create, never deceive', title: 'Where the line is', left: ['✅', 'Good uses', 'Posters, invitations, story pictures, lesson illustrations, post backgrounds'], right: ['🚫', 'Never', 'Fake photos of real people, fake documents or receipts, product photos that mislead buyers'], note: 'If it could fool someone into believing something false, do not make it.',
      beats: [
        'Now, the most important part of this lesson. A I images are powerful, and they can be used to deceive. So here is where the line is.',
        'Good uses: posters, invitations, pictures for a story, illustrations for a lesson, backgrounds for a post.',
        'Never: fake photos of real people doing things they never did, fake documents or receipts, or product photos that make your goods look better than they really are. Some of these are not only wrong, they are crimes.',
        'Here is a simple test. If the picture could fool someone into believing something false, do not make it.'
      ] },
    { type: 'list', eyebrow: 'Two good habits', title: 'Label it, and check the words', items: [
        ['Label AI images', '"Image made with AI" in the caption'],
        ['Check text inside images', 'AI often misspells words in pictures'],
        ['Use real photos for real products', 'Show buyers exactly what they will get']],
      check: true,
      beats: [
        'Two good habits, and one rule for business.',
        'Label A I images. A short note like, image made with A I, in the caption builds trust. Meta also adds its own labels to some A I images.',
        'Check any words inside the image. A I often misspells words in pictures, so a poster might say Entebe instead of Entebbe.',
        'And for business: use A I for decoration and ideas, but use real photos for real products. Your customers should see exactly what they will get.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Make a poster picture', items: [
        'Choose a real use: a poster, post, card or lesson',
        'Ask Meta AI to imagine it: subject, setting, style, mood',
        'Improve it twice, save it, and label it as AI'],
      beats: [
        'Your turn. Pause the video.',
        'Choose a real use: a poster for an event, a post, a birthday card, or a picture for a lesson.',
        'Ask Meta A I to imagine it, with the subject, the setting, the style and the mood.',
        'Improve it twice with follow-ups. Save the best one, and when you use it, label it as made with A I. In the next lesson, we put Meta A I to work for a small business.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'ma4-l1', n: 4, mod: 'Lesson 4', title: 'Meta AI for your business', icon: '🏪', line: 'Posts, products and customer replies',
  summary: 'For a small business Meta AI is a fast drafting partner. Product descriptions: give the product, who it is for, the price and the tone, and ask for a short version for WhatsApp and a longer one for Facebook. Posts: ask for a week of post ideas around four themes (show, teach, prove, offer) and draft captions with a clear next step such as "Message us on WhatsApp". Customer replies: write the facts once (prices, delivery days, opening hours, payment) and ask for polite replies you can save as quick replies in WhatsApp Business. Always check prices and promises, keep it sounding like you, never invent reviews, and only message people who agreed to hear from you.',
  points: [
    'Product descriptions: product, who it is for, price, tone; short for WhatsApp, longer for Facebook',
    'A week of posts: show, teach, prove, offer, each with a clear next step',
    'Customer replies: write your facts once, then ask for polite replies to save as quick replies',
    'Check every price, date and promise before you post or send',
    'Keep your own voice: edit drafts so they sound like you',
    'Never invent reviews; only message people who agreed to hear from you'
  ],
  tryIt: { title: 'Your business pack', steps: [
    'Write your business facts in one message: products, prices, delivery, hours, payment.',
    'Ask Meta AI for: one product description, three post captions, and three polite customer replies.',
    'Edit each draft to sound like you, check every fact, and save the replies in your notes or as WhatsApp Business quick replies.'
  ] },
  glossary: [
    ['Caption', 'The words that go with a photo or video post', '"Fresh mango juice, 3,000 shillings. Message us to order"'],
    ['Call to action', 'The next step you ask the customer to take', '"Message us on WhatsApp to order"'],
    ['Quick replies', 'Saved answers in WhatsApp Business you can send with a shortcut', '/delivery sends your delivery details'],
    ['Consent', 'A person\'s clear agreement', 'A customer who asked to join your updates list']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Meta AI for your business', sub: 'Product descriptions, posts and customer replies',
      beats: [
        'Welcome to lesson four. Today Meta A I goes to work for a small business.',
        'By the end, you will be able to draft product descriptions, plan a week of posts, and prepare polite customer replies, and keep them honest and accurate.'
      ] },
    { type: 'big', eyebrow: 'A story', title: 'Sarah sells handmade bags in Jinja', emoji: '👜', lines: ['Great bags. No time to write. One morning with Meta AI gave her a week of posts and ten saved replies.'],
      beats: [
        'Meet Sarah. She makes beautiful handmade bags in Jinja and sells them on What\'s App and Facebook. Her bags are excellent, but she never has time to write posts, and customers wait hours for replies.',
        'One Sunday morning, she sits with Meta A I for one hour. By lunchtime she has descriptions for her five best bags, a week of post ideas, and ten polite replies saved on her phone. Let us see how.'
      ] },
    { type: 'big', eyebrow: '1 · Product descriptions', title: 'Product, who it is for, price, tone', lines: ['"Write a description of a handmade kitenge tote bag for working women. Price 85,000 shillings. Warm and proud tone. One short version for WhatsApp, one longer for Facebook."'],
      beats: [
        'First, product descriptions. Give it four things: the product, who it is for, the price, and the tone.',
        'For example: write a description of a handmade kitenge tote bag for working women. Price eighty five thousand shillings. Warm and proud tone. Give me one short version for What\'s App, and one longer version for Facebook. Then read it carefully. If it says the bag is waterproof, and it is not, remove that. Never let A I promise what your product cannot do.'
      ] },
    { type: 'cards', eyebrow: '2 · A week of posts', title: 'Four kinds of post', cols: 4, cards: [
        ['👀', 'Show', 'Your product in use'],
        ['📚', 'Teach', 'A useful tip'],
        ['⭐', 'Prove', 'A real happy customer'],
        ['🏷️', 'Offer', 'A clear deal and next step']],
      beats: [
        'Second, posts. Ask Meta A I to plan a week of posts around four kinds of post.',
        'Show: your product being used, in real life.',
        'Teach: a useful tip, such as how to care for a leather bag.',
        'Prove: a real happy customer, with their permission. Never invent reviews. Fake reviews break trust, and can break the law.',
        'Offer: a clear deal, with a next step. For example: message us on What\'s App to order. Ask Meta A I for captions for each, and add your own real photos.'
      ] },
    { type: 'flow', eyebrow: '3 · Customer replies', title: 'Write your facts once, reply well every time', steps: [
        ['📝', 'FACTS', 'Prices, delivery, hours, payment'],
        ['💬', 'DRAFT', '"Write 10 polite replies to common questions"'],
        ['💾', 'SAVE', 'As quick replies in WhatsApp Business']],
      beats: [
        'Third, customer replies. This one saves the most time.',
        'Write your business facts once, in a single message: your prices, delivery days and costs, opening hours, and how people can pay.',
        'Then ask: using these facts, write ten polite replies to the questions my customers ask most often, each under fifty words.',
        'Check them, make them sound like you, and save them. If you use What\'s App Business, you can save them as quick replies, and send any of them with a short shortcut.'
      ] },
    { type: 'list', eyebrow: 'Stay honest', title: 'Three business rules', items: [
        ['Check every price and promise', 'You are responsible, not the AI'],
        ['Never invent reviews or results', 'Real customers, with permission'],
        ['Only message people who agreed', 'No spam, no buying number lists']],
      check: true,
      beats: [
        'Before we finish, three rules that protect your business.',
        'Check every price, date and promise before you post or send. You are responsible, not the A I.',
        'Never invent reviews or results. Use real customers, with their permission.',
        'And only send marketing messages to people who agreed to hear from you. No spam, and never buy lists of phone numbers. Respecting people is good business.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Your business pack', items: [
        'Write your business facts in one message',
        'Ask for 1 description, 3 captions and 3 customer replies',
        'Edit, check every fact, and save the replies'],
      beats: [
        'Your turn. Pause the video. If you do not have a business, use a friend\'s, or one you dream of starting.',
        'Write your business facts in one message: products, prices, delivery, hours and payment.',
        'Ask Meta A I for one product description, three post captions, and three polite customer replies.',
        'Edit each one so it sounds like you, check every fact, and save the replies. Then take the second quiz, and I will see you in lesson five.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'ma5-l1', n: 5, mod: 'Lesson 5', title: 'Privacy, checking and fakes', icon: '🛡️', line: 'What it sees, what to check, and how to spot fakes',
  summary: 'Your personal WhatsApp chats stay end-to-end encrypted. Meta AI only sees what you choose to send it: your messages in a Meta AI chat, and messages in a group that mention @Meta AI. Meta may use what you share with its AI to improve its services, so never send passwords, PINs, ID or bank numbers, health details or other people\'s private information, and look in the app\'s Help or settings for how to delete what you have shared. Meta AI can be wrong or out of date: check facts in two trusted places, and for health, money or legal questions use it only to prepare questions for a qualified person. AI also makes convincing fakes: be suspicious of videos of famous people promising money, urgent voice notes asking for money, and shocking pictures; stop, check official sources and call the person on a number you know.',
  points: [
    'Personal chats stay end-to-end encrypted; Meta AI sees only what you send it or mention it in',
    'What you share with Meta AI may be used to improve Meta\'s AI: keep private details out',
    'Never send: passwords, PINs, ID or bank numbers, health details, other people\'s private information',
    'Check facts in two trusted places; health, money and law: ask a qualified person',
    'AI fakes: famous people promising money, urgent voice notes, shocking pictures',
    'Stop, check official sources, and call the person on a number you already know'
  ],
  tryIt: { title: 'Your safety check', steps: [
    'Open WhatsApp Help or settings and find how Meta AI uses and deletes your messages.',
    'Ask Meta AI a factual question you can check, and confirm the answer in two trusted places.',
    'Agree a family "safe word" to use if someone ever sends an urgent request for money by voice or video.'
  ] },
  glossary: [
    ['End-to-end encryption', 'Only the people in a chat can read it, not even WhatsApp or Meta', 'Your chat with your sister'],
    ['Personal data', 'Information that identifies a person', 'A name with a phone number'],
    ['Deepfake', 'A fake video, picture or voice made with AI to look real', 'A video of a pastor asking for money he never asked for'],
    ['Safe word', 'A secret word your family uses to prove a call or voice note is real', '"Mango tree"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Privacy, checking and fakes', sub: 'What Meta AI sees, what to check, and how to spot AI fakes',
      beats: [
        'Welcome to lesson five. This is the lesson that keeps you, your family and your customers safe.',
        'By the end, you will understand what Meta A I can and cannot see, know what to check, and be able to spot the A I fakes that scammers use.'
      ] },
    { type: 'compare', eyebrow: 'What it sees', title: 'You choose what Meta AI sees', left: ['🔒', 'Stays private', 'Your personal chats and groups, protected by end-to-end encryption'], right: ['🔵', 'Sent to Meta AI', 'Messages in a Meta AI chat, and group messages that mention @Meta AI'], note: 'What you send to Meta AI may be used to improve Meta\'s AI. Keep private details out.',
      beats: [
        'Let us start with a question many people worry about. Can Meta A I read my chats?',
        'Your personal chats and groups stay private. They are protected by end-to-end encryption, which means only the people in the chat can read them. Not What\'s App, and not Meta.',
        'Meta A I only sees what you choose to send to it: your messages in a Meta A I chat, and group messages that mention at Meta A I.',
        'But understand this: what you do send to Meta A I may be used by Meta to improve its A I. So treat it like a public conversation, and keep private details out. You can find how to delete what you have shared in What\'s App Help and in the settings.'
      ] },
    { type: 'cards', eyebrow: 'Never send', title: 'Keep these out of every AI chat', cols: 3, cards: [
        ['🔑', 'Passwords and PINs', 'Including mobile money'],
        ['🪪', 'ID and bank numbers', 'National ID, account, card'],
        ['🏥', 'Health details', 'Yours or anyone else\'s'],
        ['👥', 'Other people\'s data', 'Names with numbers, photos'],
        ['💼', 'Business secrets', 'Supplier prices, customer lists'],
        ['📍', 'Exact locations', 'Home address, children\'s school']],
      beats: [
        'Here is what to keep out of every A I chat.',
        'Passwords and PINs, including your mobile money PIN.',
        'National I D, bank and card numbers.',
        'Health details, yours or anyone else\'s.',
        'Other people\'s private information, such as names with phone numbers, or photos of them.',
        'Business secrets, like your supplier prices or customer list.',
        'And exact locations, such as your home address or your children\'s school.'
      ] },
    { type: 'list', eyebrow: 'Check before you trust', title: 'Meta AI can be wrong', items: [
        ['Confirm important facts', 'In two trusted places'],
        ['Watch dates and prices', 'They change; it may be out of date'],
        ['Health, money and law', 'Prepare questions, then ask a qualified person']],
      beats: [
        'Next, checking. Like every chatbot, Meta A I can be confidently wrong.',
        'Confirm important facts in two trusted places, such as an official website, a textbook, or a known newspaper.',
        'Watch dates, prices, fees and rules. They change, and its information may be out of date.',
        'For health, money and legal questions, use Meta A I to understand the words and to prepare your questions. Then ask a pharmacist, a nurse, a bank officer, or a lawyer.'
      ] },
    { type: 'cards', eyebrow: 'AI fakes', title: 'Three fakes scammers use', cols: 3, cards: [
        ['🎥', 'Famous faces', 'A "celebrity" or leader promising to double your money'],
        ['🎙️', 'Urgent voices', 'A voice note that sounds like family, asking for money now'],
        ['🖼️', 'Shocking pictures', 'Made to make you angry and share fast']],
      beats: [
        'Finally, fakes. The same technology that makes your poster can make convincing fakes. Scammers use three kinds most.',
        'Famous faces: a video of a celebrity, a pastor or a leader, promising to double your money. These are almost always fake.',
        'Urgent voices: a voice note or call that sounds exactly like your son, your mother or your boss, asking for money right now. A I can copy a voice from a short recording.',
        'And shocking pictures, made to make you angry or scared, so you share them before you think. Your defence is simple: stop. Check official sources. And call the person back on a number you already know. Agree a family safe word that only you know.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Your safety check', items: [
        'Find, in WhatsApp Help, how Meta AI uses and deletes messages',
        'Ask a factual question and confirm it in two trusted places',
        'Agree a family safe word for urgent money requests'],
      beats: [
        'Your turn. Pause the video.',
        'Open What\'s App Help or settings, and find how Meta A I uses your messages, and how to delete them.',
        'Ask Meta A I one factual question you can check, and confirm the answer in two trusted places.',
        'And today, agree a family safe word, to use if anyone ever sends an urgent request for money by voice or video. It takes one minute, and it can save a lot of money. In the last lesson, we make Meta A I a helpful habit.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'ma6-l1', n: 6, mod: 'Lesson 6', title: 'Your Meta AI routine', icon: '🌱', line: 'Make it a habit that helps',
  summary: 'Skills last when they become habits. Pick three real jobs where Meta AI saves you time (for example family meals and budget, study help, business posts and replies), save the requests that work in a note, and reuse them. A simple weekly routine: Monday plan the week, midweek draft and reply, weekend learn something new and review what worked. Keep the human in charge: check facts, protect privacy, label AI images and be honest about AI help at school and work. Teach one person what you learned, then take the final assessment for your certificate.',
  points: [
    'Choose three real jobs where Meta AI helps you most',
    'Save the requests that work in a note, and reuse them',
    'Monday: plan. Midweek: draft and reply. Weekend: learn and review',
    'Keep the human in charge: check, protect privacy, label AI images, be honest',
    'Teach one person what you learned',
    'Next: take the final assessment and earn your certificate'
  ],
  tryIt: { title: 'Your three jobs', steps: [
    'Write down three real jobs where Meta AI could help you this week.',
    'Write one good request for each, with the details and the shape you want, and save them in a note.',
    'Use one today, and teach one person how you did it.'
  ] },
  glossary: [
    ['Routine', 'Things you do regularly, at set times', 'Planning your week every Monday'],
    ['Saved request', 'A request that works well, kept in a note to reuse', 'Your "weekly meal plan" request'],
    ['Human in charge', 'You decide, check and take responsibility; the AI only helps', 'You check prices before a post goes up'],
    ['Certificate', 'Proof you completed the course, with a number anyone can verify', 'WSAI-META-2026-...']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Your Meta AI routine', sub: 'Make it a habit that keeps helping',
      beats: [
        'Welcome to the final lesson. You can now find Meta A I, ask it well, create images, use it for business, and stay safe.',
        'In this lesson, we turn those skills into a simple routine, so they keep helping you long after the course.'
      ] },
    { type: 'cards', eyebrow: 'Choose three jobs', title: 'Where it helps most', cols: 3, cards: [
        ['🏠', 'Family', 'Meal plans, budgets, homework explanations'],
        ['🎓', 'Study', 'Explain, quiz me, plan revision'],
        ['🏪', 'Business', 'Posts, product descriptions, replies']],
      beats: [
        'People who get the most from A I do not use it for everything. They pick a few jobs where it really helps, and use it well. Choose three.',
        'For family: weekly meal plans on a budget, a simple household budget, or explaining homework in simple words.',
        'For study: explain a hard topic, quiz me one question at a time, and plan my revision.',
        'For business: posts, product descriptions and customer replies. Pick the three that matter most to you.'
      ] },
    { type: 'list', eyebrow: 'A simple week', title: 'Your Meta AI week', items: [
        ['Monday', 'Plan the week: meals, tasks, posts'],
        ['Midweek', 'Draft and reply: messages, captions, homework help'],
        ['Weekend', 'Learn one new thing, and review what worked']],
      beats: [
        'Here is a simple week.',
        'On Monday, plan: the week\'s meals, your tasks, your business posts.',
        'Midweek, draft and reply: messages, captions, and homework help.',
        'At the weekend, learn one new thing, perhaps a new skill or a new way to use Meta A I. And review: which requests worked well? Save those in a note, and reuse them next week.'
      ] },
    { type: 'list', eyebrow: 'Always', title: 'Keep the human in charge', items: [
        ['Check what matters', 'Facts, prices, dates, health and money'],
        ['Protect privacy', 'Yours, your family\'s and your customers\''],
        ['Label AI images', 'And never fake real people'],
        ['Be honest', 'At school and at work, say when AI helped']],
      check: true,
      beats: [
        'And always, keep the human in charge. That means four things.',
        'Check what matters: facts, prices, dates, and anything about health or money.',
        'Protect privacy: yours, your family\'s and your customers\'.',
        'Label A I images, and never fake real people.',
        'And be honest. At school and at work, follow the rules, and say when A I helped you.'
      ] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment and earn your certificate', lines: ['20 questions · 80% to pass · 3 tries in 24 hours', 'Thank you for learning with us. Ask well. Check carefully. Stay kind and safe.'],
      beats: [
        'Here is how you finish. Take the last short quiz, and then the final assessment. It has twenty questions, you need eighty percent, and you can try three times in twenty four hours. When you pass, your certificate is issued straight away, with a number anyone can verify.',
        'Thank you for learning with us. Ask well. Check carefully. And stay kind and safe online. Then come back for our other free courses, such as Chat G P T Essentials, and Social Media Marketing for small business.'
      ] },
    { type: 'try', eyebrow: 'Try it now', title: 'Your three jobs', items: [
        'Write down three real jobs where Meta AI could help',
        'Write and save one good request for each',
        'Use one today, and teach one person'],
      beats: [
        'Before you go to the final assessment, one last task. Pause the video.',
        'Write down three real jobs where Meta A I could help you this week.',
        'Write one good request for each, and save them in a note.',
        'Use one today, and teach one person how you did it. Well done. You are ready.'
      ] }
  ]
}
];

export const FINAL = [
  ['Who makes Meta AI?', ['Google', 'Meta, the company behind WhatsApp, Facebook and Instagram', 'MTN', 'OpenAI'], 1, 'Meta AI is made by Meta.'],
  ['Where do you usually find Meta AI in WhatsApp?', ['In the camera', 'As a blue and purple circle on the Chats screen', 'In your contacts list only', 'In mobile money'], 1, 'Tap the coloured circle to open a Meta AI chat.'],
  ['Besides the apps, where else can you use Meta AI?', ['Only on TV', 'At meta.ai in a browser, or in the Meta AI app', 'Only at a cyber café', 'Nowhere else'], 1, 'meta.ai works in any browser.'],
  ['Your friend has Meta AI but you do not. What is the most likely reason?', ['Your phone is broken', 'It reaches people gradually; update WhatsApp and wait', 'You must pay first', 'You were banned'], 1, 'Meta rolls features out gradually.'],
  ['What powers Meta AI?', ['Llama, a large language model made by Meta', 'A team of people answering', 'Your phone battery', 'A dictionary'], 0, 'Llama predicts likely words, so answers can be wrong.'],
  ['Why can Meta AI sound sure and still be wrong?', ['It is joking', 'It predicts likely words, and likely is not always true', 'It is never wrong', 'It wants you to fail'], 1, 'Fluent is not the same as correct.'],
  ['Which question gives Meta AI what it needs?', ['Budget', 'Make me a simple monthly budget: I earn 600,000 shillings and pay 200,000 rent, short list with savings', 'Money?', 'Help me now'], 1, 'Who, the facts and the shape you want.'],
  ['The answer is too complicated for your child. What do you type?', ['Start again with the same words', '"Explain it more simply, for a P5 child."', 'Close WhatsApp', 'Nothing'], 1, 'A follow-up reshapes the answer.'],
  ['In a group chat, how do you ask Meta AI a question?', ['Shout', 'Type @Meta AI and your question', 'Send a voice note to everyone', 'Change the group name'], 1, 'Mention it with @Meta AI.'],
  ['When you use @Meta AI in a group, what is sent to Meta AI?', ['The whole group history', 'Only the messages that mention it', 'Everyone\'s contacts', 'All photos in the group'], 1, 'Only messages that mention Meta AI.'],
  ['What is good group manners when using Meta AI?', ['Use it secretly', 'Tell the group, keep others\' private details out, and check answers people will act on', 'Share members\' numbers with it', 'Post its answers as facts without checking'], 1, 'Be open, protect privacy, check.'],
  ['Which four things make a good image request?', ['Subject, setting, style and mood', 'Name, age, phone and PIN', 'Long, short, big and small', 'Price, profit, loss and tax'], 0, 'Describe what, where, how it looks and how it feels.'],
  ['Which image use is honest?', ['A fake photo of a leader taking a bribe', 'A labelled illustration for a church fundraising poster', 'A fake payment receipt', 'A fake product photo that hides damage'], 1, 'Create, do not deceive.'],
  ['AI images often have a problem with...', ['Colours', 'Spelling words inside the picture', 'Being too small', 'Loading'], 1, 'Check any text inside an AI image.'],
  ['For the products you sell, which photos should you use?', ['AI images that look better than the real thing', 'Real photos that show exactly what the buyer will get', 'Photos copied from another seller', 'No photos ever'], 1, 'Real products need real photos.'],
  ['What should a good product description request include?', ['Only the name', 'The product, who it is for, the price and the tone', 'Your PIN', 'A competitor\'s name'], 1, 'Give it the facts and the tone.'],
  ['Which four kinds of post make a balanced week?', ['Show, teach, prove, offer', 'Shout, beg, copy, spam', 'Morning, noon, night, midnight', 'Sell, sell, sell, sell'], 0, 'Show your product, teach a tip, prove with real customers, then offer.'],
  ['Meta AI writes "this bag is fully waterproof", but it is not. What do you do?', ['Post it, customers will not check', 'Remove the claim before posting', 'Add "probably"', 'Ask Meta AI to say it louder'], 1, 'Never promise what your product cannot do.'],
  ['What is the time-saving way to handle common customer questions?', ['Ignore them', 'Write your facts once, have Meta AI draft polite replies, check them and save them as quick replies', 'Copy a competitor\'s replies', 'Reply only once a week'], 1, 'Facts once, replies saved, every reply checked.'],
  ['Which is honest marketing?', ['Writing fake reviews with AI', 'Sharing a real customer\'s review with their permission', 'Buying lists of phone numbers to message', 'Copying another shop\'s photos'], 1, 'Real customers, with permission.'],
  ['Can Meta AI read your private chat with your sister?', ['Yes, always', 'No. Personal chats stay end-to-end encrypted; it only sees what you send to it or mention it in', 'Only if she is online', 'Only on weekends'], 1, 'You choose what Meta AI sees.'],
  ['Why should you treat what you send Meta AI like a public conversation?', ['It posts everything on Facebook', 'Meta may use what you share with its AI to improve it, so private details should stay out', 'It is illegal to chat', 'It costs data'], 1, 'Keep private information out.'],
  ['Which of these is safe to ask Meta AI?', ['"Here is my mobile money PIN, is it strong?"', '"How do I plant tomatoes in the rainy season?"', '"Here is my neighbour\'s ID number..."', '"Here is my bank card number..."'], 1, 'General questions are fine; secrets are not.'],
  ['Meta AI tells you a medicine dose. What should you do?', ['Follow it', 'Use it to prepare questions, then confirm with a pharmacist, nurse or doctor', 'Share it in the family group', 'Take double to be sure'], 1, 'Health, money and law need a qualified person.'],
  ['How should you check an important fact from Meta AI?', ['Ask it again', 'Confirm it in two trusted places, such as an official website and a textbook', 'Ask your group to vote', 'No need to check'], 1, 'Two trusted sources.'],
  ['A video shows a famous pastor promising to double money sent to a number. This is most likely...', ['A real blessing', 'An AI fake or scam', 'A bank promotion', 'A government programme'], 1, 'Deepfakes of famous people are a common scam.'],
  ['You get a voice note that sounds like your son asking for money urgently. What is the safest first step?', ['Send it quickly', 'Call him back on the number you already know, or ask for the family safe word', 'Reply with your PIN', 'Forward it to the group'], 1, 'AI can copy voices. Verify through a channel you trust.'],
  ['What is a family safe word for?', ['To unlock phones', 'To prove that an urgent call or voice note is really from family', 'To join WhatsApp groups', 'To get free data'], 1, 'Only your family knows it, so a fake caller cannot say it.'],
  ['Which is the best way to make Meta AI a useful habit?', ['Use it for everything without checking', 'Choose a few real jobs, save requests that work, and use them every week', 'Use it once', 'Only use it for jokes'], 1, 'Small, regular, checked use builds skill.'],
  ['Who is responsible for a post you publish after Meta AI drafted it?', ['Meta', 'Meta AI', 'You', 'Nobody'], 2, 'AI drafts. You decide.'],
  ['At school or work, what is the honest approach to AI help?', ['Hide it always', 'Follow the rules and say when AI helped', 'Let AI do all your work', 'Copy friends instead'], 1, 'Openness and following the rules.'],
  ['Where can you find how Meta AI uses and deletes your messages?', ['In WhatsApp Help and the app settings', 'From a stranger on Facebook', 'Nowhere', 'On a mobile money receipt'], 0, 'Official help and settings explain your choices.']
];
