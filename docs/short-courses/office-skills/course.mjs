// Office Skills with AI: Email, Documents and Spreadsheets. Combines short courses 6 (Gmail, Drive, Calendar) and 30 (spreadsheets) of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: 'office-skills-with-ai', prefix: 'of', cert: 'OFIS', file: 'officeSkillsCourse', transcriptsName: 'OFFICE_SKILLS_TRANSCRIPTS',
  title: 'Office Skills with AI: Email, Documents and Spreadsheets',
  short: 'Office Skills with AI',
  tagline: 'Write professional emails and documents, organise files and your calendar, and build simple spreadsheets by describing what you want to AI. Free, with a certificate.',
  hours: '2 hours', level: 'Beginner',
  heroTitle: 'Everyday office skills, done well and done faster.',
  spokenToWritten: [['Chat G P T', 'ChatGPT'], ['What\'s App', 'WhatsApp'], ['C V', 'CV'], ['P D F', 'PDF'], ['Sum If', 'SUMIF']],
  outcomes: [
    'Set up a secure email account and protect it',
    'Write clear, polite emails and use AI to improve them',
    'Create well organised documents and save them as PDF',
    'Store and share files safely and plan your time with a calendar',
    'Build a simple spreadsheet and get formulas by describing what you want',
    'Check AI work, make simple charts and protect private information'
  ],
  audience: ['Job seekers and new employees', 'Office assistants and administrators', 'Students finishing school or university', 'Business owners and group secretaries'],
  faq: [
    { q: 'Do I need a computer?', a: 'A smartphone is enough to follow along. A computer makes documents and spreadsheets easier.' },
    { q: 'Which tools are used?', a: 'Gmail, Google Drive, Docs, Sheets and Calendar, which are free, and any chatbot. The same ideas work in Microsoft Office.' },
    { q: 'I already have email. Is this still useful?', a: 'Yes. The course covers account safety, writing well, organising files and spreadsheets.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%.' }
  ]
};

export const MODULES = [
  { title: 'Email that works', blurb: 'A secure account and emails people understand.', lessons: [1, 2], quiz: [
    ['What makes a strong password?', ['Your name', 'A long passphrase that you use only for this account', '123456', 'Your birthday'], 1, 'Long and unique.'],
    ['What does 2-step verification do?', ['Deletes email', 'Asks for a second proof when signing in', 'Sends spam', 'Makes passwords public'], 1, 'It adds protection.'],
    ['A good subject line is:', ['"Hi"', '"Application for Sales Assistant: Jane A."', 'Blank', '"URGENT!!!"'], 1, 'Say what it is about.'],
    ['Before sending an email you should:', ['Check the recipient, attachment and facts', 'Send at once', 'Remove your name', 'Type in capitals'], 0, 'Check before sending.'],
    ['An unexpected email asks you to sign in through a link. You:', ['Click and sign in', 'Do not click; go to the service yourself and check', 'Forward it to everyone', 'Reply with your password'], 1, 'It may be phishing.'],
    ['BCC is useful when:', ['You want addresses hidden from one another', 'You want no one to get it', 'You attach files', 'You delete mail'], 0, 'It protects addresses.']
  ] },
  { title: 'Documents and organisation', blurb: 'Clear documents, tidy files and a calendar you trust.', lessons: [3, 4], quiz: [
    ['Why use heading styles?', ['To waste time', 'To organise the document and make it easy to navigate', 'To hide text', 'To delete pages'], 1, 'Structure helps readers.'],
    ['When should you send a PDF?', ['When the layout must look the same to the reader', 'When they must rewrite it', 'Never', 'Only for songs'], 0, 'PDF keeps layout.'],
    ['A good file name is:', ['"doc1"', '"2026-03 Budget - Youth Group"', '"new new final2"', '"asdf"'], 1, 'Clear and dated.'],
    ['You share a private file. Safest setting:', ['Anyone with the link can edit', 'Only the named people who need it', 'Public on the web', 'Print on a wall'], 1, 'Least access.'],
    ['A calendar reminder helps you:', ['Forget', 'Remember meetings and deadlines', 'Spend money', 'Hide work'], 1, 'Plan time.'],
    ['AI drafts a letter. You should:', ['Check facts, names and tone before use', 'Send unread', 'Assume names are right', 'Remove the date'], 0, 'Review it.']
  ] },
  { title: 'Spreadsheets with AI', blurb: 'Build, total, check and chart a simple tracker.', lessons: [5, 6], quiz: [
    ['In a spreadsheet, what is a cell?', ['A phone', 'The box where a row and column meet', 'A printer', 'A password'], 1, 'Like B2.'],
    ['Which formula adds B2 to B10?', ['=ADD B2 B10', '=SUM(B2:B10)', 'SUM B', '=B2 and B10'], 1, 'SUM of a range.'],
    ['Why test a formula with small numbers?', ['To waste time', 'To confirm it does what you expect', 'To delete data', 'No reason'], 1, 'Verify.'],
    ['One column should hold:', ['One kind of information', 'Everything mixed', 'Only colours', 'Nothing'], 0, 'Clean data.'],
    ['Which chart suits comparing totals by category?', ['A bar chart', 'A photo', 'A password chart', 'None'], 0, 'Bars compare.'],
    ['Before pasting data into AI you should:', ['Remove names, ID numbers and other private details', 'Add bank PINs', 'Post it online', 'Skip checking'], 0, 'Protect data.']
  ] }
];

