// Make Short Videos with AI. Short course 47 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: 'short-videos-with-ai', prefix: 'sv', cert: 'VIDS', file: 'shortVideosCourse', transcriptsName: 'SHORT_VIDEOS_TRANSCRIPTS',
  title: 'Make Short Videos with AI: Script, Film, Edit and Post',
  short: 'Short Videos with AI',
  tagline: 'Plan hooks and scripts with AI, film clearly on your phone, edit and caption for TikTok, Reels, Shorts and WhatsApp status, and post a month of ideas honestly and safely. Free, with a certificate.',
  hours: '2 hours', level: 'Beginner',
  heroTitle: 'One phone, one idea, one minute that people watch.',
  spokenToWritten: [['Chat G P T', 'ChatGPT'], ['What\'s App', 'WhatsApp'], ['Tik Tok', 'TikTok'], ['You Tube', 'YouTube'], ['Cap Cut', 'CapCut']],
  outcomes: [
    'Choose a clear audience and goal for each video',
    'Write strong hooks and simple scripts with AI',
    'Film steady, well lit video with clear sound on a phone',
    'Trim, caption and finish a video in a free editing app',
    'Post consistently, read results and improve',
    'Respect privacy, music and copyright, and label AI content honestly'
  ],
  audience: ['Business owners and traders', 'Young creators', 'Teachers, churches and community groups', 'Anyone who wants to share useful messages on a phone'],
  faq: [
    { q: 'Do I need an expensive phone?', a: 'No. Good light, a quiet place and a steady hand matter more than the phone.' },
    { q: 'Must I show my face?', a: 'No. You can show your hands, your product, your work or text with your voice.' },
    { q: 'Which apps are needed?', a: 'Your phone camera, a free editor such as CapCut or the editor inside TikTok or Instagram, and any chatbot.' },
    { q: 'Will my videos go viral?', a: 'Nobody can promise that. The course teaches clear, useful videos and steady improvement.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%.' }
  ]
};

export const MODULES = [
  { title: 'Ideas and scripts', blurb: 'Know who you are talking to, hook them and say one thing well.', lessons: [1, 2], quiz: [
    ['What should you decide before filming?', ['Audience and goal', 'Only the song', 'The number of likes', 'Nothing'], 0, 'Who it is for and what it should do.'],
    ['How many main ideas should a short video have?', ['One', 'Ten', 'As many as possible', 'None'], 0, 'One clear idea.'],
    ['What is a hook?', ['The opening that gives a reason to keep watching', 'A tripod', 'A hashtag only', 'The end credits'], 0, 'The first seconds.'],
    ['Which hook is strongest and honest?', ['"Three mistakes that spoil your chapati dough"', '"Hello, welcome to my page"', '"Watch or bad luck"', '"You will be rich tomorrow"'], 0, 'Specific and truthful.'],
    ['A simple script shape is:', ['Hook, value, action', 'End, middle, start', 'Music only', 'Price only'], 0, 'Three parts.'],
    ['AI writes a script. You should:', ['Say it in your own words and check facts', 'Read it without looking', 'Post the text only', 'Claim anything it says'], 0, 'Make it yours.']
  ] },
  { title: 'Film and edit', blurb: 'Clear picture, clean sound, tight cuts and captions.', lessons: [3, 4], quiz: [
    ['Which usually matters most for viewers to stay?', ['Clear sound', 'An expensive phone', 'Long intro', 'Many filters'], 0, 'People leave poor sound.'],
    ['Where should the main light be?', ['In front of the subject', 'Behind the subject', 'Off', 'Inside the camera bag'], 0, 'Face the light.'],
    ['For most short video apps, film:', ['Vertically', 'Upside down', 'Only horizontally', 'With the lens covered'], 0, 'Vertical fits phones.'],
    ['Why add captions?', ['Many watch with sound off and it helps access', 'To cover the face', 'To lengthen the video', 'No reason'], 0, 'Readable for all.'],
    ['What should you do with long pauses?', ['Cut them', 'Add more', 'Repeat them', 'Keep every one'], 0, 'Keep it tight.'],
    ['Auto captions should be:', ['Checked and corrected', 'Trusted fully', 'Deleted', 'Hidden'], 0, 'Names are often wrong.']
  ] },
  { title: 'Post, learn and stay safe', blurb: 'Consistency, honest results, permission and labels.', lessons: [5, 6], quiz: [
    ['Which is a good posting habit?', ['A realistic, regular schedule', 'Fifty in one day then stop', 'Only once a year', 'Copying others daily'], 0, 'Consistency.'],
    ['Which number shows if the opening works?', ['How many stayed past the first seconds', 'Battery level', 'Phone price', 'File name'], 0, 'Retention.'],
    ['Before filming a person or child you should:', ['Get permission, and a parent\'s for a child', 'Film secretly', 'Post first', 'Ignore it'], 0, 'Respect privacy.'],
    ['Using someone\'s video as your own is:', ['Fine', 'Wrong and may break copyright', 'Required', 'A hook'], 1, 'Make your own.'],
    ['A realistic AI-generated scene should be:', ['Labelled as AI', 'Presented as real', 'Used to mislead', 'Hidden'], 0, 'Be honest.'],
    ['A message offers to pay you if you first send a fee. It is:', ['Likely a scam', 'A contract', 'A law', 'A prize'], 0, 'Do not pay.']
  ] }
];

