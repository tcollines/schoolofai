// Earn with AI: Honest Side Jobs and Services. Short course 50 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: "earn-with-ai", prefix: "ea", cert: "EARN", file: "earnWithAiCourse", transcriptsName: "EARN_WITH_AI_TRANSCRIPTS",
  title: "Earn with AI: Honest Side Jobs and Services",
  short: "Earn with AI",
  tagline: "Turn AI skills into honest income: writing, translation and typing services, simple design and social media help, tutoring, and finding clients and pricing fairly, while avoiding scams and get-rich-quick traps. Free, with a certificate.",
  hours: "2 hours", level: "Builder",
  heroTitle: "Real skills. Real clients. Honest income.",
  spokenToWritten: [["Chat G P T", "ChatGPT"]],
  outcomes: [
    "Tell honest AI side jobs from scams and get-rich-quick traps",
    "Offer writing, translation, typing and CV services with AI help",
    "Offer simple design, video and social media help to local businesses",
    "Tutor and coach with AI as your assistant",
    "Find your first clients and build a small portfolio",
    "Price fairly, get paid safely and deliver work you check"
  ],
  audience: ["Young people looking for their first income", "Students who want to earn part-time", "Anyone with a phone and time to offer a service", "Teachers, writers and creatives who want extra income"],
  faq: [
    { q: "Will this course make me rich quickly?", a: "No, and be careful of anyone who promises that. This course shows honest services people pay for, and how AI helps you do them faster and better." },
    { q: "Do I need a laptop?", a: "Many services can start on a smartphone. A laptop helps for longer documents and design, and you can use one at a cyber café." },
    { q: "Do I need to pay for AI tools?", a: "No. Free versions of tools like ChatGPT, Gemini, Meta AI and Canva are enough to start." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Honest work and writing services", blurb: "Honest income versus scams, then writing, translation and typing services.", lessons: [1, 2], quiz: [
    ["Which is an honest way to earn with AI?", ["Offering CV writing that you check and improve with AI help", "Paying to join a scheme that promises daily profits", "Selling fake reviews", "Doing other people's exams for money"], 0, "Real value for real clients."],
    ["A message promises 500,000 shillings a week if you pay a registration fee. This is most likely:", ["A scam", "A real job", "A government grant", "A bank offer"], 0, "Real jobs do not ask you to pay to start."],
    ["Who earns the money in an honest AI side job?", ["You, for the value you give a client", "The AI company only", "Nobody", "The scammer"], 0, "Clients pay for results."],
    ["Which writing service do many people need?", ["CVs and cover letters", "Fake certificates", "Exam answers", "Spam messages"], 0, "Real needs, honest work."],
    ["Why must you check AI translations?", ["AI can make mistakes, especially with local languages and names", "AI translations are always perfect", "To make them longer", "It is not needed"], 0, "Accuracy is your responsibility."],
    ["A client asks you to write their university assignment to submit as their own. You should:", ["Decline, and offer tutoring or proofreading instead", "Accept", "Charge double", "Use AI and say nothing"], 0, "Do not help people cheat."]
  ] },
  { title: "Creative help and tutoring", blurb: "Design, video and social media help for small businesses, and tutoring with AI.", lessons: [3, 4], quiz: [
    ["Which service can you offer a local shop?", ["Making product posters and posts for their WhatsApp status", "Hacking their competitors", "Buying fake followers", "Writing fake reviews"], 0, "Honest marketing help."],
    ["What should you do with photos a client gives you?", ["Use them only for their work, and not share them elsewhere", "Post them on your page without asking", "Sell them", "Edit them into adverts for others"], 0, "Respect client content."],
    ["Can you use any image from the internet in a client's poster?", ["No, use your own, the client's, or free-licensed images", "Yes, always", "Only if it is beautiful", "Only on weekends"], 0, "Respect copyright."],
    ["How can AI help a tutor?", ["Create practice questions and simple explanations to check", "Do the student's exams", "Replace the tutor completely", "Give answers to memorise without understanding"], 0, "AI helps you teach."],
    ["Before tutoring children, you should:", ["Agree with parents on times, place and what you will teach", "Meet them alone without telling anyone", "Skip parents", "Promise top grades"], 0, "Safety and trust first."],
    ["Why should a tutor check AI's explanations?", ["AI can be wrong or not match the syllabus", "AI is always right", "To save paper", "It is not needed"], 0, "You are the teacher."]
  ] },
  { title: "Clients, pricing and payment", blurb: "Your first clients, portfolio, fair prices and safe payment.", lessons: [5, 6], quiz: [
    ["What is a portfolio?", ["A few examples of your work to show clients", "A bank account", "A type of AI", "A business licence"], 0, "Show, do not just tell."],
    ["Where can you find your first clients?", ["People you know, local businesses and community groups", "Only overseas websites", "Nowhere", "Spam messages to strangers"], 0, "Start close to home."],
    ["Which is a fair way to set your price?", ["Consider your time, the value to the client and local prices", "Copy the highest price you can find", "Work for free forever", "Change the price after finishing"], 0, "Fair and clear."],
    ["For a new client, a safe payment approach is:", ["Ask for a deposit before starting a bigger job", "Deliver everything and hope", "Share your PIN", "Accept payment in gift cards"], 0, "Protect your time."],
    ["Before delivering AI-assisted work, you should:", ["Check every fact, name and number, and make it your best work", "Send the first AI draft", "Never read it", "Add errors"], 0, "Quality builds reputation."],
    ["Why keep a simple record of income and spending?", ["To see if your side job is really profitable and plan ahead", "It is not useful", "To show off", "Only big companies need records"], 0, "Know your numbers."]
  ] }
];

