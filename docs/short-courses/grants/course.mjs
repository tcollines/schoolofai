// Write Grants and Project Proposals with AI. Short course 41 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).
// NGO facts checked 22 Dec 2026: registration with and permit from the National Bureau for NGOs, district approval and a memorandum with local
// government; rules on NGO funding were under discussion in 2026, so learners are told to check. No statistics or fees are quoted.

export const META = {
  slug: "grants-and-proposals", prefix: "gr", cert: "GRNT", file: "grantsCourse", transcriptsName: "GRANTS_TRANSCRIPTS",
  title: "Write Grants and Project Proposals with AI",
  short: "Grants and Proposals",
  tagline: "Turn a real community need into a clear proposal. Read a call for proposals, describe the problem with evidence, plan activities and results, build a budget in shillings, and check everything before the deadline. Free, with a certificate.",
  hours: "2 hours", level: "Builder",
  heroTitle: "A real need, a clear plan, an honest budget.",
  spokenToWritten: [["Chat G P T", "ChatGPT"], ["N G O", "NGO"], ["N G Os", "NGOs"], ["P D F", "PDF"]],
  outcomes: [
    "Read a call and decide whether to apply",
    "Describe a problem with local evidence, not invented numbers",
    "Write a goal, activities and results that connect",
    "Build a budget where every line has a reason",
    "Use AI to draft and improve without losing your own voice",
    "Check a proposal against the donor's own list before the deadline"
  ],
  audience: ["Leaders of community groups and NGOs", "Church, mosque and school project teams", "Youth, women's and farmers' groups", "People who write proposals for others"],
  faq: [
    { q: "Will this course get me funding?", a: "Nobody can promise that. Donors refuse many good proposals. The course helps you write a clear, honest and complete one, which gives you a fair chance." },
    { q: "Does our group need to be registered?", a: "Most donors ask for registration. In Uganda, NGOs register with the National Bureau for NGOs and need a permit; community groups can ask the district community development office. Rules change, so check with the office." },
    { q: "May I use AI to write a proposal?", a: "Many donors accept help with drafting, some set rules, and a few ask you to say so. Read the call. The facts, the plan and the promises must be your own." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "The call and the problem", blurb: "Decide whether to apply, then describe a real need with real evidence.", lessons: [1, 2], quiz: [
    ["What should you read first in a call for proposals?", ["Who can apply, the deadline and what is funded", "The logo", "The last page only", "The names of last year's winners"], 0, "If you do not qualify, save your time."],
    ["The call funds water projects in Karamoja. Your project is a football league in Masaka. You should:", ["Look for a better match", "Apply anyway", "Change the word football to water", "Ask AI to hide the difference"], 0, "Fit comes before writing."],
    ["Someone offers a guaranteed grant if you pay a “release fee”. This is:", ["Very likely a scam", "Normal", "A discount", "A government rule"], 0, "Be very careful with anyone who asks for money to give you money."],
    ["Which is the best evidence of a problem?", ["The school register shows 38 of 120 pupils missed class on market days last term", "Everybody knows it is bad", "AI said it is 80%", "It is a global crisis"], 0, "It is local, specific and can be checked."],
    ["AI adds a statistic about your district with no source. You should:", ["Remove it unless you find the original source", "Keep it, it looks good", "Round it up", "Say the community said it"], 0, "Invented numbers can end your chance."],
    ["Who should be asked about the problem?", ["The people who live with it", "Only the project leader", "Only the donor", "Nobody"], 0, "Their words make the plan real."]
  ] },
  { title: "The plan and the money", blurb: "Connect the goal, activities and results, then cost every activity.", lessons: [3, 4], quiz: [
    ["Which is an activity?", ["Train 40 farmers in seed storage", "Better lives", "Less hunger", "A bright future"], 0, "It is something you do."],
    ["Which is a result you can measure?", ["30 of 40 trained farmers use sealed storage after six months", "People will be happy", "We will work hard", "The project will be great"], 0, "It has a number and a time."],
    ["What should every activity connect to?", ["The problem and the goal", "The donor's logo", "A holiday", "Nothing"], 0, "If it does not help the goal, remove it."],
    ["What should every budget line show?", ["Quantity, unit cost, total and why it is needed", "Only the total", "A joke", "The seller's age"], 0, "Reviewers check the reason and the sum."],
    ["Two trainers, five days, UGX 80,000 a day. The total is:", ["UGX 800,000", "UGX 400,000", "UGX 80,000", "UGX 8,000,000"], 0, "2 × 5 × 80,000 = 800,000."],
    ["The call says it does not pay for vehicles. You need transport. You should:", ["Follow the rule, for example budget for hire or fares if allowed", "Hide a car under “stationery”", "Ask for two cars", "Ignore it"], 0, "Hiding a cost is dishonest and ends trust."]
  ] },
  { title: "Write, check and submit", blurb: "Draft with AI in your own voice, then check it like a reviewer.", lessons: [5, 6], quiz: [
    ["What should you give AI when asking for a draft section?", ["Your own facts, the word limit and the donor's question", "Only the word “proposal”", "The donor's bank details", "Nothing"], 0, "Your facts make it true and yours."],
    ["What should you leave out of a public AI tool?", ["Names and health details of the people you serve", "The word limit", "The donor's question", "Your activity titles"], 0, "Protect the people in your community."],
    ["When is the summary best written?", ["Last, when the plan is clear", "Before reading the call", "After submitting", "Never"], 0, "Then it matches the proposal."],
    ["How can AI act as a reviewer?", ["Paste the donor's criteria and ask what is weak or missing", "Ask it to approve the money", "Ask it to guess the winner", "Ask it to call the donor"], 0, "Then you decide what to fix."],
    ["When should you plan to submit?", ["At least two days before the deadline", "One minute before", "A day after", "When the power returns"], 0, "Internet and power can fail."],
    ["You are not selected. A wise next step is to:", ["Thank them, ask for feedback and improve", "Insult them", "Give up for ever", "Send the same text to 100 donors"], 0, "Good proposals are often improved ones."]
  ] }
];

export const LESSONS = [
{
  id: "gr0-l1", n: 0, mod: "Welcome", title: "Welcome to Grants and Proposals", icon: "👋", line: "From need to plan",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Grants and Proposals", sub: "Turn a real need into a clear plan", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. It is good to have you with us.", "This is Write Grants and Project Proposals with A I, a free course from Welile School of A I. Perhaps your group has a good idea. Clean water for a school. Training for young mothers. A store for farmers. In about two hours, you will learn how to put that idea on paper, so that a donor can understand it, and trust it."] },
    { type: "big", eyebrow: "Why this course", title: "Many good projects are refused because the paper was not clear.", emoji: "📄", lines: ["You know your community. We help you explain it."],
      beats: ["Many good projects are refused, and not because the idea was bad. The paper was not clear, or it was late, or the budget did not add up.", "You already know your community better than any donor does. We will help you to explain it."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [["Read the call", "Should we apply?"], ["The problem", "With real evidence"], ["The plan", "Goal, activities, results"], ["The budget", "Every shilling has a reason"], ["Draft with AI", "In your own voice"], ["Check and submit", "Before the deadline"]],
      beats: ["Here is our journey.", "First, read the call, and decide if you should apply.", "Then, describe the problem, with real evidence.", "Then, the plan. The goal, the activities and the results.", "Then, the budget, where every shilling has a reason.", "Then, drafting with A I, in your own voice.", "And finally, check and submit, before the deadline."] },
    { type: "big", eyebrow: "Our one rule", title: "AI may improve the words. <span class=\"violet\">It may never invent the facts.</span>", lines: ["A proposal is a promise."],
      beats: ["Before we begin, our one rule. A I may improve the words. It may never invent the facts.", "A proposal is a promise. If you win, you must do what it says, and show proof. So every number, every partner, and every promise must be true. Let us begin."] }
  ]
},
{
  id: "gr1-l1", n: 1, mod: "Lesson 1", title: "Read the call before you write", icon: "🔎", line: "Should we apply?",
  summary: "A call for proposals tells you what the donor wants. Read it all, twice. Look for six things: who can apply, where, what is funded, how much and for how long, which documents are needed, and the deadline with its time zone. AI can turn a long public call into a checklist, but compare every item with the original. If you do not fit, do not apply; look for a better match. Check that the donor is real on its official website. Real donors do not guarantee money in exchange for a fee. Most donors ask for registration, so keep your documents ready and up to date.",
  points: ["Read the whole call, twice", "Who, where, what, how much, documents, deadline", "AI can make a checklist; compare with the original", "No fit? Look for a better one", "“Pay to release your grant” is a scam sign", "Keep registration documents ready"],
  tryIt: { title: "Your yes-or-no page", steps: ["Find one real call on a donor's official website.", "Ask AI to list who can apply, what is funded, the limits, the documents and the deadline, and check each item yourself.", "Write one page: do we fit, yes or no, and why."] },
  glossary: [["Call for proposals", "An invitation from a donor to apply", "A PDF on the donor's website"], ["Eligible", "Allowed to apply", "Registered groups in northern Uganda"], ["Permit", "Official permission to operate", "Issued to NGOs by the National Bureau for NGOs"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Read the call first", sub: "Should we apply?",
      beats: ["Welcome to lesson one. The most common mistake in proposals is made before the first word is written. People apply for the wrong thing. So first, we read."] },
    { type: "list", eyebrow: "Read it twice", title: "Six things to find", items: [["Who can apply", "Type of group, registration, experience"], ["Where", "Countries and districts"], ["What is funded", "And what is not"], ["How much, how long", "Smallest, largest, months"], ["Which documents", "Certificates, accounts, letters"], ["Deadline", "Date, hour and time zone"]],
      beats: ["Read the whole call, twice. The second time, with a pen. Find six things.", "Who can apply. The type of group, registration, and years of experience.", "Where. Which countries, and which districts.", "What is funded, and also, what is not.", "How much money, and for how long.", "Which documents. Certificates, accounts, and letters of support.", "And the deadline. The date, the hour, and the time zone. Midnight in another country may be early morning in Uganda, or it may be the evening before."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“From this call, make a checklist: who can apply, what is funded, what is not, limits, documents, deadline. Quote the exact sentence for each. If it is not there, say so.”", lines: ["Then compare each line with the original."],
      beats: ["Calls can be thirty pages long. A I can help. From this call, make a checklist. Who can apply, what is funded, what is not, the limits, the documents and the deadline. Quote the exact sentence for each. If it is not there, say so.", "Asking for the exact sentence makes it easy for you to check. And please, do check. One missed line can waste two weeks of work."] },
    { type: "compare", eyebrow: "Be honest", title: "Do we fit?", left: ["👍🏾", "Yes, apply", "We meet every rule, and this is already our work."], right: ["🙅🏾", "No, wait", "We must change who we are to fit."],
      beats: ["Now be honest. Do we fit?", "Yes, apply, if you meet every rule, and this is already your kind of work.", "No, wait, if you would have to change who you are to fit. If the call is for water, and you do sports, do not write the word water twenty times. Look for a better match. One proposal that fits is worth more than ten that do not."] },
    { type: "list", eyebrow: "Is the donor real?", title: "Signs of a grant scam", items: [["You must pay first", "A “release” or “processing” fee"], ["You won, but never applied", "A surprise message"], ["No official website", "Only WhatsApp or a free email address"], ["Pressure", "“Reply in one hour”"]],
      beats: ["Is the donor real? Community groups are often targeted. Watch for these signs.", "You must pay first. A release fee, or a processing fee.", "You won, but you never applied.", "There is no official website. Only WhatsApp, or a free email address.", "And pressure. Reply in one hour. Close the message, find the donor's official website yourself, and contact them there."] },
    { type: "big", eyebrow: "Your papers", title: "Most donors ask: are you registered?", emoji: "🗂️", lines: ["NGOs: the National Bureau for NGOs. Community groups: ask the district community development office."],
      beats: ["Most donors will ask, are you registered? In Uganda, N G Os register with the National Bureau for N G Os, and they need a valid permit. They also need the approval of the district where they work, and an agreement with the local government.", "Smaller community groups can ask the district community development office. These rules, and the rules about funding from other countries, can change. So confirm with the office, and keep your documents scanned and ready."] },
    { type: "try", eyebrow: "Your task", title: "Your yes-or-no page", items: ["Find one real call on an official website", "Make the checklist and check it yourself", "Write one page: do we fit, and why?"],
      beats: ["Your task. Pause the video.", "Find one real call, on the official website of a donor.", "Make the checklist with A I, and check each line yourself.", "Then write one page. Do we fit, yes or no, and why? A clear no is also a success. It saves you weeks."] }
  ]
},
{
  id: "gr2-l1", n: 2, mod: "Lesson 2", title: "Describe the problem truthfully", icon: "🗣️", line: "With real evidence",
  summary: "A strong problem statement answers four questions: who is affected, what is happening, how do we know, and why does it continue. Use local evidence: counts you made, school or group records you are allowed to use, short interviews, and official sources such as the Uganda Bureau of Statistics or the district. Never use a number from AI without finding the original source. Write about people with dignity: they are partners, not helpless victims. Ask consent for quotes and photos, change names, and be extra careful with children and health information. Explain causes, because your activities must answer them.",
  points: ["Who, what, how we know, why it continues", "Local counts and records beat big words", "Official sources: UBOS, ministries, the district", "No number without its original source", "Write about people with dignity", "Causes lead to activities"],
  tryIt: { title: "One true paragraph", steps: ["Talk to five people who live with the problem, with their consent, and write what they say.", "Find one number you can prove, with its source and year.", "Write a paragraph of about 120 words: who, what, how we know, why."] },
  glossary: [["Evidence", "Facts that show something is true", "A count of pupils in the register"], ["UBOS", "Uganda Bureau of Statistics, the official source of national statistics", "ubos.org"], ["Root cause", "The reason behind a problem", "The well is broken and nobody is trained to repair it"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Describe the problem truthfully", sub: "With real evidence",
      beats: ["Welcome to lesson two. A donor sits far away, with one hundred proposals on the table. Many of them say, the situation is terrible. Yours will be different, because it will be specific."] },
    { type: "list", eyebrow: "Four questions", title: "A strong problem paragraph", items: [["Who is affected?", "Which people, how many, where"], ["What is happening?", "In plain words"], ["How do we know?", "Your count, a record, a source"], ["Why does it continue?", "The causes"]],
      beats: ["A strong problem paragraph answers four questions.", "Who is affected? Which people, how many, and where?", "What is happening? In plain words.", "How do we know? Your own count, a record, or an official source.", "And why does it continue? The causes. This last one is often forgotten, and it is the most important, because your activities must answer the causes."] },
    { type: "compare", eyebrow: "See the difference", title: "From big words to real facts", left: ["💨", "Weak", "“Education in our area is in a serious crisis.”"], right: ["🎯", "Strong", "“In May, we counted 38 of 120 pupils absent on market days.”"],
      beats: ["Look at this example from an imaginary school.", "Weak. Education in our area is in a serious crisis. It could be anywhere.", "Strong. In May, we counted thirty eight of one hundred and twenty pupils absent on market days. Now the reader sees a real place, a real number, and a real day of the week. And they begin to think about solutions."] },
    { type: "cards", eyebrow: "Where to find evidence", title: "Close to home, then official", cols: 4, cards: [["🔢", "Count", "What you can see"], ["📒", "Records", "That you may use"], ["👂🏾", "Listen", "Short interviews"], ["🏛️", "Official", "UBOS, ministries, district"]],
      beats: ["Where do you find evidence? Begin close to home.", "Count what you can see.", "Use records that you are allowed to use, such as an attendance total, without names.", "Listen. Talk to people who live with the problem.", "And use official sources, such as the Uganda Bureau of Statistics, a ministry, or your district office. Write the source and the year, beside every number."] },
    { type: "big", eyebrow: "A serious warning", title: "AI will happily invent a statistic about your district.", emoji: "⚠️", lines: ["No original source, no number."],
      beats: ["Now, a serious warning. A I will happily invent a statistic about your district. It may even add the name of a report.", "Donors check. One false number can end your chances, now and in the future. So the rule is simple. If you cannot find the original source, you do not use the number. A small number that is true is stronger than a big number that is not."] },
    { type: "big", eyebrow: "Dignity", title: "Would they be proud to read what you wrote about them?", emoji: "🤲🏾", lines: ["Ask consent. Change names. Take special care with children and health."],
      beats: ["Finally, dignity. The people you serve are partners, not helpless victims. Imagine that they read your proposal. Would they be proud, or ashamed?", "Ask for consent before you use a quote or a photo. Change the names. And take special care with children, and with anything about health. Do not put their personal stories into a public A I tool."] },
    { type: "try", eyebrow: "Your task", title: "One true paragraph", items: ["Listen to five people, with consent", "Find one number you can prove", "Write 120 words: who, what, how we know, why"],
      beats: ["Your task. Pause the video.", "Listen to five people who live with the problem, with their consent.", "Find one number that you can prove, with its source and its year.", "Then write one paragraph, of about one hundred and twenty words. Who, what, how we know, and why."] }
  ]
},
{
  id: "gr3-l1", n: 3, mod: "Lesson 3", title: "Goal, activities, results", icon: "🪜", line: "Every step connects",
  summary: "A good plan is a chain. The problem leads to a goal, the goal needs activities, activities give direct results, and results lead to change you can measure. Write one goal with who, what change, how much and by when. For each activity, say who does it, for whom, how many times and when. For each result, say how you will measure it and where the proof will come from. Choose numbers you can really reach. Think about risks, such as heavy rain or staff leaving, and about what continues when the money ends. Test each line with the question: so what?",
  points: ["Problem → goal → activities → results", "Goal: who, what change, how much, by when", "Activities: who, for whom, how often, when", "Measure results and name the proof", "Set numbers you can reach", "Plan for risks and for after the grant"],
  tryIt: { title: "Your project chain", steps: ["Write one goal with who, what change, how much and by when.", "List three to five activities, and one measurable result with its proof for each.", "Ask AI to find any activity that does not connect to the goal, and decide yourself."] },
  glossary: [["Goal", "The change you want", "Fewer pupils absent on market days"], ["Output", "What the activity produces directly", "40 farmers trained"], ["Outcome", "The change that follows", "30 farmers store seed safely"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Goal, activities, results", sub: "Every step connects",
      beats: ["Welcome to lesson three. Think of a project as a ladder. Each step must connect to the next one. If one step is missing, nobody reaches the top."] },
    { type: "flow", eyebrow: "The chain", title: "Four links", steps: [["😟", "PROBLEM", "And its cause"], ["🎯", "GOAL", "The change"], ["🛠️", "DO", "The activities"], ["📈", "RESULT", "What we measure"]],
      beats: ["The chain has four links.", "The problem, and its cause.", "The goal. The change that you want to see.", "What you do. The activities.", "And the result, which you can measure. A reviewer will pull on this chain, to see if it breaks."] },
    { type: "compare", eyebrow: "The goal", title: "From a wish to a goal", left: ["🌈", "A wish", "“To improve the lives of farmers.”"], right: ["🎯", "A goal", "“Within 12 months, 30 of 40 farmers in our group store maize without mould.”"],
      beats: ["Turn a wish into a goal.", "A wish says, to improve the lives of farmers. We all want that. But how will we know?", "A goal says, within twelve months, thirty of the forty farmers in our group store maize without mould. Who, what change, how many, and by when. Notice that it says thirty, not all forty. Honest numbers build trust."] },
    { type: "list", eyebrow: "An example", title: "Activities that answer the cause", items: [["The cause", "Maize is stored before it is dry"], ["Activity 1", "Two training days on drying and storage"], ["Activity 2", "Ten shared drying sheets"], ["Activity 3", "A visit to each farmer after one month"]],
      beats: ["The activities must answer the cause. Let us continue with our example.", "The cause. The maize is stored before it is dry.", "So the first activity is two training days, on drying and storage, with a trained agricultural extension worker.", "The second. Ten drying sheets, which the farmers share.", "And the third. A visit to each farmer after one month, to see what is working. There is no activity called, buy a laptop, because a laptop does not dry maize."] },
    { type: "list", eyebrow: "Results", title: "Measure it, and show the proof", items: [["What we count", "Farmers whose stored maize is dry"], ["How we check", "Visits after one, three and six months"], ["The proof", "Signed visit forms and photos, with consent"], ["Before we start", "Count the situation today"]],
      beats: ["Now, the results. Say how you will measure them.", "What we count. Farmers whose stored maize is dry.", "How we check. Visits after one, three, and six months.", "The proof. Signed visit forms, and photos, with consent.", "And before you start, count the situation today. Without a starting number, you can never show that anything has changed."] },
    { type: "cards", eyebrow: "Two questions donors love", title: "What if, and what then?", cols: 2, cards: [["🌧️", "What if it goes wrong?", "Heavy rain, a leader leaves, prices rise"], ["🌱", "What happens when the money ends?", "Who continues, and who pays?"]],
      beats: ["Donors love two questions.", "What if it goes wrong? Heavy rain. A leader leaves. Prices rise. Name two or three real risks, and what you will do about each one.", "And what happens when the money ends? Who will repair the pump, or continue the training, and who will pay? If you do not know yet, ask the community. They often have the best answer."] },
    { type: "try", eyebrow: "Your task", title: "Your project chain", items: ["Write one goal: who, what, how many, when", "List activities, each with a result and proof", "Ask AI which activity does not connect"],
      beats: ["Your task. Pause the video.", "Write one goal. Who, what change, how many, and by when.", "List three to five activities, each with a result that you can measure, and the proof.", "Then ask A I, which activity does not connect to the goal? Consider its answer, and decide yourself."] }
  ]
},
{
  id: "gr4-l1", n: 4, mod: "Lesson 4", title: "A budget that makes sense", icon: "🧮", line: "Every shilling has a reason",
  summary: "The budget tells the same story as the plan, in numbers. Go through the activities one by one and list what each needs. Every line shows the item, quantity, unit cost, total and a short reason. Use real local quotes, not AI's prices. Follow the donor's rules on what is not allowed, on the limit for running costs and on your own contribution, which can include volunteer time or a free room if the call accepts it. Check every sum with a calculator or spreadsheet. Choose a clear exchange rate if the budget is in dollars or euros, and write the date. Plan how money will be recorded and who approves spending.",
  points: ["Budget follows the activities", "Item, quantity, unit cost, total, reason", "Real local quotes", "Follow the donor's limits", "Check every sum", "Two people approve spending; keep receipts"],
  tryIt: { title: "Budget one activity", steps: ["Choose one activity and list everything it needs, with quantities.", "Get real prices for at least two lines and calculate the totals yourself.", "Write a reason of one sentence for each line."] },
  glossary: [["Unit cost", "The price of one", "UGX 15,000 for one lunch"], ["Own contribution", "What your group gives to the project", "A free hall, volunteer time"], ["Running costs", "Costs of keeping the office working", "Rent, airtime, power"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "A budget that makes sense", sub: "Every shilling has a reason",
      beats: ["Welcome to lesson four. Many reviewers read the budget first. It tells them, very quickly, whether you have really thought about the work."] },
    { type: "big", eyebrow: "The secret", title: "The budget tells the same story as the plan, in numbers.", emoji: "📖", lines: ["Go activity by activity, and ask: what does this need?"],
      beats: ["Here is the secret. The budget tells the same story as the plan, but in numbers.", "So do not start with a big round number. Go activity by activity, and ask, what does this need? If a cost belongs to no activity, why is it there? And if an activity has no cost, did you forget something?"] },
    { type: "list", eyebrow: "An example", title: "Two training days for 40 farmers", items: [["Lunch and water", "40 × 2 days × 15,000 = 1,200,000"], ["Trainer", "1 × 2 days × 150,000 = 300,000"], ["Hall", "2 days, given free by the parish"], ["Printed guides", "40 × 2,000 = 80,000"], ["Total asked", "1,580,000 shillings"]],
      beats: ["Here is our training for forty farmers, with example prices.", "Lunch and water. Forty people, two days, fifteen thousand each. One million, two hundred thousand.", "One trainer, for two days, at one hundred and fifty thousand. Three hundred thousand.", "The hall. Given free by the parish. We still write it down, as our own contribution.", "Printed guides. Forty, at two thousand each. Eighty thousand.", "The total we ask for is one million, five hundred and eighty thousand shillings. Anyone can follow it. That is what clear looks like."] },
    { type: "compare", eyebrow: "Clear or cloudy", title: "Which one would you fund?", left: ["🌫️", "Cloudy", "“Miscellaneous: 5,000,000.”"], right: ["🔍", "Clear", "“Lunch: 40 people × 2 days × 15,000.”"],
      beats: ["Which one would you fund?", "Cloudy. Miscellaneous, five million. It makes every reader nervous.", "Clear. Lunch, for forty people, for two days, at fifteen thousand each. The number may be the same size, but now there is trust."] },
    { type: "list", eyebrow: "Follow the donor's rules", title: "Look for these in the call", items: [["What is not paid for", "Often vehicles, buildings or debts"], ["A limit on running costs", "Sometimes a percentage"], ["Your own contribution", "Money, time, or a room"], ["Currency", "Write the exchange rate and its date"]],
      beats: ["Every donor has rules about money. Look for these in the call.", "What they do not pay for. Often vehicles, buildings, or old debts.", "A limit on running costs. Sometimes it is a percentage of the total.", "Your own contribution. It may be money, volunteer time, or a room.", "And the currency. If the budget is in dollars or euros, write the exchange rate that you used, and the date."] },
    { type: "big", eyebrow: "AI and numbers", title: "Let AI design the table. <span class=\"violet\">You bring the prices and check the sums.</span>", emoji: "🧾", lines: ["Say who approves spending, and how you keep receipts."],
      beats: ["Let A I design the table, and remind you of costs that you forgot. But you bring the prices, from real sellers, and you check the sums, with a calculator or a spreadsheet. A I can make mistakes in simple addition.", "Then add two sentences about control. Who approves the spending, and how you keep receipts. Two people should always see the money. It protects the project, and it protects you."] },
    { type: "try", eyebrow: "Your task", title: "Budget one activity", items: ["List everything one activity needs", "Get real prices for two lines", "Write a one-sentence reason for each"],
      beats: ["Your task. Pause the video.", "Choose one activity, and list everything it needs, with quantities.", "Get real prices for at least two lines, and calculate the totals yourself.", "Then write one sentence for each line, to explain why it is needed."] }
  ]
},
{
  id: "gr5-l1", n: 5, mod: "Lesson 5", title: "Draft with AI, in your voice", icon: "✍🏾", line: "Your facts, better words",
  summary: "Write section by section, not the whole proposal at once. For each section give AI the donor's exact question, the word limit, and your own facts in bullet points. Ask it to use only those facts, to use plain English and to mark missing information in brackets. Then change the draft into your own voice: keep local details, cut empty phrases such as “cutting-edge” and “holistic”, and make sure your team agrees with every promise. Write the summary last. Follow any rule the donor has about AI, and do not enter personal stories, health information or bank details in a public tool.",
  points: ["One section at a time", "Donor's question + word limit + your facts", "“Use only my facts. Mark gaps in brackets.”", "Cut empty phrases, keep local details", "The team agrees with every promise", "Summary last, about one page or less"],
  tryIt: { title: "One section, two drafts", steps: ["Write ten bullet points of true facts for one section.", "Ask AI for a draft using only those facts, within the word limit, with gaps marked.", "Rewrite it in your own voice, and read it to a team member."] },
  glossary: [["Draft", "A first version that will be improved", "Version 1 of the plan"], ["Word limit", "The most words allowed", "500 words"], ["Summary", "The whole proposal in brief", "Who, why, what, how much"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Draft with AI, in your voice", sub: "Your facts, better words",
      beats: ["Welcome to lesson five. Now we write. You have the facts, the plan and the budget. A I can help you with the words, if you stay in charge."] },
    { type: "big", eyebrow: "The common mistake", title: "“Write me a proposal for a water project.”", emoji: "🙈", lines: ["It will be smooth, empty, and the same as fifty others."],
      beats: ["Here is the common mistake. Write me a proposal for a water project.", "A I will give you five smooth pages. They will have no village, no people, and no truth. And the reviewer has already read the same pages today, from other groups."] },
    { type: "list", eyebrow: "Do this instead", title: "Give it four things", items: [["The donor's exact question", "Copied from the form"], ["The word limit", "For this section"], ["Your facts", "In simple bullet points"], ["The rule", "“Use only my facts. Mark gaps in brackets.”"]],
      beats: ["Do this instead. Work on one section at a time, and give A I four things.", "The donor's exact question, copied from the form.", "The word limit for this section.", "Your facts, in simple bullet points. They do not need to be beautiful.", "And the rule. Use only my facts. If something is missing, mark it in brackets. Those brackets are very useful. They show you what a reviewer would ask."] },
    { type: "compare", eyebrow: "Make it yours", title: "Cut the empty words", left: ["🎈", "Empty", "“We leverage holistic, cutting-edge solutions to empower.”"], right: ["🏡", "Yours", "“Our group has repaired six wells in Kaberamaido since 2022.”"],
      beats: ["Then make it yours. Cut the empty words.", "Empty. We leverage holistic, cutting edge solutions to empower. What does it mean? Nobody knows.", "Yours. Our group has repaired six wells in Kaberamaido, since twenty twenty two. If that is your true story, it is worth more than any beautiful sentence. And if you are a new group, say so honestly, and show who is guiding you."] },
    { type: "big", eyebrow: "The summary", title: "Write it last. Put it first.", emoji: "🥇", lines: ["Who we are, the problem, what we will do, for whom, and how much."],
      beats: ["The summary comes first on the page, but write it last, when everything is clear.", "Who we are. The problem. What we will do, for whom, and by when. And how much we ask for. Some reviewers decide after this one page, so ask a friend to read only the summary, and tell you what the project is about."] },
    { type: "list", eyebrow: "Protect people", title: "Keep out of public AI tools", items: [["Personal stories with names", "Above all, about children"], ["Health information", "About anyone"], ["Bank details and signatures", "Send only by the donor's official route"]],
      beats: ["And protect people. Keep these out of public A I tools.", "Personal stories with names, above all about children.", "Health information, about anyone.", "Bank details and signatures. Send those only by the donor's official route. And read the call once more, for any rule about using A I. If they ask you to say so, say so."] },
    { type: "try", eyebrow: "Your task", title: "One section, two drafts", items: ["Write ten true bullet points", "Ask for a draft with only those facts", "Rewrite it in your voice, read it to the team"],
      beats: ["Your task. Pause the video.", "Write ten true bullet points, for one section.", "Ask A I for a draft, using only those facts, within the word limit, with gaps marked in brackets.", "Then rewrite it in your own voice, and read it aloud to a member of your team."] }
  ]
},
{
  id: "gr6-l1", n: 6, mod: "Lesson 6", title: "Check like a reviewer, then submit", icon: "📬", line: "Before the deadline",
  summary: "Before you submit, check three things: does it match the call, does it agree with itself, and is every fact true. Use the donor's scoring criteria: ask AI to act as a strict reviewer and list weak points and missing answers, then decide what to fix. Compare names, numbers and dates in the text, the plan and the budget. Ask someone outside the project to read it. Put the documents in one folder with the file names the donor asked for, and submit at least two days early, because internet and power can fail. Keep proof of submission. If the answer is no, ask for feedback and improve. If it is yes, read the agreement carefully before you sign, and report honestly.",
  points: ["Match the call, line by line", "Numbers agree in text, plan and budget", "AI as strict reviewer, you decide", "An outside reader", "Submit two days early and keep proof", "A no is a chance to improve"],
  tryIt: { title: "Review and pack", steps: ["Paste the scoring criteria and one section without private details into AI, and ask for five weak points.", "Fix the three that matter most, and check every number against its source.", "Make a submission folder and a list with who is responsible for each document."] },
  glossary: [["Criteria", "The points a reviewer scores", "Need, plan, budget, experience"], ["Annex", "An extra document added to a proposal", "Registration certificate"], ["Agreement", "The contract you sign if you win", "It lists payments and reports"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Check, then submit", sub: "Think like a reviewer",
      beats: ["Welcome to the final lesson. You are nearly there. Now change chairs. For a few minutes, you are not the writer. You are the tired reviewer, with ninety nine more to read."] },
    { type: "cards", eyebrow: "Three checks", title: "Before you submit", cols: 3, cards: [["📋", "It matches the call", "Every question answered"], ["🔗", "It agrees with itself", "The same numbers everywhere"], ["✅", "It is true", "Every fact has a source"]],
      beats: ["Make three checks.", "It matches the call. Go through your checklist from lesson one. Is every question answered, in the right order, within the word limit?", "It agrees with itself. If the plan says forty farmers, the budget cannot feed sixty.", "And it is true. Put your finger on every fact, and ask, where is the source?"] },
    { type: "big", eyebrow: "Ask AI like this", title: "“You are a strict reviewer. Here are the scoring criteria and my section. List five weak points, and the question behind each. Do not rewrite it.”", lines: ["You decide what to fix."],
      beats: ["A I can be a useful reviewer. You are a strict reviewer. Here are the scoring criteria, and my section. List five weak points, and the question behind each. Do not rewrite it.", "Some of its points will be excellent, and some will be wrong, because it does not know your community. You decide what to fix. Then ask a real person, from outside the project, to read it as well."] },
    { type: "list", eyebrow: "Pack it", title: "Your submission folder", items: [["The proposal and budget", "In the format they ask for"], ["The documents", "Registration, accounts, letters"], ["Clear file names", "As the donor instructs"], ["One person in charge", "With the login and a backup"]],
      beats: ["Now, pack everything in one folder.", "The proposal and the budget, in the format they ask for.", "The documents. Registration, accounts, and letters. Letters take time, so ask for them early.", "Clear file names, as the donor instructs.", "And one person in charge, with the login, and with a backup copy of everything."] },
    { type: "big", eyebrow: "The deadline", title: "Submit two days early. The internet does not care about your deadline.", emoji: "⏰", lines: ["Keep the confirmation email or a screenshot."],
      beats: ["Submit at least two days early. The internet does not care about your deadline, and neither does the power.", "Websites also become slow in the last hour, when everybody is trying. After you submit, keep the confirmation, or take a screenshot."] },
    { type: "compare", eyebrow: "After the answer", title: "No, or yes", left: ["🌱", "If it is no", "Thank them. Ask for feedback. Improve, and try a better match."], right: ["🎉", "If it is yes", "Read the agreement before you sign. Keep records. Report honestly."],
      beats: ["Then comes the answer.", "If it is no, be sad for one evening. Then thank them, ask for feedback, and improve. Many funded projects were refused before.", "If it is yes, celebrate. Then read the whole agreement before you sign. Ask about anything unclear. Keep every record, and report honestly, also when something goes wrong. That is how a first grant leads to a second one."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass"],
      beats: ["You can now read a call, prove a problem, build a plan and a budget, write in your own voice, and check your work like a reviewer.", "Take the last short quiz, then the final assessment, twenty questions, with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "Review and pack", items: ["Ask AI for five weak points", "Fix three, and check every number", "Make a folder and a list of who does what"],
      beats: ["Your last task. Pause the video.", "Give A I the criteria, and one section without any private details, and ask for five weak points.", "Fix the three that matter most, and check every number against its source.", "Then make your folder, and a list of who brings each document. Well done. Your community has a good writer."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
