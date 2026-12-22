// AI for Journalists and Content Writers. Short course 46 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).
// Facts checked 22 Dec 2026: Ugandan journalism code of ethics (accuracy, protect sources, prompt correction, no plagiarism);
// The Observer, 27 March 2026: Constitutional Court nullified several Computer Misuse Act sections and the criminal libel section of the Penal Code.
// Learners are told that media law changes and to ask an editor or a lawyer. This is not legal advice.

export const META = {
  slug: "ai-for-journalists", prefix: "jn", cert: "JOUR", file: "journalistsCourse", transcriptsName: "JOURNALISTS_TRANSCRIPTS",
  title: "AI for Journalists and Content Writers",
  short: "AI for Journalists",
  tagline: "Prepare better interviews, transcribe and summarise faster, check photos and claims before you publish, and be open about how you used AI. For radio, print, online and community reporters. Free, with a certificate.",
  hours: "2 hours", level: "Builder",
  heroTitle: "Faster research. Facts you can stand behind.",
  spokenToWritten: [["Chat G P T", "ChatGPT"], ["In Vid", "InVID"]],
  outcomes: [
    "Use AI for background, angles and questions, and check the facts elsewhere",
    "Transcribe and summarise interviews without changing what was said",
    "Check a photo, video or voice note before you share it",
    "Verify claims, numbers and quotes with two independent sources",
    "Write and edit in your own voice, without copying",
    "Protect sources and tell your audience how you used AI"
  ],
  audience: ["Reporters in radio, television, print and online", "Bloggers, vloggers and content writers", "Communication officers in organisations", "Journalism and mass communication students"],
  faq: [
    { q: "Will AI replace reporters?", a: "AI cannot attend the council meeting, win a source's trust or stand behind a story. It can help with the slow parts, so that you have more time for reporting." },
    { q: "Does the course explain media law?", a: "Only in general terms, and it is not legal advice. Uganda's laws on speech and online publishing have changed recently, so ask your editor or a lawyer about a sensitive story." },
    { q: "Do I need special software?", a: "No. A phone and free tools are enough. Free limits change, so the course teaches methods that work with any tool." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Research and interviews", blurb: "Find angles, prepare questions, and turn recordings into accurate notes.", lessons: [1, 2], quiz: [
    ["What is AI's best role in research?", ["Suggesting angles, questions and places to look", "Being the only source", "Writing quotes", "Deciding who is guilty"], 0, "It helps you begin. Sources give you facts."],
    ["AI gives a fact and no source. You should:", ["Treat it as a tip to be checked", "Publish it", "Name AI as an eyewitness", "Ask a friend to agree"], 0, "A tip is not a fact."],
    ["Which is a strong interview question?", ["How much was paid, and may I see the receipt?", "Are you good?", "Is it not true that everything is fine?", "No question, only a speech"], 0, "It is exact and asks for evidence."],
    ["Before you record an interview, you should:", ["Say that you are recording and why", "Hide the phone", "Promise payment", "Say nothing"], 0, "Openness builds trust. Ask your editor about rare exceptions."],
    ["AI transcribed “fifteen million” as “fifty million”. This shows that you must:", ["Listen again to every number, name and quote", "Trust the machine", "Use the bigger number", "Leave out the story"], 0, "Small mistakes can change a story."],
    ["A source asked you not to be named. Should you upload the recording to a public AI tool?", ["No, it could expose them", "Yes, quickly", "Yes, with the name in the file", "Only the first half"], 0, "Protect your source, also from tools."]
  ] },
  { title: "Verify before you publish", blurb: "Check pictures, videos, voices, claims and numbers.", lessons: [3, 4], quiz: [
    ["What does a reverse image search show?", ["Where else a picture has appeared", "Who took your phone", "The weather", "The price of the picture"], 0, "An old picture may be shared as new."],
    ["A photo of a flood is shared as “today in Kasese”. First you should:", ["Look for the original, the date and the place", "Share it to warn people", "Add a caption", "Make it brighter"], 0, "Old pictures often return during disasters."],
    ["Does an AI detection tool give proof?", ["No, it gives a hint and can be wrong", "Yes, always", "Yes, for faces", "Yes, on Sundays"], 0, "Use several checks and real sources."],
    ["What are two independent sources?", ["Two sources that did not get the information from each other", "Two people who read the same post", "Two copies of one press release", "Two AI tools"], 0, "Copies of one source count as one."],
    ["“Cases doubled” is said by an official. What should you ask?", ["From how many to how many, over what time, and who counted?", "Nothing", "Can I say tripled?", "Who is your favourite reporter?"], 0, "From 2 to 4 is also doubled."],
    ["Two sources disagree on the number of injured people. You should:", ["Report what each says, name them, and keep checking", "Choose the larger", "Take the average", "Ask AI to decide"], 0, "Be open about what is not yet known."]
  ] },
  { title: "Write and be honest", blurb: "Write in your own voice, correct mistakes and tell people how you used AI.", lessons: [5, 6], quiz: [
    ["May AI improve a quote so that it sounds better?", ["No, quotes must be what the person said", "Yes, always", "Yes, for leaders", "Yes, if it is short"], 0, "A quote is a promise to the reader."],
    ["AI rewrote another newspaper's story for you. Publishing it as your own is:", ["Plagiarism", "Research", "An exclusive", "A correction"], 0, "New words do not make it your reporting."],
    ["A headline should:", ["Match what the story can prove", "Promise more than the story has", "Hide the topic", "Be written before reporting"], 0, "Clicks do not repair lost trust."],
    ["You used AI to make an illustration. You should:", ["Label it clearly as made with AI", "Say it is a photo", "Say nothing", "Remove the date"], 0, "People must know what is real."],
    ["You published a wrong name. The right action is to:", ["Correct it quickly and openly", "Delete the page quietly", "Wait for a complaint", "Blame AI"], 0, "Prompt correction is part of the profession."],
    ["A sensitive story may break a law you are unsure about. You should:", ["Ask your editor or a media lawyer before publishing", "Ask AI and publish", "Publish at night", "Use a false name for yourself"], 0, "Media law changes, and the details matter."]
  ] }
];