export const LESSONS = [
{
  id: "ea0-l1", n: 0, mod: "Welcome", title: "Welcome to Earn with AI", icon: "👋", line: "Real skills, honest income",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Earn with AI", sub: "Honest side jobs and services", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am really glad you are here.", "This is Earn with A I, a free course from Welile School of A I. If you are looking for your first income, or a little extra money each month, this course is for you. In about two hours, you will learn honest services people already pay for, and how A I helps you deliver them faster and better. Writing, translation, design, social media help, tutoring, and finding and keeping clients."] },
    { type: "big", eyebrow: "Why this course", title: "AI does not pay you. Clients pay you, for value you deliver.", emoji: "🤝", lines: ["AI is your helper. Your skill, care and honesty are the product."],
      beats: ["Let us start with an honest truth. Many videos online say you can get rich with A I overnight, by pressing a few buttons. That is not how it works.", "A I does not pay you. Clients pay you, for value you deliver. A shop owner pays for posters that bring customers. A job seeker pays for a C V that gets interviews. A parent pays for tutoring that helps their child understand. A I is your helper. It makes you faster. But your skill, your care, and your honesty are the real product."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [
        ["Honest income", "And how to spot scams"], ["Writing services", "CVs, letters, translation, typing"], ["Creative help", "Posters, videos, social media"], ["Tutoring", "Teach with AI as your assistant"], ["First clients", "And a small portfolio"], ["Price and get paid", "Fair, safe and checked"]],
      beats: ["Here is our journey.", "First, honest income, and how to spot scams.", "Then, writing services: C Vs, letters, translation and typing.", "Then, creative help for small businesses: posters, short videos and social media.", "Then, tutoring, with A I as your assistant.", "Then, finding your first clients and building a small portfolio.", "And finally, pricing fairly, getting paid safely, and delivering work you have checked."] },
    { type: "big", eyebrow: "Our one rule", title: "AI drafts. <span class=\"violet\">You check, improve, and stand behind the work.</span>", lines: ["Your name is on everything you deliver."],
      beats: ["Before we begin, our one rule. A I drafts. You check, improve, and stand behind the work. Your name is on everything you deliver, and your reputation is your most valuable business asset. One careless job can lose a client. Ten careful jobs can build a business. Keep a notebook ready, and let us begin."] }
  ]
},
{
  id: "ea1-l1", n: 1, mod: "Lesson 1", title: "Honest income, not scams", icon: "🛡️", line: "Know the difference",
  summary: "Honest side jobs give real value to a real client: a CV, a translation, a poster, a lesson. AI helps you do them faster. Be careful of traps: any job that asks you to pay to start, promises fixed daily profits, asks you to recruit others to earn, wants your PIN or passwords, or pays you to do something dishonest such as fake reviews or other people's exams. Choose services that match your skills and local needs, start small, and remember that trust and repeat clients are what make income grow.",
  points: ["Honest work = real value for a real client", "Red flag: pay to start", "Red flag: guaranteed daily profits", "Red flag: recruit others to earn", "Never share PINs or passwords", "No fake reviews, no doing others' exams"],
  tryIt: { title: "Your skills list", steps: ["List three things you are good at or enjoy.", "Ask AI: what honest services could I offer locally with these skills and a smartphone?", "Circle one service to try first."] },
  glossary: [["Side job", "Paid work alongside school or another job", "Typing documents in the evening"], ["Client", "A person or business that pays for your service", "A shop owner"], ["Pyramid scheme", "A scam where you earn by recruiting others who pay to join", "“Bring 5 friends to earn”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Honest income, not scams", sub: "Know the difference",
      beats: ["Welcome to lesson one. Before we talk about earning, we need to protect you. Many people looking for work lose money to scams that use the words A I and online jobs. Today, you learn to tell the difference."] },
    { type: "compare", eyebrow: "Know the difference", title: "Honest work, or a trap", left: ["✅", "Honest work", "A real client pays you for a real result: a CV, a poster, a lesson."], right: ["🚫", "A trap", "You pay first, or earn by recruiting, or do something dishonest."],
      beats: ["Here is the simple difference.", "Honest work means a real client pays you for a real result. A C V. A poster. A translation. A lesson. You can see what you gave, and why they paid.", "A trap usually means you pay first, or you earn by recruiting other people, or you are asked to do something dishonest. If you cannot explain what value you are giving to whom, be very careful."] },
    { type: "list", eyebrow: "Red flags", title: "Walk away if you see these", items: [["Pay to start", "Registration fees, starter kits, “activation”"], ["Guaranteed profits", "“Earn 50,000 a day, guaranteed”"], ["Recruit to earn", "“Bring five friends to unlock income”"], ["Your PIN or passwords", "Never share them with any “employer”"], ["Dishonest tasks", "Fake reviews, others' exams, fake documents"]],
      beats: ["Walk away if you see any of these red flags.", "Pay to start. Real employers and real clients pay you. They do not ask for registration fees, starter kits, or activation payments.", "Guaranteed profits. Earn fifty thousand shillings a day, guaranteed. No honest work can promise that.", "Recruit to earn. If you must bring five friends who also pay, it is a pyramid scheme, and most people in it lose money.", "Your PIN or passwords. No real job ever needs your mobile money PIN or your passwords.", "And dishonest tasks. Writing fake reviews, doing other people's exams, or making fake documents. These can get you into serious trouble, and they harm real people."] },
    { type: "cards", eyebrow: "Honest services", title: "What people really pay for", cols: 3, cards: [["📝", "Writing", "CVs, letters, profiles"], ["🌍", "Translation", "English, Luganda, Swahili…"], ["⌨️", "Typing", "Documents and forms"], ["🎨", "Design", "Posters and flyers"], ["📱", "Social media", "Posts for small shops"], ["🎓", "Tutoring", "Lessons and homework help"]],
      beats: ["So what do people really pay for? Here are six honest services you can start with a phone and free A I tools.", "Writing. C Vs, cover letters, business profiles.", "Translation, between English, Luganda, Swahili and other languages.", "Typing documents, forms and reports.", "Design, such as posters and flyers.", "Social media help for small shops.", "And tutoring. In the next lessons, we look at how A I helps with each one."] },
    { type: "try", eyebrow: "Your task", title: "Your skills list", items: ["List three things you are good at", "Ask AI for honest local services", "Circle one to try first"],
      beats: ["Your task. Pause the video.", "List three things you are good at, or enjoy. Writing? Languages? Explaining maths? Taking photos?", "Ask A I: what honest services could I offer locally in Uganda with these skills and a smartphone?", "Then circle one service to try first. Start with one, do it well, and grow from there."] }
  ]
},
{
  id: "ea2-l1", n: 2, mod: "Lesson 2", title: "Writing, translation and typing", icon: "📝", line: "Words people pay for",
  summary: "Writing services are in demand: CVs and cover letters, business profiles, letters, product descriptions, and typing and formatting documents. AI can draft quickly from the client's real information; you interview the client, check every fact, fix the tone and format it neatly. For translation, AI gives a first draft, but you must check meaning, names and local expressions, and important legal or medical documents need a qualified translator. Never write assignments or exams for students to submit as their own; offer tutoring or proofreading instead.",
  points: ["CVs, cover letters, profiles, letters", "Interview the client for real facts", "AI drafts; you check and format", "Translation: AI first draft, you check meaning", "Legal or medical documents need qualified translators", "Decline assignment and exam writing"],
  tryIt: { title: "A sample CV", steps: ["Ask a friend or family member for their real details.", "Use AI to draft a one-page CV from those facts only.", "Check, format and print or share it as your first portfolio piece."] },
  glossary: [["CV", "A summary of a person's education, skills and experience", "One-page job CV"], ["Proofreading", "Checking writing for mistakes", "Fixing spelling and grammar"], ["Format", "How a document looks", "Headings, spacing, fonts"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Writing, translation and typing", sub: "Words people pay for",
      beats: ["Welcome to lesson two. Every day, people need words written well: a C V for a job, a letter to a landlord, a profile for a business, a document typed neatly. If you can work with words, A I can make you much faster."] },
    { type: "cards", eyebrow: "Writing services", title: "What clients need", cols: 4, cards: [["📄", "CVs", "One page, clear"], ["✉️", "Cover letters", "For each job"], ["🏪", "Business profiles", "For shops and groups"], ["⌨️", "Typing", "Documents and forms"]],
      beats: ["Here are common writing services.", "C Vs. A clear, one-page C V can change a job seeker's chances.", "Cover letters, written for each job.", "Business profiles, for shops, salons, savings groups and churches.", "And typing and formatting. Many people have handwritten notes, reports or forms that need to be typed neatly. You can charge per page."] },
    { type: "flow", eyebrow: "How you work", title: "Four steps", steps: [["🗣️", "ASK", "Interview the client"], ["🤖", "DRAFT", "AI drafts from facts"], ["✅", "CHECK", "Every fact and name"], ["🎀", "POLISH", "Format and deliver"]],
      beats: ["Here is how you work, with every client.", "Ask. Interview the client for their real details: education, experience, skills, the job they want. Write it down.", "Draft. Ask A I to draft using only those facts. For example: write a one page C V for this person, using only these details. Do not invent anything.", "Check. Check every date, every name, every school. A I sometimes invents achievements. Remove anything that is not true.", "And polish. Format it neatly, read it once more, and deliver it as a document or a P D F. A neat, correct C V is what clients come back for, and recommend."] },
    { type: "big", eyebrow: "Translation", title: "AI gives a first draft. You make it right.", emoji: "🌍", lines: ["Check meaning, names and local expressions.", "Legal or medical documents need a qualified translator."],
      beats: ["If you speak two or more languages, translation is a valuable service. A shop wants its poster in English and Luganda. An organisation needs a notice in Swahili.", "A I gives a fast first draft, but it often makes mistakes, especially with local languages, names, and expressions. You read it carefully and make it sound natural. And be honest about limits. Important legal, medical or official documents should go to a qualified, certified translator. Say so to the client."] },
    { type: "compare", eyebrow: "Stay honest", title: "Cheating, or helping", left: ["🚫", "Cheating", "Writing a student's assignment or exam for them to submit."], right: ["✅", "Helping", "Tutoring, explaining, proofreading their own work."],
      beats: ["One more important line. Some students may ask you to write their assignment, or answer their exam, for money.", "That is cheating. It can get the student expelled, and it does not help them learn.", "Instead, offer honest help. Tutoring, explaining ideas, or proofreading their own writing for spelling and grammar. You can earn honestly, and still be proud of your work."] },
    { type: "try", eyebrow: "Your task", title: "A sample CV", items: ["Get a friend's real details", "Ask AI to draft from those facts only", "Check, format and save it"],
      beats: ["Your task. Pause the video.", "Ask a friend or family member for their real details.", "Use A I to draft a one page C V, using only those facts.", "Then check it, format it neatly, and save it. This is the first piece of your portfolio."] }
  ]
},
{
  id: "ea3-l1", n: 3, mod: "Lesson 3", title: "Creative help for small businesses", icon: "🎨", line: "Posters, videos, social media",
  summary: "Small businesses need help to be seen: posters and flyers, product photos, WhatsApp status posts, short videos and simple social media pages. Use free tools like Canva for design and AI to write captions and ideas. Use the client's own photos, your own photos, or free-licensed images, never someone else's work without permission. Keep client photos and details private. Offer simple packages, such as five status posts a week, and show the results, like more questions from customers.",
  points: ["Posters, flyers, product photos", "WhatsApp status posts and short videos", "Canva for design, AI for captions and ideas", "Use client, own or free-licensed images", "Keep client content private", "Offer simple weekly packages"],
  tryIt: { title: "A sample poster", steps: ["Pick a real local business you know.", "Ask AI for a short headline and caption for one product.", "Make a poster in Canva with a good photo, and save it for your portfolio."] },
  glossary: [["Package", "A set service at a set price", "5 posts a week for 20,000"], ["Free-licensed image", "A picture you are allowed to use", "Canva or Pexels free photos"], ["Caption", "The words that go with a post", "“Fresh mangoes, 1,000 each”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Creative help for small businesses", sub: "Posters, videos, social media",
      beats: ["Welcome to lesson three. Walk down any street, and you will see shops with great products, but no time to advertise them. That is where you come in."] },
    { type: "cards", eyebrow: "What you can offer", title: "Help businesses be seen", cols: 4, cards: [["🖼️", "Posters", "For the shop and status"], ["📸", "Product photos", "Clear and bright"], ["🎬", "Short videos", "15 to 30 seconds"], ["📱", "Social pages", "Set up and post"]],
      beats: ["Here is what you can offer.", "Posters and flyers, for the shop wall and for WhatsApp status.", "Product photos. Clear, bright photos near a window can double how good a product looks.", "Short videos, fifteen to thirty seconds, showing a product or a happy customer.", "And setting up and posting to simple social media pages, like WhatsApp Business, Facebook or TikTok."] },
    { type: "big", eyebrow: "Ask AI for ideas and words", title: "“Write 5 short WhatsApp status captions for a salon in Wakiso. Friendly, with prices: braids 30,000, wash 10,000.”", lines: ["Then design in Canva with real photos."],
      beats: ["A I is great at ideas and words. For example: write five short WhatsApp status captions for a salon in Wakiso. Friendly, with these prices: braids thirty thousand, wash and style ten thousand.", "Then design the posts in a free tool like Canva, using real photos. Check every price and phone number with the client before posting. One wrong price can cause arguments at the counter."] },
    { type: "list", eyebrow: "Respect", title: "Three rules for creative work", items: [["Use allowed images", "The client's, your own, or free-licensed"], ["Keep client content private", "Photos and details only for their work"], ["Be honest in adverts", "Real products, real prices, no fake reviews"]],
      beats: ["Three rules for creative work.", "Use images you are allowed to use. The client's photos, your own photos, or free-licensed images from Canva or Pexels. Do not copy other people's pictures or logos from the internet.", "Keep client content private. Photos and details a client gives you are only for their work. Do not post them on your own page without asking.", "And be honest in adverts. Real products, real prices, no fake reviews, and no A I images that make a product look different from what customers will get."] },
    { type: "big", eyebrow: "Make it simple", title: "A simple package: “5 status posts a week for one month.”", emoji: "📦", lines: ["Clear price. Clear result. Easy to say yes."],
      beats: ["Make your offer simple, so it is easy to say yes. For example: five status posts a week, for one month, at an agreed price. Or: ten product photos and one poster.", "Clear price, clear result. After a month, ask the client: did more customers ask about your products? If yes, you have a happy client and a story to tell your next one."] },
    { type: "try", eyebrow: "Your task", title: "A sample poster", items: ["Pick a real local business", "Ask AI for a headline and caption", "Design a poster in Canva"],
      beats: ["Your task. Pause the video.", "Pick a real local business you know.", "Ask A I for a short headline and caption for one product.", "Then design a poster in Canva with a good photo, and save it for your portfolio."] }
  ]
},
{
  id: "ea4-l1", n: 4, mod: "Lesson 4", title: "Tutoring with AI", icon: "🎓", line: "AI as your teaching assistant",
  summary: "If you understand a subject well, you can tutor. AI helps you prepare: simple explanations, local examples, practice questions with answers, and lesson plans. Always check AI's work against the syllabus and your own knowledge. Help students understand and practise, never do their work for them. For safety, agree with parents on times, place and subjects, meet in safe, visible places or online with permission, and share progress. You can tutor school subjects, languages, computer basics or skills like using AI.",
  points: ["Tutor what you understand well", "AI: explanations, examples, practice questions", "Check AI against the syllabus", "Help students understand, not copy", "Agree times and place with parents", "Share progress regularly"],
  tryIt: { title: "A mini lesson", steps: ["Choose one topic you know well.", "Ask AI for a simple explanation, a local example and five practice questions with answers.", "Check them, and teach the mini lesson to a friend or family member."] },
  glossary: [["Tutor", "A person who teaches one student or a small group", "Evening maths help"], ["Syllabus", "The official list of what a class must learn", "The P7 science syllabus"], ["Practice question", "A question to help learning stick", "Five fractions problems"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Tutoring with AI", sub: "AI as your teaching assistant",
      beats: ["Welcome to lesson four. If you understand a subject well, there are students and parents who need you. Tutoring is one of the most meaningful ways to earn, and A I can be your teaching assistant."] },
    { type: "cards", eyebrow: "AI helps you prepare", title: "Your teaching assistant", cols: 4, cards: [["💡", "Explanations", "Simple, step by step"], ["🌍", "Local examples", "Matooke, boda, market"], ["❓", "Practice", "Questions with answers"], ["🗓️", "Lesson plans", "Short and clear"]],
      beats: ["Here is how A I helps you prepare.", "Simple explanations, step by step, for a topic a student finds hard.", "Local examples. Explain fractions with matooke, or speed with a boda boda trip. Students remember examples from their own lives.", "Practice questions, with answers, at the right level.", "And short lesson plans, so every session has a clear goal."] },
    { type: "big", eyebrow: "Ask AI", title: "“Explain photosynthesis to a P6 pupil in Uganda in simple words, with a local example, then give 5 practice questions with answers.”", lines: ["Then check it against the syllabus and your own knowledge."],
      beats: ["For example, ask: explain photosynthesis to a P6 pupil in Uganda in simple words, with a local example. Then give five practice questions with answers.", "Then check everything. A I can be wrong, and it may not match the Ugandan syllabus. You are the teacher, and the student and parents trust you. If you are not sure about something, check a textbook, or ask a teacher."] },
    { type: "compare", eyebrow: "Real learning", title: "Doing it for them, or helping them learn", left: ["📋", "Doing it for them", "Writing homework answers to copy."], right: ["🧠", "Helping them learn", "Explaining, practising, letting them try."],
      beats: ["Remember what tutoring is for.", "Doing homework for a student, or giving answers to copy, does not help them. They will struggle in the exam room, where there is no tutor.", "Helping them learn means explaining, practising together, and letting them try, even when they make mistakes. That is what parents really pay for: a child who understands."] },
    { type: "list", eyebrow: "Safety and trust", title: "Agree with parents", items: [["Times and place", "Safe, visible places, or online with permission"], ["What you will teach", "Subjects and goals"], ["Progress updates", "Share how the child is doing"]],
      beats: ["When you tutor children, safety and trust come first. Agree with parents on three things.", "Times and place. Meet in safe, visible places, like the family home with an adult present, a school, or a library. Or online, with the parent's permission.", "What you will teach. The subjects, and the goals, such as better fractions before the end of term.", "And progress updates. Share how the child is doing every week or two. Parents who see progress recommend you to other parents."] },
    { type: "try", eyebrow: "Your task", title: "A mini lesson", items: ["Choose a topic you know well", "Ask AI for an explanation, example and questions", "Check it and teach a friend"],
      beats: ["Your task. Pause the video.", "Choose one topic you know well.", "Ask A I for a simple explanation, a local example, and five practice questions with answers.", "Check them, and teach the mini lesson to a friend or family member. Notice what they found easy, and what they found hard."] }
  ]
},
{
  id: "ea5-l1", n: 5, mod: "Lesson 5", title: "Your first clients", icon: "🙋", line: "Start close to home",
  summary: "Start with people who already know and trust you: family, friends, neighbours, your church or mosque, your school and local businesses. Build a small portfolio of three to five good samples, and ask permission before showing client work. Write a short, clear offer of what you do, for whom, and the price, with AI's help, and share it on WhatsApp status and in person. Do excellent work for your first clients, ask for a short honest testimonial, and ask them to recommend you. Do not spam strangers.",
  points: ["Start with people who know you", "Portfolio: 3 to 5 good samples", "Ask permission to show client work", "A short, clear offer with a price", "Share on status and in person, no spam", "Ask happy clients for testimonials and referrals"],
  tryIt: { title: "Your offer", steps: ["Gather two or three samples from earlier lessons into a portfolio.", "Ask AI to help write a short offer: what, for whom, price, how to contact you.", "Share it on your WhatsApp status and tell three people in person."] },
  glossary: [["Portfolio", "A few examples of your best work", "3 CVs and 2 posters"], ["Testimonial", "A short comment from a happy client", "“My CV got me 2 interviews”"], ["Referral", "When a client recommends you to someone", "A shop owner telling a friend"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Your first clients", sub: "Start close to home",
      beats: ["Welcome to lesson five. You have a skill and a service. Now you need someone to pay for it. Your first client is the hardest to find, and the most important. Let us find them."] },
    { type: "list", eyebrow: "Start close to home", title: "Where first clients come from", items: [["Family and friends", "Who need CVs, letters, posters"], ["Your community", "Church, mosque, school, savings group"], ["Local businesses", "Shops, salons, restaurants nearby"]],
      beats: ["Your first clients usually come from people who already know and trust you.", "Family and friends. Someone always needs a C V, a letter, or a poster for an event.", "Your community. Your church or mosque, your school, your savings group. Groups often need notices, posters, typing and translation.", "And local businesses. Shops, salons and restaurants near you. Walk in, say hello, and show them one sample of what you can do for them."] },
    { type: "big", eyebrow: "Your portfolio", title: "Three to five good samples beat a hundred promises.", emoji: "🗂️", lines: ["Ask permission before showing a client's work."],
      beats: ["Clients want to see what you can do. So build a portfolio: three to five good samples. A C V, a poster, a translated notice, a short video. You made some of these in the earlier lessons.", "Keep them in a folder on your phone, ready to show. And if you use real client work in your portfolio, ask their permission first, and remove private details like phone numbers."] },
    { type: "big", eyebrow: "Your offer", title: "“I write clear one-page CVs and cover letters for job seekers in Mukono. 15,000 shillings, ready in 2 days.”", lines: ["What, for whom, price, how fast."],
      beats: ["Next, a short, clear offer. What you do, for whom, the price, and how fast. For example: I write clear, one page C Vs and cover letters for job seekers in Mukono. Fifteen thousand shillings, ready in two days. Message me on this number.", "A I can help you write and shorten your offer. Share it on your WhatsApp status, and tell people in person. But do not spam strangers or add people to groups without asking. That makes people avoid you."] },
    { type: "flow", eyebrow: "Grow by trust", title: "How one client becomes ten", steps: [["⭐", "EXCELLENT", "Do great work"], ["💬", "TESTIMONIAL", "Ask for a short comment"], ["🤝", "REFERRAL", "Ask them to recommend you"]],
      beats: ["Here is how one client becomes ten.", "Do excellent work, on time, for your first clients. Even small jobs.", "Ask for a short, honest testimonial. For example: my C V got me two interviews in one week. With their permission, share it.", "And ask them to recommend you to one friend who needs the same help. Most small businesses grow mostly through happy clients telling others."] },
    { type: "try", eyebrow: "Your task", title: "Your offer", items: ["Gather samples into a portfolio", "Write a short offer with AI's help", "Share it on status and tell three people"],
      beats: ["Your task. Pause the video.", "Gather two or three samples from earlier lessons into a portfolio folder.", "Ask A I to help write a short offer: what, for whom, the price, and how to contact you.", "Share it on your WhatsApp status, and tell three people in person. Your first client may be closer than you think."] }
  ]
},
{
  id: "ea6-l1", n: 6, mod: "Lesson 6", title: "Price, deliver and get paid", icon: "💰", line: "Fair, safe and checked",
  summary: "Price fairly by considering your time, the value to the client, your costs like data and printing, and what others charge locally. Agree the price, what is included and the deadline before you start, ideally in writing on WhatsApp. For bigger jobs or new clients, ask for a deposit. Use mobile money safely: confirm payments in your own balance, never share your PIN, and beware of fake “sent by mistake” messages. Check every piece of work before delivering. Keep a simple record of income and costs, and save part of what you earn.",
  points: ["Price: time, value, costs, local rates", "Agree price, scope and deadline in writing", "Deposits for bigger or new jobs", "Confirm payments in your own balance", "Check every piece of work before delivery", "Record income and costs; save part"],
  tryIt: { title: "Your price list", steps: ["Ask AI to help list your costs and time for one service.", "Set a fair price and write a short price list.", "Start a simple record of income and costs in a notebook or sheet."] },
  glossary: [["Deposit", "Part of the price paid before work starts", "Half upfront"], ["Scope", "Exactly what is included in a job", "One CV, two rounds of changes"], ["Profit", "Money left after costs", "Price minus data and printing"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Price, deliver and get paid", sub: "Fair, safe and checked",
      beats: ["Welcome to the final lesson. You have clients. Now let us make sure you charge fairly, get paid safely, and deliver work that makes clients come back."] },
    { type: "cards", eyebrow: "Set a fair price", title: "Four things to consider", cols: 4, cards: [["⏱️", "Your time", "Hours the job takes"], ["💎", "Value", "What it means to the client"], ["🧾", "Costs", "Data, printing, transport"], ["🏘️", "Local rates", "What others charge"]],
      beats: ["To set a fair price, consider four things.", "Your time. How many hours does the job really take, including changes?", "Value. What does it mean to the client? A C V that leads to a job is worth a lot.", "Your costs. Data, printing, transport, and any tools.", "And local rates. Ask around what others charge for similar work. As a beginner, you can start a little lower, and raise prices as your portfolio and testimonials grow. A I can help you add up costs and time, but you decide the price."] },
    { type: "list", eyebrow: "Before you start", title: "Agree in writing", items: [["The price", "And when it will be paid"], ["What is included", "For example, two rounds of changes"], ["The deadline", "And how you will deliver"], ["A deposit", "For bigger jobs or new clients"]],
      beats: ["Before you start any job, agree these things, ideally in writing on WhatsApp, so there are no arguments later.", "The price, and when it will be paid.", "What is included. For example, one C V, with two rounds of changes.", "The deadline, and how you will deliver: P D F, printed copies, or posted on their status.", "And for bigger jobs or new clients, ask for a deposit, for example half before you start, and half on delivery. This protects your time."] },
    { type: "big", eyebrow: "Get paid safely", title: "Confirm payments in your own balance. Never share your PIN.", emoji: "🔒", lines: ["Beware of fake “I sent it by mistake” messages."],
      beats: ["Get paid safely. When a client says they have paid, confirm it in your own mobile money balance or statement, not from a message or screenshot they send. Screenshots can be faked.", "Never share your PIN with anyone, ever. And beware of the common trick: I sent you money by mistake, please send it back. Always check your own balance first."] },
    { type: "flow", eyebrow: "Deliver and grow", title: "Check, deliver, record", steps: [["✅", "CHECK", "Every fact, name and number"], ["📦", "DELIVER", "On time, neatly"], ["📒", "RECORD", "Income, costs, savings"]],
      beats: ["Finally, the habit that turns a side job into a small business.", "Check. Before delivering, check every fact, name and number. Never send a first A I draft.", "Deliver on time, neatly. If you will be late, tell the client early.", "And record. Keep a simple record of income and costs, in a notebook or sheet. Then you know your real profit. Save part of what you earn, and reinvest some, for example in data or a better phone."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass", "Then find your first paying client this week."],
      beats: ["You have learnt to tell honest work from scams, offer writing, translation, design and tutoring services with A I's help, find your first clients, and price, deliver and get paid safely. Take the last short quiz, then the final assessment, twenty questions with eighty percent to pass.", "Then find your first paying client this week. Real skills, real clients, honest income."] },
    { type: "try", eyebrow: "Your task", title: "Your price list", items: ["List costs and time with AI's help", "Set a fair price list", "Start an income and costs record"],
      beats: ["Your last task. Pause the video.", "Ask A I to help list your costs and time for one service.", "Set a fair price, and write a short price list.", "And start a simple record of income and costs. Well done. I wish you every success with your first clients."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
