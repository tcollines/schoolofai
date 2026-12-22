// Choose the Right AI Tool and Protect Your Privacy. Short courses 9 and 11 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: "ai-tools-and-privacy", prefix: "tp", cert: "TOOL", file: "aiToolsCourse", transcriptsName: "AI_TOOLS_TRANSCRIPTS",
  title: "Choose the Right AI Tool and Protect Your Privacy",
  short: "AI Tools and Privacy",
  tagline: "Confused by many AI apps? Learn which free tool suits which job, how to use AI on a small phone with little data, what you should never type, and how to check an answer before you trust it. Free, with a certificate.",
  hours: "2 hours", level: "Starter",
  heroTitle: "The right tool. Your private life stays private.",
  spokenToWritten: [["Chat G P T", "ChatGPT"]],
  outcomes: [
    "Describe the main free AI assistants and what they are good for",
    "Test two tools fairly and choose one for each job",
    "Decide when a paid plan is worth the money",
    "Use AI on a small phone with little data",
    "Sort information into red, amber and green before you type",
    "Check answers and use AI honestly at school and work"
  ],
  audience: ["Beginners confused by many AI apps", "Students and teachers", "Workers who handle other people's information", "Parents and small business owners"],
  faq: [
    { q: "Which AI tool is the best?", a: "There is no single best tool for everyone. The course shows you how to test two or three on your own work and choose." },
    { q: "Do I need to pay for any tool?", a: "No. Everything in this course can be done with free versions." },
    { q: "Will the tools look exactly like the course?", a: "Not always. AI tools change often, and buttons move. The course teaches ideas that stay useful when the screens change." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Know the tools", blurb: "Meet the main assistants, then test them fairly on your own work.", lessons: [1, 2], quiz: [
    ["What are ChatGPT, Gemini, Claude, Copilot and Meta AI?", ["AI assistants you can write or talk to", "Banks", "Phone networks", "Types of computer virus"], 0, "They answer, draft, explain and more."],
    ["Where can many people in Uganda find Meta AI?", ["Inside WhatsApp, Facebook and Instagram", "At the post office", "On a flash disk", "Only on a laptop"], 0, "It sits inside apps people already use."],
    ["What is the fairest way to compare two AI tools?", ["Give both the same request and compare the answers", "Choose the nicer logo", "Ask one about the other", "Use a different question for each"], 0, "Same request, same judge, clear winner."],
    ["Which question matters most when you judge an answer?", ["Is it correct and useful for my job?", "Is it long?", "Does it use big words?", "Is it in colour?"], 0, "Length and style can hide mistakes."],
    ["You need to turn 20 pages of your own notes into a study guide. You should:", ["Test which free tool accepts long files and check its result", "Assume every tool is the same", "Give up", "Pay for all of them"], 0, "Limits differ and change, so test."],
    ["A stranger's app called “ChatGPT Gold Uganda” asks for your mobile money PIN. You should:", ["Delete it", "Enter the PIN", "Share it with friends", "Pay the fee"], 0, "Install apps only from official stores and known makers."]
  ] },
  { title: "Free, paid and low data", blurb: "What free versions give you, when to pay, and how to save data.", lessons: [3, 4], quiz: [
    ["What usually happens when you reach a free limit?", ["You wait or use a simpler version for a while", "Your phone locks for ever", "You owe money", "Your account is sold"], 0, "Free versions have limits that reset."],
    ["When is a paid plan worth it?", ["When you hit the limits often and it earns or saves you more than it costs", "On the first day", "When a friend has one", "Never, for anyone"], 0, "Try free first, then do the sum."],
    ["A plan costs 20 US dollars a month. Before paying you should:", ["Work out the cost in shillings and how to cancel", "Share your card with a stranger", "Pay for a year at once", "Ignore the renewal"], 0, "Subscriptions renew until you cancel."],
    ["What saves the most data?", ["Text questions in one clear message", "Making many videos", "Uploading large photos", "Voice calls with AI all day"], 0, "Text is very small. Images and video are large."],
    ["Why put all details in one message?", ["Fewer messages, less data and better answers", "It costs more", "AI likes long waits", "It hides mistakes"], 0, "A complete request avoids going back and forth."],
    ["What can you do before you go where there is no internet?", ["Save or copy useful answers into your notes", "Nothing", "Delete everything", "Buy a second phone"], 0, "Most AI tools need internet, but saved notes do not."]
  ] },
  { title: "Privacy and honest use", blurb: "Red, amber and green information, privacy settings, and checking before trusting.", lessons: [5, 6], quiz: [
    ["Which of these is RED, never to be typed?", ["Your mobile money PIN", "A question about photosynthesis", "A recipe", "A public opening time"], 0, "PINs, passwords and codes never go in."],
    ["A colleague's salary is:", ["Private information about another person", "Green", "Yours to share", "Public"], 0, "Other people's information is not yours to give away."],
    ["What does “amber” mean in this course?", ["Remove the details that identify people, then it may be used", "Always safe", "Never think about it", "Only for children"], 0, "Change names, numbers and places first."],
    ["Where can you usually control how your chats are used?", ["In the tool's settings, under data or privacy", "At the bank", "In the phone's torch", "You cannot"], 0, "Menus change, so look for data, privacy or activity."],
    ["AI gives you a statistic with no source. You should:", ["Look for it in a trustworthy source before using it", "Use it at once", "Double it", "Say you found it yourself"], 0, "AI can invent numbers."],
    ["Your school says AI may be used for ideas but not for writing the answer. You should:", ["Follow the rule and say how you used AI", "Ignore it", "Hide it", "Ask AI to break it"], 0, "Honesty protects your name."]
  ] }
];

