// Slides and Presentations with AI. Short course 31 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: "presentations-with-ai", prefix: "pr", cert: "PRES", file: "presentationsCourse", transcriptsName: "PRESENTATIONS_TRANSCRIPTS",
  title: "Slides and Presentations with AI",
  short: "Presentations with AI",
  tagline: "Plan a clear message, draft slides with AI, tidy the design, show numbers honestly, write speaker notes, rehearse with AI as your audience, and present with calm confidence, even when the power goes. Free, with a certificate.",
  hours: "2 hours", level: "Builder",
  heroTitle: "Clear slides. Calm voice. A message people remember.",
  spokenToWritten: [["Chat G P T", "ChatGPT"], ["Power Point", "PowerPoint"]],
  outcomes: [
    "Plan a presentation around one key message and three points",
    "Draft slide titles and content quickly with AI",
    "Design clean, readable slides with strong contrast and few words",
    "Show numbers in simple, honest charts and use images responsibly",
    "Write speaker notes and rehearse with AI asking you questions",
    "Deliver calmly, handle questions, and have a backup plan"
  ],
  audience: ["Students presenting in class or at university", "Staff presenting reports and plans at work", "Trainers, teachers and church or group leaders", "Business owners pitching to customers or partners"],
  faq: [
    { q: "Which software do I need?", a: "Any of Google Slides, PowerPoint or Canva. All have free versions, and Google Slides and Canva work on a phone." },
    { q: "Can AI make the whole presentation?", a: "It can draft a lot, quickly. But the message, the facts and the delivery must be yours, or the audience will notice." },
    { q: "I am nervous about speaking. Will this help?", a: "Yes. Lessons 5 and 6 give you a practice method and simple ways to manage nerves." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Message and draft", blurb: "Plan one clear message, then draft your slides with AI.", lessons: [1, 2], quiz: [
    ["What should you decide before making any slides?", ["Your audience and your one key message", "The background colour", "The font", "The number of animations"], 0, "Message first, slides second."],
    ["How many main points work well for a short presentation?", ["About three", "Twenty", "One hundred", "None"], 0, "People remember three."],
    ["A good slide title is:", ["A short sentence that states the slide's point", "Just “Slide 4”", "Very long", "Empty"], 0, "Titles that say something."],
    ["Which prompt gives a useful slide outline?", ["“10-minute talk to farmers on storing beans; key message; three points; outline 8 slides with titles”", "“Make slides”", "“Presentation please”", "“Do it”"], 0, "Audience, time, message, points."],
    ["What should each slide carry?", ["One idea", "Five ideas", "Every fact you know", "Nothing"], 0, "One idea per slide."],
    ["AI adds a statistic to your draft. What do you do?", ["Check it against a reliable source or remove it", "Keep it", "Make it bigger", "Round it up"], 0, "Check every number."]
  ] },
  { title: "Design and visuals", blurb: "Clean, readable slides, honest charts, and responsible images.", lessons: [3, 4], quiz: [
    ["Which slide is easiest to read?", ["Few words, large text, strong contrast", "Small text full of paragraphs", "Yellow text on white", "Many fonts"], 0, "Readable from the back."],
    ["What is a good minimum text size for slides?", ["About 24 points or bigger", "8 points", "10 points", "Any size"], 0, "Bigger is better."],
    ["Why keep one font and a few colours?", ["It looks clear and professional", "It is required by law", "It uses less battery", "No reason"], 0, "Consistency helps the eye."],
    ["Which chart suits change over time?", ["A line chart", "A pie chart with 15 slices", "A table of 200 numbers", "A photo"], 0, "Lines show trends."],
    ["Why should a chart's axis usually start at zero for bars?", ["So differences are not exaggerated", "To save space", "It is decoration", "It never matters"], 0, "Honest charts."],
    ["You use an AI-generated image of people. What should you do?", ["Label it as AI-generated and avoid misleading use", "Say it is a real photo", "Use a real person's face without permission", "Hide it"], 0, "Be honest about images."]
  ] },
  { title: "Practise and present", blurb: "Speaker notes, rehearsal with AI, and calm delivery.", lessons: [5, 6], quiz: [
    ["What are speaker notes?", ["Short reminders for you, not for the audience", "Text to read word for word on the slide", "The title page", "A handout"], 0, "Prompts, not a script on screen."],
    ["How can AI help you rehearse?", ["Act as the audience and ask likely questions", "Present for you", "Remove all slides", "Nothing"], 0, "Prepare for questions."],
    ["How many times should you rehearse a short talk aloud?", ["At least three times, timed", "Never", "Once silently", "Only on the day"], 0, "Practice builds calm."],
    ["What helps with nerves before speaking?", ["Slow breathing and knowing your first two sentences well", "Drinking lots of coffee", "Reading every slide fast", "Avoiding practice"], 0, "Breathe and start strong."],
    ["The power goes off during your talk. What is your plan?", ["Continue from printed notes or your phone, using the board if needed", "Leave", "Cancel", "Wait silently for an hour"], 0, "Always have a backup."],
    ["Someone asks a question you cannot answer. What do you say?", ["“Good question. I will find out and get back to you.”", "Invent an answer", "Ignore them", "Get angry"], 0, "Honesty builds trust."]
  ] }
];

