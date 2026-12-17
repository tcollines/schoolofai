// Customer Service with AI: Answer, Solve, Keep Customers. Short course 38 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: "customer-service-with-ai", prefix: "cs", cert: "CUST", file: "customerServiceCourse", transcriptsName: "CUSTOMER_SERVICE_TRANSCRIPTS",
  title: "Customer Service with AI: Answer, Solve, Keep Customers",
  short: "Customer Service with AI",
  tagline: "Collect your customers' common questions, write clear answers and fair policies, reply warmly and fast with AI drafts, calm angry customers, protect customer data, and use feedback to improve every week. Free, with a certificate.",
  hours: "2 hours", level: "Builder",
  heroTitle: "Happy customers come back, and bring friends.",
  spokenToWritten: [["Chat G P T", "ChatGPT"]],
  outcomes: [
    "Collect and organise the questions customers ask most",
    "Write clear answers and fair, simple policies",
    "Reply warmly and quickly, using AI drafts you check",
    "Calm an angry customer and solve the problem",
    "Protect customer data and stay honest, including about AI",
    "Track feedback and improve your service every week"
  ],
  audience: ["Shop owners and market traders", "Staff who answer customers by phone, WhatsApp or in person", "Online sellers and service providers", "Receptionists, cashiers and front-desk teams"],
  faq: [
    { q: "Do I need special software?", a: "No. WhatsApp Business, a notebook or a simple spreadsheet, and any free chatbot are enough." },
    { q: "Can AI answer my customers for me?", a: "AI can draft replies quickly, but a person should check them, especially about prices, refunds and promises. The course shows how." },
    { q: "Is this only for big businesses?", a: "No. It is made for small businesses, where every customer matters." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Questions and answers", blurb: "Why service matters, collecting common questions, and clear answers and policies.", lessons: [1, 2], quiz: [
    ["Why does customer service matter so much for a small business?", ["Keeping a customer usually costs less than finding a new one", "It does not matter", "Only big companies need it", "It replaces good products"], 0, "Returning customers are gold."],
    ["How can you find your most common customer questions?", ["Write down every question for two weeks and count them", "Guess", "Ask AI to imagine them", "Ignore questions"], 0, "Real questions from real customers."],
    ["What makes a good answer?", ["Short, clear, friendly and correct", "Long and technical", "Rude but fast", "Vague"], 0, "Clear and kind."],
    ["What is a policy?", ["A clear rule, such as how returns or delivery work", "A rumour", "A poster design", "A price list only"], 0, "Policies prevent arguments."],
    ["Where can you save ready answers on WhatsApp Business?", ["Quick replies", "Status", "Archive", "Contacts"], 0, "Type / to use them."],
    ["AI writes a return policy that promises refunds you cannot afford. What do you do?", ["Change it to match what you can really do", "Publish it", "Hide it", "Promise more"], 0, "Only promise what you can keep."]
  ] },
  { title: "Replies and hard moments", blurb: "Warm, fast replies with AI drafts, and calming angry customers.", lessons: [3, 4], quiz: [
    ["What should you check before sending an AI-drafted reply?", ["Facts, prices, promises and tone", "Nothing", "Only the emojis", "Only the length"], 0, "You are responsible for every reply."],
    ["Which reply sounds warmest?", ["“Thank you, Grace! Yes, it is in stock. Shall I keep one for you?”", "“Yes.”", "“Read the poster.”", "“Why are you asking?”"], 0, "Name, answer, next step."],
    ["What should you do first with an angry customer?", ["Listen without interrupting", "Argue", "Block them", "Laugh"], 0, "Listening calms."],
    ["Which is a sincere apology?", ["“I am sorry your order was late. That is frustrating.”", "“Sorry if you feel that way.”", "“Not my fault.”", "“Calm down.”"], 0, "Name the problem; show you care."],
    ["After solving a complaint, you should:", ["Follow up to check the customer is happy", "Forget it", "Charge extra", "Post about it"], 0, "Follow-up builds loyalty."],
    ["A “customer” says they sent money by mistake and asks you to send it back. What do you do?", ["Check your real balance or statement before doing anything", "Send it at once", "Share your PIN", "Pay double"], 0, "A common scam."]
  ] },
  { title: "Trust and improvement", blurb: "Privacy and honesty, then feedback that makes you better each week.", lessons: [5, 6], quiz: [
    ["Which customer detail should you NOT paste into an AI chat?", ["Their phone number and payment details", "A general question about delivery times", "A product description", "Your opening hours"], 0, "Protect customer data."],
    ["Is it honest to write fake reviews for your business?", ["No, it misleads customers and breaks trust", "Yes, everyone does", "Only five-star ones", "Only on weekends"], 0, "Ask real customers instead."],
    ["If an AI chatbot replies to customers for you, you should:", ["Tell customers and offer a person when needed", "Pretend it is a person", "Let it promise anything", "Turn off all checks"], 0, "Be open about AI."],
    ["What is a simple feedback log?", ["A notebook or sheet of complaints, compliments and suggestions with dates", "A diary of your feelings", "A list of prices", "A delivery map"], 0, "Write it down to improve it."],
    ["How can AI help with feedback?", ["Group comments into themes and suggest improvements to test", "Delete bad comments", "Write fake praise", "Ignore customers"], 0, "Find patterns."],
    ["How often should a small business review its feedback?", ["Every week", "Never", "Once every five years", "Only when closing"], 0, "Small weekly changes add up."]
  ] }
];

