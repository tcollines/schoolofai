// Start and Run a Small Business with AI: Idea, Price, Profit and Records. Combines short courses 32, 34 and 35 of the
// 50-course list (start a small business, price your products and know your profit, keep simple business records).
// Build: see docs/short-courses/README.md.

export const META = {
  slug: 'small-business-with-ai', prefix: 'bz', cert: 'BUSN', file: 'smallBusinessCourse', transcriptsName: 'SMALL_BUSINESS_TRANSCRIPTS',
  title: 'Start and Run a Small Business with AI: Idea, Price, Profit and Records',
  short: 'Small Business with AI',
  tagline: 'Use AI as your business coach: test an idea, find your first customers, start small, set prices that make a profit, keep simple records and check your profit every week. Free, with a certificate.',
  hours: '2 hours',
  level: 'Beginner',
  heroTitle: 'Start small. Count every shilling. Grow with confidence.',
  spokenToWritten: [['Chat G P T', 'ChatGPT'], ['What\'s App', 'WhatsApp'], ['U R A', 'URA'], ['M T N', 'MTN'], ['Mo Mo', 'MoMo'], ['V S L A', 'VSLA'], ['S A C C O', 'SACCO']],
  outcomes: [
    'Choose a business idea that solves a real problem for real customers',
    'Describe your customer, test demand cheaply and win your first customers',
    'Start small with only what you need, and write a 30-day action plan',
    'List every cost and set prices that cover costs and leave a profit',
    'Keep simple records of sales, expenses, stock and mobile money',
    'Check your profit every week, separate business and personal money, and prepare to grow'
  ],
  audience: [
    'Anyone with a business idea and little money',
    'Market vendors, shop owners, tailors, salons, food sellers and other small traders',
    'Young people and graduates who want to create their own income',
    'Savings group members who want to start or grow a side business'
  ],
  faq: [
    { q: 'Do I need money to start?', a: 'Every business needs some money, but this course shows you how to start small, test your idea before spending much, and grow from your own profits.' },
    { q: 'Which AI tool do I need?', a: 'Any free chatbot works: ChatGPT, Gemini, Meta AI or Claude. If you are new to AI, our free ChatGPT Essentials or AI Fundamentals courses are a good start.' },
    { q: 'Do I need to be good at maths?', a: 'No. You need to add, subtract and divide, and the course shows simple methods. AI can help you check your sums, but you always check the numbers yourself.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment. The tasks build your own business plan, price list and record book.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly.' },
    { q: 'Is this financial or tax advice?', a: 'No. The course teaches general good practice. For tax, licences and loans, talk to the tax office, your local authority or a qualified accountant.' }
  ]
};