export const LESSONS = [
{
  id: "pr0-l1", n: 0, mod: "Welcome", title: "Welcome to Presentations with AI", icon: "👋", line: "Clear slides, calm voice",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Presentations with AI", sub: "Plan, draft, design and deliver", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am glad you are here.", "This is Slides and Presentations with A I, a free course from Welile School of A I. In about two hours, you will learn to plan a clear message, draft slides quickly with A I, make them clean and readable, show numbers honestly, rehearse with A I as your audience, and present with calm confidence. Whether you present in class, at work, at church or to customers, these skills will serve you for life."] },
    { type: "big", eyebrow: "Why this course", title: "Most presentations fail before the first slide.", emoji: "🎤", lines: ["Too many words. No clear message. No practice."],
      beats: ["Think about the last presentation you sat through. Was it clear? Or were the slides full of tiny text, read out word by word, while people checked their phones?", "Most presentations fail before the first slide is even shown. There is no clear message. There are too many words. And there was no practice. The good news is that all three are easy to fix. And A I can save you hours on the slow parts, so you can spend your time on what matters most: your message and your delivery."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [
        ["Plan your message", "Audience, one message, three points"], ["Draft with AI", "Titles and content, fast"], ["Tidy the design", "Readable and clean"], ["Numbers and images", "Honest charts, responsible pictures"], ["Notes and rehearsal", "AI as your practice audience"], ["Deliver with confidence", "Nerves, questions and backups"]],
      beats: ["Here is our journey.", "First, planning your message: your audience, one key message, and three points.", "Then, drafting slides quickly with A I.", "Then, tidying the design so every slide is easy to read.", "Then, numbers and images, shown honestly.", "Then, speaker notes, and rehearsing with A I as your audience.", "And finally, delivering with calm confidence, handling questions, and having a backup plan."] },
    { type: "big", eyebrow: "Our one rule", title: "Slides support you. <span class=\"violet\">You are the presentation.</span>", lines: ["People remember a clear speaker, not a busy slide."],
      beats: ["Before we begin, our one rule. Slides support you. You are the presentation. People rarely remember a slide. They remember a clear speaker who told them something useful. So A I can help with the slides, but the message, the facts, and the voice must be yours. Choose a presentation you need to give soon, or a topic you know well, and let us begin."] }
  ]
},
{
  id: "pr1-l1", n: 1, mod: "Lesson 1", title: "Plan your message", icon: "🎯", line: "Audience, one message, three points",
  summary: "Before slides, plan. Answer: who is the audience, what do they already know and care about, and how long do you have? Write your key message in one sentence: what you want people to remember or do. Support it with about three points, each with evidence or an example. Give the talk a simple shape: an opening that grabs attention, the three points, and a close that repeats the message and asks for action. Use AI to question your plan, suggest examples and spot gaps, not to choose your message.",
  points: ["Audience: who, what they know, what they care about", "Time: how many minutes", "One key message in one sentence", "Three supporting points with examples", "Shape: hook, three points, close with action", "AI questions your plan"],
  tryIt: { title: "Your message map", steps: ["Write your audience, time and key message in one sentence.", "Write three points with one example each.", "Ask AI: “What questions will this audience have? What is missing?”"] },
  glossary: [["Key message", "The one idea you want people to remember", "“Dry beans well before storing to stop weevils”"], ["Hook", "An opening that grabs attention", "A surprising fact or question"], ["Call to action", "What you ask the audience to do", "“Start a savings record this week”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Plan your message", sub: "Audience, one message, three points",
      beats: ["Welcome to lesson one. Many people open PowerPoint first, and start making slides. That is like building a house before deciding how many rooms you need. Today, we plan first. It takes ten minutes, and it saves hours."] },
    { type: "cards", eyebrow: "Three questions", title: "Know your situation", cols: 3, cards: [["👥", "Who?", "The audience, what they know and care about"], ["⏱️", "How long?", "Minutes, not slides"], ["🎯", "So what?", "What should they remember or do?"]],
      beats: ["Start with three questions.", "Who is the audience? Farmers, classmates, managers, customers? What do they already know, and what do they care about? A talk on savings for students is very different from the same talk for traders.", "How long do you have? Ten minutes is not the same as forty. As a rough guide, plan about one slide per minute, often fewer.", "And so what? What should people remember, or do, when you finish? If you cannot answer this, the audience will not be able to either."] },
    { type: "big", eyebrow: "One sentence", title: "“Drying beans well before storage stops most weevil damage, and it costs almost nothing.”", lines: ["Your key message. Everything else supports it."],
      beats: ["Now write your key message in one sentence. For example: drying beans well before storage stops most weevil damage, and it costs almost nothing.", "This sentence is the heart of your presentation. Every slide, every example and every story must support it. If a slide does not help this message, it does not belong, however beautiful it is."] },
    { type: "flow", eyebrow: "A simple shape", title: "Hook, three points, close", steps: [["🪝", "HOOK", "A question, fact or story"], ["1️⃣", "ONE", "A point with an example"], ["2️⃣", "TWO", "A point with evidence"], ["3️⃣", "THREE", "A point with a story"], ["🏁", "CLOSE", "Message and action"]],
      beats: ["Give your talk a simple shape.", "A hook. Open with a question, a surprising fact, or a short story. For example: last season, one farmer in our village lost a third of her beans in storage. Let me show you why.", "Point one, with an example.", "Point two, with evidence, such as a number from a reliable source.", "Point three, with a short story.", "And a close. Repeat your key message, and ask the audience to do one thing. Three points is not magic, but people remember three far better than ten."] },
    { type: "compare", eyebrow: "Using AI here", title: "Choose my message, or test my plan", left: ["🙅", "Choose my message", "You get a general talk that is not really yours."], right: ["🧠", "Test my plan", "“Here is my audience and plan. What questions will they have? What is missing?”"],
      beats: ["How should A I help with planning?", "If you ask it to choose your message, you get a general talk that could belong to anyone.", "Instead, write your plan, then ask A I to test it. Here is my audience, my time and my plan. What questions will they have? What is missing? Suggest two examples that would work for this audience. Now A I is a thinking partner, and the talk stays yours."] },
    { type: "try", eyebrow: "Your task", title: "Your message map", items: ["Audience, time and key message", "Three points with examples", "Ask AI what is missing"],
      beats: ["Your task. Pause the video.", "Write your audience, your time, and your key message in one sentence.", "Write three points, with one example each.", "Then ask A I, what questions will this audience have, and what is missing? Improve your plan. This message map is the foundation for everything that follows."] }
  ]
},
{
  id: "pr2-l1", n: 2, mod: "Lesson 2", title: "Draft with AI", icon: "⚡", line: "Titles and content, fast",
  summary: "Give AI your message map and ask for a slide outline: a short sentence title for each slide and a few key words, one idea per slide, with suggested visuals. Edit the outline before making slides. Then build slides in Google Slides, PowerPoint or Canva; their built-in AI (such as Gemini in Google Slides, Copilot in PowerPoint, or Canva's Magic tools) can also draft slides from an outline. Replace generic text with your own examples, check every fact and number, and remove any slide that does not support your message.",
  points: ["Give AI your message map", "Ask for sentence titles and key words", "One idea per slide", "Edit the outline before building", "Google Slides, PowerPoint or Canva", "Check facts; use your own examples"],
  tryIt: { title: "Your outline", steps: ["Paste your message map into AI and ask for an 8-slide outline with sentence titles.", "Edit the outline: cut, reorder, add your own examples.", "Build the slides in Google Slides, PowerPoint or Canva."] },
  glossary: [["Outline", "A list of slides with their titles and main points", "8 slides"], ["Sentence title", "A slide title that states its point", "“Wet beans attract weevils”"], ["Template", "A ready-made slide design", "A Canva template"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Draft with AI", sub: "Titles and content, fast",
      beats: ["Welcome to lesson two. With a clear plan, A I can now save you a lot of time. What used to take an evening can take twenty minutes. But speed is only useful if the result is right, so we will draft fast, and check carefully."] },
    { type: "big", eyebrow: "Ask for an outline", title: "“Here is my audience, time, key message and three points. Make an 8-slide outline. For each slide: a short sentence title, three key words, and a visual idea.”", lines: ["Outline first. Slides second."],
      beats: ["Paste your message map into a chatbot and ask: here is my audience, my time, my key message and my three points. Make an eight slide outline. For each slide, give a short sentence title, three key words, and a visual idea.", "Outline first, slides second. It is much easier to change the order of a list than to rebuild twenty slides."] },
    { type: "compare", eyebrow: "Slide titles", title: "Label, or message", left: ["🏷️", "Label", "“Storage”. “Results”. “Slide 4”."], right: ["💬", "Message", "“Wet beans attract weevils”. “Sun-drying cut losses by half”."],
      beats: ["Look closely at the slide titles.", "Many slides have label titles: storage, results, slide four. They tell the audience nothing.", "Better slides have message titles, short sentences that state the point: wet beans attract weevils. Sun drying cut losses by half. If someone reads only your titles, they should understand your whole talk. Ask A I to rewrite your titles as sentences, and check that each one supports your key message."] },
    { type: "cards", eyebrow: "Build the slides", title: "Free tools", cols: 3, cards: [["🟨", "Google Slides", "Free, works on phones, Gemini built in"], ["🟧", "PowerPoint", "Copilot can draft from an outline"], ["🟦", "Canva", "Templates and Magic design tools"]],
      beats: ["Now build the slides, in a tool you have.", "Google Slides is free, works on a phone and a computer, and has Gemini built in, on some accounts, to help draft and create images.", "PowerPoint is widely used at work, and Copilot, where available, can turn an outline into slides.", "And Canva has thousands of free templates, and Magic tools that can draft a whole deck from your outline. Whichever you use, choose a simple template, and paste your edited outline in."] },
    { type: "list", eyebrow: "Make it yours", title: "Before you move on", items: [["Replace generic text", "With your own examples and stories"], ["Check every fact and number", "Against a reliable source"], ["Cut slides that do not serve the message", "Fewer is stronger"]],
      beats: ["Before you move on, make it yours.", "Replace generic text with your own examples, your own numbers, and your own stories. A I tends to write general sentences that could be about anywhere.", "Check every fact and number against a reliable source. A I can invent statistics that sound right. One wrong number can destroy trust in your whole talk.", "And cut any slide that does not serve your message. Fewer, stronger slides always win."] },
    { type: "try", eyebrow: "Your task", title: "Your outline", items: ["Ask AI for an 8-slide outline", "Edit: cut, reorder, add your examples", "Build the slides in your tool"],
      beats: ["Your task. Pause the video.", "Paste your message map into A I, and ask for an eight slide outline with sentence titles.", "Edit the outline. Cut, reorder, and add your own examples.", "Then build the slides in Google Slides, PowerPoint or Canva. Do not worry about design yet. That is the next lesson."] }
  ]
},
{
  id: "pr3-l1", n: 3, mod: "Lesson 3", title: "Tidy the design", icon: "🎨", line: "Readable from the back of the room",
  summary: "Good slide design is about reading, not decoration. Use few words: a sentence title and a few key words or one picture, never paragraphs. Make text large, at least about 24 points, and use strong contrast such as dark text on a light background. Keep one or two fonts and a few colours throughout. Align items and leave empty space. Use one strong picture instead of many small ones. Avoid heavy animations. Ask AI to review a slide's text and suggest how to cut it, then check every slide from a distance or on a phone screen.",
  points: ["Few words, never paragraphs", "Text at least about 24 points", "Strong contrast: dark on light", "One or two fonts, few colours", "Align and leave space", "One strong picture; little animation"],
  tryIt: { title: "Fix three slides", steps: ["Pick your three wordiest slides.", "Ask AI to cut each to a sentence title and five key words.", "Check them from across the room or on your phone."] },
  glossary: [["Contrast", "The difference between text and background colours", "Black on white"], ["White space", "Empty areas that make a slide calm", "Margins around text"], ["Font", "The style of letters", "Arial, Roboto"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Tidy the design", sub: "Readable from the back of the room",
      beats: ["Welcome to lesson three. You do not need to be a designer to make good slides. You only need to remember one thing: slides are for reading, quickly, from far away. Every design rule follows from that."] },
    { type: "compare", eyebrow: "Words", title: "A page, or a signpost", left: ["📜", "A page", "Paragraphs of small text. People read instead of listening."], right: ["🪧", "A signpost", "A sentence title, a few key words or one picture. People listen to you."],
      beats: ["First, words.", "A slide full of paragraphs is a page from a book. The audience tries to read it, and stops listening to you. Then you read it aloud, and they finish before you, and get bored.", "A good slide is a signpost. A sentence title, and a few key words, or one picture. The detail comes from your voice. Ask A I: cut this slide to a sentence title and five key words. Then put the rest in your speaker notes."] },
    { type: "cards", eyebrow: "Four rules", title: "Readable slides", cols: 4, cards: [["🔠", "Big text", "24 points or more"], ["🌓", "Contrast", "Dark on light"], ["🔤", "One or two fonts", "And a few colours"], ["⬜", "Space", "Align, leave room"]],
      beats: ["Four rules make slides readable.", "Big text. At least about twenty four points, and larger for titles. If you have to make text small to fit, you have too much text.", "Strong contrast. Dark text on a light background, or light text on a dark background. Yellow on white, or red on green, cannot be read, especially on a weak projector in a bright room.", "One or two fonts, and a few colours, used the same way on every slide. Consistency looks professional and calm.", "And space. Line things up, and leave empty space around them. A crowded slide feels stressful. A calm slide invites attention."] },
    { type: "list", eyebrow: "Pictures and movement", title: "Less is more", items: [["One strong picture", "Instead of many small ones"], ["Real and relevant", "Your own photos are best"], ["Little animation", "Only to reveal points one by one"]],
      beats: ["Now pictures and movement.", "Use one strong picture instead of many small ones. A large photo of dry, clean beans says more than six tiny pictures.", "Choose real and relevant pictures. Your own photos are often best, because they are local and true.", "And use little animation. Spinning, bouncing text distracts people. The only animation most talks need is revealing points one at a time, so people listen to each one. Then check your slides from across the room, or on a small phone screen. If you cannot read it there, neither can your audience."] },
    { type: "try", eyebrow: "Your task", title: "Fix three slides", items: ["Pick your three wordiest slides", "Cut to a title and five key words", "Check from across the room"],
      beats: ["Your task. Pause the video.", "Pick your three wordiest slides.", "Ask A I to cut each one to a sentence title and five key words, and move the rest to your notes.", "Then check them from across the room, or on your phone. You will see the difference at once."] }
  ]
},
{
  id: "pr4-l1", n: 4, mod: "Lesson 4", title: "Numbers and images", icon: "📊", line: "Honest charts, responsible pictures",
  summary: "Show one message per chart and say it in the title, such as “Sun-drying halved storage losses”. Choose the right chart: bar charts compare amounts, line charts show change over time, and pie charts only for a few parts of one whole. Start bar axes at zero, label units, round numbers and show the source. AI can suggest the chart type and help turn a table into a chart, but check every number. For images, use your own photos, free licensed images or AI-generated images labelled as such; never use a real person's photo without permission or create misleading images.",
  points: ["One message per chart, in the title", "Bar to compare, line for time, pie rarely", "Bars start at zero; label units; show source", "Round numbers so they are easy to read", "Own photos, licensed images or labelled AI images", "No misleading or unpermitted images"],
  tryIt: { title: "One honest chart", steps: ["Take a small table of numbers from your topic.", "Ask AI which chart fits and what its title should say.", "Make the chart, label units and add the source."] },
  glossary: [["Bar chart", "Bars that compare amounts", "Sales by month"], ["Axis", "The line with the scale on a chart", "0 to 100"], ["Licence", "Permission to use an image or work", "Free to use with credit"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Numbers and images", sub: "Honest charts, responsible pictures",
      beats: ["Welcome to lesson four. A good chart can make a point in two seconds that a paragraph needs a minute to explain. But charts and pictures can also mislead. Today we use them clearly, and honestly."] },
    { type: "big", eyebrow: "One message", title: "Chart title: “Sun-drying halved storage losses.”", lines: ["Not “Storage losses 2025”. Say what the chart shows."],
      beats: ["Every chart should show one message, and the title should say it. Not, storage losses twenty twenty five. Instead: sun drying halved storage losses.", "When the title states the message, the audience knows what to look for. The chart becomes the proof of your sentence."] },
    { type: "cards", eyebrow: "Choose the chart", title: "The right shape for the job", cols: 3, cards: [["📊", "Bar", "Compare amounts"], ["📈", "Line", "Change over time"], ["🥧", "Pie", "Only a few parts of one whole"]],
      beats: ["Choose the right chart for the job.", "A bar chart compares amounts. Sales of three products. Losses with and without drying.", "A line chart shows change over time. Monthly savings. Prices across a year.", "And a pie chart shows parts of one whole, but only when there are a few parts. A pie with fifteen slices is impossible to read. You can paste a small table into A I and ask, which chart fits this data, and what should the title say? Then make the chart in your slides tool."] },
    { type: "list", eyebrow: "Keep it honest", title: "Four checks", items: [["Bars start at zero", "Or differences look bigger"], ["Label the units", "Shillings? Kilograms? Percent?"], ["Round the numbers", "1.2 million, not 1,213,456"], ["Show the source", "Small, at the bottom"]],
      beats: ["Keep every chart honest with four checks.", "Bars start at zero. If the scale starts at ninety, a small difference looks huge. That misleads people, even if by accident.", "Label the units. Shillings, kilograms, or percent?", "Round the numbers. One point two million is easier to read than one million, two hundred and thirteen thousand.", "And show the source, in small text at the bottom. And check every number yourself. A I can make arithmetic mistakes, or invent figures."] },
    { type: "compare", eyebrow: "Images", title: "Responsible, or risky", left: ["✅", "Responsible", "Your own photos. Free licensed images with credit. AI images labelled as AI."], right: ["⛔", "Risky", "Random internet photos. Real people without permission. AI fakes shown as real."],
      beats: ["Finally, images.", "Responsible choices: your own photos, free licensed images from sites that allow use with credit, and A I generated images that you label as A I generated.", "Risky choices: random photos copied from the internet, photos of real people without their permission, and A I images presented as real events. An image of a crowd that never happened, or a product that does not exist, can destroy trust, and can even break the law. When in doubt, use your own photo."] },
    { type: "try", eyebrow: "Your task", title: "One honest chart", items: ["Take a small table of numbers", "Ask AI for the chart type and title", "Make it, label units, add the source"],
      beats: ["Your task. Pause the video.", "Take a small table of numbers from your topic.", "Ask A I which chart fits, and what its title should say.", "Then make the chart, label the units, and add the source. One honest chart can carry your whole message."] }
  ]
},
{
  id: "pr5-l1", n: 5, mod: "Lesson 5", title: "Notes and rehearsal", icon: "🗒️", line: "AI as your practice audience",
  summary: "Speaker notes are short reminders for you, not a script to read: the slide's point, one example and a link to the next slide. AI can draft notes from your slides; shorten them into your own words. Rehearse aloud at least three times with a timer, standing up. Ask AI to act as your audience: paste your outline and ask for the ten hardest questions this audience might ask, then practise answers. Record yourself on your phone and watch for speed, filler words and reading from the screen. Learn your first two sentences and your closing by heart.",
  points: ["Notes: point, example, link", "Your words, not a script", "Rehearse aloud 3+ times, timed", "AI asks the hardest questions", "Record yourself and review", "Know your opening and close by heart"],
  tryIt: { title: "Rehearse with AI", steps: ["Write short notes for each slide.", "Ask AI for the ten hardest questions your audience might ask, and prepare answers.", "Rehearse aloud with a timer and record one run."] },
  glossary: [["Speaker notes", "Private reminders shown only to the presenter", "Below each slide"], ["Rehearse", "Practise the full talk aloud", "Three timed runs"], ["Filler words", "Sounds that fill silence", "“Eh”, “umm”, “you know”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Notes and rehearsal", sub: "AI as your practice audience",
      beats: ["Welcome to lesson five. Great presenters are not born calm. They practise. Today, you learn to prepare notes that help you, and to rehearse with A I playing your audience."] },
    { type: "compare", eyebrow: "Speaker notes", title: "A script, or reminders", left: ["📃", "A script", "Every word written. You read, your voice goes flat, eyes on the paper."], right: ["📝", "Reminders", "The point, one example, the link to the next slide."],
      beats: ["Speaker notes are private reminders. Only you see them, below each slide, or on a small card.", "Many people write a full script and read it. Their voice goes flat, their eyes stay on the paper, and the audience feels it.", "Better notes are reminders: the point of the slide, one example, and a link to the next slide. For example: wet beans attract weevils. Example: Mrs Akello's store. Next: how to test dryness. A I can draft notes from your slides, but then shorten them into your own words."] },
    { type: "big", eyebrow: "Your practice audience", title: "“You are a group of 30 farmers. Here is my talk outline. Ask me the 10 hardest questions you would ask.”", lines: ["Then practise your answers aloud."],
      beats: ["Now, here is one of the best uses of A I for presenters. Make it your practice audience. Try: you are a group of thirty farmers in Lira. Here is my talk outline. Ask me the ten hardest questions you would ask, one at a time.", "Answer each question aloud, as if you were standing in front of them. Then ask, how could my answer be clearer? When the real questions come, you will have heard most of them before."] },
    { type: "list", eyebrow: "Rehearse", title: "The method", items: [["Aloud, standing, timed", "At least three times"], ["Record one run", "On your phone"], ["Watch for", "Speed, filler words, reading the screen"], ["Know by heart", "Your first two sentences and your close"]],
      beats: ["Here is a simple rehearsal method.", "Rehearse aloud, standing up, with a timer, at least three times. Saying it in your head is not the same. Your mouth needs to practise too.", "Record one run on your phone.", "Watch it, and notice three things: your speed, your filler words like eh and umm, and whether you are reading from the screen. Most nervous speakers go too fast. Slow down, and pause after important points.", "And learn your first two sentences, and your closing, by heart. A strong start calms your nerves, and a strong close is what people remember."] },
    { type: "try", eyebrow: "Your task", title: "Rehearse with AI", items: ["Write short notes for each slide", "Ask AI for ten hard questions", "Rehearse timed, record one run"],
      beats: ["Your task. Pause the video.", "Write short reminder notes for each slide.", "Ask A I for the ten hardest questions your audience might ask, and prepare answers.", "Then rehearse aloud with a timer, and record one run. Watch it once, kindly, and pick two things to improve."] }
  ]
},
{
  id: "pr6-l1", n: 6, mod: "Lesson 6", title: "Deliver with confidence", icon: "🌟", line: "Nerves, questions and backups",
  summary: "Nerves are normal; use them. Before you start, breathe slowly, stand steady and smile. Look at people, not the screen, and speak slower than feels natural, pausing after key points. Handle questions by listening fully, repeating the question, answering briefly, and saying “I will find out” when you do not know. Plan for problems: save the file in two places and as a PDF, carry printed notes, and be ready to present from your phone or the board if the power or projector fails. Finish on time with your message and one clear action.",
  points: ["Breathe, stand steady, smile", "Look at people, not the screen", "Speak slowly; pause after key points", "Questions: listen, repeat, answer briefly", "“I will find out” is fine", "Backups: PDF, two places, printed notes"],
  tryIt: { title: "Present it", steps: ["Save your slides as a PDF in two places and print your notes.", "Present your talk to one or two people.", "Ask them what they remember most, and compare it with your key message."] },
  glossary: [["Eye contact", "Looking at people while you speak", "Three seconds per person"], ["Backup", "A second plan if something fails", "Slides as PDF on your phone"], ["Q&A", "Questions and answers after a talk", "Five minutes at the end"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Deliver with confidence", sub: "Nerves, questions and backups",
      beats: ["Welcome to the final lesson. You have a clear message, clean slides, honest charts and practice. Now, the moment itself. Let us make it calm, and even enjoyable."] },
    { type: "big", eyebrow: "Nerves", title: "Even experienced speakers feel nervous. They use it.", emoji: "💓", lines: ["Breathe slowly. Stand steady. Smile. Start with your learnt sentences."],
      beats: ["First, nerves. Almost everyone feels nervous before speaking, even people who have done it for years. A fast heartbeat is your body getting ready. It means you care.", "Before you start, breathe slowly, in for four and out for six, two or three times. Stand steady, with both feet on the ground. Smile at one friendly face. Then say your first two sentences, the ones you learnt by heart. After a strong start, the nerves usually settle."] },
    { type: "cards", eyebrow: "While you speak", title: "Three habits", cols: 3, cards: [["👀", "Look at people", "Not the screen"], ["🐢", "Slow down", "Slower than feels natural"], ["⏸️", "Pause", "After key points"]],
      beats: ["While you speak, three habits make a big difference.", "Look at people, not the screen. Hold eye contact for a few seconds with one person, then another, across the room. Glance at the slide only to point to something.", "Slow down. Speak slower than feels natural. To you it feels slow. To the audience it sounds confident and clear.", "And pause after key points. Silence gives people time to think, and tells them, this is important."] },
    { type: "list", eyebrow: "Questions", title: "Handle them calmly", items: [["Listen fully", "Do not interrupt"], ["Repeat the question", "So everyone hears it"], ["Answer briefly", "Then check: does that help?"], ["Do not know?", "“I will find out and get back to you.”"]],
      beats: ["Then, questions. Many speakers fear them. With preparation, they become the best part.", "Listen fully. Do not start answering before the person finishes.", "Repeat the question, so everyone hears it, and so you have a moment to think.", "Answer briefly, then ask, does that help?", "And if you do not know, say so. Good question. I do not know, but I will find out and get back to you. Then do it. Inventing an answer is the fastest way to lose trust."] },
    { type: "compare", eyebrow: "When things fail", title: "Panic, or a plan", left: ["😱", "No plan", "The power goes. The file will not open. The talk is over."], right: ["🧰", "A plan", "PDF on your phone and a flash disk. Printed notes. The board if needed."],
      beats: ["Finally, plan for things to fail, because sometimes they do. The power goes. The projector will not connect. The file will not open.", "With no plan, the talk is over.", "With a plan, you continue. Save your slides as a P D F, in two places, such as your phone and a flash disk, or your email. Print your notes. And be ready to present from your phone, or draw your key chart on the board. Your message never depended on the projector. It depended on you. Take the last short quiz, then the final assessment, twenty questions with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "Present it", items: ["Save as PDF in two places, print notes", "Present to one or two people", "Ask what they remember most"],
      beats: ["Your last task. Pause the video.", "Save your slides as a P D F in two places, and print your notes.", "Present your talk to one or two people, a friend, a colleague or a family member.", "Then ask them, what do you remember most? If their answer matches your key message, you have succeeded. Congratulations. You are a presenter."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