export const LESSONS = [
{
  id: "cs0-l1", n: 0, mod: "Welcome", title: "Welcome to Customer Service with AI", icon: "👋", line: "Happy customers come back",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Customer Service with AI", sub: "Answer, solve, keep customers", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am glad you are here.", "This is Customer Service with A I, a free course from Welile School of A I. Whether you run a shop, a salon, a market stall, an online business, or you work at a front desk, this course is about one thing: treating customers so well that they come back, and bring their friends. In about two hours, you will learn to answer clearly, reply warmly and fast with A I's help, calm angry customers, protect their data, and improve every week."] },
    { type: "big", eyebrow: "Why this course", title: "Customers forget prices. They remember how you treated them.", emoji: "😊", lines: ["Good service is the cheapest marketing there is."],
      beats: ["Think about a shop you always return to. Is it always the cheapest? Often not. You return because they greet you by name, they answer quickly, and when something went wrong, they fixed it without a fight.", "Customers forget prices. They remember how you treated them. And one happy customer tells others, for free. One unhappy customer tells even more people. That is why good service is the cheapest marketing there is. A I can now help small businesses give the kind of fast, clear service that used to need a whole team."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [
        ["Know your questions", "What customers really ask"], ["Clear answers and policies", "Fair rules, written down"], ["Warm, fast replies", "AI drafts, you check"], ["Angry customers", "Calm, solve, follow up"], ["Trust and privacy", "Data and honesty"], ["Feedback", "Improve every week"]],
      beats: ["Here is our journey.", "First, finding out what customers really ask.", "Then, writing clear answers and fair policies.", "Then, replying warmly and fast, with A I drafts that you check.", "Then, handling angry customers.", "Then, protecting customer data and staying honest.", "And finally, using feedback to improve every single week."] },
    { type: "big", eyebrow: "Our one rule", title: "AI drafts. <span class=\"violet\">A caring person decides and is responsible.</span>", lines: ["Never let AI promise what you cannot deliver."],
      beats: ["Before we begin, our one rule. A I drafts. A caring person decides, and is responsible. A I can write a beautiful reply in seconds, but it can also promise a refund you cannot afford, or a delivery time you cannot meet. You are the one the customer trusts. Keep your phone and a notebook ready, and let us begin."] }
  ]
},
{
  id: "cs1-l1", n: 1, mod: "Lesson 1", title: "Know your questions", icon: "❓", line: "What customers really ask",
  summary: "Keeping a customer usually costs much less than finding a new one, and most customer questions repeat. For two weeks, write down every question and complaint you receive in person, by phone and on WhatsApp, in a notebook or simple sheet. Then count them and group them: prices, availability, delivery, payment, opening hours, returns and problems. You can paste the anonymous list into AI and ask it to group them and rank the top ten. These top questions are where good answers save the most time and win the most trust.",
  points: ["Keeping customers is cheaper than finding new ones", "Most questions repeat", "Write down every question for two weeks", "Group: price, stock, delivery, payment, hours, returns", "AI can group and rank an anonymous list", "Answer the top ten first"],
  tryIt: { title: "Your question log", steps: ["Start a question log in a notebook or sheet.", "Write down every customer question for one week.", "Ask AI to group them and list the top ten."] },
  glossary: [["Customer service", "How you help customers before, during and after a sale", "Answering, delivering, fixing problems"], ["Question log", "A record of the questions customers ask", "A notebook by the till"], ["Repeat customer", "Someone who buys again", "A weekly regular"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Know your questions", sub: "What customers really ask",
      beats: ["Welcome to lesson one. Before we write a single answer, we need to know the questions. Not the questions we imagine, but the ones real customers ask, again and again."] },
    { type: "compare", eyebrow: "The value of a customer", title: "Find a new one, or keep one", left: ["💸", "Find a new customer", "Adverts, discounts, time and luck."], right: ["💚", "Keep a customer", "A good answer, a kind word, a problem solved."],
      beats: ["Let us start with why this matters.", "Finding a new customer costs money and time: adverts, discounts, posters, and a lot of luck.", "Keeping a customer often costs only a good answer, a kind word, and a problem solved quickly. A customer who buys from you every week for a year is worth far more than one who buys once. So every question a customer asks is a chance to keep them."] },
    { type: "big", eyebrow: "Write it down", title: "For two weeks, write down every question and complaint.", emoji: "📓", lines: ["In person, by phone, on WhatsApp. One line each."],
      beats: ["Here is a simple habit. For two weeks, write down every question and every complaint you receive. In person, on the phone, and on WhatsApp. One line each, in a notebook by the counter, or in a simple sheet on your phone.", "Do not try to answer them better yet. Just collect them. If you have staff, ask them to do the same. You will be surprised. Most businesses find that ten questions make up most of what customers ask."] },
    { type: "cards", eyebrow: "Group them", title: "Common question types", cols: 3, cards: [["💵", "Price", "How much? Any discount?"], ["📦", "Stock", "Do you have it?"], ["🚚", "Delivery", "Where, when, how much?"], ["📱", "Payment", "Mobile money? Cash?"], ["🕘", "Hours", "When are you open?"], ["↩️", "Returns", "What if it is wrong?"]],
      beats: ["Then group the questions. Most fall into a few types.", "Price. How much is it? Is there a discount for two?", "Stock. Do you have it in size forty two?", "Delivery. Do you deliver to Ntinda? When? How much?", "Payment. Can I pay with mobile money? Do you take cash on delivery?", "Opening hours. Are you open on Sunday?", "And returns. What if it does not fit, or it is broken? You can paste your list into A I, with no customer names or numbers, and ask: group these questions, count them, and list the top ten."] },
    { type: "try", eyebrow: "Your task", title: "Your question log", items: ["Start a question log", "Write down every question for a week", "Ask AI to group and rank them"],
      beats: ["Your task. Pause the video.", "Start a question log, in a notebook or a sheet.", "Write down every customer question for one week.", "Then ask A I to group them and list the top ten. Keep this list. It is the foundation of the help sheet you will build in this course."] }
  ]
},
{
  id: "cs2-l1", n: 2, mod: "Lesson 2", title: "Clear answers and policies", icon: "📋", line: "Fair rules, written down",
  summary: "For each top question, write a short, clear, friendly answer that is correct today. Ask AI to draft answers from your real facts, then check prices, times and details. Write simple policies for delivery, payment, returns and refunds, and warranties: what you will do, the time limits and the conditions. Policies must be fair and possible for you to keep. Share them: save answers as Quick Replies in WhatsApp Business, add them to your catalogue and status, and put a small sign at the counter. Update them when anything changes.",
  points: ["One short answer per top question", "AI drafts from your real facts; you check", "Policies: delivery, payment, returns, warranty", "Fair, clear and possible to keep", "WhatsApp Business Quick Replies", "Update when things change"],
  tryIt: { title: "Your help sheet", steps: ["Write answers to your top five questions with AI's help.", "Write one return or delivery policy you can keep.", "Save two answers as Quick Replies in WhatsApp Business."] },
  glossary: [["Policy", "A clear rule about how something works", "Returns within 7 days with receipt"], ["Quick reply", "A saved message you can send fast", "Type /delivery in WhatsApp Business"], ["Warranty", "A promise to repair or replace for a time", "3 months on phone repairs"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Clear answers and policies", sub: "Fair rules, written down",
      beats: ["Welcome to lesson two. You now know your top questions. Today, we write the best possible answer to each one, and the simple rules that stop arguments before they start."] },
    { type: "big", eyebrow: "Ask AI to draft", title: "“Write short, friendly answers to these 5 customer questions. Use only these facts: prices…, delivery…, hours…”", lines: ["Your real facts in. Check every detail out."],
      beats: ["Give A I your real facts, and ask for drafts. For example: write short, friendly answers to these five customer questions, for a shoe shop in Kampala. Use only these facts: our prices, our delivery areas and charges, our opening hours, and our payment options.", "The words, use only these facts, are important. Otherwise A I may invent a delivery time or a discount. Then check every detail: every price, every time, every place. A good answer is short, clear, friendly, and above all, correct today."] },
    { type: "cards", eyebrow: "Write simple policies", title: "Four rules that prevent arguments", cols: 4, cards: [["🚚", "Delivery", "Areas, times, charges"], ["📱", "Payment", "Methods, when to pay"], ["↩️", "Returns", "Days, condition, receipt"], ["🛠️", "Warranty", "What, how long"]],
      beats: ["Many arguments with customers happen because nobody knew the rule. So write four simple policies.", "Delivery. Which areas, how long it takes, and what it costs.", "Payment. Which methods you accept, and when payment is due. For example, full payment before delivery, or cash on delivery within Kampala only.", "Returns and refunds. How many days, in what condition, and with what proof. For example: exchanges within seven days, unworn, with the receipt.", "And warranty, if you repair or sell equipment. What is covered, and for how long."] },
    { type: "compare", eyebrow: "Keep promises", title: "Impressive, or possible", left: ["🎈", "Impressive", "“Full refund anytime, no questions, free delivery everywhere.”"], right: ["🤝", "Possible", "“Exchange within 7 days with receipt. Free delivery within 5 km.”"],
      beats: ["Here is a warning. A I loves generous policies.", "It may write: full refund at any time, no questions asked, free delivery everywhere. It sounds wonderful, until you cannot afford it, and you have to break your promise.", "A possible policy is fair, clear, and one you can always keep. Exchange within seven days with the receipt. Free delivery within five kilometres. Customers trust a business that keeps every promise more than one that makes big promises."] },
    { type: "list", eyebrow: "Share them", title: "Where customers can see them", items: [["WhatsApp Business Quick Replies", "Type / to send a saved answer"], ["Catalogue and status", "Prices and policies with products"], ["A sign at the counter", "Short and clear"]],
      beats: ["Finally, share your answers and policies where customers can see them.", "In WhatsApp Business, save your best answers as Quick Replies. Then type a slash, choose the answer, and personalise it before sending. It saves hours each week.", "Add prices and policies to your catalogue and your status.", "And put a short, clear sign at the counter. Update everything when prices or rules change. An old answer is worse than no answer."] },
    { type: "try", eyebrow: "Your task", title: "Your help sheet", items: ["Answer your top five questions", "Write one policy you can keep", "Save two Quick Replies"],
      beats: ["Your task. Pause the video.", "Write answers to your top five questions, with A I's help, using only your real facts.", "Write one return or delivery policy you can always keep.", "And save two answers as Quick Replies in WhatsApp Business. Your customer help sheet has begun."] }
  ]
},
{
  id: "cs3-l1", n: 3, mod: "Lesson 3", title: "Warm, fast replies", icon: "💬", line: "AI drafts, you check",
  summary: "Customers value fast, warm replies. Aim to reply within an hour in working hours, and set an away message for other times. A warm reply uses the customer's name, thanks them, answers the question clearly, and offers a next step. Use AI to draft replies to unusual questions or in another language, giving it the facts and the tone you want. Before sending, check facts, prices, promises and tone, and remove anything that sounds robotic. Personalise saved replies. Never let AI make promises or share private information.",
  points: ["Reply fast; set an away message", "Name, thanks, clear answer, next step", "AI drafts unusual replies and translations", "Give AI the facts and the tone", "Check facts, prices, promises and tone", "Personalise; never let AI promise"],
  tryIt: { title: "Three better replies", steps: ["Take three real customer messages (names removed).", "Ask AI for warm replies using your facts.", "Edit each one so it sounds like you, then compare with what you sent before."] },
  glossary: [["Away message", "An automatic reply when you are not available", "“We are closed. We reply at 8 a.m.”"], ["Tone", "How a message sounds", "Warm, polite, rushed"], ["Next step", "What happens after the reply", "“Shall I keep one for you?”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Warm, fast replies", sub: "AI drafts, you check",
      beats: ["Welcome to lesson three. When a customer sends a message, the clock starts. A fast, warm reply often wins the sale. A slow or cold reply sends them to the next shop. Today, we make every reply fast and warm."] },
    { type: "flow", eyebrow: "A warm reply", title: "Four parts", steps: [["👋", "NAME", "Greet them personally"], ["🙏", "THANKS", "For asking"], ["✅", "ANSWER", "Clear and correct"], ["➡️", "NEXT", "Offer a next step"]],
      beats: ["A warm reply has four parts.", "Use their name. Hello Grace.", "Thank them. Thank you for asking.", "Answer clearly and correctly. Yes, the black sandals are in stock in size thirty nine, at forty five thousand shillings.", "And offer a next step. Shall I keep a pair for you until this evening? The next step turns a question into a sale."] },
    { type: "big", eyebrow: "Speed", title: "Reply within an hour in working hours. Set an away message for the rest.", emoji: "⏱️", lines: ["WhatsApp Business → Business tools → Away message."],
      beats: ["Speed matters. Try to reply within an hour during working hours. Many customers ask three shops at once, and buy from the first good reply.", "When you are closed, set an away message in WhatsApp Business, under business tools. For example: thank you for your message. We are closed now, and we will reply at eight tomorrow morning. Then keep that promise."] },
    { type: "big", eyebrow: "Ask AI for a draft", title: "“A customer asks in Swahili if we deliver to Jinja. Facts: yes, 15,000 shillings, 2 days. Write a warm, short reply in Swahili.”", lines: ["Facts + tone + language. Then you check it."],
      beats: ["A I is especially helpful with unusual questions, difficult messages, and other languages. Give it the facts, the tone and the language. For example: a customer asks in Swahili if we deliver to Jinja. Facts: yes, fifteen thousand shillings, two days. Write a warm, short reply in Swahili.", "Then check it before sending. Are the facts right? Is the price right? Does it promise anything extra? Does it sound like a person, or like a robot? Remove anything stiff, and add your own warmth. If you do not speak the language well, ask someone who does to check important messages."] },
    { type: "compare", eyebrow: "See the difference", title: "Cold, or warm", left: ["🧊", "Cold", "“Yes. 45k.”"], right: ["☀️", "Warm", "“Hello Grace, thank you! Yes, size 39 is in stock at 45,000. Shall I keep a pair for you?”"],
      beats: ["Compare these two replies to the same question.", "Yes. Forty five K. It is fast, but it feels cold, and it ends the conversation.", "Hello Grace, thank you! Yes, size thirty nine is in stock at forty five thousand. Shall I keep a pair for you? It takes ten more seconds, and it feels like being welcomed into the shop."] },
    { type: "try", eyebrow: "Your task", title: "Three better replies", items: ["Take three real messages, names removed", "Ask AI for warm drafts with your facts", "Edit them to sound like you"],
      beats: ["Your task. Pause the video.", "Take three real customer messages, with names and numbers removed.", "Ask A I for warm replies, using your real facts.", "Edit each one so it sounds like you, and compare with what you sent before. Notice the difference a warm reply makes."] }
  ]
},
{
  id: "cs4-l1", n: 4, mod: "Lesson 4", title: "Angry customers", icon: "🔥", line: "Calm, solve, follow up",
  summary: "An angry customer is often a loyal customer who has been let down. Stay calm and follow five steps: listen fully without interrupting; acknowledge their feelings; apologise sincerely for the problem; solve it with a fair option or choice; and follow up later. Move public complaints to a private chat. AI can help you draft a calm reply or think of fair solutions; remove any defensive words and never promise what you cannot do. Some “customers” are scammers, for example claiming they sent money by mistake: always check your real balance or statement first.",
  points: ["Listen without interrupting", "Acknowledge feelings", "Apologise sincerely for the problem", "Solve: offer a fair option", "Follow up later", "Check “sent by mistake” claims against your real balance"],
  tryIt: { title: "A calm reply", steps: ["Think of a real complaint you received (names removed).", "Ask AI for a calm reply using the five steps and a fair solution you can offer.", "Edit it, remove anything defensive, and save it as a model."] },
  glossary: [["Complaint", "A customer telling you something went wrong", "“My order arrived late”"], ["Acknowledge", "Show you understand how someone feels", "“I understand, that is frustrating”"], ["Compensation", "Something offered to make up for a problem", "Free delivery next time"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Angry customers", sub: "Calm, solve, follow up",
      beats: ["Welcome to lesson four. Every business meets angry customers. It can feel personal and stressful. But here is a surprising truth: a complaint handled well can create a more loyal customer than one who never had a problem at all."] },
    { type: "list", eyebrow: "Five steps", title: "Calm, then solve", items: [["Listen", "Fully, without interrupting"], ["Acknowledge", "“I understand, that is frustrating”"], ["Apologise", "Sincerely, for the problem"], ["Solve", "Offer a fair option or a choice"], ["Follow up", "Check they are happy"]],
      beats: ["Follow five steps.", "Listen, fully, without interrupting. Let them say everything. Often, the anger drops when people feel heard.", "Acknowledge their feelings. I understand. Waiting three days for an order you needed is frustrating.", "Apologise sincerely, for the problem. I am sorry your order was late. Not, sorry if you feel that way, which sounds like blame.", "Solve it. Offer a fair option, or better, a choice. We can deliver it today at no charge, or give you a full refund. Which would you prefer?", "And follow up. Two days later, send a short message: is everything okay with your order? That message is often what turns an angry customer into a loyal one."] },
    { type: "compare", eyebrow: "Words matter", title: "Defensive, or calm", left: ["🛡️", "Defensive", "“That is not our fault. The rider was late. You should have read the policy.”"], right: ["🕊️", "Calm", "“I am sorry this happened. Let me fix it. Can I deliver today at no charge?”"],
      beats: ["Words matter a lot when someone is upset.", "Defensive words, like, that is not our fault, or, you should have read the policy, even when true, make the fire bigger.", "Calm words focus on fixing the problem. I am sorry this happened. Let me fix it. Can I deliver today at no charge? You can ask A I: here is a complaint. Draft a calm reply using listen, acknowledge, apologise, solve. The fair solution I can offer is free delivery today. Then remove any defensive words, and never let it promise what you cannot do. If a complaint is public, on Facebook for example, reply briefly and politely, and invite them to a private chat to solve it."] },
    { type: "big", eyebrow: "A warning", title: "“I sent you money by mistake. Please send it back.”", emoji: "🚨", lines: ["Check your real balance or statement first. Never use the number in the message."],
      beats: ["And a warning. Not every angry or urgent customer is real. A common trick goes like this: I sent you fifty thousand shillings by mistake. Please send it back now. They may even send a fake message that looks like a payment.", "Always check your real balance or mobile money statement first, using your own phone menu, not the message. If no money arrived, do not send anything. Stay polite, stay calm, and do not let pressure rush you."] },
    { type: "try", eyebrow: "Your task", title: "A calm reply", items: ["Think of a real complaint", "Ask AI for a five-step reply with your fair solution", "Edit it and save it as a model"],
      beats: ["Your task. Pause the video.", "Think of a real complaint you received, with names removed.", "Ask A I for a calm reply using the five steps, and a fair solution you can really offer.", "Edit it, remove anything defensive, and save it as a model for next time. Next time a customer is angry, you will be calm and ready."] }
  ]
},
{
  id: "cs5-l1", n: 5, mod: "Lesson 5", title: "Trust and privacy", icon: "🔒", line: "Customer data and honesty",
  summary: "Customers trust you with their names, phone numbers, addresses and payment details. Keep them private: do not paste them into AI chats, share them in groups, or use them for messages they did not agree to. Use AI with anonymous text such as “Customer A”. Be honest: no fake reviews, no hidden fees, accurate photos and descriptions, and clear prices. If you use an AI chatbot to reply to customers, tell them, keep it to simple questions, and always offer a person for complaints, refunds and anything sensitive.",
  points: ["Protect names, numbers, addresses, payments", "Use “Customer A” with AI", "Message customers only with their agreement", "No fake reviews or hidden fees", "Accurate photos and descriptions", "AI chatbots: disclose and offer a person"],
  tryIt: { title: "Your trust check", steps: ["List where you keep customer details and who can see them.", "Remove any customer details from AI chats or groups.", "Check one product photo and description for accuracy."] },
  glossary: [["Personal data", "Information that identifies a person", "Name and phone number"], ["Consent", "Agreement to something", "A customer agreeing to receive offers"], ["Disclose", "Tell openly", "“This reply was drafted with AI”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Trust and privacy", sub: "Customer data and honesty",
      beats: ["Welcome to lesson five. Every time a customer buys from you, they trust you with something: their money, their phone number, their address, sometimes their secrets. Today, we make sure that trust is protected."] },
    { type: "cards", eyebrow: "Protect", title: "What customers trust you with", cols: 4, cards: [["👤", "Names", "Who they are"], ["📞", "Phone numbers", "How to reach them"], ["🏠", "Addresses", "Where they live"], ["💳", "Payments", "Mobile money and bank details"]],
      beats: ["Customers trust you with personal data.", "Their names.", "Their phone numbers.", "Their addresses, for delivery.", "And their payment details. Keep all of these private. Do not paste them into A I chats. Do not share them in WhatsApp groups. And do not add customers to broadcast lists for offers unless they agreed. When you use A I, write Customer A instead of a name, and leave out numbers."] },
    { type: "list", eyebrow: "Honesty", title: "Never do these", items: [["Fake reviews", "Written by you or friends"], ["Hidden fees", "Surprise charges at the end"], ["Misleading photos", "Better than the real product"], ["Unclear prices", "“From 10,000” when most cost 40,000"]],
      beats: ["Honesty is the foundation of trust. Never do these four things.", "Fake reviews, written by you, your friends, or A I. Customers can often tell, and some platforms remove them or punish businesses that post them. Ask real happy customers for honest reviews instead.", "Hidden fees, surprise charges added at the end.", "Misleading photos, that make a product look better than it really is. A I edited images that change the product are misleading too.", "And unclear prices, like, from ten thousand, when most items cost forty thousand. Clear and honest beats clever, every time."] },
    { type: "compare", eyebrow: "AI chatbots", title: "Hidden, or open", left: ["🎭", "Hidden", "Pretends to be a person. Promises anything. No way to reach a human."], right: ["🤖", "Open", "Says it is an assistant. Answers simple questions. Hands over to a person."],
      beats: ["Some businesses now use A I chatbots to reply to customers automatically. If you do, be open about it.", "A hidden chatbot pretends to be a person, may promise anything, and leaves customers stuck with no way to reach a human. That damages trust quickly.", "An open chatbot says it is an assistant, answers simple questions like prices and opening hours, and hands over to a person for complaints, refunds, and anything sensitive. Check its answers regularly, because you are still responsible for what it says."] },
    { type: "try", eyebrow: "Your task", title: "Your trust check", items: ["List where customer details are kept", "Remove details from AI chats and groups", "Check one photo and description"],
      beats: ["Your task. Pause the video.", "List where you keep customer details, and who can see them.", "Remove any customer details from A I chats or groups where they do not belong.", "And check one product photo and description for accuracy. Trust takes years to build, and one moment to lose. Protect it."] }
  ]
},
{
  id: "cs6-l1", n: 6, mod: "Lesson 6", title: "Feedback that improves you", icon: "📈", line: "Improve every week",
  summary: "Feedback shows you how to get better. Collect it: keep a simple log of complaints, compliments and suggestions with dates, ask satisfied customers for a short review, and ask one question after a sale such as “How was your experience?”. Every week, review the log; paste the anonymous comments into AI and ask it to group them into themes and suggest one or two improvements to test. Make one small change, tell customers when you have acted on their feedback, and update your customer help sheet.",
  points: ["Log complaints, compliments and suggestions", "Ask one question after a sale", "Ask happy customers for honest reviews", "Weekly: AI groups comments into themes", "Make one small change a week", "Tell customers you listened; update your help sheet"],
  tryIt: { title: "Your customer help sheet", steps: ["Put together your top questions, answers and policies on one page.", "Start a feedback log and ask three customers one question.", "Ask AI to suggest one improvement from the feedback, and try it this week."] },
  glossary: [["Feedback", "What customers tell you about their experience", "“Delivery was fast!”"], ["Theme", "A pattern that appears many times", "Many complaints about waiting"], ["Review", "A customer's public comment and rating", "Five stars on Google"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Feedback that improves you", sub: "Improve every week",
      beats: ["Welcome to the final lesson. The best businesses are not perfect. They simply listen, and improve a little, every week. Today, you build that habit."] },
    { type: "cards", eyebrow: "Collect it", title: "Three easy ways", cols: 3, cards: [["📓", "A feedback log", "Complaints, compliments, ideas, with dates"], ["❓", "One question", "“How was your experience today?”"], ["⭐", "Honest reviews", "From happy customers"]],
      beats: ["Here are three easy ways to collect feedback.", "A feedback log. A page in your notebook or a simple sheet, with the date, and whether it was a complaint, a compliment, or a suggestion. Compliments matter too. They show what to keep doing.", "One question after a sale. How was your experience today? Is there anything we could do better? Most customers will tell you, if you ask kindly.", "And honest reviews. Ask happy customers to leave a short review on Google, Facebook or your WhatsApp status. Never pay for reviews, and never write fake ones."] },
    { type: "big", eyebrow: "Weekly review with AI", title: "“Here are this week's customer comments. Group them into themes, count them, and suggest two small improvements to test.”", lines: ["No names or numbers. You choose what to try."],
      beats: ["Once a week, review your log. Paste the comments into A I, with no names or phone numbers, and ask: here are this week's customer comments. Group them into themes, count them, and suggest two small improvements to test.", "You might discover that five people complained about waiting at lunchtime, or that many praised one staff member. You choose what to try. A I only helps you see the pattern."] },
    { type: "flow", eyebrow: "The habit", title: "Listen, change, tell", steps: [["👂", "LISTEN", "Collect and review weekly"], ["🔧", "CHANGE", "One small improvement"], ["📣", "TELL", "“You asked, we listened”"]],
      beats: ["Here is the habit that keeps customers for years.", "Listen. Collect feedback, and review it every week.", "Change one small thing. For example, an extra person at the counter at lunchtime, or a delivery update message when the rider leaves.", "And tell customers. You asked, we listened: from Monday, we send a message when your order leaves the shop. Customers love to know they were heard. Then update your customer help sheet with the new answers and policies."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass", "Then put your help sheet where your team can see it."],
      beats: ["You have learnt to find your customers' real questions, write clear answers and fair policies, reply warmly and fast, calm angry customers, protect trust, and improve every week. Take the last short quiz, then the final assessment, twenty questions with eighty percent to pass.", "Then put your customer help sheet where you and your team can see it every day. Happy customers come back, and bring friends."] },
    { type: "try", eyebrow: "Your task", title: "Your customer help sheet", items: ["Top questions, answers and policies on one page", "Start a feedback log, ask three customers", "Try one improvement this week"],
      beats: ["Your last task. Pause the video.", "Put your top questions, answers and policies together on one page. This is your customer help sheet.", "Start a feedback log, and ask three customers one question.", "Then ask A I to suggest one improvement from the feedback, and try it this week. Well done. Your customers are lucky to have you."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
