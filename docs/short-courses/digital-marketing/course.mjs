// Social Media and Digital Marketing for Small Business. Slides, narration, notes, quizzes and final pool.
// The long course of the set: Welcome + 12 lessons in 6 parts. Build: see docs/short-courses/README.md.

export const META = {
  slug: 'digital-marketing', prefix: 'dm', cert: 'DMKT', file: 'digitalMarketing', transcriptsName: 'DIGITAL_MARKETING_TRANSCRIPTS',
  title: 'Social Media and Digital Marketing for Small Business',
  short: 'Digital Marketing',
  tagline: 'Grow a small business online: know your customer, get found on Google Maps, sell on WhatsApp, make posts and short videos with your phone, plan, advertise on a small budget, and measure what works. Free, practical, with a certificate.',
  hours: 'About 3 hours',
  level: 'Beginner to intermediate',
  heroTitle: 'Turn your phone into your best salesperson.',
  quizNote: 'A short quiz after each part, then the final assessment.',
  spokenToWritten: [['What\'s App', 'WhatsApp'], ['Tik Tok', 'TikTok'], ['U G X', 'UGX']],
  outcomes: [
    'Explain how digital marketing turns strangers into loyal customers, and set one clear goal',
    'Describe your ideal customer and your offer in one clear sentence',
    'Set up a Google Business Profile and a WhatsApp Business account that build trust',
    'Plan content around show, teach, prove and offer, and write hooks and captions that work',
    'Take good product photos and short videos with a phone, and use AI tools honestly',
    'Choose the right platforms, build a content calendar and post consistently',
    'Handle messages, reviews and complaints in a way that wins customers back',
    'Run a small, tested ad, and measure results with a simple weekly tracker',
    'Market honestly and legally, and leave with a 30-day marketing plan'
  ],
  audience: [
    'Small business owners: shops, salons, food, fashion, farms, services',
    'Staff who look after a business\'s WhatsApp, Facebook, Instagram or TikTok',
    'Young people who want to start a business or offer social media services',
    'Anyone selling online who wants more customers without wasting money'
  ],
  faq: [
    { q: 'Do I need money for adverts?', a: 'No. Most of the course is about free tools: Google Business Profile, WhatsApp Business, posts and short videos. Lesson 10 shows how to test a small paid advert, only when you are ready.' },
    { q: 'Do I need a computer?', a: 'No. Everything can be done on a smartphone.' },
    { q: 'I do not have a business yet. Can I take it?', a: 'Yes. Use a business you dream of, or help a friend\'s or family business as you go. Many learners use the course to start offering social media help to local businesses.' },
    { q: 'How long does it take?', a: 'About three hours: twelve lessons of about four minutes, a practical task after each, six short quizzes and the final assessment. Most people take one or two weeks, doing the tasks on their real business.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the six short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly and anyone can verify it online.' },
    { q: 'The apps on my phone look different. Is that a problem?', a: 'No. Platforms change their buttons often. The course teaches ideas that last; if a button has moved, look for the same idea nearby.' }
  ]
};