export const LESSONS = [
{
  id: "tp0-l1", n: 0, mod: "Welcome", title: "Welcome to AI Tools and Privacy", icon: "👋", line: "Choose well, stay private",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "AI Tools and Privacy", sub: "Choose the right tool, and protect your private life", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am glad you are here.", "This is Choose the Right A I Tool and Protect Your Privacy, a free course from Welile School of A I. There are so many A I apps now that even experts get tired. You do not need all of them. In about two hours, you will learn which tool to use for which job, and what you should never type into any of them."] },
    { type: "big", eyebrow: "Why this course", title: "The tools change every month. Good judgment does not.", emoji: "🧭", lines: ["We teach you how to choose, so you are never left behind."],
      beats: ["A I tools change all the time. A button moves. A new name appears. If you only learn the buttons, you must start again every month.", "So this course teaches you how to choose, how to test, and how to stay safe. Those skills stay with you, whichever tool is famous next year."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [["Meet the tools", "Five main assistants"], ["Test them fairly", "Same request, two tools"], ["Free or paid", "What you really get"], ["Small phone, little data", "Make every megabyte count"], ["Red, amber, green", "What never to type"], ["Check and be honest", "At school and at work"]],
      beats: ["Here is our journey.", "First, meet the tools. Five main assistants.", "Then, test them fairly, with the same request in two tools.", "Then, free or paid, and what you really get.", "Then, using A I on a small phone, with little data.", "Then, red, amber and green. What you should never type.", "And finally, checking answers, and being honest at school and at work."] },
    { type: "big", eyebrow: "Our one rule", title: "Type it only if you would be calm <span class=\"violet\">seeing it on a noticeboard.</span>", lines: ["If not, leave it out."],
      beats: ["Before we begin, our one rule. Only type it, if you would be calm seeing it on a noticeboard in your town.", "It is a simple test, and it will protect you many times. If the answer is no, leave it out. Now, let us begin."] }
  ]
},
{
  id: "tp1-l1", n: 1, mod: "Lesson 1", title: "Meet the main tools", icon: "🧰", line: "Five assistants, one idea",
  summary: "The best-known AI assistants all work in a similar way: you ask, they answer, and you improve the answer together. ChatGPT is made by OpenAI, Gemini by Google, Claude by Anthropic, Copilot by Microsoft, and Meta AI by Meta, the company behind WhatsApp, Facebook and Instagram. All have a free version. They differ in where you find them, which apps they connect to, and their limits. Everyone makes mistakes sometimes, including every AI. Use the official website or app store, check the maker's name, and never give a PIN to an app that claims to be a special version.",
  points: ["ChatGPT by OpenAI", "Gemini by Google", "Claude by Anthropic", "Copilot by Microsoft", "Meta AI inside WhatsApp, Facebook, Instagram", "Use official apps only, and beware of copies"],
  tryIt: { title: "Find two tools", steps: ["Choose two assistants from the lesson.", "Open each one from its official website or app store page, and check the maker's name.", "Ask both: “In five short sentences, what can you help me with, and what can you not do?”"] },
  glossary: [["AI assistant", "A program you talk to in ordinary words", "ChatGPT or Gemini"], ["Official app", "The real app from the real maker", "Check the developer's name in the store"], ["Free version", "What you can use without paying, with limits", "A daily message limit"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Meet the main tools", sub: "Five assistants, one idea",
      beats: ["Welcome to lesson one. When you walk into a new office, you meet the people first. Let us do the same with A I. Five names cover most of what people use."] },
    { type: "cards", eyebrow: "The big five", title: "Who makes what", cols: 3, cards: [["💬", "ChatGPT", "Made by OpenAI"], ["✨", "Gemini", "Made by Google"], ["📝", "Claude", "Made by Anthropic"], ["🪟", "Copilot", "Made by Microsoft"], ["📱", "Meta AI", "Inside WhatsApp and Facebook"]],
      beats: ["Here are the five.", "Chat G P T, made by Open A I. For many people, it was the first one they heard of.", "Gemini, made by Google. It connects with Google services, such as Gmail and Google Docs.", "Claude, made by Anthropic. Many people like it for writing, and for working with long documents.", "Copilot, made by Microsoft. You often meet it in Windows, and in Microsoft's office programs.", "And Meta A I, inside WhatsApp, Facebook and Instagram, so there may be nothing new to install."] },
    { type: "big", eyebrow: "One idea", title: "They all work the same way: you ask, it answers, you improve it together.", emoji: "🔁", lines: ["If you can use one, you can use them all."],
      beats: ["Now, here is the good news. They all work in the same way. You ask. It answers. And you improve the answer together.", "So if you can use one, you can use them all. The skill is in the asking, and the checking. Not in the logo."] },
    { type: "compare", eyebrow: "Same, and different", title: "What to compare", left: ["🟰", "The same", "They write, explain, translate, plan, and sometimes make mistakes."], right: ["↔️", "Different", "Where you find them, which apps they join, and their free limits."],
      beats: ["What is the same, and what is different?", "The same. They can all write, explain, translate and plan. And they can all be wrong, while sounding very sure.", "Different. Where you find them. Which other apps they connect to. How much you can do for free. And how well they handle images, files, voice, or our local languages. These things change often, so test today, not from last year's advice."] },
    { type: "list", eyebrow: "Beware of copies", title: "Is it the real app?", items: [["Check the maker", "Under the app's name in the store"], ["Use the official website", "Type the address yourself"], ["No “gold” versions", "Sent as a file on WhatsApp"], ["Never a PIN", "No AI tool needs your mobile money PIN"]],
      beats: ["Famous names attract copies. Before you install, check four things.", "The maker, written under the app's name in the store.", "The website. Type the official address yourself, instead of following a forwarded link.", "Never install a gold, or a premium, version that someone sends you as a file on WhatsApp.", "And no A I tool ever needs your mobile money PIN. If it asks, delete it."] },
    { type: "try", eyebrow: "Your task", title: "Find two tools", items: ["Choose two assistants", "Open the official versions, check the maker", "Ask both what they can and cannot do"],
      beats: ["Your task. Pause the video.", "Choose two assistants from this lesson.", "Open each one, from its official website or the app store, and check the name of the maker.", "Then ask both the same thing. In five short sentences, what can you help me with, and what can you not do? Keep the answers for the next lesson."] }
  ]
},
{
  id: "tp2-l1", n: 2, mod: "Lesson 2", title: "Test them like a buyer", icon: "🧪", line: "Same request, two tools",
  summary: "Choose a tool the way you choose tomatoes: look, compare and test. Take one real job, write one clear request, and give exactly the same request to two tools. Score each answer from 1 to 5 on four things: is it correct, is it useful, is the language right, and was it easy to use. Test at least three different jobs, because a tool that is best for a letter may not be best for a table. Write the winners on a card: this job, this tool. Test again every few months.",
  points: ["One real job, one clear request", "Exactly the same words in both tools", "Score: correct, useful, language, easy", "Test three different jobs", "Keep a “which tool for which job” card", "Test again every few months"],
  tryIt: { title: "Your tool card", steps: ["Pick three jobs you do often, such as a message, an explanation and a plan.", "Give the same request to two tools and score each answer from 1 to 5.", "Write a card: job, best tool, why."] },
  glossary: [["Fair test", "Changing only one thing at a time", "Same request, different tool"], ["Score", "A number that shows how good something is", "4 out of 5"], ["Local language", "The language people speak in your area", "Luganda, Ateso, Lusoga"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Test them like a buyer", sub: "Same request, two tools",
      beats: ["Welcome to lesson two. When you buy tomatoes at the market, you do not ask which seller is famous. You look, you compare, and you choose. Let us buy A I tools in the same way."] },
    { type: "flow", eyebrow: "A fair test", title: "Three steps", steps: [["🎯", "PICK", "One real job you do"], ["✌🏾", "ASK BOTH", "Exactly the same words"], ["🔢", "SCORE", "From one to five"]],
      beats: ["A fair test has three steps.", "Pick one real job. Not a riddle, but something you truly need. A message to a landlord. An explanation for your child.", "Ask both tools, with exactly the same words. If you change the words, you are testing your words, and not the tool.", "Then score each answer, from one to five."] },
    { type: "cards", eyebrow: "What to score", title: "Four things that matter", cols: 4, cards: [["✅", "Correct", "Are the facts right?"], ["🛠️", "Useful", "Can I use it today?"], ["🗣️", "Language", "Does it sound right here?"], ["👍🏾", "Easy", "Was it quick on my phone?"]],
      beats: ["What do you score? Four things.", "Correct. Are the facts right? To know that, choose a topic you already understand well.", "Useful. Can I use this today, with small changes?", "Language. Does it sound right for people here? If you need Luganda or Acholi, test exactly that, because the tools are not equal.", "And easy. Was it quick on my phone, with my network?"] },
    { type: "list", eyebrow: "An example", title: "Joan, who sells school uniforms in Jinja", items: [["A reply to a customer", "Tool A wins: shorter and warmer"], ["A price table", "Tool B wins: clear columns, correct sums"], ["A Lusoga greeting", "Both need a fluent person to check"]],
      beats: ["Here is an example. Joan sells school uniforms in Jinja. She tests two tools on three jobs.", "A reply to a customer. Tool A wins. It is shorter, and warmer.", "A price table. Tool B wins, with clear columns and correct sums. She checked them with a calculator.", "And a greeting in Lusoga. Both need a fluent person to check. So Joan now knows more than any advert could tell her. She knows what works for Joan."] },
    { type: "big", eyebrow: "Your card", title: "This job, this tool.", emoji: "🗂️", lines: ["Two tools are enough for most people", "Test again every few months"],
      beats: ["Write your winners on a small card. This job, this tool.", "Two tools are enough for most people. One main tool, and a second one, for when the first is busy, or when you want another opinion.", "And test again every few months, because they change."] },
    { type: "try", eyebrow: "Your task", title: "Your tool card", items: ["Pick three jobs you do often", "Same request to two tools, score 1 to 5", "Write the card: job, tool, why"],
      beats: ["Your task. Pause the video.", "Pick three jobs that you do often. For example, a message, an explanation, and a plan.", "Give the same request to two tools, and score each answer from one to five.", "Then write your card. The job, the best tool, and why."] }
  ]
},
{
  id: "tp3-l1", n: 3, mod: "Lesson 3", title: "Free or paid?", icon: "💳", line: "Do the sum first",
  summary: "Free versions are enough for most learners. They usually have limits: a number of messages, slower or simpler models at busy times, and fewer files or images. When you reach the limit you normally wait or continue with a simpler version. Consider paying only when you reach the limits often and the tool earns or saves you more than it costs. Many plans are priced in US dollars and renew every month until you cancel, so work out the shilling cost, check the renewal date and learn how to cancel first. Never buy a shared or cracked account from a stranger: you may lose your money and expose your chats.",
  points: ["Start free, for at least a month", "Limits normally reset, so you can wait", "Pay only if it earns or saves more than it costs", "Turn dollars into shillings first", "Plans renew until you cancel", "Never buy shared or cracked accounts"],
  tryIt: { title: "Do the sum", steps: ["Write down how many times this week a free limit stopped you.", "Find one paid plan's price on the official website and work out the cost in shillings for a year.", "Finish the sentence: “I will pay only if it…”"] },
  glossary: [["Subscription", "A payment that repeats", "A monthly plan"], ["Limit", "How much you can use before waiting", "A number of messages"], ["Renewal", "When the next payment is taken", "The 5th of each month"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Free or paid?", sub: "Do the sum first",
      beats: ["Welcome to lesson three. Sooner or later, a message appears. Upgrade now. Should you? Let us think like a careful shopkeeper."] },
    { type: "compare", eyebrow: "What you get", title: "Free and paid", left: ["🆓", "Free", "Good answers, with limits on messages, files or images."], right: ["💳", "Paid", "Higher limits, stronger models, extra features."],
      beats: ["What do you really get?", "Free gives you good answers, with limits. A number of messages, a number of images or files, and sometimes a simpler model when it is busy.", "Paid gives you higher limits, stronger models, and extra features. It does not give you perfect answers. A paid tool can still be wrong, so you still check."] },
    { type: "big", eyebrow: "When you reach a limit", title: "Wait, or use your second tool.", emoji: "⏳", lines: ["Limits normally reset after some hours or the next day."],
      beats: ["When you reach a free limit, nothing bad happens. You do not owe any money.", "You wait, because limits normally reset after some hours, or the next day. Or you use your second tool. That is one more reason to have two."] },
    { type: "list", eyebrow: "Before you pay", title: "Four questions", items: [["Do limits stop me often?", "Not once, but every week"], ["Does it earn or save more?", "Money or hours, honestly"], ["What is it in shillings?", "For a month, and for a year"], ["How do I cancel?", "Find out before you start"]],
      beats: ["Before you pay, ask four questions.", "Do the limits stop me often? Not once, but every week.", "Does it earn me, or save me, more than it costs? Be honest.", "What is it in shillings, for a month, and for a whole year? Many plans are priced in US dollars, and the exchange rate and bank charges change what you pay.", "And how do I cancel? Most plans renew every month, until you stop them. Learn how to stop, before you start."] },
    { type: "list", eyebrow: "An example", title: "Is it worth it for Brian?", items: [["The cost", "20 dollars, at 3,700 = 74,000 shillings"], ["The gain", "Two extra CV clients = 60,000 shillings"], ["The answer", "Not yet. Stay free, and find more clients"]],
      beats: ["Here is an example. Brian writes C Vs for clients in Mbale. Is a paid plan worth it for him?", "The cost. Suppose it is twenty dollars a month, and a dollar is three thousand seven hundred shillings. That is seventy four thousand shillings. The real rate changes, so check it on the day.", "The gain. He thinks the faster tool brings two extra clients, at thirty thousand each. That is sixty thousand.", "So the answer is, not yet. He stays with the free version, finds more clients, and does the sum again in three months."] },
    { type: "big", eyebrow: "A warning", title: "Never buy a shared or cracked account from a stranger.", emoji: "🚫", lines: ["They may see your chats, take your money, or lock you out."],
      beats: ["One warning. You may see people selling cheap shared accounts, or cracked versions.", "Do not buy them. Other people may read your chats. The account may stop the next day. And your money is gone. Pay only on the official website, or in the official app."] },
    { type: "try", eyebrow: "Your task", title: "Do the sum", items: ["Count how often a limit stopped you", "Work out one plan's yearly cost in shillings", "Finish: “I will pay only if it…”"],
      beats: ["Your task. Pause the video.", "Count how many times this week a free limit stopped you.", "Find the price of one paid plan, on its official website, and work out the cost for a whole year, in shillings.", "Then finish this sentence. I will pay only if it. And keep that sentence near you, when the next advert appears."] }
  ]
},
{
  id: "tp4-l1", n: 4, mod: "Lesson 4", title: "Small phone, little data", icon: "📶", line: "Make every megabyte count",
  summary: "Text uses very little data; images, voice and especially video use much more. To save data, put your whole request in one clear message, ask for short answers, make images on Wi-Fi, and shrink photos before uploading. If your phone is full, use the tool in your browser instead of installing another app, or use the assistant already in WhatsApp. Voice typing helps people who find typing slow. Save useful answers in your notes so you can read them offline. Most AI tools need an internet connection to answer.",
  points: ["Text is small; images and video are big", "One complete message beats ten short ones", "Ask for short answers", "Use the browser if storage is full", "Voice typing helps slow typists", "Save useful answers for offline reading"],
  tryIt: { title: "The one-message challenge", steps: ["Choose something you need, and write one message with who, what, details and format.", "Ask for an answer under 100 words.", "Copy the answer to your notes, switch off data and check that you can still read it."] },
  glossary: [["Data", "What your phone uses on the internet, measured in megabytes", "A 100 MB bundle"], ["Browser", "The app that opens websites", "Chrome"], ["Offline", "Without an internet connection", "Reading saved notes in the village"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Small phone, little data", sub: "Make every megabyte count",
      beats: ["Welcome to lesson four. You do not need an expensive phone to use A I. You need a little data, and a few good habits."] },
    { type: "cards", eyebrow: "What uses data?", title: "From small to very big", cols: 4, cards: [["💬", "Text", "Very small"], ["🖼️", "Images", "Bigger"], ["🎙️", "Live voice", "Bigger again"], ["🎬", "Video", "The biggest"]],
      beats: ["What uses your data? Think of four sizes.", "Text is very small. You can ask many questions with a little data.", "Images are bigger, both when you upload them, and when the A I makes them.", "A live voice conversation is bigger again, because sound travels both ways.", "And video is the biggest. So keep images and video for Wi Fi, and use text when you are on a bundle."] },
    { type: "compare", eyebrow: "One good message", title: "Ten messages, or one", left: ["😩", "Ten small ones", "“Hi.” “Letter.” “For school.” “No, shorter.”"], right: ["😌", "One full one", "“Write a polite letter to a head teacher asking for one more week for fees. Under 80 words.”"],
      beats: ["The second habit is one complete message.", "Many people send ten small ones. Hi. A letter. For school. No, shorter. Each one uses data, and patience.", "Instead, send one full message. Write a polite letter to a head teacher, asking for one more week to pay the fees. Under eighty words. Who, what, details, and format. One message, and one good answer."] },
    { type: "list", eyebrow: "When the phone is full", title: "Four small tricks", items: [["Use the browser", "No app to install"], ["Use WhatsApp", "If Meta AI is there"], ["Use voice typing", "The microphone on the keyboard"], ["Shrink photos", "Or take a clear screenshot of one part"]],
      beats: ["If your phone is full, or slow, try four small tricks.", "Use the browser. Most tools work on a website, with no app to install.", "Use WhatsApp, if Meta A I is available there.", "Use voice typing. Tap the microphone on your keyboard, and speak. It is a big help if typing is slow for you.", "And shrink photos. Instead of sending a whole page, crop the one part that you need explained."] },
    { type: "big", eyebrow: "No network?", title: "Save the good answers before you travel.", emoji: "🗒️", lines: ["Most AI tools need internet. Your notes do not."],
      beats: ["What if there is no network? Most A I tools need the internet to answer.", "But your notes do not. Before you travel, copy the good answers into your notes, or take a screenshot. A teacher can prepare a week of lesson ideas on Sunday, in town, and use them all week in the village."] },
    { type: "try", eyebrow: "Your task", title: "The one-message challenge", items: ["Write one complete message", "Ask for under 100 words", "Save it, go offline, and read it"],
      beats: ["Your task. Pause the video.", "Choose something you really need, and write one complete message. Who, what, details, and format.", "Ask for an answer under one hundred words.", "Then copy it to your notes, switch off your data, and check that you can still read it."] }
  ]
},
{
  id: "tp5-l1", n: 5, mod: "Lesson 5", title: "Red, amber, green", icon: "🚦", line: "What never to type",
  summary: "Sort information before you type. Red means never: PINs, passwords, one-time codes, ID and bank numbers, medical results, exam papers, and secrets of your employer. Amber means change it first: remove names, phone numbers, places and anything that identifies a person, then ask. Green is fine: general questions, public facts and your own ideas. What you type is sent to the company's computers, may be stored, and depending on the tool and your settings may be used to improve it. Look in the settings for data, privacy or activity, and delete chats you do not need. In Uganda, the Data Protection and Privacy Act protects personal information, so other people's details are not yours to share.",
  points: ["Red: PINs, passwords, codes, IDs, results", "Amber: remove names and details first", "Green: general questions and public facts", "Your words travel to the company's computers", "Check data and privacy settings", "Other people's details are not yours to share"],
  tryIt: { title: "Sort ten things", steps: ["List ten things you might type this week, and mark each red, amber or green.", "Rewrite one amber item so nobody can be recognised.", "Open the settings of one AI tool, find the data or privacy page and read it."] },
  glossary: [["Personal data", "Information about a person who can be identified", "A name with a phone number"], ["One-time code", "A short code sent to prove it is you", "A 6-digit SMS code"], ["Settings", "Where you control how an app behaves", "Data or privacy settings"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Red, amber, green", sub: "What never to type",
      beats: ["Welcome to lesson five. An A I chat feels like talking to a friend in a quiet room. But the room is not empty. So before you type, look at the traffic light."] },
    { type: "list", eyebrow: "The traffic light", title: "Before you type", items: [["🔴 Red: never", "PINs, passwords, codes, ID and bank numbers, medical results"], ["🟠 Amber: change it first", "Anything about a real person or your workplace"], ["🟢 Green: go", "General questions, public facts, your own ideas"]],
      beats: ["Here is the traffic light.", "Red means never. PINs, passwords, and one time codes. National I D and bank numbers. Medical results. Exam papers. And the secrets of your employer.", "Amber means, change it first. A story about a real person, or a document from work. Take out the names, the numbers and the places, and then ask. If you are not allowed to share the document at all, it is red.", "And green means go. General questions, public facts, and your own ideas."] },
    { type: "compare", eyebrow: "Turn amber into green", title: "The same question, safely", left: ["🟠", "Amber", "“My neighbour Grace in Kawempe owes me 300,000 and drinks. What do I write?”"], right: ["🟢", "Green", "“Write a kind message to someone who owes me money. Keep our friendship.”"],
      beats: ["Let us turn an amber question into a green one.", "Amber. My neighbour Grace, in Kawempe, owes me three hundred thousand, and she drinks. What do I write? Poor Grace. She did not agree to be discussed.", "Green. Write a kind message to someone who owes me money. I want to keep our friendship. You get the same help, and Grace keeps her dignity."] },
    { type: "flow", eyebrow: "Where does it go?", title: "Your words travel", steps: [["📱", "YOU TYPE", "On your phone"], ["🏢", "IT TRAVELS", "To the company's computers"], ["🗄️", "IT MAY STAY", "Stored, and maybe reviewed"]],
      beats: ["Where do your words go?", "You type on your phone.", "Your words travel to the computers of the company, often in another country.", "And they may stay there. Depending on the tool, and on your settings, chats may be stored for some time, may be reviewed by people for safety, and may be used to improve the A I. That is not a reason to be afraid. It is a reason to choose what you type."] },
    { type: "list", eyebrow: "Take control", title: "Three settings to look for", items: [["Use of my chats", "“Improve the model”, “activity” or “training”"], ["Delete history", "Remove chats you no longer need"], ["Memory", "What the tool remembers about you"]],
      beats: ["You have some control. Open the settings, and look for three things. The names change, so look for words like data, privacy, or activity.", "The use of my chats. Many tools let you switch off using your chats to improve the model.", "Delete history. Remove the chats that you no longer need.", "And memory. Some tools remember facts about you. Read what it remembers, and delete what you do not like. Settings help, but they do not turn red into green. A PIN is always red."] },
    { type: "big", eyebrow: "The law cares too", title: "Other people's information is not yours to share.", emoji: "⚖️", lines: ["Uganda's Data Protection and Privacy Act protects personal data."],
      beats: ["There is also a law about this. Uganda's Data Protection and Privacy Act protects people's personal information.", "If you work with customers, pupils, patients or members, their details were given to you for one purpose. Putting them in an A I tool may break the law, and it will certainly break their trust. When you are not sure, ask your manager first."] },
    { type: "try", eyebrow: "Your task", title: "Sort ten things", items: ["Mark ten things red, amber or green", "Rewrite one amber item safely", "Find the privacy page in one tool"],
      beats: ["Your task. Pause the video.", "List ten things that you might type this week, and mark each one red, amber or green.", "Rewrite one amber item, so that nobody can be recognised.", "Then open the settings of one A I tool, find the page about data or privacy, and read it."] }
  ]
},
{
  id: "tp6-l1", n: 6, mod: "Lesson 6", title: "Check it, and be honest", icon: "🔍", line: "Trust is earned",
  summary: "AI can sound sure and be wrong. The more an answer matters, the more you check. For small matters, use common sense. For facts, find the same information in two trustworthy sources, such as an official website, a textbook or a person who knows. For health, law or money, treat AI as preparation and speak to a qualified person. Look carefully at names, numbers, dates, quotes and links, because these are often invented. Be honest about AI at school and work: learn the rule, do your own thinking, and say how AI helped. Finish by writing your own five AI rules.",
  points: ["The more it matters, the more you check", "Facts: two trustworthy sources", "Health, law, money: a qualified person", "Watch names, numbers, dates, quotes, links", "Follow your school's or employer's rule", "Say how AI helped you"],
  tryIt: { title: "My five AI rules", steps: ["Ask AI a question about your own town, and mark every mistake.", "Write five rules: tools I use, what I never type, how I check, when I ask a person, how I say I used AI.", "Share the rules with your family, class or team."] },
  glossary: [["Trustworthy source", "A place with a good reason to be right", "An official website or textbook"], ["Hallucination", "When AI invents something that sounds true", "A book that does not exist"], ["Disclose", "Say openly that AI helped", "“I used AI for ideas”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Check it, and be honest", sub: "Trust is earned",
      beats: ["Welcome to the final lesson. You can choose a tool, save data, and protect your privacy. One skill remains. Knowing when to believe the answer."] },
    { type: "list", eyebrow: "How much to check", title: "The more it matters, the more you check", items: [["Small matters", "A birthday message: read it once"], ["Facts you will share", "Two trustworthy sources"], ["Health, law or money", "A qualified person decides"]],
      beats: ["You do not need to check everything in the same way. The more it matters, the more you check.", "Small matters, like a birthday message. Read it once, and make it yours.", "Facts that you will share, in a report, a lesson or a post. Find them in two trustworthy sources.", "And health, law or money. Use A I to prepare your questions. Then a qualified person helps you decide."] },
    { type: "cards", eyebrow: "Look here first", title: "Where AI often invents", cols: 3, cards: [["👤", "Names", "People and organisations"], ["🔢", "Numbers", "Prices and percentages"], ["📅", "Dates", "And events"], ["💬", "Quotes", "Words nobody said"], ["🔗", "Links", "Pages that do not open"], ["📍", "Local facts", "Small towns, local customs"]],
      beats: ["Where should you look first? A I often invents these six things.", "Names, of people and organisations.", "Numbers, like prices and percentages.", "Dates and events.", "Quotes. Words that nobody ever said.", "Links, to pages that do not open.", "And local facts. A I has read far more about London than about Lira. So on local matters, your own knowledge is often better."] },
    { type: "big", eyebrow: "Do not ask the pupil to mark", title: "“Are you sure?” is not a check.", emoji: "🙃", lines: ["Look outside the chat: an official website, a book, a person who knows."],
      beats: ["A common mistake is to ask the A I, are you sure?", "It may say sorry and change a correct answer, or it may repeat a wrong one, with more confidence. That is like asking a pupil to mark their own exam. Look outside the chat. An official website, a book, or a person who knows."] },
    { type: "compare", eyebrow: "At school and at work", title: "Help, or cheating?", left: ["✅", "Honest", "“I used AI to explain the topic. I wrote the answer.”"], right: ["🚫", "Dishonest", "Handing in AI's work as your own, or against the rule."],
      beats: ["Now, honesty.", "Honest use sounds like this. I used A I to explain the topic, and then I wrote the answer. You learnt something, and you can explain it.", "Dishonest use is handing in A I's work as your own, or using it when the rule says no. Each school and each employer has its own rule. Ask what it is. If there is no rule yet, say openly how you used it."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass"],
      beats: ["You can now choose a tool with confidence, decide when to pay, save data, protect private information, and check what you read.", "Take the last short quiz, then the final assessment, twenty questions, with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "My five AI rules", items: ["Ask AI about your own town, mark mistakes", "Write your five AI rules", "Share them with family, class or team"],
      beats: ["Your last task. Pause the video.", "Ask A I a question about your own town, and mark every mistake.", "Then write your five A I rules. The tools I use. What I never type. How I check. When I ask a person. And how I say that I used A I.", "Share them with your family, your class or your team. Well done. You are now the person others can ask."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