export const MODULES = [
  { title: 'Find your business', blurb: 'Choose an idea that solves a real problem, and find the people who will pay for it.', lessons: [1, 2], quiz: [
    ['What makes a good business idea?', ['Something you like, even if nobody needs it', 'Something that solves a real problem people will pay for', 'Copying the busiest shop exactly', 'The most expensive idea'], 1, 'Start with a problem, not a product.'],
    ['How can AI help you choose an idea?', ['Pick one for you and guarantee success', 'Help you list ideas from your skills and local needs, and ask hard questions about each', 'Give you a loan', 'Find customers automatically'], 1, 'AI helps you think; you decide.'],
    ['What is a customer profile?', ['A photo of your shop', 'A short description of who buys, what they need, and where they are', 'Your bank statement', 'A list of competitors'], 1, 'Know exactly who you are serving.'],
    ['What is a cheap way to test demand before spending much?', ['Rent a big shop first', 'Talk to possible customers, take a few small orders or make a small first batch', 'Buy a lot of stock', 'Wait a year'], 1, 'Let real customers show you there is demand.'],
    ['Ten people say "nice idea" but nobody orders. What does this tell you?', ['Demand is proven', 'Compliments are not demand; adjust the idea, price or customer', 'Buy more stock', 'Advertise more'], 1, 'Orders and payments are the real test.'],
    ['Where do many small businesses find their first customers?', ['Only on TV', 'Friends, neighbours, WhatsApp status and groups, and the people nearby', 'Only big companies', 'Nowhere'], 1, 'Start close to home, and ask for referrals.']
  ] },
  { title: 'Start small, price right', blurb: 'Start with only what you need, then price so every sale makes a profit.', lessons: [3, 4], quiz: [
    ['What does "start small" mean?', ['Never grow', 'Begin with the minimum you need to serve customers, and grow from profit', 'Buy everything new first', 'Only sell to one person'], 1, 'Less risk, faster learning.'],
    ['Which is a variable cost for a chapati seller?', ['Rent for the stall', 'Flour and oil for each chapati', 'A license paid yearly', 'A new sign'], 1, 'Variable costs change with how much you sell.'],
    ['What is profit?', ['All the money you receive', 'Sales minus all costs', 'Money borrowed', 'The price of one item'], 1, 'Sales are not profit.'],
    ['Why must you pay yourself and count your time?', ['You should not', 'Your time is a real cost; if the price ignores it, the business may only look profitable', 'For tax only', 'To spend more'], 1, 'A business that cannot pay you is a hobby.'],
    ['How should you set your price?', ['Copy the cheapest seller always', 'Cover all your costs, add a margin, and compare with what customers pay for similar value', 'Guess', 'Change it every hour'], 1, 'Cost, margin and the market.'],
    ['A product costs 3,000 to make and sells for 4,000. What is the profit per item?', ['7,000', '1,000', '4,000', '3,000'], 1, '4,000 minus 3,000 is 1,000.']
  ] },
  { title: 'Records and profit', blurb: 'Keep simple records, check your profit every week, and get ready to grow.', lessons: [5, 6], quiz: [
    ['What are the three basic records for a small business?', ['Photos, videos, posts', 'Sales, expenses and stock', 'Friends, family, neighbours', 'Rent, school fees, food'], 1, 'Three lists tell you how the business is really doing.'],
    ['Why keep business and personal money separate?', ['It is not necessary', 'So you can see your real profit and avoid eating your capital', 'Banks require it', 'To hide money'], 1, 'Mixing money hides the truth.'],
    ['How can mobile money help your records?', ['It cannot', 'Statements show business payments and receipts, if you use a separate number or note each transaction', 'It replaces all records', 'It pays your tax'], 1, 'Use statements to check your book.'],
    ['What does a weekly profit check compare?', ['Your sales with your neighbour\'s', 'Total sales and total costs for the week', 'Stock and customers', 'Prices and photos'], 1, 'Sales minus costs, every week.'],
    ['How can AI help with records?', ['Keep your money', 'Turn your daily notes into a weekly summary and point out patterns, while you check the numbers', 'Replace your records', 'Pay your suppliers'], 1, 'AI organises; you verify.'],
    ['Which business documents should you keep for tax, loans or a savings group?', ['None', 'Receipts, your record book, mobile money statements and a monthly summary', 'Only photos of products', 'Only your ID'], 1, 'Good records open doors to loans and growth.']
  ] }
];

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'bz0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Small Business with AI', icon: '👋', line: 'Start small, count every shilling',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Start and Run a Small Business with AI', sub: 'Idea, price, profit and records, with AI as your business coach', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. We are really glad you are here.',
        'This is Start and Run a Small Business with A I, a free course from Welile School of A I. In about two hours, you will go from an idea to a clear plan, a price that makes a profit, and simple records that show how your business is really doing.'
      ] },
    { type: 'big', eyebrow: 'Why this course', title: 'Many small businesses sell every day, and still do not know if they make a profit.', emoji: '🏪', lines: ['Busy is not the same as profitable.'],
      beats: [
        'Here is why this course matters. Small businesses feed families and create jobs across our country. Many of them are busy every day.',
        'But busy is not the same as profitable. Many owners do not know their real costs, set prices by guessing, and mix business and family money, until one day the capital is gone. In this course, you will learn the simple habits that keep a business alive and growing.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['Choose a real idea', 'Solve a problem people will pay for'],
        ['Find your customers', 'Who buys, and how to test demand'],
        ['Start small', 'The minimum you need, and a 30-day plan'],
        ['Price for profit', 'Count every cost, then set your price'],
        ['Keep simple records', 'Sales, expenses, stock, mobile money'],
        ['Check profit and grow', 'Weekly check, separate money, next steps']],
      beats: [
        'Here is our journey. Six short lessons.',
        'First, choosing an idea that solves a real problem.',
        'Then, finding your customers, and testing demand before you spend much.',
        'Then, starting small, with a thirty-day action plan.',
        'Then, counting every cost, and setting prices that make a profit.',
        'Then, keeping simple records of sales, expenses, stock and mobile money.',
        'And finally, checking your profit every week, and getting ready to grow.'
      ] },
    { type: 'list', eyebrow: 'How it works', title: 'Build your real business as you go', items: [
        ['Watch a short lesson', 'Pause and replay whenever you like'],
        ['Do the task for your own business', 'Each task builds your real plan'],
        ['A short quiz after every two lessons', '70% to pass, retake as often as you like'],
        ['Final assessment and certificate', 'Issued instantly when you pass']],
      beats: [
        'Here is how it works.',
        'You watch a short lesson.',
        'Then you do a task for your own business, or your business idea. By the end, you will have a plan, a price list and a record book.',
        'After every two lessons there is a short quiz. You need seventy percent, and you can retake it as often as you like.',
        'At the end, a final assessment. Pass with eighty percent, and your certificate is ready straight away.'
      ] },
    { type: 'big', eyebrow: 'Our one rule', title: 'AI helps you think and organise. <span class="violet">You check every number.</span>', lines: ['Keep any chatbot open: ChatGPT, Gemini, Meta AI or Claude.'],
      beats: [
        'Before we begin, our one rule. A I helps you think, plan and organise. But it can make mistakes with numbers and local prices. You check every number, and every decision is yours.',
        'Keep a chatbot open as you study. Chat G P T, Gemini, Meta A I or Claude, any of them will do. Let us begin.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'bz1-l1', n: 1, mod: 'Lesson 1', title: 'Choose an idea that solves a real problem', icon: '💡', line: 'Start with a problem, not a product',
  summary: 'Strong business ideas start from a real problem that people already spend money or time on. Look around you: what do people complain about, travel far for, or wait long for? Combine that with your skills, what you can start with little money, and what you enjoy enough to keep doing. Ask AI to list ideas from your skills, money and area, then ask it hard questions about each: who would pay, how often, what it costs to start, and who the competitors are. Score your top three ideas on demand, cost to start, your skills and profit, and choose one to test. Avoid copying the busiest business on the street exactly; find something better, closer, faster or different.',
  points: [
    'Start with a problem people already spend money or time on',
    'Match it with your skills, your money and what you enjoy',
    'Ask AI for ideas from your skills, budget and area',
    'Then ask AI hard questions: who pays, how often, start-up cost, competitors',
    'Score your top three on demand, cost, skills and profit',
    'Do not just copy: be better, closer, faster or different'
  ],
  tryIt: { title: 'Three ideas, one choice', steps: [
    'Write your skills, the money you could start with, and three problems you see in your area.',
    'Ask a chatbot for five business ideas that fit, and ask who would pay and what each costs to start.',
    'Score your top three ideas from 1 to 5 on demand, cost to start, your skills and profit, and choose one to test.'
  ] },
  glossary: [
    ['Demand', 'People wanting something enough to pay for it', 'Office workers needing lunch nearby'],
    ['Start-up cost', 'The money needed to begin', 'A charcoal stove, pans and first ingredients'],
    ['Competitor', 'Another business selling to the same customers', 'The other two chapati stalls on your street'],
    ['Advantage', 'What makes customers choose you', 'Cleaner, faster, closer, or delivers']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'Choose an idea that solves a real problem', sub: 'Start with a problem, not a product',
      beats: [
        'Welcome to lesson one. Every strong business starts with a good idea. But a good business idea is not what most people think.',
        'By the end of this lesson, you will find ideas that solve real problems, test them with A I, and choose one to try.'
      ] },
    { type: 'compare', eyebrow: 'Where ideas come from', title: 'Problem first', left: ['🛍️', 'Product first', '"I will sell phone covers because I like them." Maybe nobody nearby needs more.'], right: ['🧩', 'Problem first', '"Students at this school walk 2 km to print documents." A printing point at the gate solves it.'],
      beats: [
        'Many people start with a product. I will sell phone covers, because I like them. But if there are already ten sellers nearby, who will buy?',
        'Strong ideas start with a problem. Students at this school walk two kilometres to print their documents. A small printing point near the gate solves a real problem, and people already spend money on it. Look for complaints, long walks, long waits, and things people already pay for but are not happy with.'
      ] },
    { type: 'cards', eyebrow: 'The sweet spot', title: 'Four things that must meet', cols: 2, cards: [
        ['🧩', 'A real problem', 'People already spend money or time on it'],
        ['🛠️', 'Your skills', 'Something you can do well, or learn'],
        ['💰', 'Your money', 'You can start with what you have'],
        ['❤️', 'Your energy', 'You will keep doing it on hard days']],
      beats: [
        'The best idea sits where four things meet.',
        'A real problem, that people already spend money or time on.',
        'Your skills. Something you can do well, or can learn quickly. Cooking, sewing, hair, repairs, farming, computers.',
        'Your money. Something you can start with what you have, or can save.',
        'And your energy. Something you will keep doing on the hard days, because every business has hard days.'
      ] },
    { type: 'big', eyebrow: 'Let AI help', title: '"I can sew, I have 300,000 shillings, and I live near a busy taxi stage. Suggest five business ideas, who would pay, and what each costs to start."', lines: ['Then ask: "What could go wrong with each one?"'],
      beats: [
        'A I is a great thinking partner here. Tell it your skills, your money, and your area. For example: I can sew, I have three hundred thousand shillings, and I live near a busy taxi stage. Suggest five business ideas, who would pay, and what each costs to start.',
        'Then ask the hard question: what could go wrong with each one? Who are the competitors? A I does not know your street like you do, and its prices may be wrong. Use it to think wider, then judge with your own knowledge.'
      ] },
    { type: 'list', eyebrow: 'Choose with a score', title: 'Score your top three, 1 to 5', items: [
        ['Demand', 'Will many people pay, often?'],
        ['Cost to start', 'Can you afford it now?'],
        ['Your skills', 'Can you do it well?'],
        ['Profit', 'Is there enough left after costs?']],
      beats: [
        'Now choose, with a simple score. Take your top three ideas, and give each a score from one to five on four things.',
        'Demand. Will many people pay, and often?',
        'Cost to start. Can you afford it now, without big debt?',
        'Your skills. Can you do it well?',
        'And profit. After costs, is there enough left over? Add the scores. The highest is the idea to test first. Not forever. Just first.'
      ] },
    { type: 'cards', eyebrow: 'Stand out', title: 'Do not just copy', cols: 4, cards: [
        ['⭐', 'Better', 'Higher quality, cleaner'],
        ['📍', 'Closer', 'Where customers already are'],
        ['⚡', 'Faster', 'Less waiting, delivery'],
        ['🎨', 'Different', 'A new style or service']],
      beats: [
        'One last thing. When you see a busy business, it is tempting to copy it exactly. But then customers have no reason to choose you.',
        'Be better: higher quality, cleaner, friendlier.',
        'Be closer: where customers already are.',
        'Be faster: less waiting, or delivery.',
        'Or be different: a new style, or an extra service. Give customers one clear reason to choose you.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Three ideas, one choice', items: [
        'Write your skills, money and 3 local problems',
        'Ask AI for 5 ideas, who pays, start-up cost',
        'Score your top 3 and choose one to test'],
      beats: [
        'Your task. Pause the video.',
        'Write your skills, the money you could start with, and three problems you see in your area.',
        'Ask a chatbot for five business ideas that fit, who would pay, and what each costs to start.',
        'Score your top three ideas from one to five on demand, cost to start, your skills, and profit. Choose one to test. In the next lesson, we find your first customers.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'bz2-l1', n: 2, mod: 'Lesson 2', title: 'Know your customer, find the first ones', icon: '🎯', line: 'Who buys, and how to test demand',
  summary: 'Write a simple customer profile: who they are, what problem they have, where they spend time, when they buy, how much they can pay, and how they pay. Then test demand before spending much: talk to ten possible customers and ask about the problem (not "do you like my idea?"), take a few pre-orders, make a small first batch, or offer a sample. Compliments are not demand; orders and payments are. Find your first customers close to home: friends, neighbours, workmates, church and school groups, WhatsApp status and groups, and the people who walk past your spot. Ask happy customers for referrals and reviews. AI can draft interview questions, a short WhatsApp message and a simple offer, which you adapt to your voice.',
  points: [
    'Customer profile: who, problem, where, when, how much, how they pay',
    'Talk to 10 possible customers about the problem, not your idea',
    'Test cheaply: pre-orders, a small batch, samples',
    'Compliments are not demand; orders and payments are',
    'First customers come from people near you and WhatsApp',
    'Ask happy customers for referrals; AI can draft your messages'
  ],
  tryIt: { title: 'Your first test', steps: [
    'Write a one-paragraph profile of your customer.',
    'Ask a chatbot for five questions to ask possible customers about their problem, and talk to at least five people.',
    'Write a short offer for your WhatsApp status and try to get your first three orders or pre-orders.'
  ] },
  glossary: [
    ['Customer profile', 'A short description of the person who buys from you', '"Office workers aged 25 to 40 near the stage..."'],
    ['Pre-order', 'An order (often with a deposit) before you produce', '"Pay half now, collect on Friday"'],
    ['Referral', 'A customer recommending you to others', '"My neighbour told me about you"'],
    ['Offer', 'What you sell, for whom, at what price, and how to buy', '"Fresh lunch delivered by 1 pm, 6,000 shillings"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Know your customer, find the first ones', sub: 'Who buys, and how to test demand',
      beats: [
        'Welcome to lesson two. A business without customers is just an expensive hobby. Today, we find the people who will pay.',
        'By the end of this lesson, you will describe your customer clearly, test demand before spending much, and win your first customers.'
      ] },
    { type: 'list', eyebrow: 'Customer profile', title: 'Describe one real person', items: [
        ['Who are they?', 'Age, work, area'],
        ['What problem do they have?', 'In their own words'],
        ['Where and when?', 'Where they spend time, when they buy'],
        ['How much, and how?', 'What they can pay, cash or mobile money']],
      beats: [
        'Start with a customer profile. Not everyone. One real kind of person.',
        'Who are they? Their age, their work, their area.',
        'What problem do they have, in their own words?',
        'Where do they spend time, and when do they buy? Lunchtime, weekends, the start of term.',
        'And how much can they pay, and how? Cash, M T N Mo Mo, or Airtel Money. When you know your customer this well, every other decision gets easier.'
      ] },
    { type: 'compare', eyebrow: 'Talk to customers', title: 'Ask about the problem, not your idea', left: ['🙃', 'Weak question', '"Do you like my idea?" People are polite, so they say yes.'], right: ['🙂', 'Strong questions', '"Where do you buy lunch now? What do you dislike about it? How much do you spend in a week?"'],
      beats: [
        'Now talk to at least ten possible customers. But ask the right questions.',
        'Do not ask, do you like my idea? People are polite. They will say yes, and then never buy.',
        'Ask about their problem and their current habits. Where do you buy lunch now? What do you dislike about it? How much do you spend in a week? Real answers about real behaviour tell you much more. A I can help you draft good questions.'
      ] },
    { type: 'cards', eyebrow: 'Test before you spend', title: 'Cheap ways to test demand', cols: 3, cards: [
        ['📝', 'Pre-orders', 'A deposit before you produce'],
        ['🧺', 'A small batch', 'Make 20, not 200'],
        ['🍪', 'Samples', 'Let people try, then ask for orders']],
      beats: [
        'Then test demand, before you spend much money.',
        'Take pre-orders. Pay half now, collect on Friday. A deposit is the strongest proof of demand.',
        'Make a small first batch. Twenty, not two hundred. See how fast it sells.',
        'Or offer samples, then ask for orders. And remember: compliments are not demand. Orders and payments are. If many people say nice, but nobody buys, adjust the idea, the price, or the customer.'
      ] },
    { type: 'flow', eyebrow: 'Your first customers', title: 'Start close to home', steps: [
        ['🏘️', 'NEAR YOU', 'Friends, neighbours, workmates'],
        ['💬', 'WHATSAPP', 'Status, groups, catalogue'],
        ['🔁', 'REFERRALS', 'Happy customers bring more']],
      beats: [
        'Your first customers are usually close to home.',
        'The people near you: friends, neighbours, workmates, and church or school groups. Tell them clearly what you sell.',
        'What\'s App: post on your status, share in groups where it is allowed, and set up a simple catalogue. A I can help you write a short, friendly offer.',
        'And referrals. Serve your first customers so well that they tell others. Then simply ask: if you are happy, please tell a friend. Our free Digital Marketing course goes much deeper on this.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your first test', items: [
        'Write your customer profile',
        'Talk to at least 5 possible customers',
        'Post an offer and aim for 3 orders'],
      beats: [
        'Your task. Pause the video.',
        'Write a one paragraph profile of your customer.',
        'Ask a chatbot for five good questions about your customer\'s problem, and talk to at least five people.',
        'Then write a short offer for your What\'s App status, and try to get your first three orders or pre-orders.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'bz3-l1', n: 3, mod: 'Lesson 3', title: 'Start small: the minimum you need', icon: '🌱', line: 'Less risk, faster learning, and a 30-day plan',
  summary: 'Start with the minimum you need to serve your first customers well, and grow from profit. List what is essential (tools, first stock, a place to sell, a way to take payment) and what can wait. Borrow, share, buy second-hand, or rent before buying new. Keep some cash as a safety buffer and avoid big debt for an untested idea; if you borrow, know the full cost and the repayment plan. Check the basics for your area, such as a trading licence and any health or safety rules, with your local authority. Then write a 30-day action plan with weekly goals (week 1: set up and first sales; week 2: improve from feedback; week 3: reach more customers; week 4: review numbers and decide). AI can draft the plan and a starting checklist; you adjust them.',
  points: [
    'Start with only what you need to serve customers well',
    'Essential now vs can wait: borrow, share, second-hand, rent',
    'Keep a cash buffer; avoid big debt for an untested idea',
    'Check licences and rules for your area with the local authority',
    '30-day plan: one clear goal per week',
    'AI drafts your checklist and plan; you adjust them'
  ],
  tryIt: { title: 'Your 30-day plan', steps: [
    'List everything you think you need, and mark each item "now" or "later".',
    'Ask a chatbot to suggest cheaper ways to get the "now" items (borrow, share, second-hand).',
    'Ask it to draft a 30-day action plan with one goal per week, then adjust it to your life.'
  ] },
  glossary: [
    ['Capital', 'The money and items you use to start and run the business', 'Savings plus your sewing machine'],
    ['Buffer', 'Cash kept aside for surprises', 'Two weeks of costs saved'],
    ['Trading licence', 'Permission from the local authority to run a business', 'From the town council or city authority'],
    ['Action plan', 'Steps with dates that turn an idea into action', 'Week 1: first 10 sales']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Start small: the minimum you need', sub: 'Less risk, faster learning, and a 30-day plan',
      beats: [
        'Welcome to lesson three. You have an idea, and you have tested it. Now we start, but we start small.',
        'By the end of this lesson, you will know what you really need, how to avoid risky spending, and you will have a thirty-day action plan.'
      ] },
    { type: 'compare', eyebrow: 'Two ways to start', title: 'Start small, grow from profit', left: ['🏗️', 'Start big', 'A new shop, lots of stock and a loan, before a single customer. If the idea needs changing, the money is gone.'], right: ['🌱', 'Start small', 'The minimum to serve your first customers well. Learn fast, adjust cheaply, grow from profit.'],
      beats: [
        'There are two ways to start.',
        'Start big: a new shop, lots of stock, and a loan, before a single customer. If the idea needs to change, and most ideas do, the money is already gone.',
        'Or start small: only what you need to serve your first customers well. You learn fast, you adjust cheaply, and you grow from your profits. Many of the strongest businesses started this way.'
      ] },
    { type: 'cards', eyebrow: 'Spend less to start', title: 'Before you buy new', cols: 4, cards: [
        ['🤝', 'Borrow', 'From family or friends'],
        ['👥', 'Share', 'A space or tool with others'],
        ['♻️', 'Second-hand', 'Good condition, lower price'],
        ['🔑', 'Rent', 'Until you are sure']],
      beats: [
        'List everything you think you need, and mark each item: now, or later. Then, for the now items, look for cheaper ways before buying new.',
        'Borrow, from family or friends.',
        'Share a space or a tool with another business.',
        'Buy second-hand, in good condition.',
        'Or rent, until you are sure. Ask A I: here is my list, suggest cheaper ways to get each item. Then check the prices yourself in your area.'
      ] },
    { type: 'list', eyebrow: 'Protect yourself', title: 'Three safety rules', items: [
        ['Keep a cash buffer', 'For surprises and slow weeks'],
        ['Be careful with debt', 'Know the full cost and the repayment plan'],
        ['Check the rules', 'Licences, health and safety, from your local authority']],
      beats: [
        'Three safety rules.',
        'Keep a cash buffer, money set aside for surprises and slow weeks.',
        'Be careful with debt, especially for an idea you have not tested. If you do borrow, from a bank, a S A C C O or a savings group, know the full cost, including interest and fees, and exactly how you will repay.',
        'And check the rules. Ask your local authority about any trading licence, and health or safety rules for your type of business. It is much cheaper to start right than to be closed down.'
      ] },
    { type: 'flow', eyebrow: 'Your 30-day plan', title: 'One goal per week', steps: [
        ['1️⃣', 'WEEK 1', 'Set up, first sales'],
        ['2️⃣', 'WEEK 2', 'Improve from feedback'],
        ['3️⃣', 'WEEK 3', 'Reach more customers'],
        ['4️⃣', 'WEEK 4', 'Review numbers, decide']],
      beats: [
        'Now, your thirty-day action plan, with one clear goal per week.',
        'Week one: set up, and make your first sales.',
        'Week two: ask customers for feedback, and improve.',
        'Week three: reach more customers, through referrals and What\'s App.',
        'Week four: review your numbers and decide. Continue, adjust, or try the next idea. Ask A I to draft the plan with small daily steps, then adjust it to your real life.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your 30-day plan', items: [
        'List what you need: "now" or "later"',
        'Ask AI for cheaper ways to get the "now" items',
        'Draft and adjust your 30-day plan'],
      beats: [
        'Your task. Pause the video.',
        'List everything you think you need, and mark each item now, or later.',
        'Ask a chatbot to suggest cheaper ways to get the now items.',
        'Then ask it to draft a thirty-day action plan, with one goal per week, and adjust it to your life.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'bz4-l1', n: 4, mod: 'Lesson 4', title: 'Count every cost, price for profit', icon: '🧮', line: 'Price so every sale makes money',
  summary: 'List every cost. Direct (variable) costs change with each item sold: materials, ingredients, packaging, transport per delivery. Fixed costs stay the same each month: rent, licence, phone and data, equipment wear. Include your own pay and your time. Cost per item = direct cost per item + a share of fixed costs. Profit per item = price minus cost per item. Set the price by covering all costs, adding a margin, and checking what customers pay for similar value; compete on value, not only on being cheapest. Know your break-even: how many items you must sell each month to cover fixed costs. Turn that into weekly sales targets. Test prices, watch sales and adjust carefully. AI can build a costing table and check your sums, but you check every number.',
  points: [
    'Direct costs change with each item; fixed costs stay each month',
    'Pay yourself: your time is a real cost',
    'Cost per item = direct cost + share of fixed costs',
    'Price = cover costs + margin, checked against the market',
    'Break-even: how many sales cover your fixed costs',
    'Turn it into weekly targets; AI can check sums, you check them too'
  ],
  tryIt: { title: 'Your price list', steps: [
    'List every cost for one product or service: direct costs per item and fixed costs per month.',
    'Ask a chatbot to build a costing table, then check every sum with a calculator.',
    'Set a price with a margin, compare it with two competitors, and work out your weekly sales target.'
  ] },
  glossary: [
    ['Direct (variable) cost', 'A cost that grows with each item you make or sell', 'Flour and oil for each chapati'],
    ['Fixed cost', 'A cost that stays the same whatever you sell', 'Monthly stall rent'],
    ['Margin', 'The part of the price that is profit', 'Cost 3,000, price 4,000: margin 1,000'],
    ['Break-even', 'The sales needed to cover all costs, with no profit or loss', '150 chapatis a month cover the rent']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Count every cost, price for profit', sub: 'So every sale makes money',
      beats: [
        'Welcome to lesson four. This is the lesson that saves businesses. Many small businesses close not because nobody buys, but because every sale quietly loses money.',
        'By the end of this lesson, you will count every cost, set a price that makes a profit, and know how much you must sell each week.'
      ] },
    { type: 'compare', eyebrow: 'Two kinds of cost', title: 'Direct and fixed', left: ['🧂', 'Direct costs', 'Change with each item: flour, oil, fabric, packaging, transport per delivery.'], right: ['🏠', 'Fixed costs', 'Stay the same each month: rent, licence, phone and data, equipment wear.'],
      beats: [
        'There are two kinds of cost.',
        'Direct costs, sometimes called variable costs, change with each item you make. For a chapati seller: flour, oil, and charcoal. For a tailor: fabric, thread, and buttons. Packaging and transport per delivery too.',
        'Fixed costs stay the same each month, whatever you sell: rent, your licence, phone and data, and wear on equipment that will one day need replacing.'
      ] },
    { type: 'big', eyebrow: 'The forgotten cost', title: 'Your time is a cost. <span class="violet">Pay yourself.</span>', lines: ['If the price ignores your time, the business only looks profitable.'],
      beats: [
        'And there is one cost that many owners forget: themselves. Your time is a real cost. If you work ten hours a day, and the price ignores that, the business may only look profitable.',
        'Decide a fair weekly pay for yourself, and include it in your costs. A business that cannot pay its owner is not yet a business. It is a hobby, or a job with no salary.'
      ] },
    { type: 'flow', eyebrow: 'The sums', title: 'From cost to profit', steps: [
        ['🧾', 'COST PER ITEM', 'Direct cost + share of fixed'],
        ['🏷️', 'PRICE', 'Cost + margin, checked with the market'],
        ['💵', 'PROFIT PER ITEM', 'Price − cost per item']],
      beats: [
        'Now the sums. They are simpler than you think.',
        'Cost per item: the direct cost of one item, plus a share of your fixed costs. If rent and other fixed costs are three hundred thousand a month, and you sell six hundred items, each item carries five hundred shillings of fixed cost.',
        'Price: your cost per item, plus a margin, which is your profit. Then check what customers pay for similar value nearby.',
        'And profit per item: price, minus cost per item. Ask A I to build this as a simple table, and check every sum with your calculator.'
      ] },
    { type: 'list', eyebrow: 'Setting the price', title: 'Three checks', items: [
        ['Does it cover every cost?', 'Including your pay'],
        ['Is there a margin?', 'Profit on every sale'],
        ['Will customers pay it?', 'Compare value, not just price']],
      beats: [
        'Before you fix a price, three checks.',
        'Does it cover every cost, including your own pay?',
        'Is there a margin, a profit, on every sale?',
        'And will customers pay it? Compare with competitors, but compete on value, not only on being the cheapest. Cleaner, faster, better quality, or delivered. The cheapest seller often has the smallest profit, and the shortest life.'
      ] },
    { type: 'cards', eyebrow: 'Targets', title: 'Break-even and weekly targets', cols: 2, cards: [
        ['⚖️', 'Break-even', 'Fixed costs ÷ profit per item = items to sell each month'],
        ['📅', 'Weekly target', 'Monthly target ÷ 4, then aim above it']],
      beats: [
        'Finally, two targets.',
        'Break-even: how many items you must sell each month just to cover your fixed costs. Divide your monthly fixed costs by the profit on each item. If fixed costs are three hundred thousand, and you make one thousand profit per item, you must sell three hundred items a month to break even.',
        'Then a weekly target: divide by four, and aim above it. Now every week you know exactly where you stand. Test your prices, watch your sales, and adjust carefully, not every day.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your price list', items: [
        'List all costs for one product',
        'AI builds a costing table; you check the sums',
        'Set a price and your weekly target'],
      beats: [
        'Your task. Pause the video.',
        'List every cost for one product or service: direct costs per item, and fixed costs per month, including your own pay.',
        'Ask a chatbot to build a costing table, then check every sum with a calculator.',
        'Set a price with a margin, compare it with two competitors, and work out your weekly sales target.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'bz5-l1', n: 5, mod: 'Lesson 5', title: 'Keep simple records', icon: '📒', line: 'Sales, expenses, stock and mobile money',
  summary: 'Simple records are three lists. Sales: date, what was sold, quantity, amount, cash or mobile money. Expenses: date, what was bought, amount, receipt kept. Stock: what came in, what went out, what is left, counted regularly. Write every day, even small amounts, in a notebook or a simple spreadsheet. Keep business and personal money separate: use a separate mobile money number or wallet for the business if you can, pay yourself a fixed amount, and never take stock or cash without writing it down. Keep receipts in an envelope per month, and use mobile money statements to check your book. AI can turn your daily notes into a tidy table and point out missing entries; you check the totals.',
  points: [
    'Three lists: sales, expenses and stock',
    'Write every day, even small amounts',
    'Separate business and personal money; pay yourself a fixed amount',
    'A separate mobile money number or wallet for the business helps',
    'Keep receipts by month; check the book against statements',
    'AI can tidy notes into tables; you check the totals'
  ],
  tryIt: { title: 'Start your record book', steps: [
    'Set up three pages or sheets: sales, expenses and stock.',
    'Record every sale and expense for the next three days.',
    'Paste your notes into a chatbot and ask for a tidy table with daily totals, then check the totals yourself.'
  ] },
  glossary: [
    ['Record book', 'Where you write daily sales, expenses and stock', 'A notebook with three sections'],
    ['Receipt', 'Proof of a payment', 'A slip from the supplier, or an SMS confirmation'],
    ['Stock count', 'Counting what you have left', 'Every Saturday evening'],
    ['Drawings', 'Money the owner takes out of the business', 'Your fixed weekly pay']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Keep simple records', sub: 'Sales, expenses, stock and mobile money',
      beats: [
        'Welcome to lesson five. Records may sound boring. But they are the eyes of your business. Without them, you are driving at night with no lights.',
        'By the end of this lesson, you will keep three simple lists, separate business and personal money, and use A I to tidy your notes.'
      ] },
    { type: 'cards', eyebrow: 'Three lists', title: 'All you need', cols: 3, cards: [
        ['💵', 'Sales', 'Date, item, quantity, amount, cash or MoMo'],
        ['🧾', 'Expenses', 'Date, what, amount, receipt kept'],
        ['📦', 'Stock', 'In, out, and what is left']],
      beats: [
        'Simple records are just three lists.',
        'Sales: the date, what you sold, how many, the amount, and whether it was cash or mobile money.',
        'Expenses: the date, what you bought, the amount, and keep the receipt.',
        'And stock: what came in, what went out, and what is left. Count your stock regularly, for example every Saturday. If the count and the book do not match, something is wrong, and now you know.'
      ] },
    { type: 'big', eyebrow: 'The daily habit', title: 'Write it down every day. <span class="violet">Even the small amounts.</span>', lines: ['A notebook works. A simple spreadsheet works. Five minutes a day.'],
      beats: [
        'The secret is a daily habit. Write it down every day, even the small amounts. Small amounts add up to big surprises.',
        'A notebook works perfectly. A simple spreadsheet on your phone works too. Five minutes at the end of each day is enough.'
      ] },
    { type: 'compare', eyebrow: 'The golden rule', title: 'Separate the money', left: ['🌀', 'Mixed', 'School fees, rent and stock all from one pocket. You never know the real profit, and the capital disappears.'], right: ['🗂️', 'Separate', 'Business money stays in the business. You pay yourself a fixed amount. Everything taken is written down.'],
      beats: [
        'Now the golden rule: separate the money.',
        'When business and family money are mixed, school fees, rent and stock all come from one pocket. You never know the real profit, and slowly, the capital disappears.',
        'Keep them separate. Business money stays in the business. You pay yourself a fixed amount each week. And anything you take, cash or stock, is written down. If you can, use a separate mobile money number or wallet just for the business.'
      ] },
    { type: 'list', eyebrow: 'Mobile money and receipts', title: 'Keep the proof', items: [
        ['Receipts in an envelope', 'One envelope per month'],
        ['Note each mobile money payment', 'Who, what for, in your book'],
        ['Check against statements', 'Monthly: does your book match?']],
      beats: [
        'Keep the proof.',
        'Put receipts in an envelope, one envelope per month.',
        'Note each mobile money payment in your book: who paid, or who you paid, and what for.',
        'And once a month, check your book against your mobile money statement. Does it match? Statements are a powerful check, and lenders and savings groups often ask for them.'
      ] },
    { type: 'big', eyebrow: 'Let AI help', title: '"Here are my sales and expenses for this week. Make a tidy table with daily totals, and point out anything that looks missing."', lines: ['Then check the totals with your calculator.'],
      beats: [
        'A I can help with the tidy work. Type or paste your notes, and ask: here are my sales and expenses for this week. Make a tidy table with daily totals, and point out anything that looks missing or unusual.',
        'Then check the totals with your calculator. A I can make arithmetic mistakes. And do not share private details like PINs or full account numbers. Your notes, item names and amounts are enough.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Start your record book', items: [
        'Set up 3 pages: sales, expenses, stock',
        'Record everything for 3 days',
        'AI tidies it; you check the totals'],
      beats: [
        'Your task. Pause the video.',
        'Set up three pages, or three sheets: sales, expenses and stock.',
        'Record every sale and every expense for the next three days.',
        'Then ask a chatbot to turn your notes into a tidy table with daily totals, and check the totals yourself.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'bz6-l1', n: 6, mod: 'Lesson 6', title: 'Check your profit and grow', icon: '📈', line: 'Weekly check, smart growth, and next steps',
  summary: 'Every week, total your sales and your costs; profit is sales minus costs. Compare with your weekly target and with last week, and look at which products, days and customers bring the most profit. AI can turn your weekly totals into a short summary and suggest questions to ask, but you decide. Grow carefully: reinvest part of the profit, keep your buffer, do more of what works, and drop what loses money. A monthly summary, receipts and mobile money statements help with savings groups, SACCOs, bank loans and tax. Ask the tax office (URA in Uganda) or an accountant about registration and tax for your business. Keep learning and ask for help early when numbers go wrong.',
  points: [
    'Weekly: sales minus costs equals profit',
    'Compare with your target and with last week',
    'Find the products, days and customers that bring most profit',
    'Reinvest part of the profit; keep your buffer',
    'Monthly summary and statements help with loans and savings groups',
    'For tax and registration, ask the tax office or an accountant'
  ],
  tryIt: { title: 'Your weekly profit check', steps: [
    'Total one week of sales and costs from your record book.',
    'Ask a chatbot to summarise the week and suggest three questions about your numbers.',
    'Write one thing to do more of, one to change, and how much profit you will reinvest.'
  ] },
  glossary: [
    ['Profit', 'What is left after all costs are paid', 'Sales 900,000 minus costs 700,000 = 200,000'],
    ['Reinvest', 'Putting profit back into the business to grow it', 'Buying a second sewing machine'],
    ['Monthly summary', 'One page with the month\'s sales, costs and profit', 'For your savings group or lender'],
    ['Cash flow', 'Money coming in and going out over time', 'Enough cash on the day rent is due']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Check your profit and grow', sub: 'Weekly check, smart growth, and next steps',
      beats: [
        'Welcome to the final lesson. You have an idea, customers, prices and records. Now we use the records to see the truth, and to grow.',
        'By the end of this lesson, you will check your profit every week, decide what to do more of, and know how to prepare for loans and tax.'
      ] },
    { type: 'flow', eyebrow: 'Every week', title: 'The profit check', steps: [
        ['💵', 'SALES', 'Total for the week'],
        ['🧾', 'COSTS', 'Total for the week'],
        ['📊', 'PROFIT', 'Sales − costs, vs target']],
      beats: [
        'Every week, at the same time, do a profit check. It takes fifteen minutes.',
        'Total your sales for the week.',
        'Total your costs for the week, including your own pay.',
        'And profit: sales minus costs. Compare it with your weekly target, and with last week. Is it going up, or down? Now you know, instead of guessing.'
      ] },
    { type: 'list', eyebrow: 'Look deeper', title: 'Three questions', items: [
        ['Which products make the most profit?', 'Not just the most sales'],
        ['Which days and times are best?', 'Plan stock and staff around them'],
        ['Which customers come back?', 'Look after them well']],
      beats: [
        'Then look deeper, with three questions.',
        'Which products make the most profit? Not the most sales. Sometimes your busiest product makes the least money.',
        'Which days and times are best? Plan your stock and your time around them.',
        'And which customers come back? Look after them very well. Ask A I: here are my weekly totals by product. Summarise the week, and suggest three questions I should ask about my numbers. The answers are yours to decide.'
      ] },
    { type: 'cards', eyebrow: 'Grow carefully', title: 'Smart growth', cols: 4, cards: [
        ['🔁', 'Reinvest', 'A fixed share of profit'],
        ['🛟', 'Keep the buffer', 'Do not spend it on growth'],
        ['➕', 'More of what works', 'Your most profitable items'],
        ['✂️', 'Drop what loses', 'Stop or fix it']],
      beats: [
        'When there is profit, grow carefully.',
        'Reinvest a fixed share of your profit back into the business, every month.',
        'Keep your cash buffer. Do not spend it on growth.',
        'Do more of what works: your most profitable products, days and customers.',
        'And drop what loses money, or fix it. Growth from profit is slower than growth from a big loan, but it is much safer.'
      ] },
    { type: 'compare', eyebrow: 'Records open doors', title: 'Loans, savings groups and tax', left: ['🏦', 'Loans and groups', 'A monthly summary, receipts and mobile money statements show lenders, SACCOs and savings groups that you are serious.'], right: ['🏛️', 'Tax and registration', 'Ask the tax office (URA in Uganda) or an accountant what applies to your business. Good records make it simple.'],
      beats: [
        'Good records also open doors.',
        'For loans and savings groups: a one page monthly summary, your receipts and your mobile money statements show banks, S A C C Os and savings groups that you are serious, and that you can repay.',
        'For tax and registration: rules depend on your business and its size. Ask the tax office, U R A in Uganda, or a qualified accountant what applies to you. With good records, this becomes simple, not frightening.'
      ] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment, then run your business by the numbers.', lines: ['20 questions · 80% to pass · 3 tries in 24 hours', 'Thank you for learning with us. Start small, count every shilling, and grow with confidence.'],
      beats: [
        'Here is how you finish. Take the last short quiz, and then the final assessment. Twenty questions, eighty percent to pass, three tries in twenty-four hours. When you pass, your certificate is ready straight away.',
        'Thank you for learning with us. Start small, count every shilling, keep the money separate, and check your profit every week. We wish your business every success.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your weekly profit check', items: [
        'Total one week of sales and costs',
        'Ask AI for a summary and 3 questions',
        'Decide: do more, change, reinvest'],
      beats: [
        'One last task. Pause the video.',
        'Total one week of sales and costs from your record book.',
        'Ask a chatbot to summarise the week, and suggest three questions about your numbers.',
        'Then write one thing to do more of, one thing to change, and how much profit you will reinvest. Well done. You now run your business by the numbers.'
      ] }
  ]
}
];

export const FINAL = [
  ['Where do the strongest business ideas usually start?', ['With a product you like', 'With a real problem people already spend money or time on', 'With the biggest loan', 'With a famous brand'], 1, 'Problem first, then product.'],
  ['Which four things should a good idea match?', ['A real problem, your skills, your money and your energy', 'Your phone, your car, your house and your friends', 'Only your money', 'Only what is popular online'], 0, 'The sweet spot.'],
  ['How should you use AI when choosing an idea?', ['Let it decide for you', 'Ask it for ideas and hard questions, then judge with your own local knowledge', 'Trust its local prices fully', 'Ignore it'], 1, 'AI widens your thinking; you decide.'],
  ['What is the best way to choose between three ideas?', ['Pick the one your friend likes', 'Score each on demand, cost to start, your skills and profit', 'Pick the most expensive', 'Toss a coin'], 1, 'A simple score makes the choice clearer.'],
  ['There are many identical shops on your street. What should you do?', ['Copy them exactly', 'Find a reason to be chosen: better, closer, faster or different', 'Charge more for the same thing', 'Give up'], 1, 'Give customers a reason to choose you.'],
  ['What is a customer profile?', ['Your Facebook page', 'A short description of who buys, their problem, where and when they buy, and how they pay', 'A list of debts', 'A business licence'], 1, 'Know your customer well.'],
  ['Which question is best when talking to possible customers?', ['"Do you like my idea?"', '"Where do you buy this now, and what do you dislike about it?"', '"Will you be my customer?"', '"Is my price fine?"'], 1, 'Ask about real habits and problems.'],
  ['What is the strongest proof of demand?', ['Compliments', 'Pre-orders and payments', 'Likes on a post', 'A friend\'s opinion'], 1, 'Orders and payments are the real test.'],
  ['Why make a small first batch?', ['To look poor', 'To test demand and learn before risking a lot of money', 'Because big batches are illegal', 'To avoid customers'], 1, 'Learn fast, adjust cheaply.'],
  ['Where do first customers often come from?', ['Only from TV adverts', 'Friends, neighbours, workmates, groups, WhatsApp and referrals', 'Only from other countries', 'From competitors'], 1, 'Start close to home.'],
  ['What does starting small mean?', ['Never growing', 'Starting with the minimum needed to serve customers well, then growing from profit', 'Selling only one item ever', 'Not keeping records'], 1, 'Less risk, faster learning.'],
  ['Which is a cheaper way to get equipment at the start?', ['Always buy new', 'Borrow, share, buy second-hand or rent', 'Take a large loan', 'Wait five years'], 1, 'Spend less until you are sure.'],
  ['Why keep a cash buffer?', ['To spend on parties', 'For surprises and slow weeks', 'To pay competitors', 'It is not needed'], 1, 'A buffer keeps the business alive in hard weeks.'],
  ['Before borrowing money, what must you know?', ['Nothing', 'The full cost including interest and fees, and how you will repay', 'Only the amount', 'The lender\'s favourite colour'], 1, 'Debt for an untested idea is risky.'],
  ['Who should you ask about a trading licence and local rules?', ['A random WhatsApp group', 'Your local authority', 'Your customers', 'Nobody'], 1, 'Start right to avoid closure.'],
  ['Which is a direct (variable) cost?', ['Monthly rent', 'Fabric for each dress', 'A yearly licence', 'A sign board'], 1, 'Direct costs grow with each item.'],
  ['Which is a fixed cost?', ['Flour for each chapati', 'Monthly stall rent', 'Packaging for each order', 'Transport for each delivery'], 1, 'Fixed costs stay the same each month.'],
  ['Why include your own pay in your costs?', ['It is not a cost', 'Your time is a real cost; without it the business may only look profitable', 'To pay less tax', 'To impress customers'], 1, 'Pay yourself.'],
  ['A cake costs 12,000 to make and sells for 15,000. What is the profit per cake?', ['27,000', '3,000', '15,000', '12,000'], 1, '15,000 minus 12,000 is 3,000.'],
  ['What three checks should a price pass?', ['Covers every cost, has a margin, customers will pay it', 'It is the cheapest, it is round, it is new', 'Your friend agrees, it is high, it is printed', 'None'], 0, 'Cost, margin and the market.'],
  ['Fixed costs are 200,000 a month and profit per item is 1,000. What is the break-even?', ['20 items', '200 items a month', '2,000 items', '200,000 items'], 1, '200,000 divided by 1,000 is 200 items.'],
  ['Why is competing only on being cheapest risky?', ['It is not', 'It often leaves the smallest profit and the shortest business life', 'Customers dislike low prices', 'It is illegal'], 1, 'Compete on value.'],
  ['What are the three basic records?', ['Sales, expenses and stock', 'Photos, videos and posts', 'Friends, family and neighbours', 'Rent, fees and food'], 0, 'Three lists are enough to start.'],
  ['How often should you write in your record book?', ['Once a year', 'Every day, even small amounts', 'Only when you remember', 'Only for big sales'], 1, 'Small amounts add up.'],
  ['Why keep business and personal money separate?', ['To confuse the family', 'To see your real profit and protect your capital', 'Because the law forbids mixing', 'It does not matter'], 1, 'Mixing money hides the truth.'],
  ['You take two bars of soap from your shop for home. What should you do?', ['Nothing', 'Write it down as drawings or stock taken', 'Hide it', 'Charge a customer more'], 1, 'Everything taken is written down.'],
  ['How can mobile money statements help?', ['They cannot', 'To check your record book, and to show lenders and savings groups your business activity', 'To pay tax automatically', 'To find new customers'], 1, 'Statements are powerful proof.'],
  ['AI makes a tidy table from your sales notes. What must you do?', ['Trust every total', 'Check the totals with a calculator', 'Delete your notebook', 'Share your PIN with it'], 1, 'AI can make arithmetic mistakes.'],
  ['How do you calculate weekly profit?', ['Sales only', 'Total sales minus total costs for the week', 'Stock times price', 'Money in your pocket'], 1, 'Sales minus costs.'],
  ['Your busiest product makes almost no profit. What should you do?', ['Sell even more of it at the same price', 'Look at its costs and price, and fix or reduce it', 'Ignore the numbers', 'Close the business'], 1, 'Profit matters more than sales.'],
  ['What is smart growth?', ['Taking the biggest loan possible', 'Reinvesting part of the profit, keeping a buffer, and doing more of what works', 'Opening five shops at once', 'Spending the buffer'], 1, 'Grow from profit, carefully.'],
  ['Who should you ask about tax and registration for your business?', ['A stranger online', 'The tax office, such as URA in Uganda, or a qualified accountant', 'Your customers', 'No one'], 1, 'Rules depend on your business; ask the right people.']
];