export const LESSONS = [
{
  id: 'of0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Office Skills with AI', icon: '👋', line: 'Everyday skills that open doors',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Office Skills with AI', sub: 'Email, documents and spreadsheets', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: ['Hello, and welcome. We are very happy to have you. Whether you are looking for your first job or want to work faster in the one you have, you are in the right place. You do not need any office experience. If you have used a phone to send a message or take a photo, you already have enough to begin.', 'This is Office Skills with A I, a free course from Welile School of A I. In about two hours you will write better emails and documents, organise your files and time, and build a simple spreadsheet, with A I as your helper. Pause whenever you like, and try each step on your own phone or computer. Watching helps, but doing is what makes a skill your own.'] },
    { type: 'big', eyebrow: 'Why this course', title: 'Offices, schools and businesses all run on these skills.', emoji: '💼', lines: ['Small habits make you the person others can rely on.'],
      beats: ['Almost every workplace expects these things. Send that by email. Put it in a document. Keep the list in a spreadsheet. Share the file with the team. It does not matter whether the office is in a big building in town, a school, a clinic, a shop or a small group meeting under a tree.', 'People who do these things neatly and on time are trusted with more. And the good news is that every one of these skills can be learnt with practice, one small step at a time. Think of the colleague everyone goes to because they can find the file, write the letter and add up the figures. That can be you.'] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['A safe email account', 'Passwords and phishing'], ['Emails that get answers', 'Clear and polite'], ['Documents', 'Letters, reports and PDF'], ['Files and calendar', 'Organised and shared safely'], ['Spreadsheets', 'Tables and formulas'], ['Totals, charts and checking', 'A tracker you can use']],
      beats: ['Here is our journey. Each lesson is short, and each one ends with something real that you can keep and even show to an employer.', 'First, a safe email account.', 'Then, emails that get answers.', 'Then, documents such as letters and reports.', 'Then, files and your calendar.', 'Then, spreadsheets and formulas.', 'And finally, totals, charts and careful checking. Take them in order, because the later lessons build on the earlier ones.'] },
    { type: 'big', eyebrow: 'Our one rule', title: 'AI helps you write and calculate. <span class="violet">You read before you send.</span>', lines: ['Keep private information out of chatbots.'],
      beats: ['Our one rule. A I can draft and calculate, but it can be wrong, and your name is on the work. So read before you send, and keep private information out of chatbots. Let us begin. A chatbot does not know your boss, your customers or your office rules. You do, so your judgement is the final step every time.'] }
  ]
},
{
  id: 'of1-l1', n: 1, mod: 'Lesson 1', title: 'A safe email account', icon: '🔐', line: 'Your key to everything else',
  summary: 'Your email is used to reset other accounts, so protect it. Choose a sensible address based on your name, use a long unique passphrase, turn on 2-step verification and add a recovery phone or email. Never share passwords or codes. Watch for phishing: urgency, strange senders, unexpected links and attachments. Check the sender address and go to services yourself. Sign out on shared computers.',
  points: ['Sensible address with your name', 'Long, unique passphrase', 'Turn on 2-step verification', 'Add recovery details', 'Do not click unexpected sign-in links', 'Sign out on shared devices'],
  tryIt: { title: 'Secure your account', steps: ['Open your email security settings.', 'Turn on 2-step verification and check recovery details.', 'Look at one suspicious message and note the warning signs.'] },
  glossary: [['Passphrase', 'Several words used as a password', 'mango-river-chair-sunday'], ['Phishing', 'A message that tricks you into giving details', 'A fake "your account is closing" email'], ['Recovery', 'A way back into your account', 'A phone number']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'A safe email account', sub: 'Your key to everything else', beats: ['Welcome to lesson one. Your email is like the key to your house. Many other accounts can be reset through it, so we look after it first. If someone else gets into it, they may be able to take over your social media, your cloud files and more, and even write to people as you.'] },
    { type: 'compare', eyebrow: 'Your address', title: 'First impressions', left: ['😎', 'Playful', 'sweetboy4ever99 at gmail. Fine with friends, weak on a job application.'], right: ['🙂', 'Professional', 'jane.akello at gmail. Easy to read and to trust.'],
      beats: ['Your address speaks before you do. A playful name may be fun with friends, but on a job application it can make a poor first impression.', 'Choose something simple based on your name, such as jane dot akello. If it is taken, add a middle initial or a short number. The same applies to your profile picture. A clear, simple photo, or none at all, is better than a party picture on a work account.'] },
    { type: 'list', eyebrow: 'Lock it', title: 'Three protections', items: [['A long passphrase', 'Used nowhere else'], ['2-step verification', 'A second proof at sign in'], ['Recovery details', 'A phone or second email']],
      beats: ['Then lock it, with three protections. Each one takes only a few minutes to set up, and together they stop most of the common attacks.', 'A long passphrase, several unrelated words, that you do not use anywhere else. Four or five words that make a silly picture in your mind are easy for you to remember and very hard for others to guess. Please do not use the example from a course.', 'Two step verification, which asks for a code or a tap on your phone, so a stolen password alone is not enough. Never read that code out to anyone who calls or messages you, whatever reason they give.', 'And recovery details that are up to date, so you can get back in if you forget. Check them again whenever you change your phone number.'] },
    { type: 'cards', eyebrow: 'Spot the trap', title: 'Signs of phishing', cols: 4, cards: [['⏰', 'Hurry', '"Act in 1 hour"'], ['📨', 'Odd sender', 'A strange address'], ['🔗', 'A link', 'To "sign in"'], ['📎', 'Surprise file', 'You did not expect it']],
      beats: ['Phishing messages try to make you act before you think. The message may even carry a logo you recognise, or appear to come from someone you know.', 'They create hurry, your account closes in one hour.', 'They come from odd addresses that only look official.', 'They ask you to sign in through a link.', 'Or they carry a file you did not expect. When unsure, do not click. Open the service yourself and look. If you have already entered your password on a suspicious page, change it straight away from the real site, and tell your office if it is a work account.'] },
    { type: 'big', eyebrow: 'Shared computers', title: 'At a café or office computer, <span class="violet">sign out before you leave.</span>', lines: ['And never save your password there.'],
      beats: ['If you use a computer that others use, at a café, a school or an office, do not let it remember your password, and sign out fully before you leave. It takes five seconds and protects everything. Also lock your own phone with a code or fingerprint, so that someone who picks it up cannot simply open your mail.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Secure your account', items: ['Open security settings', 'Turn on 2-step verification', 'Note the signs in one suspicious email'],
      beats: ['Your task. Pause the video.', 'Open your security settings, turn on two step verification, check your recovery details, and look at one suspicious message to find its warning signs. If you do not have an email address yet, create one now, with help if you like.'] }
  ]
},
{
  id: 'of2-l1', n: 2, mod: 'Lesson 2', title: 'Emails that get answers', icon: '✉️', line: 'Clear, short and polite',
  summary: 'A good email has a specific subject, a greeting, the purpose in the first lines, the needed details, a clear request with a date, and a courteous close with your name and contact. Attach files and mention them. Use CC to keep someone informed and BCC to hide addresses. Ask AI to make a draft clearer or more polite, giving only the facts needed, then check names, dates and tone. Reply within a reasonable time and do not send in anger.',
  points: ['Specific subject', 'Purpose first, then details', 'Clear request and date', 'Mention and check attachments', 'CC informs, BCC hides addresses', 'AI polishes; you check'],
  tryIt: { title: 'One real email', steps: ['Write a short email asking for something.', 'Ask AI to make it clearer and polite without adding facts.', 'Check it and send it to yourself or a friend.'] },
  glossary: [['Subject', 'The title of an email', 'Request for leave on 12 May'], ['Attachment', 'A file sent with a message', 'Your CV as PDF'], ['CC', 'A copy to keep someone informed', 'Your supervisor']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Emails that get answers', sub: 'Clear, short and polite', beats: ['Welcome to lesson two. Busy people read quickly. An email that is clear gets answered. An email that is confusing waits. In this lesson we will write messages that are easy to read on a small phone screen and easy to act on.'] },
    { type: 'flow', eyebrow: 'The shape', title: 'Five parts', steps: [['🏷️', 'SUBJECT', 'Specific'], ['👋', 'GREETING', 'Polite'], ['🎯', 'PURPOSE', 'First lines'], ['📅', 'REQUEST', 'What and by when'], ['✍️', 'CLOSE', 'Name and contact']],
      beats: ['A good email has five parts. You can use this shape for nearly every work email, from asking for leave to sending a quotation.', 'A specific subject line. A clear subject also helps the reader find your message again weeks later.', 'A polite greeting. If you do not know the name, a simple good morning or dear sir or madam is fine.', 'The purpose, in the first lines. Do not make the reader scroll to discover why you wrote.', 'The request, what you need and by when. Ask for one main thing at a time, so it does not get lost.', 'And a courteous close with your name and phone number. Then thank them, briefly and sincerely.'] },
    { type: 'compare', eyebrow: 'See the difference', title: 'Vague or clear', left: ['😕', 'Vague', 'Subject: hi. "I need the thing we talked about. Send soon."'], right: ['🙂', 'Clear', 'Subject: March sales report. "Could you send the March sales report by Friday, please?"'],
      beats: ['Look at the difference. Imagine receiving each of these on a busy morning.', 'Subject, hi. I need the thing we talked about, send soon. The reader has to guess.', 'Subject, March sales report. Could you send the March sales report by Friday, please? Now they know exactly what to do. Notice that the clear one is still short and polite. Being clear does not mean writing a long message.'] },
    { type: 'big', eyebrow: 'Ask AI', title: '"Make this email clear and polite. Keep my facts, and do not add new ones."', lines: ['Then read every line yourself.'],
      beats: ['Write your own rough version first, then ask A I, make this clear and polite, keep my facts and do not add new ones. That last part matters, because chatbots sometimes add promises or details you never gave. Read every line before you use it. You can also ask it to make the message shorter, warmer or more formal, or to suggest three subject lines.'] },
    { type: 'list', eyebrow: 'Before you press send', title: 'Check four things', items: [['The right person', 'Check the address'], ['The attachment', 'Is it really there?'], ['CC and BCC', 'Who should see what'], ['Your tone', 'Never send while angry']],
      beats: ['Before you press send, check four things. A minute here can save real embarrassment.', 'That it is going to the right person, because similar names are easy to confuse. If the message is sensitive, type the address last, so it cannot be sent by accident.', 'That the attachment is really attached, and is the right version. Open the file before attaching it, to be sure it is the right one.', 'Who is copied. Use C C to keep someone informed, and B C C to hide addresses from each other. Avoid reply all unless everyone truly needs your answer.', 'And your tone. If you are upset, save it as a draft and read it again tomorrow.'] },
    { type: 'try', eyebrow: 'Your task', title: 'One real email', items: ['Draft a request yourself', 'AI polishes without new facts', 'Check and send a test'],
      beats: ['Your task. Pause the video.', 'Draft a short request, ask A I to polish it without adding facts, check it, and send it to yourself or a friend to see how it reads on a phone.'] }
  ]
},
{
  id: 'of3-l1', n: 3, mod: 'Lesson 3', title: 'Documents that look professional', icon: '📄', line: 'Letters, reports and PDF',
  summary: 'Plan the document: who reads it, what they need, and the order. Use a title, heading styles, short paragraphs, lists and consistent fonts. A formal letter has addresses, date, salutation, subject, body and signature. A short report has purpose, findings and next steps. AI can draft an outline or improve wording; check facts and remove invented details. Proofread aloud. Save or export as PDF when the layout must stay the same, and keep an editable copy.',
  points: ['Know the reader and purpose', 'Heading styles, short paragraphs, lists', 'Letter and report shapes', 'AI outlines; you check facts', 'Proofread aloud', 'Send PDF, keep the editable copy'],
  tryIt: { title: 'A one-page document', steps: ['Choose a letter or short report you might need.', 'Ask AI for an outline, then write it with heading styles.', 'Export it as PDF and read it on your phone.'] },
  glossary: [['Heading style', 'A ready format for titles', 'Heading 1'], ['PDF', 'A file that looks the same everywhere', 'Your CV'], ['Proofread', 'Read carefully for mistakes', 'Read aloud']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Documents that look professional', sub: 'Letters, reports and PDF', beats: ['Welcome to lesson three. A neat document shows that you took care, and it helps the reader find what matters. This lesson covers the documents you are most likely to be asked for, and how to make them look clean.'] },
    { type: 'big', eyebrow: 'Plan first', title: 'Who will read it, and what must they do after reading?', lines: ['Answer that before you type.'],
      beats: ['Before typing, ask two things. Who will read this, and what should they know or do after reading it? A head teacher, a landlord and a customer need different words. A minute of thought saves ten minutes of rewriting. These two questions decide the length, the tone and what goes first. Put the most important point where the reader will see it immediately.'] },
    { type: 'cards', eyebrow: 'Make it readable', title: 'Four habits', cols: 4, cards: [['🔠', 'Headings', 'Use styles'], ['📏', 'Short paragraphs', 'One idea each'], ['•', 'Lists', 'For steps and items'], ['🎨', 'One look', 'Same font throughout']],
      beats: ['Make it easy to read.', 'Use heading styles, rather than just making text large. Styles let readers jump to sections. They also let the program build a table of contents for you in longer work.', 'Keep paragraphs short, with one idea each. If a paragraph runs past five or six lines, see whether it can be split.', 'Use lists for steps and items. Numbered lists suit steps that must be done in order.', 'And keep one consistent look, with the same font and spacing. Too many colours and fonts make a page tiring.'] },
    { type: 'compare', eyebrow: 'Two shapes', title: 'Letter and report', left: ['✉️', 'Formal letter', 'Addresses, date, greeting, subject, message, closing and signature.'], right: ['📊', 'Short report', 'Purpose, what happened or was found, and recommended next steps.'],
      beats: ['Two shapes are useful to remember. You will meet them again and again, in job applications, school matters, community work and business.', 'A formal letter has your address, the date, the receiver, a greeting, a subject line, the message, a closing and your signature. Keep it to one page where you can, and say clearly what you are asking for.', 'A short report says why it was written, what happened or what you found, and what you recommend next. Put dates and figures where they are easy to find, and keep opinions separate from facts.'] },
    { type: 'big', eyebrow: 'Let AI help', title: '"Outline a one-page report on our clean-up day. Ask me for any facts you need."', lines: ['That way it does not invent them.'],
      beats: ['Ask A I for an outline, and add, ask me for any facts you need. That simple sentence encourages it to ask, instead of inventing numbers or names. Then write or edit the report in your own words. If it writes something that did not happen, delete it. A report is a record, and people may rely on it later.'] },
    { type: 'list', eyebrow: 'Finish well', title: 'Before sharing', items: [['Read it aloud', 'You will hear the mistakes'], ['Check names and figures', 'Twice'], ['Export as PDF', 'Layout stays the same'], ['Keep the editable file', 'For next time']],
      beats: ['Then finish well. The last ten minutes often make the biggest difference.', 'Read it aloud. Your ear catches what your eyes skip.', 'Check names, dates and figures twice. A misspelt name is the mistake people notice most, and remember longest.', 'Export it as a P D F when the layout must look the same on any device. Give the file a clear name before sending it, because the receiver will save it with that name.', 'And keep the editable file, so that next time you only update it.'] },
    { type: 'try', eyebrow: 'Your task', title: 'A one-page document', items: ['Choose a letter or report', 'AI outline, then you write', 'Export as PDF and check on a phone'],
      beats: ['Your task. Pause the video.', 'Choose a letter or report you might really need, get an outline, write it using headings, export it as a P D F and read it on your phone.'] }
  ]
},
{
  id: 'of4-l1', n: 4, mod: 'Lesson 4', title: 'Organise files and time', icon: '🗂️', line: 'Find it fast, and be on time',
  summary: 'Use clear folders and file names with dates and topics. Cloud storage such as Google Drive keeps copies and allows sharing; it needs data to sync. Share with named people and the least permission needed (view, comment or edit), and remove access when done. Back up important files. Use a calendar for meetings and deadlines with reminders, invite others, and block time for focused work. AI can suggest a folder structure or a weekly plan.',
  points: ['Clear folders and dated file names', 'Cloud copies protect against a lost phone', 'Share with least permission', 'Remove access when done', 'Calendar with reminders', 'Block time for important work'],
  tryIt: { title: 'Tidy and plan', steps: ['Create three folders and rename five files clearly.', 'Share one file as view only with a friend.', 'Add two events with reminders to your calendar.'] },
  glossary: [['Cloud storage', 'Files kept on internet servers', 'Google Drive'], ['Permission', 'What a person may do with a file', 'View, comment, edit'], ['Back up', 'Keep a second copy', 'On Drive and a flash disk']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Organise files and time', sub: 'Find it fast, and be on time', beats: ['Welcome to lesson four. Two things quietly waste hours at work, searching for files, and forgetting dates. Both are easy to fix. You will learn habits that take a few minutes to set up and keep paying you back.'] },
    { type: 'compare', eyebrow: 'File names', title: 'Name it so you can find it', left: ['🌀', 'Confusing', 'doc1, final, final2, new new final'], right: ['📁', 'Clear', '2026-03 Budget, Youth Group'],
      beats: ['Which would you rather search through? Imagine your supervisor asks for the budget while standing beside you.', 'Document one, final, final two, new new final. Nobody knows which is right.', 'Or, two thousand and twenty six, March, budget, youth group. Put the date first and the files sort themselves in order. Use the same pattern for every file, and agree it with your colleagues, so that everyone can find everyone\'s work.'] },
    { type: 'list', eyebrow: 'Cloud storage', title: 'Why use it', items: [['A copy survives a lost phone', 'Sign in on another'], ['Work from any device', 'Phone or computer'], ['Share one version', 'No more many copies']],
      beats: ['Cloud storage, such as Google Drive, is very helpful. It works like a safe cupboard that you can open from anywhere with your password.', 'If your phone is lost or broken, the files are still there when you sign in again.', 'You can start on a phone and finish on a computer. This protects you from theft, breakage and spilled tea.', 'And a team can work on one version, instead of passing many copies around. It needs data to upload, so check before a deadline. You can also see earlier versions if a change goes wrong.'] },
    { type: 'cards', eyebrow: 'Share safely', title: 'Give only what is needed', cols: 3, cards: [['👀', 'View', 'They can read'], ['💬', 'Comment', 'They can suggest'], ['✏️', 'Edit', 'They can change']],
      beats: ['When you share, choose carefully. The wrong setting can expose salaries, pupil records or personal letters to strangers.', 'View, when someone only needs to read.', 'Comment, when you want suggestions.', 'And edit, only for those who must change it. Share with named people rather than anyone with the link, and remove access when the work is done. Every few months, look through what you have shared, and close what is no longer needed.'] },
    { type: 'flow', eyebrow: 'Your calendar', title: 'Never rely on memory', steps: [['➕', 'ADD', 'As soon as you agree'], ['🔔', 'REMIND', 'A day and an hour before'], ['🧱', 'BLOCK', 'Time to do the work']],
      beats: ['A calendar carries the dates so your head does not have to. It works best when you use one calendar for everything, rather than memory, paper and three different apps.', 'Add a meeting or deadline as soon as you agree to it.', 'Set reminders, perhaps a day before and an hour before.', 'And block time to actually do the work, not only the day it is due. Add the place and any link or document you will need, so it is all in one spot.'] },
    { type: 'big', eyebrow: 'Let AI help', title: '"Here are my tasks and deadlines. Suggest a plan for this week with time to spare."', lines: ['You know your energy and travel better than it does.'],
      beats: ['You can ask A I to turn your tasks and deadlines into a weekly plan with some spare time. Then adjust it. You know when you have energy, how long the journey takes, and what always runs late. Ask it to put the hardest work at the time of day when you think most clearly, and to leave room for interruptions, because they will come.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Tidy and plan', items: ['3 folders, 5 clear file names', 'Share one file as view only', '2 events with reminders'],
      beats: ['Your task. Pause the video.', 'Make three folders, rename five files, share one as view only, and add two events with reminders.'] }
  ]
},
{
  id: 'of5-l1', n: 5, mod: 'Lesson 5', title: 'Spreadsheets: tables and formulas', icon: '🧮', line: 'Describe what you want, get the formula',
  summary: 'A spreadsheet is a grid of rows and columns; each box is a cell such as B2. Use one header row, one kind of information per column and one record per row, with no blank rows inside. Formulas start with =, for example =SUM(B2:B10), =AVERAGE, =B2*C2. Describe your columns and goal to AI and ask for the formula with an explanation. Test with small numbers. Copying formulas down adjusts references.',
  points: ['One header row; one kind per column', 'One record per row', 'Formulas begin with =', 'SUM, AVERAGE, multiply', 'Describe columns and goal to AI', 'Test with small numbers'],
  tryIt: { title: 'A tracker', steps: ['Make columns: date, item, quantity, price, total.', 'Ask AI for the total formula and a sum at the bottom.', 'Test with numbers you can add in your head.'] },
  glossary: [['Cell', 'One box in a sheet', 'C3'], ['Formula', 'An instruction to calculate', '=B2*C2'], ['Range', 'A group of cells', 'B2:B10']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Spreadsheets with AI', sub: 'Describe what you want, get the formula', beats: ['Welcome to lesson five. Many people are afraid of spreadsheets. Today you will see that it is only a neat table that can add for you. We will build a small, useful table together, and you can use it for sales, expenses, attendance or savings.'] },
    { type: 'big', eyebrow: 'The grid', title: 'Columns have letters. Rows have numbers. <span class="violet">B2 is one cell.</span>', lines: ['Column B, row 2.'],
      beats: ['Open a new sheet and you see a grid. Columns have letters, rows have numbers, and the box where they meet is called a cell. B two means column B, row two. That is all the map you need. You can type text, numbers or dates into cells, and the sheet remembers them. Freeze the top row if your list grows long, so the headings stay visible.'] },
    { type: 'list', eyebrow: 'Set it up well', title: 'Clean data', items: [['One header row', 'Date, item, quantity, price'], ['One kind per column', 'Numbers stay numbers'], ['One record per row', 'One sale, one line'], ['No gaps', 'Avoid blank rows inside']],
      beats: ['A tidy table makes everything easier. Ten minutes spent here saves hours of fixing later.', 'Start with one row of headings.', 'Keep one kind of information in each column. Write five hundred, not about five hundred shillings. If money is in shillings, put the unit in the heading, and type only the number in the cell.', 'Put one record on each row.', 'And avoid blank rows in the middle.'] },
    { type: 'cards', eyebrow: 'First formulas', title: 'They start with =', cols: 3, cards: [['✖️', '=C2*D2', 'Quantity times price'], ['➕', '=SUM(E2:E20)', 'Add a column'], ['📐', '=AVERAGE(E2:E20)', 'The typical value']],
      beats: ['A formula begins with an equals sign. Type it into the cell, press enter, and the answer appears.', 'Quantity times price, for the total on one row. The star means multiply, and the slash means divide.', 'Sum, to add up a whole column. The colon means everything from the first cell to the last.', 'And average, for the typical value. When you copy a formula down, the row numbers change by themselves.'] },
    { type: 'big', eyebrow: 'Ask AI', title: '"Column C is quantity and D is price. What formula gives the total in E, and how do I total the column? Explain simply."', lines: ['Say your columns and your goal.'],
      beats: ['You do not need to memorise formulas. Tell A I what your columns hold and what you want. Column C is quantity, D is price, give me the formula for the total in E and explain it. The explanation helps you learn, not just copy. If the result shows an error, copy the error message and your formula back to the chatbot, and ask what is wrong.'] },
    { type: 'compare', eyebrow: 'Trust but test', title: 'Check the formula', left: ['🙈', 'Trusting', 'Paste it and report the total to your boss.'], right: ['🧪', 'Testing', 'Try 2 times 5 and 3 times 10. Expect 40. Then use real data.'],
      beats: ['Never report a figure you have not tested. Spreadsheets are very obedient. They calculate exactly what you typed, even when it is not what you meant.', 'A wrong range can silently leave out rows.', 'Try tiny numbers first. Two times five and three times ten should total forty. If it does, use your real data, and check that the last row is included.'] },
    { type: 'try', eyebrow: 'Your task', title: 'A tracker', items: ['Columns: date, item, quantity, price, total', 'AI gives formulas', 'Test with small numbers'],
      beats: ['Your task. Pause the video.', 'Build a small tracker for sales or expenses, ask A I for the formulas, and test them with numbers you can add in your head.'] }
  ]
},
{
  id: 'of6-l1', n: 6, mod: 'Lesson 6', title: 'Totals, charts and checking', icon: '📈', line: 'Turn rows into answers',
  summary: 'Use filters and sorting to look at parts of the data, SUMIF to total by category, and simple percentages. A bar chart compares categories, a line chart shows change over time, and a pie chart should have only a few parts. Label charts. Check totals against a manual count. Remove names and sensitive details before sharing data with AI, keep a copy before big changes, and follow your workplace rules.',
  points: ['Sort and filter', 'SUMIF totals by category', 'Bar compares, line shows change', 'Label every chart', 'Cross-check totals', 'Protect data and keep a copy'],
  tryIt: { title: 'One chart', steps: ['Add a category column to your tracker.', 'Get totals by category and make a bar chart.', 'Write one sentence about what it shows.'] },
  glossary: [['Filter', 'Show only some rows', 'Only March'], ['SUMIF', 'Add only rows that match', 'Total for transport'], ['Chart', 'A picture of numbers', 'Bar chart']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Totals, charts and checking', sub: 'Turn rows into answers', beats: ['Welcome to the final lesson. A list of figures is only useful when it answers a question. We will sort, filter, total by category, and draw a simple chart that anyone can understand at a glance.'] },
    { type: 'list', eyebrow: 'Ask your data', title: 'Three tools', items: [['Sort', 'Biggest first'], ['Filter', 'Only one month or item'], ['SUMIF', 'Total for one category']],
      beats: ['Three tools answer most questions. You do not need to add anything up by hand.', 'Sort, to put the biggest amounts first. Select the whole table before sorting, so that each row stays together.', 'Filter, to look at one month or one item only. Nothing is deleted. The other rows are only hidden until you remove the filter.', 'And SUMIF, which adds only the rows that match, such as all transport costs. Describe what you want, and A I will write it for you.'] },
    { type: 'cards', eyebrow: 'Pick a chart', title: 'Match the question', cols: 3, cards: [['📊', 'Bar', 'Compare categories'], ['📈', 'Line', 'Change over time'], ['🥧', 'Pie', 'A few parts of a whole']],
      beats: ['Choose the chart that matches your question. The wrong chart can confuse people, or even mislead them.', 'A bar chart compares categories.', 'A line chart shows change over time.', 'A pie chart works only for a few parts of one whole. Always give the chart a clear title and labels. If a chart needs a long explanation, try a simpler one.'] },
    { type: 'compare', eyebrow: 'Check before sharing', title: 'Does it make sense?', left: ['😬', 'Unchecked', 'A total ten times too big goes into the report.'], right: ['🔍', 'Checked', 'You estimate first, then compare, and recount a few rows.'],
      beats: ['Before sharing, ask whether it makes sense. Readers trust a report until they find one wrong number, and then they doubt all the others.', 'A single extra zero can make a total ten times too big.', 'Make a rough estimate in your head, compare it with the result, and recount a few rows by hand.'] },
    { type: 'list', eyebrow: 'Protect information', title: 'Handle data with care', items: [['Remove private details', 'Before asking AI'], ['Keep a copy', 'Before big changes'], ['Follow workplace rules', 'Ask if unsure']],
      beats: ['Office data often belongs to other people. A careless paste can expose a colleague\'s private details, and you cannot take it back.', 'Remove names, phone numbers, salaries and I D numbers before you paste anything into a chatbot. Sample figures are enough to get a formula.', 'Save a copy before big changes.', 'And follow your workplace rules about which tools are allowed. If you are unsure, ask.'] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment, and get your certificate.', lines: ['20 questions · 80% to pass', 'Add these skills to your CV, with an example of each.'],
      beats: ['Well done. Take the last short quiz and then the final assessment, twenty questions with eighty percent to pass. Then add these skills to your C V, and be ready to show an example. We wish you well in your work. You can now protect an account, write a clear email, prepare a document, organise your work and make figures tell a story.'] },
    { type: 'try', eyebrow: 'Your task', title: 'One chart', items: ['Add categories', 'Total them and chart them', 'One sentence on what it shows'],
      beats: ['One last task. Pause the video.', 'Add categories to your tracker, total them, make a bar chart, and write one sentence about what it tells you. That sentence is what your boss really wants.'] }
  ]
}
];

export { FINAL } from './final.private.mjs';
