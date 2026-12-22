// Automate Your Daily Work with AI. Short course 49 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).
// Product facts checked 22 Dec 2026: Gmail filters and templates, Google Forms to Sheets, WhatsApp Business greeting/away/quick replies;
// Zapier's free plan has a small number of tasks each month and simple two-step automations. Limits change, so learners are told to check.

export const META = {
  slug: "automate-your-work", prefix: "au", cert: "AUTO", file: "automateCourse", transcriptsName: "AUTOMATE_TRANSCRIPTS",
  title: "Automate Your Daily Work with AI",
  short: "Automate Your Work",
  tagline: "Stop doing the same small task fifty times. Find what repeats, set up free automatic replies, forms and reminders, connect two apps, add an AI step, and test it safely. No coding. Free, with a certificate.",
  hours: "2 hours", level: "Builder",
  heroTitle: "Let the small jobs do themselves.",
  spokenToWritten: [["Chat G P T", "ChatGPT"]],
  outcomes: [
    "Find the tasks that are worth automating",
    "Describe any automation as: when this happens, do that",
    "Set up free helpers in Gmail, Google Forms, Calendar and WhatsApp Business",
    "Connect two apps with a simple automation tool",
    "Add an AI step that sorts, summarises or drafts, with a person approving",
    "Test, watch and switch off an automation safely"
  ],
  audience: ["Office workers and administrators", "Small business owners who answer the same questions daily", "School, clinic and NGO staff who collect information", "Freelancers who want more time"],
  faq: [
    { q: "Do I need to code?", a: "No. You choose from menus and write clear instructions." },
    { q: "Do I have to pay?", a: "No. The main tasks use free features in Gmail, Google Forms, Google Calendar and the WhatsApp Business app. Automation tools such as Zapier have free plans with limits, and these limits change." },
    { q: "Will automation take my job?", a: "It takes over small repeated steps. A person who understands the work, notices problems and cares about customers is still needed." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Find it and describe it", blurb: "Spot the tasks that repeat, and write them as simple rules.", lessons: [1, 2], quiz: [
    ["Which task is best to automate first?", ["Sending the same opening hours to customers every day", "Dismissing a worker", "Comforting a client", "Choosing a new business"], 0, "It repeats, it is simple, and a mistake does little harm."],
    ["A task takes 5 minutes and you do it 12 times a day. That is:", ["One hour a day", "12 minutes a day", "5 hours a day", "2 hours a day"], 0, "5 × 12 = 60 minutes."],
    ["What are the two parts of a simple automation?", ["When something happens, do something", "Buy and sell", "Start and sleep", "Yes and no"], 0, "A trigger and an action."],
    ["“When a parent fills in the form, add a row to the sheet.” What is the trigger?", ["The parent fills in the form", "The row", "The sheet", "The school"], 0, "The trigger starts it."],
    ["Which task should stay with a person?", ["Deciding who gets a loan", "Saving form answers in a sheet", "A weekly reminder", "Sorting newsletters"], 0, "Decisions about people need a person."],
    ["Before automating a messy process, you should:", ["Make the process simple and clear", "Automate it as it is", "Add more steps", "Hide it"], 0, "Automation makes a mess faster."]
  ] },
  { title: "Free helpers and connections", blurb: "Use what you already have, then connect two apps.", lessons: [3, 4], quiz: [
    ["What can a Gmail filter do?", ["Label or sort messages as they arrive", "Pay invoices", "Call your boss", "Write a book"], 0, "It works quietly every day."],
    ["Where do Google Forms answers go when you link them?", ["Into a Google Sheet", "To the bank", "Into WhatsApp automatically", "Nowhere"], 0, "Each answer becomes a row."],
    ["What is an away message in WhatsApp Business?", ["An automatic reply when you are closed", "A holiday photo", "A goodbye to staff", "A payment request"], 0, "It tells customers when you will answer."],
    ["What does a tool such as Zapier do?", ["Connects apps so one event starts an action in another", "Prints money", "Repairs phones", "Replaces the internet"], 0, "For example a new form answer sends an email."],
    ["Before connecting an app to your account, you should check:", ["What it will be able to see and do", "Its colour", "Its age only", "Nothing"], 0, "Give only the access it needs."],
    ["Why start with invented test data?", ["A mistake then harms nobody", "It is faster to type", "Apps prefer it", "It is required by banks"], 0, "Test before real customers are involved."]
  ] },
  { title: "Add AI, test and watch", blurb: "Let AI sort and draft, keep a person in charge, and know how to stop it.", lessons: [5, 6], quiz: [
    ["Which AI step is a safe beginning?", ["Drafting a reply that a person approves", "Sending refunds alone", "Dismissing staff", "Changing prices alone"], 0, "AI drafts, a person sends."],
    ["What should an AI step do when it is not sure?", ["Pass the message to a person", "Guess", "Delete the message", "Reply twice"], 0, "Write this rule into the instruction."],
    ["What makes an AI instruction reliable?", ["Clear categories, examples and a rule for unclear cases", "One vague word", "Capital letters", "Threats"], 0, "Tell it exactly what to choose from."],
    ["How many test cases should you try before going live?", ["Several, including strange ones", "None", "One easy one", "Only after a complaint"], 0, "Test wrong, empty and rude messages too."],
    ["What must you know before switching an automation on?", ["How to switch it off", "The name of its inventor", "The colour code", "The weather"], 0, "You must be able to stop it quickly."],
    ["An automation sent 60 customers the same message twice. First:", ["Pause it, then tell people and find the cause", "Send it again", "Delete your account", "Blame the customers"], 0, "Stop the harm, then repair."]
  ] }
];