export const LESSONS = [
{
  id: "jn0-l1", n: 0, mod: "Welcome", title: "Welcome to AI for Journalists", icon: "👋", line: "Faster, never careless",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "AI for Journalists", sub: "And for bloggers and content writers", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. It is good to have you here.", "This is A I for Journalists and Content Writers, a free course from Welile School of A I. You may work in a newsroom, on a community radio, or alone with a phone and a blog. In about two hours, you will learn how to use A I for the slow parts of the work, and how to protect the part that matters most. The truth."] },
    { type: "big", eyebrow: "Why this course", title: "False stories are now easy to make, and they look good.", emoji: "🌪️", lines: ["So people need careful reporters more than ever."],
      beats: ["Anyone can now make a false photo, a false voice, or a false article, in one minute. And it can look very good.", "That does not make your work less important. It makes careful reporters more important than ever. People need someone who checks."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [["Research", "Angles and questions"], ["Interviews", "Transcribe and summarise"], ["Pictures and voices", "Real, old, or false?"], ["Claims and numbers", "Two independent sources"], ["Writing", "In your own voice"], ["Ethics", "Sources, corrections, openness"]],
      beats: ["Here is our journey.", "First, research. Better angles, and better questions.", "Then, interviews. Transcribe, and summarise.", "Then, pictures and voices. Are they real, old, or false?", "Then, claims and numbers, with two independent sources.", "Then, writing, in your own voice.", "And finally, ethics. Protecting sources, correcting mistakes, and being open."] },
    { type: "big", eyebrow: "Our one rule", title: "AI can give you a tip. <span class=\"violet\">It is never a source.</span>", lines: ["Your name is on the story."],
      beats: ["Before we begin, our one rule. A I can give you a tip. It is never a source.", "It was not there. It did not see it, and it cannot be questioned. If something is important, find a person, a document, or a place that proves it. Your name is on the story. Let us begin."] }
  ]
},
{
  id: "jn1-l1", n: 1, mod: "Lesson 1", title: "Research and better questions", icon: "🔎", line: "Start wide, then go and see",
  summary: "Use AI at the beginning to understand a topic, list who is affected, find angles nobody has covered, and prepare questions. Treat every fact it gives as a tip, because it may be old, foreign or invented. Go to primary sources: budgets, court files, official reports, people who were there. For an interview, prepare open questions, one hard question, and a request for evidence. Ask AI to play the other person so that you can practise. Do not give a public tool the secrets of an unpublished investigation or the name of a source.",
  points: ["Use AI for background, angles, questions", "Every AI fact is a tip to check", "Primary sources: documents, people, places", "Open questions, and one hard one", "Ask “How do you know?” and “May I see it?”", "Keep investigations and sources out of public tools"],
  tryIt: { title: "One topic, ten questions", steps: ["Choose a local topic, such as market fees, and ask AI for five angles and who is affected.", "Mark every fact it gives, and write where you could check each one.", "Write ten interview questions, including one hard one and one that asks for a document."] },
  glossary: [["Angle", "The special side of a topic that you choose", "Market fees seen by the women who sell greens"], ["Primary source", "The original: a person, document or place", "The council's own minutes"], ["Open question", "A question that cannot be answered with yes or no", "“What happened next?”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "Better questions", sub: "Start wide, then go and see",
      beats: ["Welcome to lesson one. A good story often begins with a good question. A I does not know the answers in your town. But it can help you to find the questions."] },
    { type: "list", eyebrow: "At the start", title: "Four things to ask AI", items: [["Explain it simply", "How does a district budget work?"], ["Who is affected?", "Including those nobody asks"], ["Which angles are missing?", "Beyond the press conference"], ["Where could I check this?", "Which offices, which documents"]],
      beats: ["At the start of a story, ask A I for four things.", "Explain it simply. How does a district budget work? You will ask better questions when you understand the basics.", "Who is affected? Ask it to include those whom nobody asks. The cleaner, the pupil, the boda rider.", "Which angles are missing? Go beyond the press conference.", "And where could I check this? Which offices, and which documents? This last one is the most useful of all."] },
    { type: "compare", eyebrow: "Tip or source?", title: "Know the difference", left: ["💡", "A tip", "AI, a rumour, a forwarded message. It tells you where to look."], right: ["📄", "A source", "The minutes, the receipt, the person who was there."],
      beats: ["Please keep these two apart.", "A tip tells you where to look. A I is a tip. So is a rumour, and so is a forwarded message.", "A source can be questioned, or examined. The minutes of the council. The receipt. The person who was there. A story stands on sources, never on tips."] },
    { type: "list", eyebrow: "The interview", title: "Four kinds of question", items: [["Open", "What happened that morning?"], ["Exact", "How much, when, who signed?"], ["Proof", "How do you know? May I see it?"], ["Hard, but polite", "Residents say otherwise. Your response?"]],
      beats: ["For an interview, prepare four kinds of question.", "Open. What happened that morning? Then be quiet, and listen.", "Exact. How much, when, and who signed?", "Proof. How do you know? May I see it?", "And hard, but polite. The residents say otherwise. What is your response? Everyone who is criticised in a story deserves a real chance to answer."] },
    { type: "big", eyebrow: "Practise with AI", title: "“Play a town clerk who avoids my questions about market fees. Answer one question at a time. Then tell me where I let you escape.”", emoji: "🎭", lines: ["Ten minutes of practice, much more courage."],
      beats: ["You can also practise. Play a town clerk, who avoids my questions about market fees. Answer one question at a time. Then tell me where I let you escape.", "Ten minutes of this will give you much more courage in the real room. Use an invented official, and not a real person."] },
    { type: "big", eyebrow: "Keep it safe", title: "Do not type a source's name, or a secret investigation, into a public tool.", emoji: "🤐", lines: ["Ask general questions instead."],
      beats: ["And keep it safe. Do not type the name of a source, or the details of a secret investigation, into a public A I tool.", "Ask in general. How are contracts for road works normally approved? You learn what you need, and nobody is put in danger."] },
    { type: "try", eyebrow: "Your task", title: "One topic, ten questions", items: ["Ask for five angles on a local topic", "Mark each fact and where to check it", "Write ten questions, one of them hard"],
      beats: ["Your task. Pause the video.", "Choose a local topic, and ask A I for five angles, and who is affected.", "Mark every fact that it gives you, and write where you could check it.", "Then write ten interview questions. One should be hard, and one should ask for a document."] }
  ]
},
{
  id: "jn2-l1", n: 2, mod: "Lesson 2", title: "Transcribe and summarise", icon: "🎙️", line: "What was really said",
  summary: "Transcription tools turn sound into text and can save hours, but they make mistakes, especially with noise, accents, mixed languages, names and numbers. Tell people that you are recording. Record close to the speaker and keep the original file. After the machine transcript, listen again to every quote, name and number you plan to use. For Luganda, Luo, Runyankole and other languages, let a fluent person check. Ask AI for a summary with times, so that you can go back to the sound. A summary may leave out the most important sentence, so read the whole transcript once. Do not upload confidential recordings to a public tool.",
  points: ["Say that you are recording", "Phone close to the speaker, keep the original", "Listen again to quotes, names, numbers", "A fluent person checks local languages", "Ask for a summary with times", "Confidential recordings stay offline"],
  tryIt: { title: "Three-minute transcript", steps: ["Record a colleague for three minutes with permission, and include two names and two numbers.", "Transcribe it with a tool, then listen and mark every mistake.", "Ask for a five-line summary, and check if anything important is missing."] },
  glossary: [["Transcript", "The written words of a recording", "A page for a three-minute talk"], ["Time code", "The minute and second in a recording", "02:15"], ["Paraphrase", "Someone's meaning in your own words", "She said the fee had doubled"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "Transcribe and summarise", sub: "What was really said",
      beats: ["Welcome to lesson two. You have one hour of recording, and forty minutes until the news. A I can really help here, if you check three things."] },
    { type: "flow", eyebrow: "The method", title: "Four steps", steps: [["🎙️", "RECORD", "Close and clear"], ["⌨️", "TEXT", "The tool writes"], ["👂🏾", "LISTEN", "Quotes and numbers"], ["📝", "SUM UP", "With times"]],
      beats: ["The method has four steps.", "Record, close and clear. Say that you are recording. Put the phone near the speaker, and away from the generator.", "Let the tool write the text.", "Then listen again, to the quotes, the names and the numbers. Do not skip this.", "And sum up, with the times, so that you can always return to the sound."] },
    { type: "list", eyebrow: "Where machines slip", title: "Always listen again to these", items: [["Numbers", "Fifteen or fifty?"], ["Names", "People, villages, offices"], ["The word “not”", "One lost word turns the meaning"], ["Mixed languages", "English with Luganda or Luo"]],
      beats: ["Machines slip in the same places. Always listen again to these.", "Numbers. Was it fifteen million, or fifty million?", "Names. Of people, villages and offices.", "The word not. We did, and we did not. One lost word turns the meaning around.", "And mixed languages. In Uganda, we often move between English and our own language in one sentence. The tool gets lost. A fluent person does not."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“Summarise this transcript in 5 points. After each point, give the time and the exact words. Do not add anything that is not there.”", lines: ["Then read the whole transcript once yourself."],
      beats: ["For the summary, ask like this. Summarise this transcript in five points. After each point, give the time, and the exact words. Do not add anything that is not there.", "Then please read the whole transcript once yourself. The most important sentence in an interview is often a quiet one, near the end. A summary may drop it. A reporter will not."] },
    { type: "compare", eyebrow: "Quote or paraphrase?", title: "Keep them apart", left: ["❝", "A quote", "The exact words, checked with the sound."], right: ["🖊️", "A paraphrase", "Your words, their meaning. No quotation marks."],
      beats: ["Keep quotes and paraphrases apart.", "A quote is the exact words, checked with the sound. If you translated it, say so.", "A paraphrase is your words, with their meaning, and it has no quotation marks. A I sometimes mixes the two, and puts quotation marks around words that nobody said. That can end a career."] },
    { type: "big", eyebrow: "Confidential", title: "If exposure could hurt the person, the recording does not go online.", emoji: "🔒", lines: ["Type it yourself, or use a tool your editor has approved."],
      beats: ["Finally, some recordings are confidential. If exposure could hurt the person, the recording does not go to an online tool.", "Type it yourself, or use a tool that your editor has approved. It is slower. It is also what we promised them."] },
    { type: "try", eyebrow: "Your task", title: "Three-minute transcript", items: ["Record a colleague, with permission", "Transcribe, then mark every mistake", "Get a summary and find what is missing"],
      beats: ["Your task. Pause the video.", "Record a colleague for three minutes, with permission. Ask them to say two names, and two numbers.", "Transcribe it with a tool, then listen, and mark every mistake.", "Then ask for a summary in five lines, and see if anything important is missing."] }
  ]
},
{
  id: "jn3-l1", n: 3, mod: "Lesson 3", title: "Is this picture real?", icon: "🖼️", line: "Real, old, or false",
  summary: "Many false pictures are not made by AI. They are real pictures from another place or year. Ask four questions: where did it first appear, when, where was it taken, and who made it? Use a reverse image search such as Google Lens or TinEye. For video, take screenshots of key moments and search them, or use the free InVID verification tools on a computer. Compare signs, number plates, buildings, weather and clothes with the place. Signs of AI include strange hands, unreadable writing and details that do not match, but good fakes have none of these, and detection tools are only a hint. For a voice note, contact the person directly. If you cannot verify it, do not publish it.",
  points: ["Many false pictures are real but old", "Where first, when, where taken, who?", "Reverse image search: Google Lens, TinEye", "Video: search screenshots", "Detection tools give hints, not proof", "Not verified? Do not publish"],
  tryIt: { title: "Trace one picture", steps: ["Choose a picture from a WhatsApp group that makes a strong claim.", "Search for it with Google Lens or TinEye, and find the oldest copy you can.", "Write three lines: what is claimed, what you found, what is still unknown."] },
  glossary: [["Reverse image search", "Searching with a picture instead of words", "Google Lens"], ["Deepfake", "A false picture, video or voice of a person made with AI", "A leader “saying” something they never said"], ["Verify", "Check that something is true", "Calling the person in the voice note"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Is this picture real?", sub: "Real, old, or false",
      beats: ["Welcome to lesson three. A picture arrives in the group. It is shocking. Everyone is sharing it, and your editor is asking, do we have it? Take a breath. Let us check."] },
    { type: "big", eyebrow: "A surprise", title: "Many false pictures are real. They are just from another place, or another year.", emoji: "📅", lines: ["So begin with the oldest trick, not the newest."],
      beats: ["Here is a surprise. Many false pictures are completely real. They are just from another place, or another year.", "A flood from a different country becomes, today in Kasese. An old accident becomes, this morning on Jinja road. So check the oldest trick first, before you worry about A I."] },
    { type: "list", eyebrow: "Four questions", title: "Ask the picture", items: [["Where did it first appear?", "Reverse image search"], ["When was it taken?", "Look for the oldest copy"], ["Where was it taken?", "Signs, plates, hills, buildings"], ["Who made it?", "Find them and ask"]],
      beats: ["Ask the picture four questions.", "Where did it first appear? Use a reverse image search, such as Google Lens, or TinEye.", "When was it taken? Look for the oldest copy. If it was online in twenty nineteen, it did not happen today.", "Where was it taken? Look at the signs, the number plates, the hills and the buildings. Do they fit?", "And who made it? Find the person, ask how they got it, and ask for permission to use it."] },
    { type: "cards", eyebrow: "Made by AI?", title: "Signs, but not proof", cols: 4, cards: [["✋🏾", "Hands", "Too many fingers"], ["🪧", "Writing", "Letters that say nothing"], ["👂🏾", "Details", "Earrings, glasses, teeth"], ["💡", "Light", "Shadows that disagree"]],
      beats: ["Was it made by A I? There are some signs.", "Hands, with too many fingers.", "Writing that looks like letters, but says nothing.", "Details that do not match, like earrings, glasses and teeth.", "And light, with shadows that disagree. But be careful. A good fake has none of these signs. And a detection tool gives you a hint, not a proof. It can call a real photo false."] },
    { type: "list", eyebrow: "Video and voice", title: "Slow it down", items: [["Take screenshots", "Search the key moments"], ["Use the InVID tools", "Free, on a computer"], ["Watch the edges", "Mouth, hair, sudden cuts"], ["For a voice note", "Call the person directly"]],
      beats: ["For video and voice, slow it down.", "Take screenshots of the key moments, and search for them.", "On a computer, the free In Vid verification tools can do this for you.", "Watch the edges. The mouth, the hair, and sudden cuts.", "And for a voice note, call the person directly, on a number you already know. Voices are now very easy to copy."] },
    { type: "compare", eyebrow: "The decision", title: "When you are not sure", left: ["🚫", "Do not", "Publish it with “we cannot confirm this”."], right: ["✅", "Do", "Wait, keep checking, or report only what you can prove."],
      beats: ["And when you are not sure?", "Do not publish it, with the words, we cannot confirm this. People remember the picture, and not the warning.", "Do wait, keep checking, or report only what you can prove. Being second and right is better than being first and wrong. Fact checking groups, such as Africa Check and PesaCheck, may already have looked at it, so search their websites as well."] },
    { type: "try", eyebrow: "Your task", title: "Trace one picture", items: ["Choose a picture with a strong claim", "Find the oldest copy you can", "Write: claimed, found, still unknown"],
      beats: ["Your task. Pause the video.", "Choose a picture from a group that makes a strong claim.", "Search for it, and find the oldest copy you can.", "Then write three lines. What is claimed. What I found. And what is still unknown."] }
  ]
},
{
  id: "jn4-l1", n: 4, mod: "Lesson 4", title: "Check claims and numbers", icon: "🧾", line: "Two independent sources",
  summary: "Break a story into single claims and check each one. Use at least two independent sources, meaning that one did not get the information from the other. Ten websites copying one press release are one source. For numbers ask: how many, out of how many, compared with when, and who counted? Do the percentages yourself. Go to the original report, not a summary by AI. AI can help you list the claims in your draft and suggest what would prove them, but it cannot confirm them. With health stories use the Ministry of Health, the World Health Organization or a qualified expert, and never publish a cure claim without strong evidence. Keep a checking note for every story.",
  points: ["List the claims one by one", "Two sources that did not copy each other", "How many, out of how many, since when, who counted?", "Read the original report", "Health: official sources and qualified experts", "Keep a checking note"],
  tryIt: { title: "Mark the claims", steps: ["Take a news story or your own draft and underline every claim that can be checked.", "Ask AI to list the claims too, and compare its list with yours.", "Check three claims with two independent sources and write down where you found them."] },
  glossary: [["Independent source", "A source that did not get the information from your other source", "A witness and a hospital record"], ["Claim", "A statement that can be true or false", "“Fees rose by 40%”"], ["Press release", "News written by an organisation about itself", "A company announcing a prize"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Check claims and numbers", sub: "Two independent sources",
      beats: ["Welcome to lesson four. Readers forgive a plain sentence. They do not forgive a wrong one. So let us learn to check a story, one claim at a time."] },
    { type: "flow", eyebrow: "One by one", title: "Take the story apart", steps: [["✂️", "SPLIT", "Into single claims"], ["🔎", "CHECK", "Two sources each"], ["🗒️", "NOTE", "Where, who, when"]],
      beats: ["Take your story apart, in three steps.", "Split it into single claims. The clinic closed in March. Four nurses left. The council owes them pay. That is three claims, not one.", "Check each of them, with two sources.", "And note where you found it, who said it, and when. If someone calls to complain, you will open the note, and stay calm."] },
    { type: "compare", eyebrow: "Independent", title: "One source, or two?", left: ["1️⃣", "Still one", "Five websites that copied the same press release."], right: ["2️⃣", "Truly two", "A nurse who was there, and the council's letter."],
      beats: ["What does independent mean?", "Five websites that copied the same press release are still one source.", "A nurse who was there, and a letter from the council, are truly two, because neither got the story from the other. And two A I tools that agree are not even one. They may have read the same wrong page."] },
    { type: "list", eyebrow: "Numbers", title: "Four questions for every number", items: [["How many?", "The real number, not only a percentage"], ["Out of how many?", "20 of 40, or 20 of 4,000?"], ["Compared with when?", "Last month, or ten years ago?"], ["Who counted?", "And how?"]],
      beats: ["Ask four questions about every number.", "How many? The real number, and not only a percentage. If cases rose from two to four, they doubled. But it is still four.", "Out of how many? Twenty of forty is half. Twenty of four thousand is something else.", "Compared with when? Last month, or ten years ago?", "And who counted, and how? Then do the sum yourself, with a calculator."] },
    { type: "big", eyebrow: "Health stories", title: "Never publish a cure from one voice, one product, or one AI answer.", emoji: "🩺", lines: ["Ask the Ministry of Health, the WHO, or a qualified expert with no product to sell."],
      beats: ["Health stories need special care, because a wrong sentence can hurt someone.", "Never publish a cure that comes from one voice, one product, or one A I answer. Ask the Ministry of Health, the World Health Organization, or a qualified expert, who has no product to sell. And add where people can get real help."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“List every claim in my draft that can be checked. For each one, say what kind of evidence would prove it. Do not tell me if it is true.”", lines: ["It makes the list. You do the checking."],
      beats: ["A I can help you with the list. List every claim in my draft that can be checked. For each one, say what kind of evidence would prove it. Do not tell me if it is true.", "It makes the list, and you do the checking. It will often find a small claim that you did not notice, because you were already sure of it."] },
    { type: "try", eyebrow: "Your task", title: "Mark the claims", items: ["Underline every claim in one story", "Compare your list with AI's list", "Check three claims with two sources"],
      beats: ["Your task. Pause the video.", "Take a news story, or your own draft, and underline every claim that can be checked.", "Ask A I to list the claims too, and compare the two lists.", "Then check three of them, with two independent sources, and write down where you found them."] }
  ]
},
{
  id: "jn5-l1", n: 5, mod: "Lesson 5", title: "Write in your own voice", icon: "✍🏾", line: "Your reporting, your words",
  summary: "Write the first version yourself from your notes, even if it is rough, because the story is in what you saw. Then use AI as an editor: shorter sentences, simpler words, a missing question, five headline ideas. Tell it to keep every fact, name, number and quote unchanged, and compare the result with your notes. Never use AI to rewrite another outlet's story as your own; that is plagiarism. Credit others and link to them. Headlines must match what the story proves. For translation, a fluent person checks before publication.",
  points: ["First draft from your own notes", "AI as editor, not reporter", "Facts, names, numbers and quotes stay unchanged", "Rewriting others' stories is plagiarism", "Headlines match the proof", "A fluent person checks translations"],
  tryIt: { title: "Edit, do not replace", steps: ["Write 150 words from your own notes about something you saw this week.", "Ask AI to suggest edits as a list, without rewriting it, and accept only those you agree with.", "Ask for five headlines, and reject any that promise more than you can prove."] },
  glossary: [["Plagiarism", "Presenting another person's work as yours", "Copying a story and changing some words"], ["Attribution", "Saying where information comes from", "“According to the council's minutes…”"], ["Clickbait", "A headline that promises more than the story gives", "“You will not believe…”"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Write in your own voice", sub: "Your reporting, your words",
      beats: ["Welcome to lesson five. The smell of the market after rain. The silence, when somebody asked about the money. A I was not there. You were. So the first words must be yours."] },
    { type: "flow", eyebrow: "The order matters", title: "You first, then the editor", steps: [["📓", "YOU", "A rough first draft"], ["🧑🏾‍🏫", "AI", "Suggests edits"], ["✅", "YOU", "Accept, reject, check"]],
      beats: ["The order matters.", "You write a rough first draft, from your own notes.", "A I suggests edits, like a patient colleague.", "And you accept, reject and check. If A I writes first, you spend your time looking for its mistakes. If you write first, it spends its time looking for yours."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“Suggest edits as a list: long sentences, unclear words, missing questions. Do not change any fact, name, number or quote. Do not rewrite the story.”", lines: ["Simple English is good journalism."],
      beats: ["Ask like this. Suggest edits as a list. Long sentences, unclear words, and missing questions. Do not change any fact, name, number or quote. Do not rewrite the story.", "Because you asked for a list, you stay in control. And do not be afraid of simple English. A listener on the radio hears each sentence only once."] },
    { type: "compare", eyebrow: "A line you do not cross", title: "Follow up, or copy?", left: ["🚫", "Copying", "“Rewrite this newspaper's story so nobody notices.”"], right: ["✅", "Following up", "Credit them, call the sources, add something new."],
      beats: ["Here is a line that you do not cross.", "Copying. Rewrite this story from another newspaper, so nobody notices. That is plagiarism, even if every word is new. Somebody else did that work.", "Following up. Give them credit, call the sources yourself, and add something new. A voice from your own district, for example. That is journalism."] },
    { type: "list", eyebrow: "Headlines", title: "Promise only what you can prove", items: [["Weak", "“Shock as clinic is abandoned!”"], ["Better", "“Clinic closed since March, nurses unpaid”"], ["The test", "Can I point to the sentence that proves it?"]],
      beats: ["Headlines promise only what you can prove.", "Weak. Shock, as clinic is abandoned. Who is shocked? And is it abandoned?", "Better. Clinic closed since March, nurses unpaid. It is short, and every word can be proved.", "So here is the test. Can I point to the sentence in my story that proves this headline? If not, write another one."] },
    { type: "big", eyebrow: "Other languages", title: "A machine translation is a draft, not a story.", emoji: "🗣️", lines: ["A fluent person reads it before it goes on air."],
      beats: ["Many of us work in more than one language. A I can give you a quick draft in Luganda, Runyankole or Swahili. But a draft is not a story.", "Some words, about illness, land, or respect for the dead, can go badly wrong. So a fluent person reads it aloud, before it goes on air."] },
    { type: "try", eyebrow: "Your task", title: "Edit, do not replace", items: ["Write 150 words from your own notes", "Ask for a list of edits, accept some", "Get five headlines and reject the loud ones"],
      beats: ["Your task. Pause the video.", "Write one hundred and fifty words, from your own notes, about something you saw this week.", "Ask A I for a list of edits, and accept only those that you agree with.", "Then ask for five headlines, and reject any that promise more than you can prove."] }
  ]
},
{
  id: "jn6-l1", n: 6, mod: "Lesson 6", title: "Ethics, sources and openness", icon: "🤝🏾", line: "Trust is the job",
  summary: "Uganda's journalism code asks for accuracy, protection of sources, prompt correction and no plagiarism, and AI changes none of these. Protect sources: no names, recordings or locations in public tools, and take care with details that reveal a person. Take special care with children, victims and patients. Tell your audience when AI played a real part, such as a translation, an illustration or a synthetic voice, and never show an AI picture as a news photo. Correct mistakes quickly and visibly. The law matters too: rules on online speech changed in March 2026 when the Constitutional Court struck down several sections of the Computer Misuse Act and the crime of libel, while other laws, including civil defamation and data protection, still apply. For a sensitive story, ask your editor or a media lawyer.",
  points: ["The code did not change: accuracy, sources, correction", "No source names in public tools", "Extra care for children, victims, patients", "Label AI images, voices and translations", "Correct quickly and openly", "Law changes: ask an editor or lawyer"],
  tryIt: { title: "Your AI promise", steps: ["Write a five-line public note: how you use AI, what you never do, and how people can report a mistake.", "Write a model correction for an invented error.", "Ask an editor or colleague to read both, and publish the note."] },
  glossary: [["Disclosure", "Telling people openly", "“This illustration was made with AI”"], ["Correction", "An open repair of a mistake", "“We wrongly gave the name as…”"], ["Defamation", "Harming someone's name with a false statement", "Calling a person a thief without proof"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "Ethics and openness", sub: "Trust is the job",
      beats: ["Welcome to the final lesson. You can lose a phone, and buy another one. If you lose your audience's trust, there is no shop for that."] },
    { type: "cards", eyebrow: "What did not change", title: "The old rules still hold", cols: 4, cards: [["🎯", "Accuracy", "Check before you publish"], ["🤐", "Sources", "Protect them"], ["🛠️", "Correction", "Quick and open"], ["✍🏾", "Your own work", "No plagiarism"]],
      beats: ["The tools are new. The rules are not. The code of ethics for Ugandan journalists already covers what we need.", "Accuracy. Check before you publish.", "Sources. Protect them.", "Correction. Quick, and open.", "And your own work. No plagiarism. Nothing in A I cancels any of these."] },
    { type: "list", eyebrow: "Protect people", title: "Before you type or upload", items: [["Sources", "No names, voices or places"], ["Small details", "“The only female driver at the depot” is a name"], ["Children and victims", "Do not identify them"], ["Patients", "Health details stay private"]],
      beats: ["Before you type, or upload, think of the people.", "Sources. No names, no voices, and no places.", "Small details. The only female driver at the depot, is as clear as a name.", "Children and victims. Do not identify them, also not through a parent or a school.", "And patients. Their health details stay private, unless they truly choose to speak. Ask twice."] },
    { type: "list", eyebrow: "Be open", title: "When should you say “we used AI”?", items: [["Say it", "Images, voices, translations, large parts of a text"], ["No need", "Spelling, or a headline idea"], ["Never", "An AI picture shown as a news photo"]],
      beats: ["When should you tell your audience that you used A I?", "Say it for images, voices, translations, and large parts of a text. One line is enough. This illustration was made with A I.", "There is no need for a corrected spelling, or an idea for a headline, unless your newsroom's rule says so.", "And never show an A I picture as a news photo. Not even for an event that really happened."] },
    { type: "big", eyebrow: "When you are wrong", title: "“Yesterday we said the clinic closed in May. It closed in March. We are sorry.”", emoji: "🛠️", lines: ["Say what was wrong, what is right, and do it quickly."],
      beats: ["You will make mistakes. Everyone does. What matters is the next hour.", "Yesterday we said that the clinic closed in May. It closed in March. We are sorry. Say what was wrong, say what is right, and do it quickly, in the same place where people saw the mistake. Do not blame the A I. You pressed the button."] },
    { type: "big", eyebrow: "The law moves", title: "In March 2026, the Constitutional Court struck down several sections of the Computer Misuse Act.", emoji: "⚖️", lines: ["Other laws still apply. For a sensitive story, ask your editor or a media lawyer."],
      beats: ["The law also moves. In March twenty twenty six, Uganda's Constitutional Court struck down several sections of the Computer Misuse Act, a law about what people do and say online.", "That does not mean that everything is allowed. A person can still go to court if you harm their name with something false, and laws on private data still apply. This course is not legal advice. For a sensitive story, ask your editor, or a media lawyer, before you publish."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass"],
      beats: ["You can now research, interview, transcribe, verify, write and publish with care.", "Take the last short quiz, then the final assessment, twenty questions, with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "Your AI promise", items: ["Write five lines on how you use AI", "Write a model correction", "Ask a colleague to read both, then publish"],
      beats: ["Your last task. Pause the video.", "Write a public note of five lines. How I use A I, what I never do, and how people can report a mistake.", "Write a model correction, for an invented error.", "Then ask a colleague to read both, and publish the note. Well done. Your readers are in careful hands."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
