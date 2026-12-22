// Build a Website with AI, No Coding. Short course 48 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).
// Product facts checked 22 Dec 2026: Google Sites is free with a Google account and easiest on a computer; WhatsApp links use https://wa.me/ + full number;
// a Google Business Profile is free (its old website builder has ended). A custom domain costs money every year.

export const META = {
  slug: "build-a-website", prefix: "wb", cert: "WEBS", file: "websiteCourse", transcriptsName: "WEBSITE_TRANSCRIPTS",
  title: "Build a Website with AI, No Coding",
  short: "Build a Website",
  tagline: "Plan, write, build and publish a simple website for your business, school, church or project. Free tools, no coding, with a WhatsApp button so visitors can reach you. Free, with a certificate.",
  hours: "2 hours", level: "Builder",
  heroTitle: "Your work, online, without writing code.",
  spokenToWritten: [["Chat G P T", "ChatGPT"], ["double u a dot me", "wa.me"], ["dot co dot u g", ".co.ug"], ["sites dot google dot com", "sites.google.com"], ["WordPress dot com", "WordPress.com"], ["dot com", ".com"]],
  outcomes: [
    "Decide what your website must do and which pages it needs",
    "Write clear page text with AI from your own true facts",
    "Build a tidy site in a free website builder",
    "Add a WhatsApp button, a map and a contact form",
    "Publish, test on a phone and share your link",
    "Keep the site safe, honest and up to date"
  ],
  audience: ["Small business owners", "Schools, churches, mosques, clubs and community groups", "Freelancers who need a portfolio", "Young people who want to build sites for others"],
  faq: [
    { q: "Do I need to know coding?", a: "No. You click, type and drag." },
    { q: "Do I need a computer?", a: "A computer makes building easier, and a borrowed one or an internet café is enough for a few hours. You can plan, write and take photos on your phone." },
    { q: "Does it cost money?", a: "You can build and publish with Google Sites for free. Your own address, such as a .co.ug or .com name, costs money every year and is optional." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment. Building your own site takes a little longer." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Plan and write", blurb: "Decide what the site must do, then write true, simple text.", lessons: [1, 2], quiz: [
    ["What should you decide first?", ["What you want a visitor to do", "The colour", "The font", "The music"], 0, "The goal shapes every page."],
    ["Which pages suit most small businesses?", ["Home, services and prices, about, contact", "Twenty pages at once", "Only a gallery", "Only a poem"], 0, "Start small and complete."],
    ["What should a visitor understand in five seconds?", ["What you offer, where, and how to contact you", "Your family history", "Every price", "Your password"], 0, "Then they stay."],
    ["AI wrote “serving Uganda since 1998” but you opened in 2023. You should:", ["Correct it", "Keep it", "Change it to 1990", "Hide it at the bottom"], 0, "Never publish an invented fact."],
    ["Which sentence is best for a home page?", ["We repair phones in Arua, most of them the same day", "We leverage innovative synergy", "Welcome to our website", "Click here"], 0, "It is clear, local and useful."],
    ["You need reviews but have none yet. You should:", ["Ask real customers and publish with permission", "Ask AI to invent three", "Copy another shop's", "Write them yourself"], 0, "Fake reviews are dishonest."]
  ] },
  { title: "Build and connect", blurb: "Put the pages together and make it easy to contact you.", lessons: [3, 4], quiz: [
    ["What is a website builder?", ["A tool to make sites by clicking and typing", "A person with bricks", "A type of phone", "A virus"], 0, "No coding is needed."],
    ["What makes a page easy to read on a phone?", ["Short paragraphs, clear headings and large buttons", "Tiny text", "Ten columns", "A dark photo behind the words"], 0, "Many visitors come on a phone."],
    ["Which WhatsApp link is correct for the number 0772 000 000?", ["https://wa.me/256772000000", "https://wa.me/0772000000", "https://wa.me/+256-772-000-000", "wa.me/uganda"], 0, "Country code, no plus, no zero, no spaces."],
    ["Which address should you NOT put on a public site?", ["Your home address, if customers do not visit you there", "Your shop's address", "The town you serve", "A public office"], 0, "Protect your privacy."],
    ["A contact form should ask for:", ["Only what you need to reply", "National ID and PIN", "Date of birth and religion", "The names of children"], 0, "The less you collect, the safer everyone is."],
    ["Where should the main button be?", ["Near the top of the home page and again at the bottom", "Hidden in the menu", "Only in the footer in grey", "Nowhere"], 0, "Make the next step easy."]
  ] },
  { title: "Publish and care for it", blurb: "Test, publish, be found, and keep it safe and true.", lessons: [5, 6], quiz: [
    ["Before publishing you should test:", ["Every link, button and number, on a phone", "Only the logo", "Nothing", "Only on your own computer"], 0, "Ask someone else to test it too."],
    ["What is a domain name?", ["Your own web address, such as myshop.co.ug", "The owner's surname", "A password", "A page title"], 0, "It is optional and paid for every year."],
    ["What helps local customers find you on Google Maps?", ["A Google Business Profile", "A longer password", "More fonts", "A second phone"], 0, "It is free, but you must verify the business."],
    ["Someone promises “number one on Google tomorrow” for money. You should:", ["Refuse, nobody can guarantee that", "Pay quickly", "Give them your password", "Pay half"], 0, "It is a common trick."],
    ["What protects the account that controls your site?", ["A strong password and two-step verification", "Sharing the password", "Your birthday as password", "No password"], 0, "Lose the account and you lose the site."],
    ["How often should you check that prices and hours are right?", ["At least once a month", "Once in ten years", "Never", "Only when someone complains"], 0, "Old information sends customers away."]
  ] }
];

export const LESSONS = [
{
  id: "wb0-l1", n: 0, mod: "Welcome", title: "Welcome to Build a Website", icon: "👋", line: "Small, true and online",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Build a Website", sub: "With AI, and without coding", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am glad you are here.", "This is Build a Website with A I, a free course from Welile School of A I. Imagine that someone in another town hears about your work, and searches for you. What do they find? In this course, you will plan, write and publish a simple website, and you will not have to write any code."] },
    { type: "big", eyebrow: "Why this course", title: "A small, true website is better than a big, empty one.", emoji: "🌱", lines: ["One good page today beats ten pages next year."],
      beats: ["Many people wait for years, because they think that a website must be big and expensive.", "It does not. A small, true website is better than a big, empty one. One good page today beats ten pages next year."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [["Plan", "What must the site do?"], ["Write", "Clear words with AI"], ["Build", "In a free builder"], ["Connect", "WhatsApp, map and form"], ["Publish", "Test it and share it"], ["Care for it", "Safe and up to date"]],
      beats: ["Here is our journey.", "First, plan. What must the site do?", "Then, write clear words, with A I.", "Then, build it, in a free website builder.", "Then, connect it, with WhatsApp, a map, and a form.", "Then, publish. Test it, and share it.", "And finally, care for it. Keep it safe, and up to date."] },
    { type: "big", eyebrow: "Our one rule", title: "Everything on the site <span class=\"violet\">must be true today.</span>", lines: ["Not nearly true. Not true next year."],
      beats: ["Before we begin, our one rule. Everything on the site must be true today. Not nearly true, and not true next year.", "A I will happily write that you have fifty workers and ten years of experience. If you have two workers and one good year, say that. People trust an honest small business. Let us begin."] }
  ]
},
{
  id: "wb1-l1", n: 1, mod: "Lesson 1", title: "Plan it on paper", icon: "🗺️", line: "One goal, four pages",
  summary: "Before you open a computer, decide the one thing you want visitors to do: call, send a WhatsApp message, visit, order or register. Think about who they are and the five questions they always ask. Choose three or four pages; for most businesses these are Home, Services and prices, About, and Contact. Sketch the home page from top to bottom: what you do and where, a button, services, a real photo, proof, and contact details. Collect true facts, prices, opening hours and photos before you begin. AI can suggest questions and pages, but you know your visitors.",
  points: ["One goal for the visitor", "Answer the five questions people always ask", "Home, Services, About, Contact", "Sketch the home page from top to bottom", "Collect facts, prices, hours, photos first", "Start small and finish it"],
  tryIt: { title: "Your website on paper", steps: ["Write your one goal and the five questions customers always ask.", "Sketch the home page on paper, from top to bottom.", "Collect your facts: name, services, prices, hours, place, phone number and three real photos."] },
  glossary: [["Home page", "The first page visitors see", "It says what you do and where"], ["Menu", "The list of pages at the top", "Home, Services, About, Contact"], ["Visitor", "A person who opens your site", "A parent looking for a school"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Plan it on paper", sub: "One goal, four pages",
      beats: ["Welcome to lesson one. Nobody builds a house by buying windows first. So today we do not touch the computer. We take a pen."] },
    { type: "big", eyebrow: "The goal", title: "When someone visits, what is the one thing you want them to do?", emoji: "🎯", lines: ["Call? Send a message? Visit? Order? Register?"],
      beats: ["Begin with one question. When someone visits your website, what is the one thing that you want them to do?", "Call you? Send a WhatsApp message? Visit the shop? Register a child? Choose one. Every page will gently lead to it."] },
    { type: "list", eyebrow: "Their questions", title: "What people always ask", items: [["What do you do?", "In one plain sentence"], ["Where are you?", "Town, and a landmark"], ["How much?", "A price, or “from”"], ["When are you open?", "Days and hours"], ["Can I trust you?", "Photos and real reviews"]],
      beats: ["Now think of your visitors. They come with questions.", "What do you do? In one plain sentence.", "Where are you? The town, and a landmark.", "How much? Give a price, or a starting price.", "When are you open? The days, and the hours.", "And, can I trust you? Real photos and real reviews answer that. If your site answers these five, it is already doing its job."] },
    { type: "cards", eyebrow: "The pages", title: "Four are enough to start", cols: 4, cards: [["🏠", "Home", "The short answer"], ["🧾", "Services", "And prices"], ["👋🏾", "About", "Who you are"], ["📞", "Contact", "How to reach you"]],
      beats: ["Four pages are enough to start.", "Home gives the short answer to everything.", "Services shows what you offer, with prices.", "About says who you are, and why you do this. People like to see a face.", "And Contact shows how to reach you. A school may add Admissions. A photographer may add a gallery. But finish these four first."] },
    { type: "flow", eyebrow: "The home page", title: "From top to bottom", steps: [["📣", "TOP", "What, where, one button"], ["📋", "MIDDLE", "Services, photos, reviews"], ["📍", "BOTTOM", "Hours, place, contact"]],
      beats: ["Now sketch the home page, from top to bottom.", "At the top, say what you do, and where, with one button. We repair phones in Arua. Send us a message.", "In the middle, show your main services, a real photo, and one or two real reviews.", "And at the bottom, put your hours, your place, and your contact. That is the whole plan."] },
    { type: "try", eyebrow: "Your task", title: "Your website on paper", items: ["Write the goal and the five questions", "Sketch the home page", "Collect facts, prices, hours and photos"],
      beats: ["Your task. Pause the video.", "Write down your one goal, and answers to the five questions.", "Sketch your home page on paper, from top to bottom.", "Then collect your facts. The name, services, prices, hours, place, phone number, and three real photos. Now you are ready to write."] }
  ]
},
{
  id: "wb2-l1", n: 2, mod: "Lesson 2", title: "Write the words with AI", icon: "✍🏾", line: "Clear, short and true",
  summary: "Give AI your collected facts and ask for one page at a time, using only those facts and marking gaps in brackets. The first line should say what you do, for whom and where. Use short sentences, headings and lists; remove empty phrases such as “your number one partner”. On the About page tell a short true story and show a real person. Put prices or a starting price. Use only real reviews, with permission. Do not copy text from another site. Read each page aloud, check names, numbers and spelling, and ask a customer whether anything is unclear.",
  points: ["Give AI your facts, one page at a time", "“Use only these facts. Mark gaps.”", "First line: what, for whom, where", "Short sentences, headings, lists", "Real reviews, with permission", "Do not copy another site"],
  tryIt: { title: "Write two pages", steps: ["Give AI your facts and ask for the Home page in under 120 words.", "Write three true sentences for the About page yourself, then ask AI only to tidy them.", "Read both aloud to a customer or friend and correct what is unclear."] },
  glossary: [["Heading", "A short title above a part of the page", "“Our prices”"], ["Review", "What a real customer says about you", "“She finished my gown on time”"], ["Starting price", "The lowest price for a service", "“Braids from 30,000”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Write the words with AI", sub: "Clear, short and true",
      beats: ["Welcome to lesson two. Many people stop here. They open an empty page, and they do not know what to say. You have your facts on paper, so you will not stop."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“Write my home page in under 120 words. Use only these facts. Simple English. If something is missing, put it in [brackets].”", lines: ["Then paste your facts below."],
      beats: ["Give A I your facts, and ask like this. Write my home page, in under one hundred and twenty words. Use only these facts. Simple English. If something is missing, put it in brackets.", "Those brackets are your friends. They show you what you forgot, instead of letting A I invent it."] },
    { type: "compare", eyebrow: "The first line", title: "Say it plainly", left: ["🌫️", "Empty", "“Welcome! We are your number one partner in excellence.”"], right: ["💡", "Clear", "“We repair phones in Arua. Most are ready the same day.”"],
      beats: ["The first line is the most important one.", "Empty. Welcome, we are your number one partner in excellence. In what? Where?", "Clear. We repair phones in Arua. Most are ready the same day. A person with a broken phone will keep reading. If it is not true that most are ready the same day, then do not write it."] },
    { type: "list", eyebrow: "The About page", title: "Three true sentences", items: [["Who you are", "“I am Zainab, a tailor in Mbale.”"], ["Why you do it", "“My aunt taught me to sew when I was twelve.”"], ["What you promise", "“If it does not fit, I fix it free.”"]],
      beats: ["For the About page, you need only three true sentences.", "Who you are. I am Zainab, a tailor in Mbale.", "Why you do it. My aunt taught me to sew when I was twelve.", "And what you promise. If it does not fit, I fix it for free. Write these yourself, and let A I only tidy them. Nobody else has your story."] },
    { type: "list", eyebrow: "Easy to read", title: "Before you accept the text", items: [["Cut it by a third", "People scan, they do not study"], ["Add headings", "Prices, Hours, Where we are"], ["Check names and numbers", "One by one"], ["Real reviews only", "With permission"]],
      beats: ["Before you accept the text, do four things.", "Cut it by a third. People scan a website, they do not study it.", "Add headings. Prices. Hours. Where we are.", "Check names and numbers, one by one.", "And use real reviews only, with permission. If you have none yet, leave that part out, and ask your next three happy customers."] },
    { type: "try", eyebrow: "Your task", title: "Write two pages", items: ["Ask for a Home page under 120 words", "Write three true sentences for About", "Read both aloud to a customer"],
      beats: ["Your task. Pause the video.", "Give A I your facts, and ask for a home page in under one hundred and twenty words.", "Write three true sentences for the About page yourself, and ask A I only to tidy them.", "Then read both aloud to a customer or a friend, and correct whatever is unclear."] }
  ]
},
{
  id: "wb3-l1", n: 3, mod: "Lesson 3", title: "Build it in a free builder", icon: "🧱", line: "Click, type, drag",
  summary: "A website builder lets you make pages by clicking and typing. Google Sites is free with a Google account and works best on a computer; other builders such as Wix, WordPress.com and Canva also have free versions with limits. Some have AI that makes a first version, which you must correct. Steps in Google Sites: open sites.google.com, start a blank site, name it, choose a theme, insert text boxes and images, add pages, and check the preview for phones. Use one or two colours, large text and your own photos. Make photos smaller before uploading so that the site opens quickly on mobile data. Describe each picture in a few words for people who cannot see it.",
  points: ["Google Sites: free, best on a computer", "Other builders have free versions with limits", "Name, theme, text, pictures, pages, preview", "One or two colours and large text", "Smaller photos open faster", "Add a short description to each picture"],
  tryIt: { title: "Build the home page", steps: ["Open sites.google.com, start a blank site and give it a name.", "Add your Home text, one button and one real photo, then add the other pages.", "Open the preview and look at it in the phone view."] },
  glossary: [["Theme", "A ready set of colours and fonts", "A simple, light theme"], ["Preview", "See the site before others can", "The phone view"], ["Alt text", "A short description of a picture for people who cannot see it", "“Tailor measuring a school uniform”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Build it in a free builder", sub: "Click, type, drag",
      beats: ["Welcome to lesson three. The words are ready, and the photos are ready. Now we build. If you can write an email, you can do this."] },
    { type: "compare", eyebrow: "Which builder?", title: "Start with something simple", left: ["🟦", "Google Sites", "Free with a Google account, and simple."], right: ["🧩", "Wix, WordPress, Canva", "More designs. Free versions have limits."],
      beats: ["Which builder should you use?", "Google Sites is free with a Google account. It is simple, and it works best on a computer. You can borrow one for an afternoon, or visit an internet cafe.", "Wix, WordPress dot com, and Canva have more designs. Their free versions have limits, and some show adverts. Whatever you choose, the steps are nearly the same. In this lesson, we use Google Sites."] },
    { type: "list", eyebrow: "Step by step", title: "Your first page", items: [["Open sites.google.com", "Sign in and start a blank site"], ["Name it", "The name of your business"], ["Choose a theme", "Simple and light"], ["Insert text and pictures", "From the menu at the side"], ["Add pages", "Services, About, Contact"], ["Preview", "Look at the phone view"]],
      beats: ["Here are the steps.", "Open sites dot google dot com, sign in, and start a blank site.", "Name it, with the name of your business.", "Choose a theme. A simple and light one.", "Insert text boxes and pictures, from the menu at the side, and paste in your words.", "Add your pages. Services, About, and Contact. They appear in the menu by themselves.", "And preview. Look at the phone view, because many people will see it that way. Buttons may move over time, but these six steps stay the same."] },
    { type: "cards", eyebrow: "Keep it calm", title: "What makes it look good", cols: 4, cards: [["🎨", "Two colours", "The same as your sign"], ["🔠", "Large text", "Easy without glasses"], ["📷", "Real photos", "Your work, your people"], ["⬜", "Space", "Let it breathe"]],
      beats: ["You do not need to be a designer. Four things make it look good.", "Two colours, the same as on your sign.", "Large text, that is easy to read without glasses.", "Real photos, of your work, and of your people, with their permission.", "And space. Let it breathe. When you are unsure, remove something."] },
    { type: "big", eyebrow: "Fast on mobile data", title: "Make photos smaller before you upload them.", emoji: "🪶", lines: ["About 1,600 pixels wide is enough", "Add a short description to each picture"],
      beats: ["Many visitors are on mobile data. A heavy page costs them money, so they leave.", "Make your photos smaller before you upload them. About one thousand six hundred pixels wide is enough.", "And add a short description to each picture. It is called alt text. People who cannot see will hear it, and search engines read it too."] },
    { type: "big", eyebrow: "And the AI builders?", title: "Some tools will make a whole site from one sentence.", emoji: "🤖", lines: ["Good for ideas. Then check every single word and picture."],
      beats: ["And what about the tools that make a whole site from one sentence? You can try them. They are good for ideas about layout.", "But they may fill the page with invented services, invented reviews, and pictures of people who do not exist. So check every single word, and every picture, and replace what is not yours."] },
    { type: "try", eyebrow: "Your task", title: "Build the home page", items: ["Start a blank site and name it", "Add text, one button, one photo, then pages", "Check the preview in phone view"],
      beats: ["Your task. Pause the video.", "Open your builder, start a blank site, and give it a name.", "Add your home text, one button, and one real photo. Then add the other pages.", "And check the preview in the phone view. Do not publish yet. We still have to connect it."] }
  ]
},
{
  id: "wb4-l1", n: 4, mod: "Lesson 4", title: "WhatsApp, map and contact form", icon: "💬", line: "Easy to reach you",
  summary: "Make the next step easy. A WhatsApp link is https://wa.me/ followed by the full number with country code, without a plus, spaces or the first zero: 0772 000 000 becomes https://wa.me/256772000000. You can add a ready message to the link. Put the button near the top and at the bottom. For a shop or office, add a map; do not publish a home address unless customers come there. A contact form, for example a Google Form, should ask only for what you need to reply and say what you will do with the details. If you keep people's details, Uganda's data protection law applies. Use a business number if you can, and test every button from another phone.",
  points: ["wa.me/256 + number without the first zero", "No plus, no spaces", "Button at the top and at the bottom", "Map for a shop, not for a private home", "Form: ask only for what you need", "Test from another phone"],
  tryIt: { title: "Connect three things", steps: ["Make your WhatsApp link, add it to a button and test it from another phone.", "Add a map or a clear description of your place with a landmark.", "Make a form with name, phone and message, and one sentence on how you use the details."] },
  glossary: [["Link", "An address that opens something when tapped", "https://wa.me/256772000000"], ["Contact form", "Boxes a visitor fills in to reach you", "Name, phone, message"], ["Country code", "The number for a country", "256 for Uganda"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Easy to reach you", sub: "WhatsApp, map and contact form",
      beats: ["Welcome to lesson four. A visitor likes your work. They want to talk to you, now. How many taps does it take? Let us make it one."] },
    { type: "flow", eyebrow: "Your WhatsApp link", title: "Build it in three steps", steps: [["0️⃣", "NUMBER", "0772 000 000"], ["🇺🇬", "ADD 256", "Remove the first zero"], ["🔗", "LINK", "wa.me/256772000000"]],
      beats: ["Here is how to build a WhatsApp link, in three steps.", "Take your number, with no spaces.", "Remove the first zero, and add two five six, the code for Uganda. Do not add a plus.", "And put it behind this address, double u a dot me, and a slash. You can see it on the screen. When someone taps it, a chat with you opens. No saving of numbers, and no typing."] },
    { type: "big", eyebrow: "A ready message", title: "Add a message, and the visitor only has to press send.", emoji: "💬", lines: ["wa.me/256772000000?text=Hello%2C%20I%20saw%20your%20website", "Ask AI to prepare this link for you."],
      beats: ["You can also add a ready message. After the number, there is a question mark, the word text, an equals sign, and your message.", "Spaces must be written in a special way, as you see here.", "So ask A I to prepare the link for you, and then test it. Now the visitor only has to press send. And you know that this customer came from your website."] },
    { type: "compare", eyebrow: "Your place", title: "Map or no map?", left: ["🏪", "Shop or office", "Add a map and a landmark."], right: ["🏠", "Working from home", "Name the area. Share the address privately."],
      beats: ["Should you add a map?", "If you have a shop or an office, yes. In Google Sites, you can insert a map directly. Also name a landmark, because that is how we find places here.", "If you work from home, name only the area, for example, Ntinda and nearby. Share the exact address privately, with real customers. Your safety is more important than your website."] },
    { type: "list", eyebrow: "The contact form", title: "Ask for little, explain it simply", items: [["Name", "So you can greet them"], ["Phone or email", "One is enough"], ["Message", "What do they need?"], ["One honest line", "“We use this only to reply to you.”"]],
      beats: ["Some people prefer a form. You can make one with Google Forms, and insert it into your site. Ask for little.", "The name, so that you can greet them.", "A phone number or an email. One is enough.", "The message. What do they need?", "And one honest line. We use this only to reply to you. When you keep people's details, Uganda's data protection law applies to you too. So keep them safe, and delete what you no longer need."] },
    { type: "big", eyebrow: "Test it", title: "Tap every button from a phone that is not yours.", emoji: "📱", lines: ["Is it your number? Does the message arrive?"],
      beats: ["Finally, test. Tap every button, from a phone that is not yours.", "Is it the right number? Does the message arrive? One wrong digit, and your customers are talking to a stranger."] },
    { type: "try", eyebrow: "Your task", title: "Connect three things", items: ["Make and test your WhatsApp button", "Add a map, or the area and a landmark", "Make a short form with one honest line"],
      beats: ["Your task. Pause the video.", "Make your WhatsApp link, put it on a button, and test it from another phone.", "Add a map, or the name of your area, with a landmark.", "Then make a short form, with one honest line about how you use the details."] }
  ]
},
{
  id: "wb5-l1", n: 5, mod: "Lesson 5", title: "Publish it and be found", icon: "🚀", line: "Test, publish, share",
  summary: "Before publishing, test on two phones: links, buttons, spelling, prices, photos and permission. In Google Sites press Publish and choose a short web address; you will get a free address beginning with sites.google.com. Check that anyone can view it. Your own domain, such as a .co.ug or .com name, looks professional but costs money every year, and you must renew it; buy it in your own name. To be found, share the link on WhatsApp, on your page, on receipts and on your sign, and create a free Google Business Profile so that you can appear on Google Maps. Use the words customers use in your headings. Nobody can guarantee first place on Google.",
  points: ["Test on two phones before publishing", "Publish and choose a short address", "Your own domain is optional and paid every year", "Register the domain in your own name", "Create a free Google Business Profile", "Nobody can promise first place"],
  tryIt: { title: "Go live", steps: ["Ask two people to test the site on their phones, and correct what they find.", "Publish it, open the link in a private browser window and check that it works without signing in.", "Share the link in three places and begin a Google Business Profile if you have a business."] },
  glossary: [["Publish", "Make the site visible to others", "Press the Publish button"], ["Domain", "Your own web address", "myshop.co.ug"], ["Google Business Profile", "A free listing for a business on Google Search and Maps", "Hours, photos and reviews"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Publish it and be found", sub: "Test, publish, share",
      beats: ["Welcome to lesson five. Today, your website meets the world. Your heart may beat a little faster. That is a good sign."] },
    { type: "list", eyebrow: "Before you press publish", title: "Test it on two phones", items: [["Links and buttons", "Tap every one"], ["Words and numbers", "Names, prices, hours"], ["Pictures", "Clear, quick, with permission"], ["The five questions", "Can a stranger answer them?"]],
      beats: ["Before you press publish, test it on two phones.", "Links and buttons. Tap every one.", "Words and numbers. Names, prices and hours.", "Pictures. Are they clear and quick, and do you have permission?", "And the five questions from lesson one. Give the phone to someone who does not know your work, and ask them to answer. What, where, how much, when, and can I trust them?"] },
    { type: "flow", eyebrow: "Go live", title: "Three small steps", steps: [["🔤", "ADDRESS", "Short and easy to say"], ["👁️", "WHO SEES", "Anyone on the web"], ["🚀", "PUBLISH", "And open the link"]],
      beats: ["Then go live, in three small steps.", "Choose the end of the address. Make it short, and easy to say on the phone.", "Check who can see it. For a public site, anyone on the web.", "Then publish, and open the link in a private window, without signing in. If it opens there, it opens for everyone. Congratulations. You are online."] },
    { type: "compare", eyebrow: "The address", title: "Free, or your own?", left: ["🆓", "The free one", "Long, but it works. Begin here."], right: ["🏷️", "Your own domain", "myshop.co.ug. Paid every year."],
      beats: ["What about the address?", "The free one is long, but it works. Begin here.", "Your own domain, a name ending in dot co dot u g, or dot com, looks more professional. You pay for it every year, and if you forget, somebody else may take it. Compare prices, ask what the renewal costs, and always register it in your own name, not in the name of the person who helps you."] },
    { type: "list", eyebrow: "Be found", title: "Tell people it exists", items: [["Share the link", "Status, page, receipts, your sign"], ["Google Business Profile", "Free, and shows you on Maps"], ["Use customers' words", "“Phone repair Arua”"], ["Be patient", "Search takes time"]],
      beats: ["A website in the dark helps nobody. Tell people that it exists.", "Share the link in your status, on your page, on receipts, and on your sign.", "Create a Google Business Profile. It is free, and after Google verifies your business, it can show you on Maps, with your hours and reviews.", "Use your customers' words in your headings. They search for phone repair Arua, and not for mobile device solutions.", "And be patient. Google may need days, or weeks, to notice a new site."] },
    { type: "big", eyebrow: "A warning", title: "“Pay us, and you will be number one on Google tomorrow.”", emoji: "🚫", lines: ["Nobody can promise that. Keep your money and your password."],
      beats: ["And one warning. After you publish, somebody may write to you. Pay us, and you will be number one on Google tomorrow.", "Nobody can promise that. Keep your money, and never give them your password."] },
    { type: "try", eyebrow: "Your task", title: "Go live", items: ["Two people test it on their phones", "Publish, and open it in a private window", "Share the link in three places"],
      beats: ["Your task. Pause the video.", "Ask two people to test the site on their phones, and correct what they find.", "Publish it, and open the link in a private window.", "Then share the link in three places. And if you have a business, begin your Google Business Profile."] }
  ]
},
{
  id: "wb6-l1", n: 6, mod: "Lesson 6", title: "Keep it safe and alive", icon: "🌿", line: "Ten minutes a month",
  summary: "A website needs a little care. Protect the account that controls it with a strong, unique password and two-step verification, and write down who has access. Once a month, check prices, hours, links, photos and form messages. Ask visitors how they found you. Never ask for PINs or card details on a simple site; take payments through trusted services and confirm in your own balance. If you build sites for others, agree in writing on pages, price, dates, who owns the account and domain, and who updates it, and hand over the access when you finish.",
  points: ["Strong password and two-step verification", "Monthly check: prices, hours, links", "Never collect PINs or card details", "Payments through trusted services only", "For clients: agree everything in writing", "The client owns the site and the domain"],
  tryIt: { title: "Your care plan", steps: ["Turn on two-step verification for the account that controls your site.", "Put a monthly ten-minute check in your calendar, with five things to look at.", "Write a one-page offer: pages, price, dates and ownership, for a real or invented client."] },
  glossary: [["Two-step verification", "A second proof when you sign in", "A code or prompt on your phone"], ["Access", "Who can open and change the site", "You and one trusted colleague"], ["Hand over", "Give the client full control", "Account, domain and a short guide"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Keep it safe and alive", sub: "Ten minutes a month",
      beats: ["Welcome to the final lesson. A website is like a small garden. Planting it is exciting. But the visitors come because someone waters it."] },
    { type: "list", eyebrow: "Keep it safe", title: "Protect the key", items: [["A strong password", "Long, and used nowhere else"], ["Two-step verification", "In your Google account"], ["Few people with access", "Remove those who leave"], ["Never collect secrets", "No PINs, no card numbers"]],
      beats: ["First, protect the key. Whoever controls the account controls the website.", "Use a strong password. Long, and used nowhere else.", "Turn on two step verification.", "Give access to few people, and remove those who leave.", "And never collect secrets on your site. No PINs, and no card numbers. For payments, use a trusted service, and confirm the money in your own balance."] },
    { type: "list", eyebrow: "Ten minutes a month", title: "The gardener's round", items: [["Prices and hours", "Still true?"], ["Links and buttons", "Still working?"], ["Photos", "Add one new one"], ["Messages", "Has everyone been answered?"], ["Holidays", "Are you open on Boxing Day?"]],
      beats: ["Then, ten minutes a month. The gardener's round.", "Prices and hours. Are they still true?", "Links and buttons. Do they still work?", "Photos. Add one new one.", "Messages. Has everyone been answered?", "And holidays. Are you open on Boxing Day? Say so. Someone may travel two hours to a closed door."] },
    { type: "big", eyebrow: "Learn from visitors", title: "Ask: “How did you find us? Was anything missing?”", emoji: "👂🏾", lines: ["The same question three times? Put the answer on the site."],
      beats: ["Learn from your visitors. Ask, how did you find us? Was anything missing?", "If three people ask the same question, put the answer on the site. A I can help you to write it. In this way, the site becomes better, and your phone rings less for small things."] },
    { type: "compare", eyebrow: "Building for others", title: "A small job, done properly", left: ["📝", "Agree in writing", "Pages, price, dates, changes, who updates it."], right: ["🔑", "Hand it over", "Their account, their domain, a short guide."],
      beats: ["Perhaps you want to build websites for others. There may be a school or a shop near you that has none.", "Agree in writing. The pages, the price, the dates, the number of changes, and who updates it later.", "And hand it over. The site and the domain belong in the client's own account, with a short guide. Never hold back a client's website. A happy client tells others."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass"],
      beats: ["You can now plan, write, build, connect, publish, and care for a website.", "Take the last short quiz, then the final assessment, twenty questions, with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "Your care plan", items: ["Turn on two-step verification", "Put a monthly check in your calendar", "Write a one-page offer for a client"],
      beats: ["Your last task. Pause the video.", "Turn on two step verification, for the account that controls your site.", "Put a check of ten minutes into your calendar, every month.", "Then write a one page offer for a client. The pages, the price, the dates, and who owns it. Well done. We look forward to visiting your website."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