export const MODULES = [
  { title: 'Foundations', blurb: 'How digital marketing works, and who you are really selling to.', lessons: [1, 2], quiz: [
    ['What is the main job of digital marketing for a small business?', ['Getting likes', 'Helping the right people find you, trust you, buy from you and come back', 'Posting every hour', 'Copying big brands'], 1, 'Likes are not the goal. Customers who buy and return are.'],
    ['Which is a good marketing goal?', ['Be famous', 'Get 20 new WhatsApp enquiries a week from people within 5 km by the end of March', 'Post more', 'Beat everyone'], 1, 'A good goal is specific, measurable and has a date.'],
    ['In the customer journey, what comes before "buy"?', ['Ask and trust', 'Return', 'Complain', 'Forget'], 0, 'People see you, trust you, ask, then buy.'],
    ['What is a customer profile?', ['A photo of a customer', 'A clear description of the one person you most want to serve: needs, worries, where they spend time online', 'A list of all phone numbers', 'Your own CV'], 1, 'Marketing to "everyone" reaches no one.'],
    ['Which is the clearest offer sentence?', ['We sell things', 'Best quality, good prices', 'Fresh school lunches delivered to busy parents in Ntinda before 12, from 5,000 shillings', 'Call us'], 2, 'Who it is for, what they get, and why it is easy.'],
    ['How do you learn what your customers really want?', ['Guess', 'Ask them: short conversations, questions on WhatsApp, and listening to their words', 'Copy competitors', 'Ask AI only'], 1, 'Real customer words beat guesses.']
  ] },
  { title: 'Get found and set up shop', blurb: 'Google Business Profile and WhatsApp Business, set up to build trust.', lessons: [3, 4], quiz: [
    ['What does a Google Business Profile do?', ['Shows your business on Google Search and Google Maps, with hours, photos, directions and reviews', 'Sends SMS', 'Creates a bank account', 'Pays taxes'], 0, 'It is how people nearby find you.'],
    ['Which helps your Google profile most?', ['No photos', 'Correct hours, a clear category, real photos and replies to reviews', 'Fake reviews', 'A wrong phone number'], 1, 'Complete and accurate profiles are trusted and shown more.'],
    ['Why use WhatsApp Business instead of normal WhatsApp for a shop?', ['It is the only way to chat', 'It adds a business profile, catalogue, quick replies, labels and greeting or away messages', 'It is faster internet', 'It hides prices'], 1, 'The free business tools save time and build trust.'],
    ['What is the WhatsApp Business catalogue for?', ['Storing passwords', 'Showing your products with photos, prices and descriptions', 'Deleting chats', 'Calling banks'], 1, 'Customers can browse without asking for every price.'],
    ['What are labels in WhatsApp Business for?', ['Decorating chats', 'Sorting chats, for example New customer, Paid, To deliver', 'Blocking people', 'Translating'], 1, 'Labels help you follow up so no customer is forgotten.'],
    ['When may you send a broadcast message to a customer?', ['Any time to any number', 'When they gave permission and saved your number', 'Only at night', 'When you bought their number'], 1, 'Consent first. Broadcasts only reach people who saved your number.']
  ] },
  { title: 'Content that sells', blurb: 'What to post, how to say it, and how to make photos and videos with your phone.', lessons: [5, 6], quiz: [
    ['What are the four kinds of post in this course?', ['Show, teach, prove, offer', 'Buy, buy, buy, buy', 'Morning, noon, evening, night', 'Text, text, text, text'], 0, 'A balanced mix builds trust, and trust sells.'],
    ['What is a hook?', ['A fishing tool', 'The first line or first seconds that make people stop scrolling', 'The last sentence', 'A hashtag'], 1, 'If the start does not catch attention, nothing else is seen.'],
    ['Which caption has a clear call to action?', ['Nice shoes', 'New shoes in stock. Sizes 38 to 44. Message us on WhatsApp to order today.', 'Hello', 'We are the best'], 1, 'Tell people exactly what to do next.'],
    ['What makes the biggest difference to a phone product photo?', ['An expensive phone', 'Good natural light, a clean background and a steady hand', 'Many filters', 'Taking it at night'], 1, 'Light and background matter more than the phone.'],
    ['Short vertical videos should usually...', ['Start slowly with a long introduction', 'Show the most interesting thing in the first 2 seconds, and have captions', 'Be 10 minutes long', 'Have no sound or text'], 1, 'Hook fast, and many people watch without sound.'],
    ['Which use of AI in your content is honest?', ['AI-written fake reviews', 'AI to draft captions and ideas you check and edit, with real product photos', 'AI photos showing a product better than it is', 'Copying another brand\'s video'], 1, 'Use AI to help you work faster, not to mislead.']
  ] },
  { title: 'Platforms and planning', blurb: 'Choose where to show up, and post consistently without burning out.', lessons: [7, 8], quiz: [
    ['How should you choose which platforms to use?', ['Use every platform', 'Go where your customers already spend time, and start with one or two done well', 'Pick the newest app', 'Choose what your friends like'], 1, 'Focus beats spreading thin.'],
    ['Which platform is usually strongest for business-to-business services and professional hiring?', ['LinkedIn', 'Snapchat', 'A games app', 'None'], 0, 'LinkedIn is built for professional audiences.'],
    ['What is a content calendar?', ['A wall calendar of holidays', 'A simple plan of what you will post, where and when', 'A list of customers', 'A bank statement'], 1, 'A plan turns good intentions into regular posting.'],
    ['What is batching?', ['Making all your content for the week in one sitting', 'Posting the same thing every day', 'Deleting old posts', 'Buying followers'], 0, 'One focused session saves time all week.'],
    ['Which free tool can schedule Facebook and Instagram posts?', ['Meta Business Suite', 'A calculator', 'The camera app', 'SMS'], 0, 'Plan once, schedule, and get on with your day.'],
    ['What matters most for growth over time?', ['Posting 20 times in one day, then stopping', 'Posting consistently at a pace you can keep', 'Never posting', 'Only posting when sales are low'], 1, 'Consistency builds trust and reach.']
  ] },
  { title: 'Grow and sell', blurb: 'Turn conversations into customers, and test small adverts wisely.', lessons: [9, 10], quiz: [
    ['How fast should you aim to reply to customer messages?', ['Within a week', 'As fast as you can, ideally within an hour during opening times, with an away message after hours', 'Never', 'Only on Fridays'], 1, 'Fast replies win sales.'],
    ['A customer posts an angry comment. What is the best first step?', ['Delete it and block them', 'Reply calmly and publicly, apologise for the experience, and move to a private chat to fix it', 'Argue in public', 'Ignore it forever'], 1, 'Others are watching how you handle problems.'],
    ['Why ask happy customers for reviews?', ['Reviews build trust for new customers and help you be found', 'It is required by law', 'To fill time', 'It is not useful'], 0, 'Real reviews are powerful social proof.'],
    ['What is the difference between boosting a post and an ad built in Ads Manager?', ['There is no difference', 'Boosting is quick and simple; Ads Manager gives more control over goal, audience and placements', 'Boosting is free', 'Ads Manager is only for banks'], 1, 'Start simple, add control as you learn.'],
    ['What is a sensible first ad test for a small shop?', ['Spend your whole month\'s profit in one day', 'A small budget over a few days, one clear goal, people near your shop, then compare results', 'Target the whole world', 'Run it with no goal'], 1, 'Test small, learn, then grow what works.'],
    ['A "click-to-WhatsApp" ad does what?', ['Opens a WhatsApp chat with your business when someone taps it', 'Calls the customer automatically', 'Sends spam', 'Deletes chats'], 0, 'It turns ad viewers into conversations.']
  ] },
  { title: 'Measure, stay honest, and plan', blurb: 'Know what works, market within the law, and leave with a 30-day plan.', lessons: [11, 12], quiz: [
    ['Which number matters most for a small business?', ['Likes', 'Enquiries and sales that came from your marketing', 'Number of hashtags', 'Number of apps installed'], 1, 'Vanity numbers feel nice; sales pay bills.'],
    ['What is a simple way to learn where customers came from?', ['Guess', 'Ask every new customer "How did you hear about us?" and note it', 'Count your posts', 'Ask your neighbour'], 1, 'One question, every time, gives honest data.'],
    ['What should you do with a weekly tracker?', ['Fill it and never look again', 'Review it every week, keep what works, and change one thing at a time', 'Share it with competitors', 'Delete it monthly'], 1, 'Measure, learn, adjust.'],
    ['Which is legal and honest marketing?', ['Fake reviews and fake follower numbers', 'True claims, real reviews, clear prices, and marketing messages only to people who agreed', 'Using someone\'s photo without permission', 'Messaging bought number lists'], 1, 'Honesty is both the law and good business.'],
    ['In Uganda, which law protects people\'s personal data such as phone numbers?', ['The Data Protection and Privacy Act, 2019', 'The Traffic Act', 'There is no such law', 'The Fishing Act'], 0, 'Collect only what you need, with consent, and keep it safe.'],
    ['What is the best way to finish this course?', ['Do nothing', 'Write a 30-day plan with one goal, your platforms, your content mix and your weekly tracker, and start tomorrow', 'Buy followers', 'Post 100 times today'], 1, 'A plan you follow beats a perfect plan you do not.']
  ] }
];

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'dm0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Digital Marketing', icon: '👋', line: 'Turn your phone into your best salesperson',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Digital Marketing for Small Business', sub: 'Social media and online marketing that brings real customers', pills: ['Free', 'About 3 hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. We are so glad you are here.',
        'This is Social Media and Digital Marketing for Small Business, a free course from Welile School of A I. Over twelve practical lessons, you will learn to bring real customers to a real business, using the phone in your hand.'
      ] },
    { type: 'big', eyebrow: 'Why this course', title: 'Your customers are already on their phones. Are you there when they look?', emoji: '📲', lines: ['Most people search, compare and ask on their phone before they buy, even from the shop down the road.'],
      beats: [
        'Here is why this matters. Think about how you choose a salon, a restaurant, or a new pair of shoes today. Very often, you look on your phone first. You search, you compare, you ask a friend on What\'s App, and only then do you go.',
        'Your customers do the same. Even for the shop down the road, people search, compare and ask online before they buy. This course makes sure that when they look, they find you, they trust you, and they choose you.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six parts, twelve lessons', items: [
        ['Foundations', 'How it works, and who you are really selling to'],
        ['Get found and set up shop', 'Google Business Profile and WhatsApp Business'],
        ['Content that sells', 'What to post, and phone photos and video'],
        ['Platforms and planning', 'Where to show up, and a calendar you can keep'],
        ['Grow and sell', 'Conversations, reviews, and small adverts'],
        ['Measure, stay honest, and plan', 'What works, the law, and your 30-day plan']],
      beats: [
        'Here is our journey. Six parts, with two lessons in each.',
        'First, foundations: how digital marketing works, and who you are really selling to.',
        'Second, getting found and setting up shop, with a Google Business Profile and What\'s App Business.',
        'Third, content that sells: what to post, and how to make good photos and short videos with your phone.',
        'Fourth, platforms and planning: where to show up, and a posting plan you can actually keep.',
        'Fifth, growing and selling: handling messages, reviews and complaints, and testing small adverts.',
        'And sixth, measuring what works, marketing honestly and legally, and leaving with your own thirty day plan.'
      ] },
    { type: 'list', eyebrow: 'How it works', title: 'Learn it, then do it on a real business', items: [
        ['Watch a short lesson', 'About four minutes each'],
        ['Do the task on a real business', 'Yours, a friend\'s, or one you dream of'],
        ['A short quiz after each part', '70% to pass, retake as often as you like'],
        ['Final assessment and certificate', '20 questions, 80% to pass']],
      beats: [
        'Here is how the course works.',
        'You watch a short lesson, about four minutes.',
        'Then you do a practical task, on a real business. Yours, a friend\'s, a family business, or one you dream of starting. By the end of the course, that business will have a real marketing system.',
        'After each part there is a short quiz. You need seventy percent, and you can retake it as often as you like.',
        'At the end, a final assessment of twenty questions. Score eighty percent, and your certificate is ready at once.'
      ] },
    { type: 'big', eyebrow: 'Our promise', title: 'Practical, honest, and <span class="violet">built for small budgets</span>.', lines: ['No tricks. No fake followers. Just methods that work for real businesses.'],
      beats: [
        'Before we begin, here is our promise. This course is practical, honest, and built for small budgets.',
        'No tricks, no fake followers, and no get rich quick ideas. Just methods that work for real businesses, step by step. Get a notebook, keep your phone close, and let us begin.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'dm1-l1', n: 1, mod: 'Lesson 1', title: 'How digital marketing works', icon: '🧭', line: 'From stranger to loyal customer',
  summary: 'Digital marketing is helping the right people find you, trust you, buy from you and come back, using the internet: search, maps, social media, messaging and adverts. Think of the customer journey in five steps: see, trust, ask, buy, return. Most small businesses lose people between steps, for example good posts but slow replies, or many enquiries but no follow-up. Your marketing has a job at each step. Start with one clear goal that is specific, measurable and has a date, such as "20 new WhatsApp enquiries a week from people within 5 km by the end of March". Likes and followers are only useful when they lead to enquiries and sales.',
  points: [
    'Digital marketing: helping the right people find you, trust you, buy, and come back, online',
    'The customer journey: see, trust, ask, buy, return',
    'Find the leak: where do people drop off in your journey?',
    'Set one goal: specific, measurable, with a date',
    'Likes and followers are not the goal; enquiries and sales are',
    'Small and consistent beats big and occasional'
  ],
  tryIt: { title: 'Map your journey', steps: [
    'Draw five boxes: See, Trust, Ask, Buy, Return.',
    'Under each, write what happens today in your business (or a friend\'s).',
    'Circle the weakest step, and write one goal for the next 30 days that fixes it.'
  ] },
  glossary: [
    ['Digital marketing', 'Using the internet to help people find, trust and buy from you', 'A Google Maps listing, WhatsApp catalogue, TikTok videos'],
    ['Customer journey', 'The steps a person takes from first seeing you to buying again', 'See, trust, ask, buy, return'],
    ['Enquiry (lead)', 'A person who asks about buying', 'A WhatsApp message asking the price'],
    ['Vanity metric', 'A number that looks good but does not show sales', 'Likes on a post with no orders']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'How digital marketing works', sub: 'From stranger to loyal customer',
      beats: [
        'Welcome to lesson one. Before we post anything, let us understand how digital marketing actually works.',
        'By the end of this lesson, you will understand the customer journey, find the weak step in your business, and set one clear goal.'
      ] },
    { type: 'big', eyebrow: 'A story', title: 'Two juice sellers, one street', emoji: '🥭', lines: ['Same juice. Same price. One is busy every day. The difference is not luck.'],
      beats: [
        'Let me tell you about two juice sellers on the same street in Kampala. Same mangoes, same price, same quality.',
        'One of them is busy every day. People find her on Google Maps, see her fresh videos on Tik Tok, message her on What\'s App, and get a reply in minutes. She remembers her regulars, and sends them a message when the passion fruit arrives. The other waits for people to walk past. The difference is not luck. It is marketing.'
      ] },
    { type: 'big', eyebrow: 'What it is', title: 'Digital marketing helps the right people <span class="violet">find you, trust you, buy, and come back</span>.', lines: ['Using search, maps, social media, messaging and adverts.'],
      beats: [
        'So, what is digital marketing? It is helping the right people find you, trust you, buy from you, and come back again.',
        'You do it with tools on the internet: search engines like Google, maps, social media such as Facebook, Instagram and Tik Tok, messaging like What\'s App, and, when you are ready, small adverts.'
      ] },
    { type: 'flow', eyebrow: 'The customer journey', title: 'See · Trust · Ask · Buy · Return', steps: [
        ['👀', 'SEE', 'They notice you'],
        ['🤝', 'TRUST', 'They believe you'],
        ['💬', 'ASK', 'They message'],
        ['🛍️', 'BUY', 'They pay'],
        ['🔁', 'RETURN', 'They come back']],
      beats: [
        'Every customer goes on a journey. Here it is, in five steps.',
        'See. First, they notice you: on Google Maps, in a video, or through a friend.',
        'Trust. Then they decide whether to believe you: real photos, reviews, clear prices.',
        'Ask. Then they ask a question, usually by message.',
        'Buy. Then they pay.',
        'Return. And if you treat them well, they come back, and bring their friends. Your marketing has a job at every step.'
      ] },
    { type: 'cards', eyebrow: 'Find the leak', title: 'Where do people drop off?', cols: 3, cards: [
        ['🫥', 'Nobody sees you', 'No Maps listing, posts too rare'],
        ['🤔', 'They do not trust you', 'No real photos, no reviews, no prices'],
        ['⏳', 'Slow replies', 'They message, and wait, and leave']],
      beats: [
        'Most businesses lose people somewhere along the journey. Think of it like a leaking pipe. Here are three common leaks.',
        'Nobody sees you: you are not on Google Maps, and you post only once a month.',
        'People see you, but do not trust you: there are no real photos, no reviews, and no prices.',
        'People ask, and wait, and leave: replies are slow, or nobody follows up. Fixing one leak often brings more sales than any new advert.'
      ] },
    { type: 'compare', eyebrow: 'One clear goal', title: 'Make the goal specific', left: ['😶', 'Vague', '"Grow on social media."'], right: ['🎯', 'Specific', '"20 new WhatsApp enquiries a week from people within 5 km, by the end of March."'], note: 'Likes are nice. Enquiries and sales pay the bills.',
      beats: [
        'Now, your goal. Most businesses have a vague goal, like: grow on social media. You can never tell if you achieved it.',
        'A good goal is specific, measurable, and has a date. For example: twenty new What\'s App enquiries a week, from people within five kilometres, by the end of March.',
        'Notice that the goal is enquiries, not likes. Likes are nice. Enquiries and sales pay the bills.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Map your journey', items: [
        'Draw five boxes: See, Trust, Ask, Buy, Return',
        'Write what happens today under each one',
        'Circle the weakest step, and set one 30-day goal'],
      beats: [
        'Now your task. Pause the video, and take out your notebook.',
        'Draw five boxes: see, trust, ask, buy, and return.',
        'Under each one, write what happens today in your business, or a friend\'s business.',
        'Circle the weakest step, and write one goal for the next thirty days that would fix it. Keep this page. We will build on it in every lesson.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'dm2-l1', n: 2, mod: 'Lesson 2', title: 'Know your customer and your offer', icon: '🎯', line: 'Who you serve, and why they should choose you',
  summary: 'Marketing to everyone reaches no one. Describe one ideal customer: who they are, what they need, what worries them, where they spend time online, and the words they use. Learn this by talking to real customers: ask why they bought, what nearly stopped them and where they heard about you, and write down their exact words. Then write your offer in one sentence: who it is for, what they get, and why it is easy or better ("Fresh school lunches delivered to busy parents in Ntinda before 12, from 5,000 shillings"). Know your difference from competitors (speed, quality, location, service, price) and use your customers\' words in your posts.',
  points: [
    'Marketing to everyone reaches no one: pick one ideal customer',
    'Describe them: needs, worries, where they are online, the words they use',
    'Ask real customers: why did you buy, what nearly stopped you, where did you hear about us?',
    'Offer in one sentence: who it is for, what they get, why it is easy or better',
    'Know your difference: speed, quality, location, service or price',
    'Use your customers\' own words in your posts'
  ],
  tryIt: { title: 'Customer and offer', steps: [
    'Ask three real customers the three questions, and write down their exact words.',
    'Write a one-paragraph description of your ideal customer.',
    'Write your offer in one sentence: who it is for, what they get, why it is easy or better.'
  ] },
  glossary: [
    ['Ideal customer', 'The one type of person you most want to serve', 'Busy working mothers in Ntinda'],
    ['Offer', 'What you sell, to whom, and why it is worth it', 'School lunches delivered before 12'],
    ['Difference', 'The reason to choose you over others', 'Same-day delivery'],
    ['Customer words', 'The exact phrases customers use about their needs', '"I have no time to cook in the morning"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Know your customer and your offer', sub: 'Who you serve, and why they should choose you',
      beats: [
        'Welcome to lesson two. Great marketing starts not with posts, but with people.',
        'By the end of this lesson, you will be able to describe your ideal customer, learn from real customers, and write your offer in one clear sentence.'
      ] },
    { type: 'big', eyebrow: 'The big idea', title: 'Marketing to <span class="violet">everyone</span> reaches no one.', lines: ['When you speak to one clear person, the right people feel you are speaking to them.'],
      beats: [
        'Here is the big idea. Marketing to everyone reaches no one.',
        'When you try to speak to everybody, your message becomes so general that nobody feels it is for them. When you speak to one clear person, the right people feel that you understand them.'
      ] },
    { type: 'cards', eyebrow: 'Your ideal customer', title: 'Describe one real person', cols: 2, cards: [
        ['🙋', 'Who', 'Age, work, where they live'],
        ['💡', 'Needs', 'What problem do you solve for them?'],
        ['😟', 'Worries', 'What might stop them buying?'],
        ['📱', 'Where online', 'Which apps, which groups, what times']],
      beats: [
        'So, describe one ideal customer. Imagine one real person.',
        'Who are they? Their age, their work, where they live.',
        'What do they need? What problem do you solve for them?',
        'What worries them? Price, quality, delivery, being cheated? These worries are what stop people buying, so your marketing must answer them.',
        'And where are they online? Which apps, which groups, and at what times of day?'
      ] },
    { type: 'list', eyebrow: 'Ask real customers', title: 'Three questions worth gold', items: [
        ['Why did you buy from us?', 'Their reasons become your message'],
        ['What nearly stopped you?', 'Their worries become your answers'],
        ['Where did you hear about us?', 'Their answer shows where to market']],
      beats: [
        'The best way to learn this is not to guess. Ask real customers. Here are three questions worth gold.',
        'Why did you buy from us? Their reasons become your message.',
        'What nearly stopped you? Their worries become the questions your posts answer.',
        'Where did you hear about us? Their answers show you where to spend your time. And here is a professional secret: write down their exact words. Customer words make the best marketing words.'
      ] },
    { type: 'big', eyebrow: 'Your offer in one sentence', title: '"Fresh school lunches delivered to busy parents in Ntinda before 12, from 5,000 shillings."', lines: ['Who it is for · what they get · why it is easy or better'],
      beats: [
        'Now, write your offer in one sentence. Here is an example: fresh school lunches, delivered to busy parents in Ntinda before twelve, from five thousand shillings.',
        'Notice the three parts. Who it is for: busy parents in Ntinda. What they get: fresh school lunches. And why it is easy or better: delivered before twelve, at a clear price. If you cannot say your offer in one sentence, your customers will not remember it.'
      ] },
    { type: 'cards', eyebrow: 'Your difference', title: 'Why you, not them?', cols: 5, cards: [
        ['⚡', 'Speed', ''],
        ['💎', 'Quality', ''],
        ['📍', 'Location', ''],
        ['🤝', 'Service', ''],
        ['🏷️', 'Price', '']],
      beats: [
        'Finally, know your difference. Why should a customer choose you, and not the shop next door? Most small businesses win on one or two of these.',
        'Speed: you deliver today.',
        'Quality: your work lasts.',
        'Location: you are close and easy to find.',
        'Service: you remember people, and fix problems kindly.',
        'Or price. But be careful. Competing only on price is a race to the bottom. Service and quality are harder to copy.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Customer and offer', items: [
        'Ask three real customers the three questions',
        'Describe your ideal customer in one paragraph',
        'Write your offer in one sentence'],
      beats: [
        'Your task. Pause the video.',
        'Ask three real customers the three questions, and write down their exact words.',
        'Write a one paragraph description of your ideal customer.',
        'And write your offer in one sentence: who it is for, what they get, and why it is easy or better. Then take the first quiz. In the next part, we make sure people can find you.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'dm3-l1', n: 3, mod: 'Lesson 3', title: 'Get found on Google', icon: '📍', line: 'Google Business Profile, Maps and reviews',
  summary: 'When people search "salon near me" or look on Google Maps, businesses with a Google Business Profile appear with hours, phone, directions, photos and reviews. It is free. Create it at google.com/business with the exact business name, the right category, your location or service area, phone or WhatsApp number, hours and website or social links, then verify it. Add real photos (outside, inside, products, team) and post updates. Ask happy customers for reviews, make it easy with a direct link, and reply politely to every review, good or bad. Keep details correct, especially holiday hours. Never buy or write fake reviews: it breaks the rules and can get the profile removed.',
  points: [
    'A free Google Business Profile shows you on Google Search and Maps',
    'Set up: exact name, right category, location or service area, phone, hours, links; then verify',
    'Add real photos: outside (so people find the door), inside, products, team',
    'Ask happy customers for reviews with a direct link; reply to every review',
    'Keep details correct, especially hours and phone number',
    'Never buy or write fake reviews'
  ],
  tryIt: { title: 'Get on the map', steps: [
    'Search your business name and "near me" category on Google Maps. Do you appear?',
    'Create or claim your Google Business Profile and fill every field correctly.',
    'Add at least five real photos, and send your review link to three happy customers.'
  ] },
  glossary: [
    ['Google Business Profile', 'A free listing that shows your business on Google Search and Maps', 'Name, hours, map pin, photos, reviews'],
    ['Category', 'The main type of business you are', 'Hair salon, Hardware store'],
    ['Verification', 'Google checking that you really run the business', 'A code by phone, email or video'],
    ['Review', 'A customer\'s public rating and comment', '5 stars: "Fast and friendly service"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Get found on Google', sub: 'Google Business Profile, Maps and reviews',
      beats: [
        'Welcome to lesson three. Today we make sure that when people nearby search for what you sell, they find you.',
        'By the end, you will know how to set up a free Google Business Profile, make it trustworthy, and collect real reviews.'
      ] },
    { type: 'big', eyebrow: 'Near me', title: '"Salon near me." "Hardware Entebbe." "Pharmacy open now."', emoji: '🗺️', lines: ['Every day, people nearby search for what you sell. The businesses on the map get the visit.'],
      beats: [
        'Every day, people search on their phones for things like: salon near me. Hardware Entebbe. Pharmacy open now.',
        'These people are ready to buy, today, nearby. The businesses that appear on the map, with good photos and reviews, get the visit. The ones that do not appear, simply do not exist for that customer.'
      ] },
    { type: 'list', eyebrow: 'Set it up', title: 'Your free Google Business Profile', items: [
        ['Exact business name', 'The name on your signboard, no extra words'],
        ['The right category', 'Salon, restaurant, hardware store...'],
        ['Location or service area', 'A shop address, or the areas you deliver to'],
        ['Phone, hours and links', 'WhatsApp number, opening hours, social pages'],
        ['Verify it', 'Google checks you really run the business']],
      beats: [
        'The tool is called a Google Business Profile, and it is free. You can start at google dot com slash business, or search for it. Here is what to fill in.',
        'Your exact business name, the one on your signboard. Do not stuff extra words into it. That breaks Google\'s rules.',
        'The right main category: salon, restaurant, hardware store, and so on.',
        'Your location, or, if you visit customers or deliver, your service area.',
        'Your phone or What\'s App number, your opening hours, and links to your social pages.',
        'Then verify it. Google will check that you really run the business, sometimes with a code, sometimes with a short video. Follow the steps it shows you.'
      ] },
    { type: 'cards', eyebrow: 'Build trust', title: 'Photos people need', cols: 4, cards: [
        ['🚪', 'Outside', 'So they find the door'],
        ['🏠', 'Inside', 'So they know what to expect'],
        ['📦', 'Products', 'Your best sellers'],
        ['👩🏾‍💼', 'Team', 'Real, friendly faces']],
      beats: [
        'Next, photos. Real photos build trust far more than words. Add four kinds.',
        'The outside, so people can find your door. Many customers give up because they cannot find the entrance.',
        'The inside, so they know what to expect.',
        'Your products, especially your best sellers.',
        'And your team, with their permission. People buy from people.'
      ] },
    { type: 'list', eyebrow: 'Reviews', title: 'Ask, make it easy, reply to all', items: [
        ['Ask happy customers', 'At the moment they thank you'],
        ['Make it easy', 'Send your direct review link on WhatsApp'],
        ['Reply to every review', 'Thank the good, fix the bad, calmly'],
        ['Never fake it', 'Fake reviews can get your profile removed']],
      beats: [
        'Now, reviews. Reviews are what new customers trust most.',
        'Ask happy customers, at the moment they thank you. That is when they are most willing.',
        'Make it easy. Your profile gives you a direct link to leave a review. Send it on What\'s App.',
        'Reply to every review. Thank people for good ones. For bad ones, stay calm, apologise for their experience, and offer to fix it. Other customers are watching how you respond.',
        'And never buy or write fake reviews. It breaks the rules, it can get your profile removed, and customers can usually tell.'
      ] },
    { type: 'big', eyebrow: 'Keep it fresh', title: 'Correct details beat clever words', lines: ['Update holiday hours. Add new photos monthly. Post an offer or update.'],
      beats: [
        'Finally, keep it fresh and correct. Nothing loses a customer faster than arriving at a closed shop that the map said was open.',
        'Update your hours for holidays. Add new photos every month. And use the updates feature to post an offer or news. A living profile tells customers, and Google, that you are open for business.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Get on the map', items: [
        'Search for your business on Google Maps. Do you appear?',
        'Create or claim your profile, and fill every field correctly',
        'Add five real photos, and ask three customers for reviews'],
      beats: [
        'Your task. Pause the video.',
        'Search for your business on Google Maps, and also search your category with near me. Do you appear?',
        'Create or claim your Google Business Profile, and fill in every field correctly.',
        'Add at least five real photos, and send your review link to three happy customers. In the next lesson, we set up your shop on What\'s App.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'dm4-l1', n: 4, mod: 'Lesson 4', title: 'Sell on WhatsApp Business', icon: '💬', line: 'Profile, catalogue, quick replies and labels',
  summary: 'WhatsApp Business is a free app for businesses with tools normal WhatsApp lacks. Set up a full business profile: logo, description, address, hours, email and links. Build a catalogue of products with clear photos, prices and short descriptions, so customers can browse and share items. Save quick replies for common questions (prices, delivery, payment) and use greeting and away messages. Use labels such as New customer, Pending payment, Paid and To deliver, so you follow up and no one is forgotten. Use Status for daily updates. Send broadcasts only to people who gave permission (broadcasts only reach people who saved your number). Separate your business number from your personal one if you can.',
  points: [
    'WhatsApp Business is free: profile, catalogue, quick replies, labels, greeting and away messages',
    'Complete profile: logo, description, address, hours, links',
    'Catalogue: clear photo, price and short description for every product',
    'Quick replies for prices, delivery and payment; greeting and away messages',
    'Labels to follow up: New, Pending payment, Paid, To deliver',
    'Status for daily updates; broadcasts only to people who agreed'
  ],
  tryIt: { title: 'Open your WhatsApp shop', steps: [
    'Install WhatsApp Business (or switch) and complete every part of the profile.',
    'Add your five best products to the catalogue with photo, price and description.',
    'Create three quick replies, a greeting message, an away message, and four labels.'
  ] },
  glossary: [
    ['Catalogue', 'Your product list inside WhatsApp Business', 'Photos, prices and descriptions customers can browse'],
    ['Quick reply', 'A saved answer you send with a shortcut', '/price sends your price list'],
    ['Label', 'A coloured tag to sort chats', 'Paid, To deliver'],
    ['Broadcast list', 'One message sent to many people who saved your number, each receiving it privately', 'New stock alert to regular customers']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Sell on WhatsApp Business', sub: 'Profile, catalogue, quick replies and labels',
      beats: [
        'Welcome to lesson four. For many small businesses in Uganda, What\'s App is where the selling really happens.',
        'By the end of this lesson, you will have a professional What\'s App shop that answers faster, looks trustworthy, and never forgets a customer.'
      ] },
    { type: 'compare', eyebrow: 'Normal or Business?', title: 'Use the free business app', left: ['💬', 'WhatsApp', 'Chats, groups and status. Built for friends and family.'], right: ['🏪', 'WhatsApp Business', 'Adds a business profile, catalogue, quick replies, labels, greeting and away messages.'], note: 'Free to download. If you can, keep your business number separate from your personal one.',
      beats: [
        'There are two apps. Normal What\'s App, and What\'s App Business.',
        'Normal What\'s App is built for friends and family.',
        'What\'s App Business is free, and adds tools made for selling: a business profile, a product catalogue, quick replies, labels, and greeting and away messages.',
        'Download it from the official app store. And if you can, use a separate business number, so your family messages and your customers do not get mixed up.'
      ] },
    { type: 'list', eyebrow: 'Step 1', title: 'A complete business profile', items: [
        ['Logo or clear photo', 'The same one you use everywhere'],
        ['Short description', 'Your one-sentence offer from lesson 2'],
        ['Address and hours', 'So people know where and when'],
        ['Links', 'Website, Facebook, Instagram or TikTok']],
      beats: [
        'Step one: complete your business profile. Customers check it to decide whether you are real.',
        'Add your logo, or a clear photo. Use the same one everywhere, so people recognise you.',
        'Add a short description. Use your one sentence offer from lesson two.',
        'Add your address and opening hours.',
        'And add links to your website or social pages. A complete profile quietly says: this is a real, organised business.'
      ] },
    { type: 'big', eyebrow: 'Step 2', title: 'A catalogue: your shop window in WhatsApp', emoji: '🛍️', lines: ['Clear photo · price · short description, for every product.', 'Customers browse, and you share an item with one tap.'],
      beats: [
        'Step two: build your catalogue. Think of it as your shop window inside What\'s App.',
        'For every product, add a clear photo, the price, and a short description. Yes, show the price. Hidden prices make many customers leave without asking.',
        'Now customers can browse your products without asking about each one, and you can share any item with a single tap.'
      ] },
    { type: 'cards', eyebrow: 'Step 3', title: 'Reply fast, without typing all day', cols: 3, cards: [
        ['⚡', 'Quick replies', 'Prices, delivery, payment'],
        ['👋', 'Greeting message', 'A warm welcome for new chats'],
        ['🌙', 'Away message', 'When you are closed or busy']],
      beats: [
        'Step three: reply fast, without typing all day.',
        'Quick replies. Save answers to the questions you get most: prices, delivery and how to pay. Then you send them with a short shortcut. Lesson four of our Meta A I course shows how A I can help you write them.',
        'A greeting message, that welcomes new customers warmly, and tells them what to expect.',
        'And an away message, for when you are closed or busy, saying when you will reply. A quick, honest answer is better than silence.'
      ] },
    { type: 'flow', eyebrow: 'Step 4', title: 'Labels: never forget a customer', steps: [
        ['🆕', 'NEW', 'Just asked'],
        ['⏳', 'PENDING', 'Waiting to pay'],
        ['✅', 'PAID', 'Money received'],
        ['🚚', 'DELIVER', 'To send today']],
      beats: [
        'Step four: labels. Labels are coloured tags you put on chats, so you can see at a glance who needs what.',
        'New customer: someone who just asked.',
        'Pending payment: they said yes, but have not paid.',
        'Paid: money received.',
        'And to deliver. Every evening, open your pending label, and send a polite follow-up. Many sales are lost simply because nobody followed up.'
      ] },
    { type: 'list', eyebrow: 'Status and broadcasts', title: 'Stay in touch, with permission', items: [
        ['Status', 'Daily: new stock, behind the scenes, a happy customer'],
        ['Broadcasts with consent', 'Only to people who agreed, and saved your number'],
        ['Never spam', 'No bought lists, no adding strangers to groups']],
      beats: [
        'Finally, staying in touch.',
        'Use Status every day. Many of your customers check it. Share new stock, a moment behind the scenes, or a happy customer.',
        'Broadcast lists send one message to many people, privately. They only reach people who have saved your number, so ask customers to save it, and only send to people who agreed.',
        'And never spam. Do not buy lists of numbers, and do not add strangers to groups. It annoys people, it can get your number blocked, and it breaks data protection law.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Open your WhatsApp shop', items: [
        'Install WhatsApp Business and complete the profile',
        'Add your five best products to the catalogue',
        'Create quick replies, greeting and away messages, and labels'],
      beats: [
        'Your task. Pause the video.',
        'Install What\'s App Business, and complete every part of your profile.',
        'Add your five best products to the catalogue, with photo, price and description.',
        'Create three quick replies, a greeting message, an away message, and four labels. Then take the second quiz. Next, we create content that sells.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'dm5-l1', n: 5, mod: 'Lesson 5', title: 'Content that sells', icon: '✨', line: 'Show, teach, prove, offer, with hooks that stop the scroll',
  summary: 'People do not follow businesses to see adverts all day. Balance four kinds of content: Show (your product or service in real use, behind the scenes), Teach (useful tips that solve a small problem), Prove (real reviews, before and after, happy customers with permission) and Offer (a clear deal with a call to action). A simple rhythm is three helpful or trust-building posts for each selling post. Every post needs a hook: the first line or first two seconds that make people stop scrolling, such as a question, a surprising fact, a before and after, or a bold promise you can keep. End with one clear call to action: "Message us on WhatsApp to order", with your number or link. Write in your customers\' words, keep it short, and use local references.',
  points: [
    'Four kinds of content: Show, Teach, Prove, Offer',
    'Rhythm: about three helpful or trust-building posts for each selling post',
    'Hook: the first line or first two seconds that stop the scroll',
    'Hook ideas: a question, a surprising fact, before and after, a bold promise you can keep',
    'One clear call to action: "Message us on WhatsApp to order"',
    'Use customers\' words, keep it short, make it local'
  ],
  tryIt: { title: 'Write four posts', steps: [
    'Write one Show, one Teach, one Prove and one Offer post for your business.',
    'Give each a strong hook and one clear call to action.',
    'Ask a friend which hook makes them want to read more, and improve the others.'
  ] },
  glossary: [
    ['Content', 'Anything you post: photos, videos, text, stories', 'A video of your tailor at work'],
    ['Hook', 'The opening that makes people stop and pay attention', '"3 mistakes that ruin a new weave"'],
    ['Call to action', 'The one next step you ask people to take', '"Message us to book"'],
    ['Social proof', 'Evidence that other people trust and like you', 'Reviews, photos of happy customers']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Content that sells', sub: 'Show, teach, prove, offer, with hooks that stop the scroll',
      beats: [
        'Welcome to lesson five. Now that people can find you, what should you post?',
        'By the end of this lesson, you will know the four kinds of content that build trust and sales, and how to write hooks and calls to action that work.'
      ] },
    { type: 'big', eyebrow: 'A hard truth', title: 'Nobody opens their phone hoping to see an advert.', lines: ['They open it to be entertained, to learn, and to connect. Give them that, and they will remember you when they need to buy.'],
      beats: [
        'Here is a hard truth. Nobody opens their phone hoping to see an advert.',
        'People open their phones to be entertained, to learn something, and to connect with others. If your posts give them that, they will follow you, and they will remember you when they need what you sell. If every post says buy now, they will scroll past.'
      ] },
    { type: 'cards', eyebrow: 'The content mix', title: 'Show · Teach · Prove · Offer', cols: 2, cards: [
        ['👀', 'Show', 'Your product in real use, and behind the scenes'],
        ['📚', 'Teach', 'A useful tip that solves a small problem'],
        ['⭐', 'Prove', 'Real reviews, before and after, happy customers'],
        ['🏷️', 'Offer', 'A clear deal, with one next step']],
      beats: [
        'So balance four kinds of content.',
        'Show. Your product or service in real use. A dress being worn, a meal being served, your tailor at work. Behind the scenes content is powerful, because it shows real people and real effort.',
        'Teach. A useful tip that solves a small problem. A salon can teach how to keep braids fresh for longer. A hardware shop can show how to fix a leaking tap. Teaching builds trust and makes you the expert.',
        'Prove. Real reviews, before and after pictures, and happy customers, always with their permission.',
        'Offer. A clear deal, with one next step. A simple rhythm is about three helpful or trust building posts for each selling post.'
      ] },
    { type: 'list', eyebrow: 'Hooks', title: 'Stop the scroll in two seconds', items: [
        ['A question', '"Why does your new weave itch?"'],
        ['A surprising fact', '"This 5,000-shilling tool saves you a plumber"'],
        ['Before and after', 'The change, shown in the first second'],
        ['A bold promise you can keep', '"Lunch at your office in 30 minutes"']],
      beats: [
        'Every post needs a hook. The hook is the first line of text, or the first two seconds of a video. If it does not stop the scroll, nothing else gets seen. Here are four kinds that work.',
        'A question your customer is already asking. Why does your new weave itch?',
        'A surprising fact. This five thousand shilling tool can save you calling a plumber.',
        'A before and after, shown in the very first second.',
        'Or a bold promise, that you can truly keep. Lunch delivered to your office in thirty minutes.'
      ] },
    { type: 'compare', eyebrow: 'Calls to action', title: 'Tell people exactly what to do next', left: ['😶', 'No next step', '"New shoes in stock!"'], right: ['👉', 'Clear next step', '"New shoes, sizes 38 to 44, 65,000 shillings. Message us on WhatsApp to order: 07XX XXX XXX."'], note: 'One post, one clear next step.',
      beats: [
        'End every selling post with a call to action: the one next step you want people to take.',
        'New shoes in stock, is not enough. People like it, and move on.',
        'Try this instead: new shoes, sizes thirty eight to forty four, sixty five thousand shillings. Message us on What\'s App to order. And include the number or the link.',
        'One post, one clear next step. Too many choices, and people choose nothing.'
      ] },
    { type: 'list', eyebrow: 'Write like a person', title: 'Three writing rules', items: [
        ['Use your customers\' words', 'From your lesson 2 notes'],
        ['Short and clear', 'Short sentences, one idea per post'],
        ['Make it local', 'Places, seasons and moments your customers know']],
      check: true,
      beats: [
        'Three writing rules to finish.',
        'Use your customers\' own words. Go back to your notes from lesson two. If customers say, I have no time to cook in the morning, write exactly that.',
        'Keep it short and clear. Short sentences, one idea per post.',
        'And make it local. Mention places, seasons and moments your customers know: back to school, rainy season, Christmas, a big match day. Local content feels personal, and it gets shared.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Write four posts', items: [
        'Write one Show, one Teach, one Prove and one Offer post',
        'Give each a strong hook and one call to action',
        'Ask a friend which hook works best, and improve the rest'],
      beats: [
        'Your task. Pause the video.',
        'Write one show, one teach, one prove, and one offer post for your business.',
        'Give each one a strong hook, and one clear call to action.',
        'Then show them to a friend, ask which hook makes them want to read more, and improve the others. In the next lesson, we make photos and videos with your phone.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'dm6-l1', n: 6, mod: 'Lesson 6', title: 'Photos and short videos with your phone', icon: '📸', line: 'Light, background, steady hands, and honest AI help',
  summary: 'You do not need an expensive camera. Good product photos come from natural light (near a window or outside in shade, never harsh midday sun or a dark corner), a clean simple background, a steady phone, a wiped lens, and several angles including one in use. Short vertical videos (Reels, TikTok, Status) work best when the first two seconds show the most interesting moment, they are 15 to 45 seconds long, they show real people and real process, and they have on-screen text or captions because many people watch without sound. Use free editing apps for trimming, text and music with permission. AI tools can draft captions, suggest ideas and design simple graphics, but use real photos for real products and never use AI to mislead.',
  points: [
    'Light: near a window or in shade; avoid harsh sun and dark corners',
    'Background: clean and simple; steady phone; wipe the lens',
    'Several angles, including the product in use',
    'Short vertical video: strongest moment in the first 2 seconds, 15 to 45 seconds',
    'Captions or on-screen text: many people watch without sound',
    'AI can help with captions, ideas and graphics; real photos for real products'
  ],
  tryIt: { title: 'Shoot and post', steps: [
    'Take five photos of one product by a window: front, side, detail, in use, with packaging.',
    'Film a 20 to 30 second vertical video with a strong first two seconds and on-screen text.',
    'Post the best photo and the video with a hook and a call to action.'
  ] },
  glossary: [
    ['Natural light', 'Daylight, for example from a window', 'Photos by the shop door in the morning'],
    ['Vertical video', 'Video filmed with the phone upright, for phones', 'Reels, TikTok, Status'],
    ['Caption (on-screen)', 'Words shown in the video', '"Watch this braid in 20 seconds"'],
    ['Licensed music', 'Music you have permission to use', 'Songs from the app\'s own music library']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Photos and short videos with your phone', sub: 'Light, background, steady hands, and honest AI help',
      beats: [
        'Welcome to lesson six. Today we make the pictures and videos that bring your content to life.',
        'By the end of this lesson, you will take clean product photos, film short videos that hold attention, and use A I tools honestly.'
      ] },
    { type: 'big', eyebrow: 'Good news', title: 'Light matters more than the phone.', lines: ['A cheap phone near a window beats an expensive phone in a dark corner.'],
      beats: [
        'Here is good news. You do not need an expensive camera, or even an expensive phone.',
        'Light matters far more than the phone. A cheap phone near a bright window will beat an expensive phone in a dark corner, every time.'
      ] },
    { type: 'cards', eyebrow: 'Product photos', title: 'Five habits for clean photos', cols: 3, cards: [
        ['🪟', 'Soft daylight', 'Near a window, or in shade'],
        ['⬜', 'Clean background', 'Plain wall, cloth or table'],
        ['🤲', 'Steady hands', 'Lean on something, hold still'],
        ['🧽', 'Wipe the lens', 'A cloudy lens means a cloudy photo'],
        ['🔄', 'Many angles', 'Front, side, detail, in use']],
      beats: [
        'Here are five habits for clean product photos.',
        'Soft daylight. Stand near a window, or outside in the shade. Avoid harsh midday sun, which makes dark shadows, and avoid dark corners.',
        'A clean background. A plain wall, a clean cloth, or a simple table. Nothing should distract from the product.',
        'Steady hands. Lean your arms on something, and hold still.',
        'Wipe the lens. Phones live in pockets, and a cloudy lens makes every photo cloudy.',
        'And take many angles: front, side, a close-up of the detail, and the product in use. A dress on a person sells better than a dress on a chair.'
      ] },
    { type: 'list', eyebrow: 'Short vertical video', title: 'Reels, TikTok and Status', items: [
        ['Hook in 2 seconds', 'Start with the most interesting moment'],
        ['15 to 45 seconds', 'Short, and one idea'],
        ['Real people, real process', 'Hands at work, before and after'],
        ['Text on screen', 'Many people watch without sound'],
        ['Upright phone', 'Vertical, filling the screen']],
      beats: [
        'Now, short vertical videos, for Reels, Tik Tok and What\'s App Status. These often reach the most people.',
        'Hook in the first two seconds. Start with the most interesting moment, not with a long hello.',
        'Keep it short: fifteen to forty five seconds, with one idea.',
        'Show real people and real process: hands at work, a quick before and after, a customer\'s happy reaction.',
        'Add text on screen, or captions. Many people watch without sound, in a taxi or at work.',
        'And film with the phone upright, so the video fills the screen.'
      ] },
    { type: 'compare', eyebrow: 'Music and editing', title: 'Simple edits, honest music', left: ['✂️', 'Edit simply', 'Trim the slow parts, add text, use the app\'s built-in editor or a free app'], right: ['🎵', 'Music with permission', 'Use the app\'s own music library; popular songs from elsewhere can get your video muted or removed'],
      beats: [
        'A word on editing and music.',
        'Edit simply. Trim the slow parts, and add text. The built-in editors in Tik Tok and Instagram are enough, or a free editing app.',
        'For music, use the app\'s own music library. Using popular songs from elsewhere, without permission, can get your video muted or removed. Some business accounts have a special library of music cleared for business use.'
      ] },
    { type: 'compare', eyebrow: 'AI tools', title: 'Let AI help, never mislead', left: ['✅', 'Helpful', 'Caption drafts, video ideas, hooks to test, simple poster designs, removing a messy background'], right: ['🚫', 'Misleading', 'AI images of products that look better than the real thing, fake customers, fake before-and-after'], note: 'Real photos for real products. Your reputation is your biggest asset.',
      beats: [
        'Finally, A I tools. They can save you real time.',
        'Use A I to draft captions, suggest video ideas, give you ten hooks to test, design a simple poster, or remove a messy background from a real photo.',
        'But never use A I to mislead: product images that look better than the real thing, fake customers, or fake before and after pictures. When the customer receives something different, you lose them, and everyone they tell.',
        'Real photos for real products. Your reputation is your biggest asset.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Shoot and post', items: [
        'Take five photos of one product by a window',
        'Film a 20 to 30 second vertical video with text on screen',
        'Post them with a hook and a call to action'],
      beats: [
        'Your task. Pause the video.',
        'Take five photos of one product by a window: front, side, detail, in use, and with its packaging.',
        'Film a twenty to thirty second vertical video, with a strong first two seconds and text on screen.',
        'Post the best photo and the video, with a hook and a call to action. Then take the third quiz. Next, we choose where to show up, and make a plan.'
      ] }
  ]
},

// ============================================================================ LESSON 7
{
  id: 'dm7-l1', n: 7, mod: 'Lesson 7', title: 'Choose your platforms', icon: '🧩', line: 'Be where your customers are',
  summary: 'You do not need to be everywhere. Go where your ideal customers already spend time, and start with one or two platforms done well, plus WhatsApp and your Google profile. Facebook suits a broad adult audience, community groups and local services. Instagram suits visual products: fashion, food, beauty, decor. TikTok suits short entertaining video and reaches young audiences and beyond, and can reach new people fast. WhatsApp is where conversations and sales close. LinkedIn suits professional services, training and business customers. X suits news and public conversation. Look at what your customers told you in lesson 2, check where competitors get real engagement, and use the same name, logo and look everywhere.',
  points: [
    'Start with one or two platforms done well, plus WhatsApp and Google',
    'Facebook: broad adult audience, community groups, local services',
    'Instagram: visual products like fashion, food, beauty, decor',
    'TikTok: short entertaining video, can reach new people fast',
    'LinkedIn: professional services, training, business customers',
    'Same name, logo and look everywhere'
  ],
  tryIt: { title: 'Pick your two', steps: [
    'Write the platforms your customers said they use (from lesson 2).',
    'Look at three competitors: where do they get real comments and orders?',
    'Choose your two main platforms, and set them up with the same name, logo and description.'
  ] },
  glossary: [
    ['Platform', 'A social media or online service', 'Facebook, Instagram, TikTok, LinkedIn'],
    ['Engagement', 'How people interact with a post: comments, shares, saves, messages', '20 comments asking for the price'],
    ['Handle', 'Your account name', '@mamasjuiceug'],
    ['Brand look', 'The same logo, colours and style everywhere', 'Green logo and mango photos on every page']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 7', title: 'Choose your platforms', sub: 'Be where your customers are, not everywhere',
      beats: [
        'Welcome to lesson seven. There are many platforms, and many small businesses wear themselves out trying to be on all of them.',
        'By the end of this lesson, you will know what each main platform is good for, and choose the one or two that fit your customers.'
      ] },
    { type: 'big', eyebrow: 'The rule', title: 'Two platforms done well beat six done badly.', lines: ['Plus WhatsApp for conversations, and Google for being found.'],
      beats: [
        'Here is the rule. Two platforms done well beat six platforms done badly.',
        'A page with one post from last year looks worse than no page at all. So start with one or two main platforms, plus What\'s App for conversations, and your Google profile for being found. Add more only when you are consistent.'
      ] },
    { type: 'cards', eyebrow: 'What each is good for', title: 'The main platforms', cols: 3, cards: [
        ['📘', 'Facebook', 'Broad adult audience, groups, local services'],
        ['📸', 'Instagram', 'Visual products: fashion, food, beauty'],
        ['🎵', 'TikTok', 'Short fun video; reach new people fast'],
        ['💬', 'WhatsApp', 'Conversations, orders and follow-up'],
        ['💼', 'LinkedIn', 'Professional services and business buyers'],
        ['🐦', 'X', 'News, opinions, public conversation']],
      beats: [
        'Here is what each main platform is good for.',
        'Facebook reaches a broad adult audience, and has strong community groups. It works well for local services, events and many kinds of shops.',
        'Instagram is visual. It suits fashion, food, beauty, decor and anything that looks good.',
        'Tik Tok is short, entertaining video, and can show your content to people who do not follow you yet. Many young people are there, and many older people too.',
        'What\'s App is where conversations happen and sales are closed.',
        'LinkedIn is for professional services, training, recruitment, and businesses that sell to other businesses.',
        'And X is for news, opinions and public conversation. It suits some businesses, but not most small shops.'
      ] },
    { type: 'list', eyebrow: 'How to choose', title: 'Three questions', items: [
        ['Where are my customers?', 'From your lesson 2 conversations'],
        ['What do I sell?', 'Visual, service, professional, local?'],
        ['What can I keep up?', 'Video every day, or photos twice a week?']],
      beats: [
        'How do you choose? Ask three questions.',
        'Where are my customers? Go back to what your customers told you in lesson two.',
        'What do I sell? Visual products love Instagram and Tik Tok. Professional services love LinkedIn. Local services love Facebook and Google.',
        'And what can I keep up? If you enjoy filming, Tik Tok may suit you. If you prefer photos, start with Instagram or Facebook. The best platform is one you will actually use.'
      ] },
    { type: 'big', eyebrow: 'Learn from competitors', title: 'Look for real engagement, not just followers', lines: ['Where do their posts get questions, orders and shares? That shows you where the customers are.'],
      beats: [
        'Here is a useful research step. Look at three competitors, or similar businesses in another town.',
        'Do not just count their followers. Followers can be bought. Look for real engagement: where do their posts get questions about price, real orders, and shares? That shows you where the customers actually are.'
      ] },
    { type: 'list', eyebrow: 'Look the same everywhere', title: 'One business, one look', items: [
        ['Same name and handle', 'Easy to find and remember'],
        ['Same logo and colours', 'Recognised in a second'],
        ['Same one-sentence offer', 'In every profile description']],
      check: true,
      beats: [
        'Finally, look the same everywhere.',
        'Use the same name, and if possible the same handle, on every platform.',
        'Use the same logo and colours, so people recognise you in a second.',
        'And put your same one sentence offer in every profile description. Consistency makes a small business look established.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Pick your two', items: [
        'List the platforms your customers use',
        'Check where three competitors get real engagement',
        'Choose two, and set them up with the same name and look'],
      beats: [
        'Your task. Pause the video.',
        'List the platforms your customers said they use.',
        'Look at three competitors, and note where they get real comments and orders.',
        'Choose your two main platforms, and set them up with the same name, logo and description. In the next lesson, we make a plan to post consistently.'
      ] }
  ]
},

// ============================================================================ LESSON 8
{
  id: 'dm8-l1', n: 8, mod: 'Lesson 8', title: 'Plan and post consistently', icon: '🗓️', line: 'A content calendar you can actually keep',
  summary: 'Consistency beats bursts. Choose a pace you can keep for months, for example three posts a week on your main platform plus daily WhatsApp Status. Make a simple content calendar: day, platform, kind of post (show, teach, prove, offer), idea, and status. Give each weekday a theme (Teaching Tuesday, Customer Friday) so you never start from nothing. Batch: make the week\'s photos, videos and captions in one sitting. Schedule Facebook and Instagram posts for free with Meta Business Suite, and use the scheduling tools inside other apps. Plan around seasons and moments (back to school, Easter, Christmas, rainy season, big matches). Keep an ideas list on your phone, and reuse your best content in new formats.',
  points: [
    'Consistency beats bursts: choose a pace you can keep',
    'Example: 3 posts a week on your main platform, plus daily Status',
    'Calendar: day, platform, kind of post, idea, done or not',
    'Weekday themes, batching, and an ideas list on your phone',
    'Schedule Facebook and Instagram free with Meta Business Suite',
    'Plan around seasons and moments; reuse your best content'
  ],
  tryIt: { title: 'Your first month', steps: [
    'Choose your pace, and give each posting day a theme.',
    'Fill a four-week calendar: day, platform, kind of post, idea.',
    'Batch one week of content in one sitting and schedule it.'
  ] },
  glossary: [
    ['Content calendar', 'A simple plan of what you will post, where and when', 'A table in your notebook or a spreadsheet'],
    ['Batching', 'Making many pieces of content in one sitting', 'Filming four videos on Sunday afternoon'],
    ['Scheduling', 'Setting a post to publish later automatically', 'Thursday 7 pm post set on Monday'],
    ['Repurposing', 'Turning one piece of content into others', 'A video becomes three photos and a tip post']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 8', title: 'Plan and post consistently', sub: 'A content calendar you can actually keep',
      beats: [
        'Welcome to lesson eight. Many businesses start strong, post every day for two weeks, and then disappear. Today we fix that.',
        'By the end of this lesson, you will have a simple content calendar, and a way to make a week of content in one sitting.'
      ] },
    { type: 'compare', eyebrow: 'Consistency beats bursts', title: 'Slow and steady wins', left: ['🔥', 'Burst', '20 posts in a week, then nothing for a month'], right: ['🌱', 'Steady', '3 posts every week, for months'], note: 'Platforms and customers both reward businesses that show up regularly.',
      beats: [
        'Here is the principle. Consistency beats bursts.',
        'A burst is twenty posts in one excited week, then nothing for a month.',
        'Steady is three posts every week, for months.',
        'Steady wins. Customers trust businesses that show up regularly, and the platforms tend to show regular posters to more people. So choose a pace you can keep, even in a busy month.'
      ] },
    { type: 'list', eyebrow: 'Your calendar', title: 'Five simple columns', items: [
        ['Day', 'When it goes out'],
        ['Platform', 'Where it goes'],
        ['Kind of post', 'Show, teach, prove or offer'],
        ['Idea', 'One line'],
        ['Done?', 'Tick when posted']],
      beats: [
        'A content calendar sounds complicated. It is not. It is a table with five columns, in a notebook or a simple spreadsheet.',
        'The day it goes out.',
        'The platform.',
        'The kind of post: show, teach, prove or offer.',
        'The idea, in one line.',
        'And a tick when it is done. That is all.'
      ] },
    { type: 'cards', eyebrow: 'Weekday themes', title: 'Never start from a blank page', cols: 3, cards: [
        ['📚', 'Teaching Tuesday', 'One useful tip'],
        ['🛠️', 'Behind-the-scenes Thursday', 'How it is made'],
        ['⭐', 'Customer Friday', 'A happy customer, or an offer']],
      beats: [
        'Here is a trick that makes planning easy. Give each posting day a theme.',
        'For example, Teaching Tuesday: one useful tip.',
        'Behind the scenes Thursday: how your product is made, or a day in your shop.',
        'And Customer Friday: a happy customer, or a weekend offer. Now you never start from a blank page. You only choose today\'s tip, or today\'s customer.'
      ] },
    { type: 'flow', eyebrow: 'Batch and schedule', title: 'One sitting, a whole week', steps: [
        ['💡', 'PLAN', 'Pick the week\'s ideas'],
        ['📸', 'CREATE', 'Shoot and write in one go'],
        ['⏰', 'SCHEDULE', 'Meta Business Suite and app tools']],
      beats: [
        'Now, the time saver: batching.',
        'Once a week, maybe Sunday afternoon, plan the week\'s ideas from your themes.',
        'Then create: take all the photos, film all the videos, and write all the captions in one sitting. You are already set up, so it is much faster.',
        'Then schedule. Meta Business Suite is free, and lets you schedule Facebook and Instagram posts in advance. Other apps, like Tik Tok, have their own scheduling options. Then your posts go out on time, even on your busiest day.'
      ] },
    { type: 'list', eyebrow: 'Ideas that never run out', title: 'Seasons, moments and reuse', items: [
        ['Plan around the year', 'Back to school, Easter, Eid, Christmas, rainy season'],
        ['Keep an ideas list', 'Note customer questions as they come'],
        ['Reuse your best', 'A video becomes photos, a tip and a Status']],
      beats: [
        'Finally, how to never run out of ideas.',
        'Plan around the year: back to school, Easter, Eid, Christmas, the rainy season, a big football match. These are moments when your customers\' needs change.',
        'Keep an ideas list on your phone. Every question a customer asks is a future teaching post.',
        'And reuse your best content. A good video can become three photos, a tip post, and a Status. You do not always need something new.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your first month', items: [
        'Choose your pace, and a theme for each posting day',
        'Fill a four-week content calendar',
        'Batch one week of content, and schedule it'],
      beats: [
        'Your task. Pause the video.',
        'Choose your pace, and give each posting day a theme.',
        'Fill a four week content calendar: day, platform, kind of post, and idea.',
        'Then batch one week of content in one sitting, and schedule it. Then take the fourth quiz. Next, we turn conversations into customers.'
      ] }
  ]
},

// ============================================================================ LESSON 9
{
  id: 'dm9-l1', n: 9, mod: 'Lesson 9', title: 'Conversations, reviews and complaints', icon: '🤝', line: 'Turn messages into loyal customers',
  summary: 'Social media is a conversation, and conversations close sales. Reply fast: aim for under an hour during opening hours, and use an away message after hours. Answer comments publicly and move details to a private chat. Use a simple sales conversation: greet warmly, answer the question with the price, ask one helpful question, suggest the next step, and follow up politely if they go quiet. Ask happy customers for reviews and permission to share them. Handle complaints with the LAST method: Listen, Apologise for the experience, Solve it, Thank them; reply calmly in public and fix it in private. Never argue publicly, delete fair criticism or reveal a customer\'s private details. Remember regular customers and reward loyalty.',
  points: [
    'Reply fast: under an hour in opening hours; away message after hours',
    'Answer comments publicly, move details to a private chat',
    'Sales conversation: greet, answer with the price, ask one question, suggest the next step, follow up',
    'Ask happy customers for reviews and permission to share them',
    'Complaints: Listen, Apologise, Solve, Thank. Calm in public, fix in private',
    'Remember regulars and reward loyalty'
  ],
  tryIt: { title: 'Your conversation kit', steps: [
    'Write your five-step sales reply for your most common question.',
    'Write a calm public reply and a private follow-up for a typical complaint, using Listen, Apologise, Solve, Thank.',
    'Message three past happy customers to thank them and ask for a review.'
  ] },
  glossary: [
    ['Response time', 'How long customers wait for a reply', 'Under one hour'],
    ['Follow-up', 'A polite message to someone who went quiet', '"Hello Sarah, are you still interested in the blue bag?"'],
    ['LAST', 'Listen, Apologise, Solve, Thank: a way to handle complaints', 'A calm reply to a late delivery'],
    ['Loyalty', 'Customers choosing you again and again', 'A free delivery on the fifth order']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 9', title: 'Conversations, reviews and complaints', sub: 'Turn messages into loyal customers',
      beats: [
        'Welcome to lesson nine. All your posts lead to one thing: a conversation. And conversations are where sales are won or lost.',
        'By the end of this lesson, you will reply in a way that sells, collect reviews, and turn complaints into loyalty.'
      ] },
    { type: 'big', eyebrow: 'Speed sells', title: 'The first business to reply often gets the sale.', lines: ['Aim for under an hour in opening hours. After hours, an honest away message.'],
      beats: [
        'Here is a simple truth. When a customer messages three businesses about the same thing, the first good reply often gets the sale.',
        'So aim to reply in under an hour during your opening hours. After hours, use an away message that says honestly when you will reply. And answer comments on your posts publicly, then move details like address and payment to a private chat.'
      ] },
    { type: 'list', eyebrow: 'A sales conversation', title: 'Five steps', items: [
        ['Greet warmly', '"Hello Grace, thank you for asking!"'],
        ['Answer, with the price', 'Never "inbox for price"'],
        ['Ask one helpful question', '"Is it for school or for work?"'],
        ['Suggest the next step', '"Shall I keep one for you for delivery tomorrow?"'],
        ['Follow up politely', 'If they go quiet, one kind reminder']],
      beats: [
        'Here is a simple sales conversation, in five steps.',
        'Greet warmly, using their name if you have it. Hello Grace, thank you for asking.',
        'Answer the question, with the price. Many customers dislike replies like, inbox for price. Be clear and open.',
        'Ask one helpful question, to understand their need. Is it for school, or for work?',
        'Suggest the next step. Shall I keep one for you, for delivery tomorrow?',
        'And if they go quiet, follow up politely, once or twice. Hello Grace, just checking if you would still like the blue bag. People are busy, not uninterested.'
      ] },
    { type: 'big', eyebrow: 'Reviews', title: 'Happy customers are your best marketers. Ask them.', lines: ['"We are so glad you liked it! Would you mind leaving us a short review? Here is the link." And ask permission before you share their words or photo.'],
      beats: [
        'Next, reviews. Happy customers are your best marketers, but most will not leave a review unless you ask.',
        'Ask at the happy moment: we are so glad you liked it! Would you mind leaving us a short review? Here is the link. And always ask permission before you share a customer\'s words or photo on your pages.'
      ] },
    { type: 'flow', eyebrow: 'Complaints', title: 'The LAST method', steps: [
        ['👂', 'LISTEN', 'Let them explain'],
        ['🙏', 'APOLOGISE', 'For their experience'],
        ['🔧', 'SOLVE', 'Fix it, quickly'],
        ['💐', 'THANK', 'For telling you']],
      beats: [
        'Now, complaints. Every business gets them. Handled well, a complaint can turn a customer into your biggest fan. Use the LAST method.',
        'Listen. Let them explain fully, without interrupting or defending yourself.',
        'Apologise for their experience. You are not admitting to every detail. You are showing you care.',
        'Solve it, quickly. A replacement, a refund, or a fix, with a clear time.',
        'And thank them for telling you. Most unhappy customers never say anything. They just leave.'
      ] },
    { type: 'compare', eyebrow: 'In public', title: 'Calm in public, fix in private', left: ['✅', 'Do', 'Reply calmly and publicly, then move to a private chat to solve it'], right: ['🚫', 'Never', 'Argue in public, delete fair criticism, or reveal a customer\'s private details'], note: 'Everyone else is watching how you treat a customer with a problem.',
      beats: [
        'When a complaint is public, remember that everyone else is watching.',
        'Reply calmly and publicly: we are sorry about this, Grace. We have sent you a message to fix it right away. Then solve it in private.',
        'Never argue in public. Never delete fair criticism. And never reveal a customer\'s private details, such as their phone number or what they bought.',
        'A calm, kind public reply tells every reader: if something goes wrong, this business will take care of me.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your conversation kit', items: [
        'Write your five-step reply to your most common question',
        'Write a LAST reply to a typical complaint',
        'Thank three happy customers, and ask for a review'],
      beats: [
        'Your task. Pause the video.',
        'Write your five step sales reply to your most common question.',
        'Write a calm public reply, and a private follow-up, for a typical complaint, using Listen, Apologise, Solve, Thank.',
        'Then message three past happy customers. Thank them, and ask for a review. In the next lesson, we look at paid adverts on a small budget.'
      ] }
  ]
},

// ============================================================================ LESSON 10
{
  id: 'dm10-l1', n: 10, mod: 'Lesson 10', title: 'Adverts on a small budget', icon: '📣', line: 'Test small, learn fast, grow what works',
  summary: 'Advertise only after your free basics work: a good profile, good content, fast replies. Paid ads reach people who do not follow you yet. On Facebook and Instagram, boosting a post is quick and simple; Ads Manager gives more control over the goal, audience, placements and budget. Click-to-WhatsApp ads open a chat with your business, which suits small businesses that sell by conversation. Every ad needs one goal (messages, visits, sales), a defined audience (location near you, age, interests), a clear creative (your best-performing post or video) and a small test budget over a few days. Compare results by cost per message or per sale, not by likes. Stop what does not work, increase slowly what does. Follow each platform\'s ad rules and never promise what you cannot deliver.',
  points: [
    'Fix the free basics first: profile, content, fast replies',
    'Boost for simple and quick; Ads Manager for more control',
    'Click-to-WhatsApp ads start a conversation with your business',
    'One goal, a nearby audience, your best post, a small test budget over a few days',
    'Judge by cost per message or per sale, not likes',
    'Stop what fails, grow what works slowly; follow ad rules and be truthful'
  ],
  tryIt: { title: 'Plan a test ad', steps: [
    'Pick your best-performing post or video from the last month.',
    'Write the plan: one goal, audience (location, age, interests), budget, days, and how you will judge it.',
    'If you are ready, run it with a small budget, and record cost per message.'
  ] },
  glossary: [
    ['Boost', 'Paying to show an existing post to more people', 'Boosting a Reel for 3 days'],
    ['Ads Manager', 'Meta\'s tool for building ads with full control', 'Choosing the goal, audience and placements'],
    ['Audience', 'The people your ad is shown to', 'Women 22 to 40 within 5 km of Ntinda'],
    ['Cost per result', 'Money spent divided by results', '20,000 shillings for 10 messages = 2,000 per message']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 10', title: 'Adverts on a small budget', sub: 'Test small, learn fast, grow what works',
      beats: [
        'Welcome to lesson ten. Free marketing is powerful, but sometimes you want to reach people faster. That is what paid adverts do.',
        'By the end of this lesson, you will know when to advertise, how to plan a small test, and how to judge whether it worked.'
      ] },
    { type: 'big', eyebrow: 'First things first', title: 'Ads make a good business louder. They do not fix a weak one.', lines: ['First: a good profile, good content, and fast replies. Then advertise.'],
      beats: [
        'First things first. Ads make a good business louder. They do not fix a weak one.',
        'If your profile is empty, your content is weak, or your replies are slow, an advert just sends more people to a leaking pipe. So fix the free basics from the earlier lessons first. Then advertise.'
      ] },
    { type: 'compare', eyebrow: 'Two ways on Facebook and Instagram', title: 'Boost, or Ads Manager', left: ['🚀', 'Boost a post', 'Quick and simple. Pick a post, an audience, a budget and days.'], right: ['🎛️', 'Ads Manager', 'More control: the goal, audience, placements, budget and testing.'], note: 'Click-to-WhatsApp ads open a chat with your business: great for selling by conversation.',
      beats: [
        'On Facebook and Instagram, there are two main ways to advertise.',
        'Boosting a post is quick and simple. You pick a post that already did well, choose an audience, a budget and the number of days.',
        'Ads Manager gives you more control: the goal, the audience, where the ad appears, the budget, and testing different versions. Start with boosting, and move to Ads Manager as you learn.',
        'And for many small businesses, click to What\'s App ads are the best fit. When someone taps the ad, it opens a What\'s App chat with your business, so the conversation, and the sale, can start right away.'
      ] },
    { type: 'cards', eyebrow: 'Plan the test', title: 'Four decisions', cols: 2, cards: [
        ['🎯', 'One goal', 'Messages, shop visits, or sales'],
        ['📍', 'The right people', 'Near you, the right age and interests'],
        ['🎬', 'Your best creative', 'The post or video that already worked'],
        ['💵', 'A small test', 'For example 20,000 shillings over 4 days']],
      beats: [
        'Every ad needs four decisions.',
        'One goal. Do you want messages, shop visits, or sales? Choose one.',
        'The right people. For a local shop, people who live or work near you. Then age and interests that match your ideal customer from lesson two. Do not target the whole country if you deliver to three areas.',
        'Your best creative. Use the post or video that already got the most comments and messages for free. The audience has already told you it works.',
        'And a small test budget, for example twenty thousand shillings over four days. Small tests teach you cheaply.'
      ] },
    { type: 'big', eyebrow: 'Judge it properly', title: 'Cost per message, not likes', lines: ['20,000 shillings ÷ 10 WhatsApp messages = 2,000 shillings per message.', 'How many of those messages became sales?'],
      beats: [
        'After the test, judge it properly. Not by likes. By cost per result.',
        'For example: you spent twenty thousand shillings, and got ten What\'s App messages. That is two thousand shillings per message.',
        'Then the most important question: how many of those messages became sales? If three people bought, and your profit on each was fifteen thousand, the ad paid for itself, and more.'
      ] },
    { type: 'list', eyebrow: 'Then', title: 'Learn, adjust, grow slowly', items: [
        ['Stop what fails', 'No messages after the test? Change the post or audience'],
        ['Change one thing at a time', 'So you know what made the difference'],
        ['Grow what works, slowly', 'Increase the budget step by step'],
        ['Stay honest', 'Follow ad rules; never promise what you cannot deliver']],
      beats: [
        'Then learn, adjust and grow.',
        'Stop what fails. If a test brings no messages, change the post or the audience before you spend more.',
        'Change one thing at a time, so you know what made the difference.',
        'Grow what works slowly. Increase the budget step by step, and watch the cost per result.',
        'And stay honest. Every platform has advertising rules, and false promises in adverts can break consumer protection laws. Promise only what you can deliver.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Plan a test ad', items: [
        'Pick your best post or video from the last month',
        'Write the plan: goal, audience, budget, days, how you will judge it',
        'If you are ready, run it small, and record the cost per message'],
      beats: [
        'Your task. Pause the video.',
        'Pick your best performing post or video from the last month.',
        'Write the plan: one goal, the audience, the budget, the number of days, and how you will judge it.',
        'If your basics are ready and you have the money, run it small, and record the cost per message. If not, keep the plan for later. Then take the fifth quiz. Next, we measure what works.'
      ] }
  ]
},

// ============================================================================ LESSON 11
{
  id: 'dm11-l1', n: 11, mod: 'Lesson 11', title: 'Measure what matters', icon: '📊', line: 'A simple weekly tracker that shows what works',
  summary: 'What you measure, you can improve. Separate vanity metrics (likes, followers) from business metrics: reach (how many people saw you), engagement (comments, shares, saves), enquiries (messages, calls, visits) and sales (orders and money). Ask every new customer "How did you hear about us?" and note the answer. Keep a weekly tracker with a few columns: posts made, reach, enquiries, sales, where customers came from, money spent on ads, and one note. Look at the free insights in each app (Meta Business Suite, TikTok and Google Business Profile performance). Every week, ask what worked best, what did not, and what one thing you will change, then test that change.',
  points: [
    'Vanity metrics: likes, followers. Business metrics: enquiries and sales',
    'Reach, engagement, enquiries, sales: the four numbers to watch',
    'Ask every new customer: "How did you hear about us?"',
    'Weekly tracker: posts, reach, enquiries, sales, source, ad spend, one note',
    'Use free insights in Meta Business Suite, TikTok and Google',
    'Every week: what worked, what did not, one change to test'
  ],
  tryIt: { title: 'Start your tracker', steps: [
    'Make a tracker table with the seven columns, on paper or in a spreadsheet.',
    'Fill in last week as well as you can, using app insights and your sales book.',
    'Start asking every new customer "How did you hear about us?" from today.'
  ] },
  glossary: [
    ['Reach', 'How many different people saw your content', '1,200 people saw the Reel'],
    ['Engagement', 'Comments, shares, saves and messages', '35 comments asking about sizes'],
    ['Conversion', 'When an enquiry becomes a sale', '4 of 10 enquiries bought'],
    ['Insights', 'Free statistics inside an app', 'Meta Business Suite insights']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 11', title: 'Measure what matters', sub: 'A simple weekly tracker that shows what works',
      beats: [
        'Welcome to lesson eleven. You are now doing a lot of marketing. But how do you know what is working?',
        'By the end of this lesson, you will know which numbers matter, and keep a simple weekly tracker that shows you what to do next.'
      ] },
    { type: 'compare', eyebrow: 'Two kinds of numbers', title: 'Vanity or business?', left: ['🪞', 'Vanity', 'Likes and followers. Nice to see, but they do not pay rent.'], right: ['💰', 'Business', 'Enquiries and sales. The numbers that keep the doors open.'], note: 'A post with 20 likes and 5 orders beats a post with 500 likes and none.',
      beats: [
        'There are two kinds of numbers.',
        'Vanity numbers, like likes and followers. They feel good, but they do not pay the rent.',
        'Business numbers, like enquiries and sales. These keep your doors open.',
        'A post with twenty likes and five orders is better than a post with five hundred likes and no orders. Always ask: did it bring enquiries and sales?'
      ] },
    { type: 'flow', eyebrow: 'Four numbers to watch', title: 'Reach → Engagement → Enquiries → Sales', steps: [
        ['👀', 'REACH', 'How many saw you'],
        ['💬', 'ENGAGE', 'Comments, shares, saves'],
        ['📩', 'ENQUIRE', 'Messages, calls, visits'],
        ['🛍️', 'SALES', 'Orders and money']],
      beats: [
        'Here are four numbers to watch. Notice they follow the customer journey from lesson one.',
        'Reach: how many different people saw your content.',
        'Engagement: comments, shares, saves. Saves and shares are especially strong signs.',
        'Enquiries: messages, calls and shop visits.',
        'And sales: orders and money. If reach is high but enquiries are low, improve your calls to action. If enquiries are high but sales are low, improve your replies and follow-up.'
      ] },
    { type: 'big', eyebrow: 'The best question', title: '"How did you hear about us?"', lines: ['Ask every new customer. Write the answer down. It is the most honest data you will ever have.'],
      beats: [
        'Here is the simplest and most powerful measurement tool of all. One question.',
        'How did you hear about us? Ask every new customer, and write down the answer. Tik Tok, a friend, Google Maps, a poster. After one month, you will know exactly where your customers come from, and where to spend your time.'
      ] },
    { type: 'list', eyebrow: 'Your weekly tracker', title: 'Seven columns, ten minutes a week', items: [
        ['Posts made', 'How many, on which platforms'],
        ['Reach', 'From the app insights'],
        ['Enquiries', 'Messages, calls, visits'],
        ['Sales', 'Orders and money'],
        ['Where they came from', 'Your "How did you hear?" notes'],
        ['Ad spend', 'Money spent on ads'],
        ['One note', 'What worked best this week']],
      beats: [
        'Now, your weekly tracker. Seven columns, ten minutes a week.',
        'Posts made.',
        'Reach, from the free insights in each app. Meta Business Suite, Tik Tok and your Google profile all show you these numbers.',
        'Enquiries.',
        'Sales.',
        'Where customers came from.',
        'Money spent on ads.',
        'And one note: what worked best this week.'
      ] },
    { type: 'list', eyebrow: 'Every week', title: 'Three questions, one change', items: [
        ['What worked best?', 'Do more of it'],
        ['What did not work?', 'Stop or change it'],
        ['What one thing will I change?', 'Test it next week']],
      beats: [
        'Every week, look at your tracker and ask three questions.',
        'What worked best? Do more of it.',
        'What did not work? Stop it, or change it.',
        'And what one thing will I change next week? Change only one thing at a time, so you learn what made the difference. This simple habit is how professional marketers work.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Start your tracker', items: [
        'Make your seven-column tracker',
        'Fill in last week as well as you can',
        'Ask every new customer: "How did you hear about us?"'],
      beats: [
        'Your task. Pause the video.',
        'Make your seven column tracker, on paper or in a spreadsheet.',
        'Fill in last week as well as you can, using the app insights and your sales book.',
        'And from today, ask every new customer: how did you hear about us? In the final lesson, we make sure your marketing is honest and legal, and write your thirty day plan.'
      ] }
  ]
},

// ============================================================================ LESSON 12
{
  id: 'dm12-l1', n: 12, mod: 'Lesson 12', title: 'Honest marketing and your 30-day plan', icon: '🚀', line: 'Market within the law, then put it all together',
  summary: 'Honest marketing is good ethics, good law and good business. Make only true claims, show clear prices, never use fake reviews or fake followers, ask permission before using customers\' photos or words, respect copyright for music and images, and label paid partnerships with influencers. Uganda\'s Data Protection and Privacy Act, 2019 means you collect only the personal data you need, with consent, keep it safe and use it only for the reason you collected it; only send marketing messages to people who agreed, and let them opt out. Then put everything together in a 30-day plan: one goal, your customer and offer, Google and WhatsApp set up, two platforms, your content mix and weekday themes, a conversation kit, an optional ad test and your weekly tracker. Review it every week.',
  points: [
    'True claims, clear prices, no fake reviews or fake followers',
    'Permission for customers\' photos and words; respect music and image copyright',
    'Label paid partnerships with influencers',
    'Uganda Data Protection and Privacy Act, 2019: collect only what you need, with consent, keep it safe',
    'Marketing messages only to people who agreed; let them opt out easily',
    'Your 30-day plan: goal, customer, setup, platforms, content, conversations, ads, tracker'
  ],
  tryIt: { title: 'Your 30-day marketing plan', steps: [
    'Write your one goal, your ideal customer and your one-sentence offer.',
    'List your setup tasks, two platforms, weekday themes and content mix for four weeks.',
    'Add your conversation kit, an optional ad test, and your weekly tracker review day. Start tomorrow.'
  ] },
  glossary: [
    ['Consent', 'Clear permission given freely', 'A customer saying "Yes, send me new stock alerts"'],
    ['Opt out', 'A simple way to stop receiving messages', '"Reply STOP to stop these messages"'],
    ['Copyright', 'The right of a creator to control their work', 'A song or a photographer\'s picture'],
    ['Paid partnership', 'When a creator is paid to promote you, and says so', '"#ad" on an influencer\'s post']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 12', title: 'Honest marketing and your 30-day plan', sub: 'Market within the law, then put it all together',
      beats: [
        'Welcome to the final lesson. You have learned a whole marketing system. Now we make sure it is honest and legal, and we put it all into one plan.',
        'By the end of this lesson, you will know the rules that protect you and your customers, and you will have a thirty day marketing plan, ready to start tomorrow.'
      ] },
    { type: 'big', eyebrow: 'Why honesty wins', title: 'Trust takes months to build, and one lie to lose.', lines: ['Honest marketing is good ethics, good law, and good business.'],
      beats: [
        'Here is why honesty wins. Trust takes months to build, and one lie to lose. In a world of screenshots and What\'s App forwards, a false promise travels fast.',
        'Honest marketing is good ethics, it is the law, and it is simply good business.'
      ] },
    { type: 'list', eyebrow: 'Honest marketing', title: 'Five rules', items: [
        ['True claims and clear prices', 'No hidden costs, no impossible promises'],
        ['No fakes', 'No fake reviews, followers or before-and-after'],
        ['Ask permission', 'For customers\' photos, names and words'],
        ['Respect copyright', 'Use music and images you are allowed to use'],
        ['Label paid partnerships', 'When you pay a creator, they say so']],
      check: true,
      beats: [
        'Five rules for honest marketing.',
        'Make true claims, and show clear prices. No hidden costs, and no promises you cannot keep.',
        'No fakes. No fake reviews, no bought followers, and no fake before and after pictures.',
        'Ask permission before you use a customer\'s photo, name or words.',
        'Respect copyright. Use music and images you are allowed to use, such as the platform\'s music library, your own photos, or properly licensed images.',
        'And label paid partnerships. If you pay a creator or influencer to promote you, they should say clearly that it is a paid partnership, or an ad.'
      ] },
    { type: 'list', eyebrow: 'Customer data', title: 'Uganda\'s Data Protection and Privacy Act, 2019', items: [
        ['Collect only what you need', 'A name and number for delivery, not their life story'],
        ['Get consent', 'Ask before you add anyone to a marketing list'],
        ['Keep it safe', 'Lock your phone; do not share customer lists'],
        ['Let people opt out', '"Reply STOP to stop these messages," and respect it']],
      beats: [
        'Now, customer data. In Uganda, the Data Protection and Privacy Act of twenty nineteen protects people\'s personal information, such as names, phone numbers and addresses. Here is what it means for a small business, in simple terms.',
        'Collect only what you need. A name and a number for delivery, not their life story.',
        'Get consent. Ask before you add anyone to a marketing list or broadcast.',
        'Keep it safe. Lock your phone, and never share or sell customer lists.',
        'And let people opt out easily, and respect it. This is a summary, not legal advice. If your business handles a lot of personal data, take advice from a professional, or from the Personal Data Protection Office.'
      ] },
    { type: 'cards', eyebrow: 'Put it together', title: 'Your 30-day plan', cols: 4, cards: [
        ['🎯', 'Goal', 'One clear goal'],
        ['🙋', 'Customer', 'Profile and offer'],
        ['🏗️', 'Setup', 'Google and WhatsApp'],
        ['🧩', 'Platforms', 'Your two'],
        ['🗓️', 'Content', 'Mix and themes'],
        ['🤝', 'Conversations', 'Your reply kit'],
        ['📣', 'Ad test', 'Optional, small'],
        ['📊', 'Tracker', 'Weekly review']],
      beats: [
        'Now, let us put everything together into your thirty day plan. It has eight parts, one for each thing you learned.',
        'Your one goal, from lesson one.',
        'Your ideal customer and your one sentence offer, from lesson two.',
        'Your setup: your Google Business Profile and What\'s App Business.',
        'Your two main platforms.',
        'Your content: the mix of show, teach, prove and offer, with weekday themes and a four week calendar.',
        'Your conversation kit: sales replies, follow-ups, and the LAST method for complaints.',
        'An optional, small ad test.',
        'And your weekly tracker, with a fixed day to review it.'
      ] },
    { type: 'big', eyebrow: 'What comes next', title: 'Start tomorrow. Review every week. Earn your certificate.', lines: ['Final assessment: 20 questions · 80% to pass · 3 tries in 24 hours', 'Thank you for learning with us. Go and grow something real.'],
      beats: [
        'Here is how you finish. Write your plan, take the last short quiz, and then the final assessment. It has twenty questions, you need eighty percent, and you can try three times in twenty four hours. When you pass, your certificate is ready straight away, with a number anyone can verify.',
        'Then start your plan tomorrow, and review it every week. Thank you for learning with us. Go and grow something real.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your 30-day marketing plan', items: [
        'Write your goal, your ideal customer and your offer',
        'List your setup, platforms, themes and four-week content mix',
        'Add your conversation kit, ad test and tracker day. Start tomorrow'],
      beats: [
        'One last task, and it is the most important one. Pause the video.',
        'Write your goal, your ideal customer and your offer.',
        'List your setup tasks, your two platforms, your weekday themes, and your four week content mix.',
        'Add your conversation kit, an optional ad test, and your weekly tracker review day. Then start tomorrow. We are proud of you.'
      ] }
  ]
}
];

export const FINAL = [
  ['Digital marketing for a small business is mainly about...', ['Getting as many likes as possible', 'Helping the right people find you, trust you, buy, and come back', 'Posting every hour', 'Having an expensive website'], 1, 'The goal is customers who buy and return.'],
  ['What are the five steps of the customer journey in this course?', ['See, trust, ask, buy, return', 'Post, like, share, follow, forget', 'Plan, print, pay, park, pray', 'Call, text, email, fax, visit'], 0, 'Your marketing has a job at each step.'],
  ['Many people see your posts and message you, but few buy. Where is the leak most likely?', ['See', 'Your replies and follow-up between Ask and Buy', 'Return', 'There is no leak'], 1, 'Slow or unclear replies and no follow-up lose sales.'],
  ['Which is the best marketing goal?', ['Be the best', 'Get 15 new WhatsApp orders a week from Entebbe by 31 March', 'Post more', 'Go viral'], 1, 'Specific, measurable and with a date.'],
  ['Why should you choose one ideal customer?', ['Because others are not allowed to buy', 'Marketing to everyone reaches no one; a clear person makes your message clear', 'To save electricity', 'It is not useful'], 1, 'Clear focus attracts the right people.'],
  ['Which customer question reveals what to answer in your posts?', ['"What is your phone number?"', '"What nearly stopped you from buying?"', '"Do you like football?"', '"How old is your car?"'], 1, 'Their worries become your answers.'],
  ['Which offer sentence is strongest?', ['We sell food', 'Healthy lunch boxes delivered to offices in Nakasero by 1 pm, from 8,000 shillings', 'Best prices in town', 'Call now'], 1, 'Who it is for, what they get, and why it is easy.'],
  ['What does a Google Business Profile help with?', ['Being found on Google Search and Maps with hours, photos, directions and reviews', 'Paying salaries', 'Sending bulk SMS', 'Filing taxes'], 0, 'It shows you to people searching nearby.'],
  ['Which photo helps customers find your shop?', ['A selfie', 'A clear photo of the outside and entrance', 'A blurry product', 'A logo only'], 1, 'Many people give up when they cannot find the door.'],
  ['A customer leaves a bad review. What should you do?', ['Ignore it', 'Reply calmly, apologise for their experience, and offer to fix it', 'Post a fake good review', 'Argue in public'], 1, 'Others read how you handle problems.'],
  ['Which WhatsApp Business feature shows products with photos and prices?', ['Labels', 'Catalogue', 'Away message', 'Status'], 1, 'The catalogue is your shop window in WhatsApp.'],
  ['What are labels in WhatsApp Business for?', ['Sorting chats so you follow up, e.g. Pending payment, Paid, To deliver', 'Changing fonts', 'Blocking customers', 'Making calls'], 0, 'Labels help you never forget a customer.'],
  ['Who should receive your WhatsApp broadcast messages?', ['Anyone whose number you can find', 'Only people who agreed and saved your number', 'A bought list of numbers', 'All your contacts\' contacts'], 1, 'Consent first, and broadcasts only reach people who saved your number.'],
  ['Which are the four kinds of content in this course?', ['Show, teach, prove, offer', 'Sell, sell, sell, sell', 'Text, emoji, sticker, GIF', 'Morning, noon, evening, night'], 0, 'A balanced mix builds trust, and trust sells.'],
  ['A salon posts "How to keep your braids fresh for two weeks." What kind of post is this?', ['Offer', 'Teach', 'Prove', 'None'], 1, 'Useful tips build trust and expertise.'],
  ['What is a hook?', ['The opening line or first seconds that stop people scrolling', 'The price', 'A hashtag at the end', 'The logo'], 0, 'Without a hook, the rest is not seen.'],
  ['Which caption has the best call to action?', ['Nice!', 'New stock in.', 'School shoes, sizes 30 to 40, 45,000 shillings. Message us on WhatsApp to order today.', 'Follow for more'], 2, 'Clear details and one clear next step.'],
  ['What improves a phone product photo most?', ['A more expensive phone', 'Soft daylight, a clean background, a steady hand and a clean lens', 'More filters', 'Shooting in a dark corner'], 1, 'Light and background matter most.'],
  ['Why add text or captions to short videos?', ['It is required', 'Many people watch without sound', 'To make the file smaller', 'To hide the product'], 1, 'Sound-off viewing is common.'],
  ['Which use of AI is honest?', ['AI images that make a product look better than it is', 'AI to draft captions and ideas that you check, with real product photos', 'AI-written fake reviews', 'AI fake before-and-after'], 1, 'AI helps you work; it must not mislead customers.'],
  ['How many platforms should a small business start with?', ['Every platform', 'One or two done well, plus WhatsApp and Google', 'None', 'Ten'], 1, 'Focus beats spreading thin.'],
  ['A consultant selling training to companies should focus most on...', ['LinkedIn', 'A children\'s games app', 'No platform', 'Only billboards'], 0, 'LinkedIn suits professional and business buyers.'],
  ['What is the main benefit of a content calendar?', ['It looks nice', 'It turns intentions into regular, planned posting', 'It replaces customers', 'It gets free followers'], 1, 'Planning makes consistency possible.'],
  ['What is batching?', ['Making a week\'s content in one sitting', 'Posting the same thing daily', 'Deleting old posts', 'Buying ads'], 0, 'One focused session saves time all week.'],
  ['Which free tool lets you schedule Facebook and Instagram posts?', ['Meta Business Suite', 'Mobile money', 'SMS', 'The calculator'], 0, 'Plan once and schedule.'],
  ['Which reply to "How much is this?" is best?', ['Inbox', '"Hello Grace! It is 85,000 shillings, delivery tomorrow in Kampala for 5,000. Is it for work or school?"', 'No reply', '"Expensive."'], 1, 'Greet, answer with the price, ask a helpful question.'],
  ['What does LAST stand for in handling complaints?', ['Listen, Apologise, Solve, Thank', 'Laugh, Argue, Shout, Talk', 'Look, Ask, Sell, Tell', 'Leave, Avoid, Stop, Try'], 0, 'Calm in public, fix in private.'],
  ['Before running a paid ad, you should first...', ['Spend your whole budget', 'Fix the basics: good profile, good content and fast replies', 'Buy followers', 'Target the whole world'], 1, 'Ads make a good business louder; they do not fix a weak one.'],
  ['What does a click-to-WhatsApp ad do?', ['Opens a WhatsApp chat with your business when tapped', 'Sends spam to everyone', 'Makes phone calls', 'Deletes comments'], 0, 'It starts a sales conversation.'],
  ['You spent 30,000 shillings on an ad and got 15 messages. What is the cost per message?', ['1,000 shillings', '2,000 shillings', '15,000 shillings', '45,000 shillings'], 1, '30,000 divided by 15 is 2,000 shillings per message.'],
  ['Which numbers matter most for a small business?', ['Likes and followers', 'Enquiries and sales', 'Number of emojis', 'Number of apps'], 1, 'Business numbers, not vanity numbers.'],
  ['What is the simplest way to learn where customers come from?', ['Guessing', 'Asking every new customer "How did you hear about us?"', 'Counting likes', 'Asking competitors'], 1, 'One question, every time.'],
  ['Which law in Uganda protects customers\' personal data?', ['The Data Protection and Privacy Act, 2019', 'The Roads Act', 'There is no law', 'The Fisheries Act'], 0, 'Collect only what you need, with consent, and keep it safe.'],
  ['If you pay an influencer to promote your product, they should...', ['Hide that they were paid', 'Clearly label it as a paid partnership or ad', 'Post fake reviews', 'Delete comments'], 1, 'Honesty with audiences is required and builds trust.']
];