export const LESSONS = [
{
  id: 'sv0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Short Videos with AI', icon: '👋', line: 'One phone, one idea',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Make Short Videos with AI', sub: 'Script, film, edit and post from your phone', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: ['Hello, and welcome. We are very glad you have joined us. If you have ever wanted to make a video but did not know where to start, or felt shy about it, this course is for you.', 'This is Make Short Videos with A I, a free course from Welile School of A I. In about two hours you will plan, film, edit and post a short video using your phone, with A I helping you think and write. There is no need to buy anything before you begin. Learn the steps first, try them with what you already have, and improve your tools later only if you need to.'] },
    { type: 'big', eyebrow: 'Why this course', title: 'A short video can show your work to people who have never met you.', emoji: '🎬', lines: ['Useful and honest beats fancy.'],
      beats: ['A tailor can show a finished dress. A farmer can show fresh produce. A teacher can explain one idea. A community group can share a health reminder. All of this fits in less than a minute. People buy from those they can see and trust, and a phone lets you be seen far beyond your street.', 'You do not need a studio or a famous face. You need one clear idea, good light, clear sound and something true that helps the viewer. That is what we will practise. Think of the last short video that taught you something. Somebody took a few minutes to share what they knew, and it reached you.'] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['What works', 'Audience, goal and one idea'], ['Hooks and scripts', 'With AI as your writing partner'], ['Film on your phone', 'Light, sound and framing'], ['Edit and caption', 'Tight, clear and readable'], ['Post and improve', 'A plan and the numbers'], ['Stay honest and safe', 'Permission, music, AI labels']],
      beats: ['Here is our journey. Each lesson builds one piece of the same video, so by the end you have something real to share.', 'First, what makes a short video work.', 'Then, hooks and scripts.', 'Then, filming on your phone.', 'Then, editing and captions.', 'Then, posting and improving.', 'And finally, staying honest and safe.'] },
    { type: 'big', eyebrow: 'Our one rule', title: 'AI helps you plan. <span class="violet">The video must be true.</span>', lines: ['Your face is optional. Your honesty is not.'],
      beats: ['Our one rule. A I can help you plan and write, but what you show and claim must be true. You do not have to show your face if you do not want to. Keep your phone close, and let us begin. This matters because viewers trust what they see, and that trust is easy to lose and hard to win back.'] }
  ]
},
{
  id: 'sv1-l1', n: 1, mod: 'Lesson 1', title: 'What makes a short video work', icon: '🎯', line: 'One viewer, one goal, one idea',
  summary: 'Before filming, decide who the video is for, what you want them to do or know, and the one idea it carries. Useful videos teach, show, answer a question or tell a small true story. Keep them short and get to the point. Study videos you enjoyed and note why, without copying. Ask AI for ideas from your audience and their questions.',
  points: ['One audience, one goal, one idea', 'Teach, show, answer or tell a true story', 'Get to the point quickly', 'Learn from others without copying', 'Ask AI for ideas from real customer questions'],
  tryIt: { title: 'Ten ideas', steps: ['Describe your viewer in one sentence.', 'List five questions they often ask.', 'Ask AI for ten video ideas and pick three.'] },
  glossary: [['Audience', 'The people the video is for', 'Mothers who buy school uniforms'], ['Goal', 'What you want viewers to do', 'Send a WhatsApp message'], ['Niche', 'A focused topic you are known for', 'Easy home repairs']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'What makes a short video work', sub: 'One viewer, one goal, one idea', beats: ['Welcome to lesson one. Before we touch the camera, we decide what the video is for. This one habit separates videos people watch from videos people skip. It costs nothing, and it takes about two minutes.'] },
    { type: 'flow', eyebrow: 'Decide first', title: 'Three questions', steps: [['👥', 'WHO', 'Who is it for?'], ['🎯', 'GOAL', 'What should they do?'], ['💡', 'IDEA', 'What one thing?']],
      beats: ['Ask three questions before every video.', 'Who is it for? Picture one real person, such as a parent looking for school uniforms. The more clearly you can picture that person, the easier it is to choose your words and pictures.', 'What should they do or know after watching? Perhaps send you a message, or try a tip. Choose one action only, because asking for five usually gets none.', 'And what is the one idea? If you have three ideas, you have three videos. Save the others in a list on your phone for another day.'] },
    { type: 'cards', eyebrow: 'Four useful kinds', title: 'What can you share?', cols: 4, cards: [['📚', 'Teach', 'A quick tip'], ['👀', 'Show', 'Your work or process'], ['❓', 'Answer', 'A common question'], ['📖', 'Story', 'Something true']],
      beats: ['Most helpful videos are one of four kinds. You can mix them over time, so your page stays fresh.', 'You teach a quick tip.', 'You show your work, such as cloth becoming a dress.', 'You answer a question people often ask you.', 'Or you tell a short true story, such as how you started. People enjoy seeing real effort.'] },
    { type: 'compare', eyebrow: 'See the difference', title: 'About you, or for them?', left: ['📢', 'About me', '"We are the best shop in town. Come now."'], right: ['🤝', 'For them', '"How to check school shoe size at home before you buy."'],
      beats: ['Compare these two videos.', 'We are the best shop in town, come now. Many people have heard that before, and they scroll past.', 'How to check your child\'s shoe size at home before you buy. That helps a parent today, and they remember who helped them. The difference is small in effort and large in effect. One talks about the seller, the other serves the viewer.'] },
    { type: 'big', eyebrow: 'Ask AI', title: '"My viewers are parents buying school shoes. Give me ten short video ideas that answer their questions."', lines: ['Pick three you can film this week.'],
      beats: ['A I is very good at ideas when you describe your viewer. For example, my viewers are parents buying school shoes, give me ten short video ideas that answer their questions. Some ideas will not fit your business. Keep the three you can honestly film this week. You can also ask it which question a new customer would be too shy to ask. Those often make the best videos, because many people are wondering the same thing.'] },
    { type: 'list', eyebrow: 'Learn from others', title: 'Watch with a notebook', items: [['What stopped you scrolling?', 'The first picture or words'], ['Why did you stay?', 'The promise or story'], ['What did you do next?', 'Save, share or message']],
      beats: ['Watch videos you enjoyed, this time as a student. Do this with five videos, and you will start to see patterns in your own community.', 'What made you stop scrolling?', 'Why did you stay to the end?', 'And what did you do afterwards? Borrow the lesson, not the video itself.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Ten ideas', items: ['Describe your viewer', 'List 5 questions they ask', 'Get 10 ideas and pick 3'],
      beats: ['Your task. Pause the video.', 'Describe your viewer in one sentence, list five questions they ask, get ten ideas, and choose three. If you do not have a business, choose a topic you know well, such as cooking, farming or your studies.'] }
  ]
},
{
  id: 'sv2-l1', n: 2, mod: 'Lesson 2', title: 'Hooks and scripts', icon: '✍️', line: 'Earn the first three seconds',
  summary: 'The hook is the first line and picture; it should promise something specific and true. A simple script is hook, value and action. Write as you speak, in short sentences; 30 seconds is roughly 70 to 80 spoken words. Plan what is seen beside what is said. Ask AI for several hooks and a short script, then rewrite in your own voice and check every claim. End with one clear action.',
  points: ['Specific, honest hook', 'Hook, value, action', 'About 70 to 80 words for 30 seconds', 'Plan picture beside words', 'AI drafts; you rewrite', 'One action at the end'],
  tryIt: { title: 'One script', steps: ['Pick one idea from lesson one.', 'Ask AI for five hooks and choose the most honest one.', 'Write a 30 second script with shots beside each line.'] },
  glossary: [['Hook', 'The opening that makes people stay', '"Stop washing your jeans like this"'], ['Script', 'The words and shots planned', 'Line and picture'], ['Call to action', 'What you ask the viewer to do', '"Send me a message"']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Hooks and scripts', sub: 'Earn the first three seconds', beats: ['Welcome to lesson two. People decide very quickly whether to stay. Your first line and first picture do that work. We will also plan the words, so that you never stand in front of the camera wondering what to say.'] },
    { type: 'compare', eyebrow: 'The hook', title: 'Weak or strong', left: ['😴', 'Weak', '"Hi guys, welcome back, today I want to talk about something."'], right: ['⚡', 'Strong', '"Your beans keep getting weevils? Try this before you store them."'],
      beats: ['Listen to the difference. The hook is both what you say and what is seen, so make the first picture interesting too.', 'Hi guys, welcome back, today I want to talk about something. By now many have left.', 'Your beans keep getting weevils? Try this before you store them. In one sentence, the right viewer knows this is for them. Just make sure the video really answers it.'] },
    { type: 'flow', eyebrow: 'A simple shape', title: 'Hook, value, action', steps: [['🪝', 'HOOK', '3 seconds'], ['🎁', 'VALUE', 'The help you promised'], ['👉', 'ACTION', 'One next step']],
      beats: ['Use a simple shape. You will find it in many good stories and adverts once you start looking.', 'The hook, a few seconds that name the problem or promise.', 'The value, the tip, the steps or the story you promised.', 'And the action, one thing to do next, such as save this, or send me a message. If the video runs long, shorten the middle before you touch the end.'] },
    { type: 'big', eyebrow: 'Length', title: '30 seconds is about <span class="violet">70 to 80 words.</span>', lines: ['Short sentences. Words you would really say.'],
      beats: ['Thirty seconds of speech is only about seventy to eighty words. That is less than people think. Write short sentences, use words you would really say to a friend, and cut anything that does not help the viewer. Read it aloud with a timer. If your idea needs much more than that, split it into two videos and tell viewers the second is coming.'] },
    { type: 'list', eyebrow: 'Plan the shots', title: 'Words beside pictures', items: [['Line 1', 'Close up of the problem'], ['Line 2 and 3', 'Hands doing each step'], ['Last line', 'The result and your contact']],
      beats: ['Beside each line, write what the viewer will see. This is called a shot list, and even professionals use one.', 'For the first line, a close picture of the problem.', 'For the middle, your hands doing each step.', 'And for the last line, the result, with a way to reach you. This small plan makes filming much faster.'] },
    { type: 'big', eyebrow: 'Ask AI', title: '"Give me five honest hooks and a 30-second script about storing beans. Simple English, with shot ideas."', lines: ['Then say it your way.'],
      beats: ['Ask A I for five honest hooks and a thirty second script with shot ideas. Then rewrite it the way you speak, in your language if your viewers prefer it. Check every fact, especially anything about health, money or safety. If a hook promises more than the video gives, change the hook. Viewers who feel tricked do not come back.'] },
    { type: 'try', eyebrow: 'Your task', title: 'One script', items: ['Pick one idea', 'Choose an honest hook', 'Write words and shots'],
      beats: ['Your task. Pause the video.', 'Take one idea, choose an honest hook, and write a thirty second script with the shots beside each line. Read it aloud twice. You will hear where it is stiff.'] }
  ]
},
{
  id: 'sv3-l1', n: 3, mod: 'Lesson 3', title: 'Film clearly on your phone', icon: '📱', line: 'Light, sound and steady framing',
  summary: 'Clean the lens. Face a window or soft outdoor light, not with the light behind you. Choose a quiet place and hold the phone close enough to hear clearly. Film vertically, steady the phone against something or use a stand, and keep the head and key object away from the edges where app buttons sit. Film short clips, one per line, with a second of pause at each end. Vary close and wide shots. Get permission from people in the frame.',
  points: ['Clean lens', 'Face the light', 'Quiet place, close microphone', 'Vertical and steady', 'Short clips, one per line', 'Permission from people shown'],
  tryIt: { title: 'Test shots', steps: ['Film ten seconds facing a window and ten with your back to it.', 'Compare them and listen with earphones.', 'Film your script as short clips.'] },
  glossary: [['Framing', 'What is inside the picture and where', 'Head near the upper third'], ['Clip', 'One short piece of video', 'Step two'], ['Vertical', 'Phone held upright', '9 by 16']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Film clearly on your phone', sub: 'Light, sound and steady framing', beats: ['Welcome to lesson three. Now we film. Good video from a simple phone is mostly about light, sound and a steady hand. You will not need special lamps or microphones. We will use what is around you.'] },
    { type: 'compare', eyebrow: 'Light', title: 'Face the light', left: ['🌑', 'Light behind you', 'Your face is dark, the window is bright.'], right: ['☀️', 'Light in front', 'Faces and products look clear and natural.'],
      beats: ['Light is free, and it makes the biggest difference to the picture.', 'If the window or sun is behind you, the camera makes your face dark.', 'Turn around so the light falls on your face or your product. Soft light, near a window or in open shade, is kinder than harsh midday sun. Face a window from the side or the front, and check the screen before you start.'] },
    { type: 'list', eyebrow: 'Sound', title: 'Make your voice clear', items: [['Choose a quiet place', 'Away from road and radio'], ['Stay close', 'Phone about an arm\'s length or less'], ['Test first', 'Listen with earphones'], ['Earphone microphone', 'Helps if you have one']],
      beats: ['Viewers forgive an ordinary picture, but they leave when they cannot hear.', 'Choose a quiet place, away from traffic, generators and radios. Close a door or wait until the noise passes.', 'Keep the phone close to you.', 'Record a short test and listen with earphones.', 'If you have earphones with a microphone, they often help, especially outdoors.'] },
    { type: 'cards', eyebrow: 'Framing', title: 'Steady and vertical', cols: 4, cards: [['↕️', 'Vertical', 'Hold it upright'], ['🧱', 'Steady', 'Lean on a wall or stand'], ['🔍', 'Close', 'Show the detail'], ['🧼', 'Clean lens', 'Wipe it first']],
      beats: ['Then frame it well. These four habits cost nothing.', 'Hold the phone upright, because that is how most people watch.', 'Keep it steady, lean it on a wall, a box or a simple stand.', 'Get close enough to show the detail that matters.', 'And wipe the lens first. A pocket or a finger leaves a haze that spoils many videos.'] },
    { type: 'big', eyebrow: 'Film in pieces', title: 'One line, one clip.', lines: ['A mistake costs you one line, not the whole video.'],
      beats: ['Do not try to do it all in one take. Film one line at a time, and pause for a second before and after. If you make a mistake, you repeat only that line. It is much easier, especially if you feel shy. It also gives you more choices when you edit, because each line can be trimmed on its own.'] },
    { type: 'list', eyebrow: 'Shy of the camera?', title: 'You have options', items: [['Show your hands', 'And speak over them'], ['Show the product', 'With text on screen'], ['Record voice later', 'In a quiet room'], ['Practise', 'The first ten are the hardest']],
      beats: ['Feeling shy is very normal. Many successful small business videos show only hands, work and results.', 'You can film only your hands at work.', 'Or show the product, with words on the screen.', 'Or add your voice later in a quiet room.', 'And if you do want to appear, practise. The first few feel strange to almost everyone, and it gets easier.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Test shots', items: ['Compare facing and backing the light', 'Listen with earphones', 'Film your script in clips'],
      beats: ['Your task. Pause the video.', 'Film a test facing the light and one against it, listen to the sound, and then film your script, one line per clip. If anyone else is in the picture, ask them first.'] }
  ]
},
{
  id: 'sv4-l1', n: 4, mod: 'Lesson 4', title: 'Edit and caption', icon: '✂️', line: 'Tight, readable and finished',
  summary: 'In a free editor, put clips in order, trim silence and mistakes, and cut anything that does not serve the idea. Add captions, check auto captions carefully, and keep text large, short, high contrast and away from the edges. Use music quietly and only music you are allowed to use. Avoid heavy effects. Watch once with sound off and once with sound on, then export in good quality.',
  points: ['Order, trim and cut', 'Captions, checked by you', 'Large, high-contrast text inside safe area', 'Music quiet and permitted', 'Few effects', 'Watch with and without sound'],
  tryIt: { title: 'Finish one video', steps: ['Join your clips and trim the gaps.', 'Add captions and fix every mistake.', 'Watch with sound off, then export.'] },
  glossary: [['Trim', 'Cut the start or end of a clip', 'Remove "um"'], ['Captions', 'Text of what is said', 'Subtitles on screen'], ['Export', 'Save the finished video', 'Save to gallery']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Edit and caption', sub: 'Tight, readable and finished', beats: ['Welcome to lesson four. Editing is where a set of clips becomes a video. The main skill is not adding things. It is taking things away. You can do all of it on the same phone, sitting down, in less than half an hour once you have practised.'] },
    { type: 'flow', eyebrow: 'The order of work', title: 'Four steps', steps: [['📥', 'ARRANGE', 'Clips in order'], ['✂️', 'TRIM', 'Cut gaps'], ['💬', 'CAPTION', 'Add text'], ['📤', 'EXPORT', 'Save it']],
      beats: ['Work in four steps, using a free editor such as Cap Cut, or the editor inside the app where you post. Do it soon after filming, while you still remember which clip was the good one.', 'Put your clips in order.', 'Trim the silent gaps, the ums and the mistakes.', 'Add captions.', 'Then export, which means save the finished video.'] },
    { type: 'compare', eyebrow: 'Cut bravely', title: 'Long or tight', left: ['🐢', 'Long', 'Ten seconds of greeting before anything happens.'], right: ['🚀', 'Tight', 'The problem appears in the first second.'],
      beats: ['Be brave with cutting.', 'A long greeting at the start loses viewers before the good part.', 'Start on the problem or the action. If a sentence can be removed and the video still makes sense, remove it. Then watch from the beginning as if you were a stranger, and notice the moment you feel bored. That is where to cut.'] },
    { type: 'list', eyebrow: 'Captions', title: 'Make words readable', items: [['Check auto captions', 'Names and local words are often wrong'], ['Short lines', 'A few words at a time'], ['Strong contrast', 'Light text on a dark background'], ['Keep from the edges', 'App buttons cover them']],
      beats: ['Captions matter, because many people watch with the sound off, and some cannot hear. A clear caption can also help your video to be understood by people who speak a different first language.', 'Automatic captions save time, but check them, since names, numbers and local words are often wrong.', 'Show only a few words at a time.', 'Make the text stand out from the background.', 'And keep it away from the bottom and right edge, where app buttons cover it.'] },
    { type: 'cards', eyebrow: 'Music and effects', title: 'Less is more', cols: 3, cards: [['🔉', 'Quiet music', 'Under your voice'], ['✅', 'Allowed music', 'From the app library'], ['🎛️', 'Few effects', 'Do not distract']],
      beats: ['Music can help, if it does not fight your voice. Many videos need no music at all. The natural sound of work, such as a sewing machine or frying, can be very pleasant.', 'Keep it quiet.', 'Use music you are allowed to use, such as the licensed library in the app, and note that business accounts may have different rules.', 'And use few effects. If people notice the effects more than the message, take some out.'] },
    { type: 'big', eyebrow: 'Final check', title: 'Watch it <span class="violet">twice</span> before you post.', lines: ['Once with sound off. Once with sound on.'],
      beats: ['Before posting, watch your video twice. First with the sound off. Can you still follow it? Then with the sound on. Is your voice clear and are the facts right? If you can, show it to one person and ask what they understood. It is much easier to fix a mistake before posting than after many people have seen it.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Finish one video', items: ['Join and trim', 'Caption and correct', 'Watch twice, export'],
      beats: ['Your task. Pause the video.', 'Join your clips, trim the gaps, add captions, correct them, watch twice and export. Your first one does not need to be perfect. It needs to be finished.'] }
  ]
},
{
  id: 'sv5-l1', n: 5, mod: 'Lesson 5', title: 'Post, plan and improve', icon: '📅', line: 'A steady plan beats a lucky video',
  summary: 'Write a short caption with useful words people search, add a few relevant hashtags and a call to action. Choose a realistic schedule, such as two or three posts a week, and batch film. Ask AI for a month of ideas in a table. After posting, look at views, how long people watched, shares, saves and messages. Change one thing at a time. Reply politely to comments. Do not buy followers.',
  points: ['Clear caption and few relevant hashtags', 'A schedule you can keep', 'Film several in one session', 'Watch time, shares, saves and messages', 'Change one thing at a time', 'Reply kindly; never buy followers'],
  tryIt: { title: 'A month plan', steps: ['Ask AI for a table of 8 to 12 ideas across four weeks.', 'Mark the ones you will film together.', 'Post one and note its results after three days.'] },
  glossary: [['Batch filming', 'Making several videos in one session', 'Four on Saturday'], ['Watch time', 'How long people keep watching', 'Average 14 seconds'], ['Hashtag', 'A word with # that groups posts', '#MadeInUganda']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Post, plan and improve', sub: 'A steady plan beats a lucky video', beats: ['Welcome to lesson five. One video rarely changes much. A steady habit, watched and improved, can. This lesson is about making a routine that fits your real life, with work, family and study.'] },
    { type: 'list', eyebrow: 'When you post', title: 'Help people find it', items: [['A clear caption', 'Words people would search'], ['A few hashtags', 'Only relevant ones'], ['One action', 'Message, visit or save']],
      beats: ['When you post, help the right people find it. Posting is the start of the conversation, not the end of the work.', 'Write a short, clear caption using words your viewer might search, such as school shoes in Mbale.', 'Add a few hashtags that truly fit.', 'And ask for one action.'] },
    { type: 'big', eyebrow: 'A realistic plan', title: 'Two good videos a week, every week.', lines: ['Film four in one sitting, then post them over two weeks.'],
      beats: ['Choose a plan you can keep, even in a busy month. Two videos a week is a good start. You can film four in one sitting while the light is good, then post them over two weeks. That removes the daily pressure. A small, steady plan protects your energy, and energy is what keeps you going after the first month.'] },
    { type: 'big', eyebrow: 'Ask AI', title: '"Make a four-week table of video ideas for my shoe shop: day, hook, shots and action."', lines: ['Keep what is true and possible.'],
      beats: ['A I can turn your ideas into a month plan. Ask for a four week table with the day, hook, shots and action. Remove anything you cannot show truthfully, and leave room for things that happen on the day, because real moments often make the best videos. Also prepare a short list of replies to common questions, such as price, location and opening hours, so that you can answer quickly and kindly.'] },
    { type: 'cards', eyebrow: 'Read the numbers', title: 'What to look at', cols: 4, cards: [['⏱️', 'Watch time', 'Did they stay?'], ['🔁', 'Shares', 'Worth passing on'], ['🔖', 'Saves', 'Useful later'], ['💬', 'Messages', 'Real interest']],
      beats: ['After a few days, look at the results. Write the numbers in a notebook beside the topic of each video. After a month, you will see which topics your viewers care about.', 'Watch time shows whether people stayed, and where they left.', 'Shares show it was worth passing on.', 'Saves show it was useful.', 'And messages or visits show real interest. A thousand views and no customers may matter less than fifty views and three messages.'] },
    { type: 'compare', eyebrow: 'Improve', title: 'Change one thing', left: ['🔀', 'Everything at once', 'New topic, length, music and time. You learn nothing.'], right: ['🔬', 'One thing', 'Same kind of video with a new hook. Now you can compare.'],
      beats: ['To learn, change one thing at a time. This is how every good creator learns, patiently and a little at a time.', 'If you change everything together, you cannot tell what made the difference.', 'Try the same kind of video with a different hook, and compare. Be patient, because results vary for many reasons. And never buy followers. They do not buy from you.'] },
    { type: 'try', eyebrow: 'Your task', title: 'A month plan', items: ['8 to 12 ideas over 4 weeks', 'Choose a filming day', 'Post one and check after 3 days'],
      beats: ['Your task. Pause the video.', 'Make your month plan, choose a filming day, post your first video and check its results after three days. Reply kindly to comments, and ignore or block the unkind ones.'] }
  ]
},
{
  id: 'sv6-l1', n: 6, mod: 'Lesson 6', title: 'Stay honest and safe', icon: '🛡️', line: 'Permission, ownership and truth',
  summary: 'Ask permission before filming people and get a parent\'s consent for children. Avoid showing number plates, documents, school badges or home locations. Use your own footage and permitted music. Do not make false claims, especially about health or money, and disclose paid promotions. Label realistic AI-generated images, voices or video; never imitate a real person without consent. Beware of fake brand deals that ask for fees or passwords, and secure your account. Report abuse.',
  points: ['Permission first; parents for children', 'Hide personal details and locations', 'Use your own or permitted material', 'True claims; disclose paid posts', 'Label realistic AI content; no impersonation', 'Beware fake deals; secure your account'],
  tryIt: { title: 'Safety check', steps: ['Watch your video looking for people, plates and documents.', 'Check music and claims.', 'Turn on 2-step verification on your account.'] },
  glossary: [['Consent', 'Clear agreement', 'A yes before filming'], ['Copyright', 'The maker\'s right over their work', 'Another person\'s video'], ['Deepfake', 'Fake video or voice of a real person', 'A false speech']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Stay honest and safe', sub: 'Permission, ownership and truth', beats: ['Welcome to the final lesson. A video can travel much further than you expect, and it can stay online for a long time. Let us make sure it does no harm. These habits protect the people in your videos, your viewers and your own good name.'] },
    { type: 'list', eyebrow: 'People', title: 'Ask before you film', items: [['Adults', 'Get a clear yes'], ['Children', 'A parent or guardian\'s consent'], ['Private places', 'Ask the owner or manager'], ['Changed their mind?', 'Take it down']],
      beats: ['Respect the people around you. A video is public in a way that a conversation is not.', 'Ask adults for a clear yes before filming or posting them.', 'For children, ask a parent or guardian, and avoid showing school uniforms, names or where they live.', 'In a clinic, school or other private place, ask first.', 'And if someone asks you to remove it, do so politely.'] },
    { type: 'cards', eyebrow: 'Hide details', title: 'Check the background', cols: 4, cards: [['🪪', 'Documents', 'ID and forms'], ['🚗', 'Plates', 'Vehicle numbers'], ['🏠', 'Home', 'Where you sleep'], ['📱', 'Numbers', 'Private phones']],
      beats: ['Watch the background of your video. Pause the video and look at each corner of the screen before you post.', 'Cover documents and I D cards.', 'Avoid number plates.', 'Do not show exactly where you or others live.', 'And hide private phone numbers and messages. Use a business number if you share one.'] },
    { type: 'compare', eyebrow: 'Claims', title: 'True, or just catchy?', left: ['🚫', 'False', '"This tea cures diabetes. Stop your medicine."'], right: ['✅', 'Honest', '"Our tea is grown in Kabale. Here is how we dry it."'],
      beats: ['Never trade truth for views. People may act on what you say, especially if they trust you.', 'A claim that a product cures a disease, or that people should stop medicine, can seriously harm someone. Do not make it, whoever asks.', 'Say what is true and what you can show. And if you were paid to promote something, say so clearly.'] },
    { type: 'list', eyebrow: 'AI content', title: 'Be open about it', items: [['Label realistic AI', 'Pictures, voices or scenes'], ['Never copy a real person', 'Face or voice without consent'], ['Use your own footage', 'Not other people\'s videos']],
      beats: ['A I can now create realistic pictures and voices. It is exciting technology, and it can also mislead people very easily, especially older relatives and children.', 'When something looks or sounds real but was made by A I, label it. Many apps have a setting for this.', 'Never imitate a real person\'s face or voice without their permission.', 'And do not repost another person\'s video as your own. Make your own.'] },
    { type: 'list', eyebrow: 'Protect yourself', title: 'Scams aimed at creators', items: [['"Pay a fee to get the deal"', 'Do not pay'], ['"Log in here to verify"', 'Do not enter your password'], ['Turn on 2-step verification', 'Guard the account']],
      beats: ['Creators are targets too. The more your page grows, the more of these messages you may receive.', 'If a brand deal asks you to pay a fee first, it is very likely a scam.', 'If a message asks you to log in through a link to verify your account, do not.', 'Turn on two step verification, so your account stays yours.'] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment, and get your certificate.', lines: ['20 questions · 80% to pass', 'Then keep making useful, honest videos.'],
      beats: ['Well done. You can now plan an idea, write a hook, film clearly, edit, post and protect yourself and others. Take the last short quiz and then the final assessment, twenty questions with eighty percent to pass. We look forward to seeing what you make. You have worked through six lessons, and each one added a skill you can use again tomorrow.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Safety check', items: ['People, plates, documents', 'Music and claims', '2-step verification on'],
      beats: ['One last task. Pause the video.', 'Watch your finished video again, looking for people, plates and documents, check the music and every claim, and turn on two step verification. Then post with confidence.'] }
  ]
}
];

export { FINAL } from './final.private.mjs';