export const LESSONS = [
{
  id: "au0-l1", n: 0, mod: "Welcome", title: "Welcome to Automate Your Work", icon: "👋", line: "Small jobs, done quietly",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Automate Your Work", sub: "Let the small jobs do themselves", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am happy that you are here.", "This is Automate Your Daily Work with A I, a free course from Welile School of A I. How many times did you type the same answer today? How many times did you copy a name from one place to another? In about two hours, you will learn how to let the small jobs do themselves, without any coding."] },
    { type: "big", eyebrow: "Why this course", title: "Automation is not about working less. It is about spending your time on people.", emoji: "🤲🏾", lines: ["The machine copies. You care."],
      beats: ["Some people think that automation is about working less, or about replacing people. For us, it is about something else.", "It is about spending your time on people. The machine copies, reminds and sorts. You listen, decide and care."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [["Find it", "Which tasks repeat?"], ["Describe it", "When this, do that"], ["Free helpers", "In apps you already have"], ["Connect two apps", "Without code"], ["Add an AI step", "Sort, summarise, draft"], ["Test and watch", "And know the off switch"]],
      beats: ["Here is our journey.", "First, find it. Which tasks repeat?", "Then, describe it. When this happens, do that.", "Then, free helpers, in apps that you already have.", "Then, connect two apps, without code.", "Then, add an A I step, to sort, summarise or draft.", "And finally, test it, watch it, and know where the off switch is."] },
    { type: "big", eyebrow: "Our one rule", title: "Never automate anything <span class=\"violet\">you cannot stop.</span>", lines: ["Know the off switch before you turn it on."],
      beats: ["Before we begin, our one rule. Never automate anything that you cannot stop.", "An automation does not get tired, and it does not notice that something is wrong. It can send one good message, or five hundred bad ones. So we always know the off switch, before we turn it on. Let us begin."] }
  ]
},
{
  id: "au1-l1", n: 1, mod: "Lesson 1", title: "Find what repeats", icon: "🔁", line: "One week, one list",
  summary: "For a few days, write down every small task you do more than once: what, how often, how long. Multiply to see the real cost: 5 minutes, 12 times a day, is an hour. A good first task repeats often, follows clear steps, uses information already on a phone or computer, and does little harm if it goes wrong. Keep with a person anything about money leaving, health, dismissals, complaints, or decisions about people. Clean up the process before you automate it; a messy process only becomes a faster mess. Ask AI to look at your list and suggest what to start with, without private details.",
  points: ["Write down tasks that repeat", "Time × how often = real cost", "First choice: often, clear, digital, low risk", "People decide on money, health and people", "Simplify before you automate", "Start with one task only"],
  tryIt: { title: "Your repeat list", steps: ["List ten small tasks from this week, with minutes and how often.", "Calculate the time per week for each, and mark the risk: low, medium or high.", "Choose one task that repeats often and has low risk."] },
  glossary: [["Automate", "Let a machine do a task by itself", "A reminder that sends itself"], ["Process", "The steps of a task, in order", "Receive order, write it down, reply"], ["Risk", "The harm if something goes wrong", "Low: a late reminder. High: a wrong payment"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Find what repeats", sub: "One week, one list",
      beats: ["Welcome to lesson one. Small tasks are like mosquitoes. Each one is tiny. But together, they take your whole evening. Let us count them."] },
    { type: "list", eyebrow: "An example day", title: "Ruth runs a small guest house in Fort Portal", items: [["Answers “How much is a room?”", "12 times × 5 minutes = 1 hour"], ["Copies bookings into a book", "6 times × 5 minutes = 30 minutes"], ["Reminds guests about check-out", "4 times × 5 minutes = 20 minutes"], ["Every day", "1 hour and 50 minutes"]],
      beats: ["Let us imagine Ruth. She runs a small guest house in Fort Portal.", "She answers the question, how much is a room, about twelve times a day. Five minutes each. That is one hour.", "She copies bookings from messages into a book. Six times, five minutes. Half an hour.", "She reminds guests about checking out. Four times, five minutes. Twenty minutes.", "Together, almost two hours, every day. Nobody ever told her that this was a job. It just happened."] },
    { type: "cards", eyebrow: "A good first task", title: "Look for these four signs", cols: 4, cards: [["🔁", "Often", "Every day or week"], ["🪜", "Clear", "The same steps"], ["📱", "Digital", "Already on a screen"], ["🪶", "Low risk", "A mistake is small"]],
      beats: ["Which task should you begin with? Look for four signs.", "It happens often, every day, or every week.", "It is clear. The steps are always the same.", "It is digital. The information is already on a screen.", "And it has low risk. If it goes wrong, the harm is small. Ruth's price question has all four signs."] },
    { type: "list", eyebrow: "Keep with a person", title: "Do not automate these", items: [["Money going out", "Payments and refunds"], ["Health and safety", "Advice and emergencies"], ["Decisions about people", "Hiring, loans, school places"], ["Hard feelings", "Complaints, grief, bad news"]],
      beats: ["Some things stay with a person.", "Money going out. Payments and refunds.", "Health and safety. Advice, and emergencies.", "Decisions about people. Hiring, loans, and school places.", "And hard feelings. Complaints, grief, and bad news. An automatic answer to a grieving customer is worse than no answer."] },
    { type: "big", eyebrow: "Tidy first", title: "If you automate a mess, you get a faster mess.", emoji: "🌀", lines: ["Remove useless steps before you begin."],
      beats: ["One more thing. If you automate a mess, you get a faster mess.", "So first ask, do we need this step at all? Perhaps two people write the same list. Perhaps nobody reads that report. The best automation is sometimes to stop doing something."] },
    { type: "try", eyebrow: "Your task", title: "Your repeat list", items: ["List ten small tasks, minutes and how often", "Calculate the time and mark the risk", "Choose one: often, and low risk"],
      beats: ["Your task. Pause the video.", "List ten small tasks from this week, with the minutes, and how often.", "Calculate the time for each week, and mark the risk. Low, medium or high.", "Then choose one task, that happens often, and has a low risk. Only one."] }
  ]
},
{
  id: "au2-l1", n: 2, mod: "Lesson 2", title: "When this happens, do that", icon: "⚙️", line: "Trigger and action",
  summary: "Every automation is one sentence: when this happens, do that. The first part is the trigger, the second is the action. Sometimes there is a condition in between: only if. Write the sentence in plain words before you touch a tool, then add the details: which information is needed, what happens if something is missing, who is told, and how you stop it. Ask AI to find what could go wrong with your plan. If you cannot explain it in one sentence, split it into two automations.",
  points: ["Trigger: what starts it", "Action: what it does", "Condition: only if…", "Write it in plain words first", "Plan for missing or wrong information", "Ask AI what could go wrong"],
  tryIt: { title: "One sentence, five questions", steps: ["Write your chosen task as “When…, only if…, do…”.", "Answer: which information, what if it is missing, who is told, how will I know it works, how do I stop it?", "Ask AI for five things that could go wrong, and improve your sentence."] },
  glossary: [["Trigger", "The event that starts an automation", "A new form answer"], ["Action", "What happens next", "Send an email"], ["Condition", "A rule that must be true", "Only on working days"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "When this happens, do that", sub: "Trigger and action",
      beats: ["Welcome to lesson two. Behind every simple automation, there is one small sentence. When this happens, do that. Learn this sentence, and no tool will frighten you."] },
    { type: "flow", eyebrow: "Three parts", title: "The whole idea", steps: [["⚡", "WHEN", "The trigger"], ["🚦", "ONLY IF", "The condition"], ["🎬", "DO", "The action"]],
      beats: ["It has three parts.", "When. This is the trigger. Something happens. A message arrives, a form is filled in, or it is Monday at eight.", "Only if. This is the condition. You do not always need one.", "And do. This is the action. Send, save, remind, or sort."] },
    { type: "list", eyebrow: "Examples", title: "You already know some", items: [["Alarm clock", "When it is 6, ring"], ["Guest house", "When a message comes, only if closed, reply"], ["School", "When a form arrives, add a row"], ["Savings group", "When it is the 25th, remind members"]],
      beats: ["You already know some automations.", "An alarm clock. When it is six, ring.", "Ruth's guest house. When a message comes, only if we are closed, reply with the opening hours.", "A school. When a parent fills in the form, add a row to the list.", "And a savings group. When it is the twenty fifth, remind the members. All of them are the same sentence."] },
    { type: "list", eyebrow: "Before you build", title: "Five questions", items: [["Which information does it need?", "Name, date, number"], ["What if something is missing?", "Do not guess"], ["Who should be told?", "You, or a colleague"], ["How will I know it works?", "Or that it stopped"], ["How do I stop it?", "The off switch"]],
      beats: ["Before you build, answer five questions.", "Which information does it need? A name, a date, a number.", "What if something is missing? It should not guess.", "Who should be told? You, or a colleague?", "How will I know that it works, or that it has stopped?", "And how do I stop it? Write down where the off switch is."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“Here is my automation in one sentence. Give me five things that could go wrong in a small guest house in Uganda, and a simple fix for each.”", lines: ["Power cuts, wrong numbers, double bookings…"],
      beats: ["Now let A I look for problems. Here is my automation, in one sentence. Give me five things that could go wrong, in a small guest house in Uganda, and a simple fix for each.", "It may think of power cuts, wrong numbers, and double bookings. You will add what only you know. It is much cheaper to find these problems on paper."] },
    { type: "try", eyebrow: "Your task", title: "One sentence, five questions", items: ["Write: when, only if, do", "Answer the five questions", "Ask AI what could go wrong"],
      beats: ["Your task. Pause the video.", "Write your chosen task as one sentence. When, only if, do.", "Answer the five questions.", "Then ask A I what could go wrong, and improve your sentence. If it becomes very long, split it into two."] }
  ]
},
{
  id: "au3-l1", n: 3, mod: "Lesson 3", title: "Free helpers you already have", icon: "🧰", line: "Gmail, Forms, Calendar, WhatsApp",
  summary: "Before you try a new tool, use the automation inside apps you already have. Gmail: filters put a label on messages, and templates save common replies. Google Forms: answers can go straight into a Google Sheet, so nobody copies them. Google Calendar: repeating events with reminders. WhatsApp Business app: a greeting message, an away message, and quick replies for common questions. Write each message once, well, and let AI help with the wording. Say honestly that it is an automatic message and when a person will answer. Do not send messages to people who did not contact you or agree.",
  points: ["Gmail filters and templates", "Forms → Sheets: no more copying", "Calendar: repeating reminders", "WhatsApp Business: greeting, away, quick replies", "Say that it is automatic, and when you will answer", "Only message people who agreed"],
  tryIt: { title: "Switch on two helpers", steps: ["Set up a WhatsApp Business away message or a Gmail filter.", "Make a short Google Form linked to a Sheet, and fill it in twice with invented answers.", "Ask a friend to test them, and correct what is unclear."] },
  glossary: [["Filter", "A rule that sorts messages", "All messages from the bank get a label"], ["Quick reply", "A saved answer you can send with a short word", "/price"], ["Away message", "An automatic answer when you are closed", "“We open at 8 am”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Free helpers you already have", sub: "Gmail, Forms, Calendar, WhatsApp",
      beats: ["Welcome to lesson three. Before we look at anything new, open the drawers that you already have. There are four good helpers inside, and they are free."] },
    { type: "list", eyebrow: "WhatsApp Business", title: "Three small messages", items: [["Greeting", "For a first message from a customer"], ["Away message", "When you are closed"], ["Quick replies", "Type /price and your answer appears"]],
      beats: ["The first helper is the WhatsApp Business app. It is free. Look for the business tools in the app.", "A greeting, for the first message from a customer.", "An away message, for when you are closed. We open at eight in the morning, and we will answer you then.", "And quick replies. You type a slash and a short word, like price, and your saved answer appears. You check it, and send. For Ruth, that turns five minutes into a few seconds."] },
    { type: "list", eyebrow: "Google Forms and Sheets", title: "Stop copying by hand", items: [["Make a form", "Name, date, number of guests"], ["Link it to a Sheet", "In the Responses part"], ["Share the link", "On WhatsApp or your page"], ["Every answer", "Becomes a new row, with the time"]],
      beats: ["The second helper is Google Forms, together with Google Sheets.", "Make a form, with only the questions that you need.", "Link it to a sheet, in the part called responses.", "Share the link, on WhatsApp, or on your page.", "And every answer becomes a new row, with the time. Nobody copies, and nobody misreads a date. Remember that these rows are people's private details, so share the sheet only with those who need it."] },
    { type: "list", eyebrow: "Gmail and Calendar", title: "Sort and remind", items: [["Gmail filter", "Label every message from one sender"], ["Gmail template", "Save a reply you write often"], ["Repeating event", "The 25th of each month, 9 am"]],
      beats: ["The third helper is Gmail.", "A filter can put a label on every message from one sender, or with one word, as it arrives. Your invoices are then easy to find.", "A template saves a reply that you write often.", "And the fourth helper is the calendar. A repeating event reminds you on the twenty fifth of each month, at nine, for as long as you like. It never says, I forgot."] },
    { type: "compare", eyebrow: "Be honest", title: "A good automatic message", left: ["🤖", "Cold", "“Your message is important to us.”"], right: ["🙂", "Honest", "“This is an automatic reply. We open at 8 am and Ruth will answer you then. Urgent? Call 07…”"],
      beats: ["Write automatic messages with honesty.", "Cold. Your message is important to us. It says nothing.", "Honest. This is an automatic reply. We open at eight, and Ruth will answer you then. If it is urgent, call this number. A machine is fine, if it tells the truth, and a person comes after it."] },
    { type: "try", eyebrow: "Your task", title: "Switch on two helpers", items: ["Set an away message or a Gmail filter", "Link a form to a sheet and test it twice", "Ask a friend to try them"],
      beats: ["Your task. Pause the video.", "Set up an away message in WhatsApp Business, or a filter in Gmail.", "Make a short form, link it to a sheet, and fill it in twice, with invented answers.", "Then ask a friend to try them, and correct what is unclear."] }
  ]
},
{
  id: "au4-l1", n: 4, mod: "Lesson 4", title: "Connect two apps", icon: "🔗", line: "No code, one connection",
  summary: "Automation tools such as Zapier and Make connect apps: a new answer in a form can send an email or make a calendar event. They have free plans with limits, for example a small number of runs each month and simple two-step automations, and they may check for new items only every few minutes. Read the current limits before you rely on one. Build in this order: choose the trigger app and event, connect the account, test with invented data, choose the action, match the fields, test again, then switch it on. Give only the access that is needed, use a work account, and disconnect tools you no longer use. For customer, patient or pupil data, get permission from your organisation first.",
  points: ["Tools such as Zapier and Make connect apps", "Free plans have limits: read them", "Trigger → connect → test → action → fields → test", "Use invented data first", "Give as little access as possible", "Disconnect what you do not use"],
  tryIt: { title: "One small connection", steps: ["Write the sentence: “When a new answer comes into my form, send me an email.”", "Build it in a free automation tool with invented data, or use the email notice inside Google Forms.", "Test it three times, then open the settings and find the off switch."] },
  glossary: [["Field", "One box of information", "Name, date, phone"], ["Run", "One time that an automation works", "One form answer, one run"], ["Access", "What an app is allowed to see and do", "Read one sheet, not all your files"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Connect two apps", sub: "No code, one connection",
      beats: ["Welcome to lesson four. Sometimes the trigger is in one app, and the action is in another. Then we need a bridge between them."] },
    { type: "big", eyebrow: "The bridge", title: "Zapier and Make are bridges. One app rings, the other answers.", emoji: "🌉", lines: ["You choose from menus. No code."],
      beats: ["Tools such as Zapier, and Make, are bridges. One app rings, and the other one answers.", "A new answer in your form can send you an email, or create an event in your calendar. You choose everything from menus. If you can fill in a form, you can build this."] },
    { type: "list", eyebrow: "Step by step", title: "Build it in this order", items: [["Choose the trigger", "Google Forms: new answer"], ["Connect the account", "Read what it asks for"], ["Test with invented data", "Not a real customer"], ["Choose the action", "Gmail: send an email"], ["Match the fields", "Name goes to name"], ["Test again, then switch on", "And note the off switch"]],
      beats: ["Build it in this order.", "Choose the trigger. For example, Google Forms, new answer.", "Connect your account, and read what the tool asks for.", "Test with invented data, never with a real customer.", "Choose the action. For example, Gmail, send an email to me.", "Match the fields. Name goes to name, and date goes to date.", "Then test again, switch it on, and note where the off switch is."] },
    { type: "list", eyebrow: "Free plans", title: "Read the limits first", items: [["Runs each month", "A small number is free"], ["Steps", "Often only one trigger, one action"], ["Speed", "It may check every few minutes"], ["When the limit is reached", "It can stop, sometimes quietly"]],
      beats: ["Free plans are real, but they have limits. Read the current ones on the official website.", "The number of runs each month. Only a small number is free.", "The number of steps. Often, only one trigger, and one action.", "The speed. It may look for new answers only every few minutes. So do not use it for emergencies.", "And when the limit is reached, it can stop, sometimes quietly. That is why we watch it."] },
    { type: "compare", eyebrow: "Access", title: "Give a key to one room", left: ["🏠", "Too much", "Access to all your email and files."], right: ["🚪", "Enough", "Access to one form and one sheet."],
      beats: ["When you connect an app, you give it a key. Try to give it a key to one room, and not to the whole house.", "Too much is access to all your email, and all your files.", "Enough is access to one form, and one sheet. Sometimes a tool asks for more than it needs. Then ask yourself if you really need this tool. For information about customers, patients or pupils, get permission from your organisation first. And once a year, disconnect what you no longer use."] },
    { type: "try", eyebrow: "Your task", title: "One small connection", items: ["Write: when a new answer comes, email me", "Build it with invented data", "Test it three times and find the off switch"],
      beats: ["Your task. Pause the video.", "Write the sentence. When a new answer comes into my form, send me an email.", "Build it, in a free automation tool, with invented data. Or use the email notice inside Google Forms. That counts too.", "Then test it three times, and find the off switch."] }
  ]
},
{
  id: "au5-l1", n: 5, mod: "Lesson 5", title: "Add an AI step", icon: "✨", line: "Sort, summarise, draft",
  summary: "A normal automation follows exact rules; an AI step can read ordinary language. Use it for three jobs: sort a message into categories, summarise long text, or draft a reply. Give a clear instruction with a fixed list of categories, two or three examples, and a rule for unclear cases: “If you are not sure, write CHECK”. Keep a person in the middle: AI drafts, a person approves and sends. You can begin by hand: paste messages without private details into an AI tool, using a saved instruction. Never let AI promise prices, refunds, medical or legal answers, and do not send personal data to a tool without permission.",
  points: ["Rules follow; AI reads language", "Three jobs: sort, summarise, draft", "Fixed categories and examples", "“If not sure, write CHECK”", "AI drafts, a person sends", "No private data without permission"],
  tryIt: { title: "A sorting assistant", steps: ["Write ten invented customer messages, including a rude one and an unclear one.", "Write an instruction with four categories, two examples and the CHECK rule.", "Test it, count how many it sorted correctly, and improve the instruction."] },
  glossary: [["Category", "A group for similar things", "Price, booking, complaint, other"], ["Saved instruction", "A prompt you keep and use again", "Stored in your notes"], ["Human in the loop", "A person checks before something happens", "You press send"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Add an AI step", sub: "Sort, summarise, draft",
      beats: ["Welcome to lesson five. The automations we have built so far can follow rules, but they cannot read. Today, we add a step that can."] },
    { type: "compare", eyebrow: "Two kinds of helper", title: "Rules, or reading", left: ["📏", "A rule", "If the subject has “invoice”, add a label."], right: ["📖", "An AI step", "“They want their money back” is a complaint."],
      beats: ["There are two kinds of helper.", "A rule looks for exact words. If the subject has the word invoice, add a label. It is simple, and very reliable.", "An A I step can read ordinary language. A customer writes, the room was cold, and I want my money back. There is no word complaint in it, but A I can still recognise one. So use a rule when a rule is enough, and A I when you need reading."] },
    { type: "cards", eyebrow: "Three good jobs", title: "What an AI step does well", cols: 3, cards: [["🗂️", "Sort", "Price, booking, complaint"], ["📝", "Summarise", "20 answers in 5 lines"], ["✉️", "Draft", "A reply for you to check"]],
      beats: ["An A I step does three jobs well.", "Sort. Is this message about a price, a booking, or a complaint?", "Summarise. Twenty answers from guests, in five lines.", "And draft. A reply, that waits for you to check it."] },
    { type: "big", eyebrow: "A clear instruction", title: "“Put this message in ONE group: PRICE, BOOKING, COMPLAINT, OTHER. If you are not sure, write CHECK. Answer with one word only.”", lines: ["Add two or three examples."],
      beats: ["A machine needs a clear instruction. Put this message in one group. Price, booking, complaint, or other. If you are not sure, write check. Answer with one word only.", "Look at the parts. A fixed list, so it does not invent new groups. A rule for unclear cases, so it does not guess. And a short answer, that the next step can use. Add two or three examples, and it usually becomes better."] },
    { type: "flow", eyebrow: "Keep a person in the middle", title: "AI drafts, you send", steps: [["📩", "MESSAGE", "A customer writes"], ["✨", "DRAFT", "AI prepares a reply"], ["🙋🏾", "YOU", "Check, change, send"]],
      beats: ["And keep a person in the middle.", "A customer writes.", "A I prepares a draft.", "And you check it, change it, and send it. It takes a few seconds. But it saves you from the day when A I promises a free room, that you do not have. Never let it promise prices, refunds, or anything about health or law on its own."] },
    { type: "list", eyebrow: "Begin by hand", title: "No tool? Start like this", items: [["Save your instruction", "In your notes"], ["Paste the messages", "Without names or numbers"], ["Read the result", "Correct and use it"]],
      beats: ["You do not need a special tool to begin.", "Save your instruction in your notes.", "Once a day, paste the new messages into your A I assistant, without names or phone numbers.", "Read the result, correct it, and use it. When it has worked well for two weeks, you will know if a real connection is worth it. Remember, customers' private details need permission, and an approved tool."] },
    { type: "try", eyebrow: "Your task", title: "A sorting assistant", items: ["Invent ten messages, one rude, one unclear", "Write four groups, two examples, CHECK", "Count the correct ones, then improve"],
      beats: ["Your task. Pause the video.", "Invent ten customer messages. Make one of them rude, and one unclear.", "Write an instruction, with four groups, two examples, and the check rule.", "Then test it, count how many are correct, and improve your instruction."] }
  ]
},
{
  id: "au6-l1", n: 6, mod: "Lesson 6", title: "Test it, watch it, stop it", icon: "🛟", line: "Trust, but look",
  summary: "Test before real people see it: a normal case, an empty one, a wrong one, a strange one, and the same one twice. Start small, with yourself or one friend, then five customers, then everyone. Watch it: look at it every day in the first week, then weekly, and count how many times it ran and how many mistakes it made. Keep a one-page card for each automation: what it does, which accounts it uses, who owns it, how to stop it, and what to do by hand if it fails. If something goes wrong: pause, tell the people affected, repair, test, restart. Review every few months and delete what no longer helps.",
  points: ["Test: normal, empty, wrong, strange, twice", "Start small, then grow", "Watch daily at first, then weekly", "One-page card for each automation", "Problem: pause, tell, repair, test, restart", "Know how to do it by hand"],
  tryIt: { title: "Your automation card", steps: ["Test your automation with five cases: normal, empty, wrong, strange and twice.", "Write a one-page card: what, accounts, owner, off switch, how to do it by hand.", "Measure for one week how many minutes you saved, and decide: keep, change or stop."] },
  glossary: [["Test case", "One example you use to check", "A form with no phone number"], ["Pause", "Stop it for now without deleting", "The on/off button"], ["Owner", "The person responsible for it", "“Ruth, reception”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Test it, watch it, stop it", sub: "Trust, but look",
      beats: ["Welcome to the final lesson. You would not give a new worker the keys on the first morning, and then travel for a month. Treat an automation in the same way."] },
    { type: "list", eyebrow: "Five tests", title: "Try to break it", items: [["Normal", "A usual message"], ["Empty", "A name is missing"], ["Wrong", "A date in the past"], ["Strange", "Another language, or a joke"], ["Twice", "The same one again"]],
      beats: ["Before real people see it, try to break it. Five tests.", "Normal. A usual message.", "Empty. The name is missing.", "Wrong. A date in the past.", "Strange. Another language, or a joke.", "And twice. The same person sends the form again. Does Ruth now have two bookings? Better to find out today, than on Christmas Eve."] },
    { type: "flow", eyebrow: "Start small", title: "Open the door slowly", steps: [["🧍🏾", "YOU", "Test on yourself"], ["🖐🏾", "FIVE", "A few kind customers"], ["👥", "ALL", "When it is calm"]],
      beats: ["Then open the door slowly.", "First, only you. All messages go to your own phone.", "Then five kind customers, who will tell you if something is odd.", "And then everyone, when it has been calm for a week."] },
    { type: "list", eyebrow: "One page for each", title: "The automation card", items: [["What it does", "In one sentence"], ["Which accounts", "Form, sheet, email"], ["Who owns it", "One name"], ["How to stop it", "Where the switch is"], ["How to do it by hand", "When power or internet fails"]],
      beats: ["Write one page for each automation. You will thank yourself later.", "What it does, in one sentence.", "Which accounts it uses.", "Who owns it. One name.", "How to stop it, and where the switch is.", "And how to do it by hand, when the power or the internet fails. One day it will fail, and guests will still arrive."] },
    { type: "flow", eyebrow: "When it goes wrong", title: "Stay calm, and follow the order", steps: [["⏸️", "PAUSE", "Stop it first"], ["📣", "TELL", "People affected"], ["🔧", "REPAIR", "Find the cause"], ["✅", "TEST", "Then restart"]],
      beats: ["One day, something will go wrong. Stay calm, and follow the order.", "Pause. Stop it first, and think later.", "Tell the people who were affected. Sorry, you received that message twice. Please ignore the second one.", "Repair. Find the cause.", "And test, before you restart. People forgive a mistake that is explained quickly."] },
    { type: "big", eyebrow: "Was it worth it?", title: "Count the minutes you saved. Then decide: keep it, change it, or stop it.", emoji: "⏱️", lines: ["And give some of those minutes to someone you love."],
      beats: ["After a week, count. How many minutes did you save, and how many problems did it cause? Then decide. Keep it, change it, or stop it. Stopping is not a failure.", "And here is my favourite part. Give some of those minutes to someone you love. That was the reason, remember?"] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass"],
      beats: ["You can now find a task, describe it, use free helpers, connect two apps, add a careful A I step, and keep everything under control.", "Take the last short quiz, then the final assessment, twenty questions, with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "Your automation card", items: ["Run the five tests", "Write the one-page card", "Measure one week, then keep, change or stop"],
      beats: ["Your last task. Pause the video.", "Run the five tests on your automation. Normal, empty, wrong, strange, and twice.", "Write the one page card.", "Then measure for one week, and decide. Keep, change or stop. Well done. The small jobs can now look after themselves."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
