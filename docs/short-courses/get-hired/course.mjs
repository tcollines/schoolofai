// Get Hired with AI: CV, Cover Letter and Interview. Combines short courses 27, 28 and 29 of the 50-course list
// (CV and cover letter, find jobs and prepare for interviews, professional emails). Build: see docs/short-courses/README.md.

export const META = {
  slug: 'get-hired-with-ai', prefix: 'gh', cert: 'HIRE', file: 'getHiredCourse', transcriptsName: 'GET_HIRED_TRANSCRIPTS',
  title: 'Get Hired with AI: CV, Cover Letter and Interview',
  short: 'Get Hired with AI',
  tagline: 'Use AI as your career coach: read job adverts like a recruiter, write an honest CV and cover letter that fit the job, apply smartly, avoid job scams, and practise interviews until you feel ready. Free, with a certificate.',
  hours: 'About 2 hours',
  level: 'Beginner',
  heroTitle: 'Your skills, clearly told. Your next job, closer.',
  spokenToWritten: [['C V', 'CV'], ['Chat G P T', 'ChatGPT'], ['What\'s App', 'WhatsApp'], ['P D F', 'PDF'], ['S T A R', 'STAR']],
  outcomes: [
    'Read a job advert like a recruiter and match your evidence to what they want',
    'Write an honest, clear CV with achievement bullet points, with AI as a coach',
    'Write a tailored cover letter and professional application emails',
    'Find real jobs, track applications, and avoid job scams',
    'Answer common interview questions with the STAR method, and practise with AI',
    'Handle the interview day, salary talk, follow-up and rejection with confidence'
  ],
  audience: [
    'Students, school leavers and fresh graduates looking for a first job',
    'Job seekers who apply often but rarely get called',
    'Workers who want a better job or a promotion',
    'Anyone applying for internships, volunteering or scholarships'
  ],
  faq: [
    { q: 'Will AI write my CV for me?', a: 'AI will help you write it, but you provide the truth. The course teaches you to use AI as a coach: it asks you questions, suggests stronger wording and checks your writing. You never invent experience.' },
    { q: 'Which AI tool do I need?', a: 'Any free chatbot works: ChatGPT, Gemini, Meta AI or Claude. If you are new to AI, our free ChatGPT Essentials or AI Fundamentals courses are a good start.' },
    { q: 'Do I need a computer?', a: 'A smartphone is enough for most tasks. A computer helps for formatting your CV, and you can use one at a café or library for that step.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment. The tasks build your real CV, cover letter and interview answers.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly, and you can add it to your CV and LinkedIn.' },
    { q: 'Does the course find me a job?', a: 'No course can promise a job. It makes your applications and interviews much stronger, and shows you where and how to look.' }
  ]
};

export const MODULES = [
  { title: 'Know the job, build your CV', blurb: 'Read adverts like a recruiter, then write an honest CV with AI as your coach.', lessons: [1, 2], quiz: [
    ['What does a recruiter look for first?', ['A long CV', 'Clear evidence that you can do what the job needs', 'A photo', 'Big words'], 1, 'Match your evidence to the job\'s needs.'],
    ['In a job advert, which words matter most?', ['The company\'s address', 'The duties and the "required" skills and qualifications', 'The font', 'The date it was printed'], 1, 'Underline the duties and requirements, then show evidence for each.'],
    ['A job advert asks you to pay an "application fee" to a mobile money number. This is...', ['Normal', 'A warning sign of a job scam', 'Required by law', 'A good opportunity'], 1, 'Real employers do not charge you to apply.'],
    ['Which CV bullet is strongest?', ['Responsible for sales', 'Hard-working team player', 'Grew weekly sales from 40 to 65 customers in 3 months by starting WhatsApp follow-ups', 'Did many things'], 2, 'Action verb, what you did, and a result with a number.'],
    ['What is the honest way to use AI for your CV?', ['Ask it to invent experience', 'Let it interview you, suggest stronger wording, and check spelling, while every fact stays true', 'Copy a friend\'s CV', 'Add degrees you do not have'], 1, 'AI coaches; you provide the truth.'],
    ['How long should a first-job CV usually be?', ['One to two pages', 'Ten pages', 'Half a line', 'As long as possible'], 0, 'Clear and short is easier to read.']
  ] },
  { title: 'Apply smartly', blurb: 'Cover letters, professional emails, finding real jobs and tracking applications.', lessons: [3, 4], quiz: [
    ['What makes a cover letter strong?', ['The same letter for every job', 'It is tailored: why this job, your matching evidence, and a clear close', 'It repeats the whole CV', 'It is very long'], 1, 'Tailor every letter to the advert.'],
    ['Which email subject line is best?', ['Hi', 'Application: Sales Assistant (Ref SA-12), Sarah Namutebi', 'URGENT!!!', 'No subject'], 1, 'Clear role, reference and your name.'],
    ['How should you attach your CV?', ['As a photo of a printed page', 'As a PDF named like "Sarah-Namutebi-CV.pdf"', 'As many separate pictures', 'Do not attach it'], 1, 'PDF keeps the format; the name helps the recruiter.'],
    ['Where are real job adverts more likely to be found?', ['Unknown WhatsApp forwards asking for fees', 'Company websites and pages, trusted job sites, LinkedIn, and official notices', 'Any message promising high pay', 'Strangers on Facebook asking for your ID'], 1, 'Use trusted sources, and check the company exists.'],
    ['Why keep an application tracker?', ['To look busy', 'To follow up on time and learn which applications get replies', 'Employers ask for it', 'It is not useful'], 1, 'Track, follow up and improve.'],
    ['What is networking?', ['Buying data', 'Building real relationships with people in your field, and asking for advice', 'Spamming everyone', 'Fixing routers'], 1, 'Many jobs are found through people.']
  ] },
  { title: 'Win the interview', blurb: 'Prepare and practise with AI, then handle the day, salary and follow-up.', lessons: [5, 6], quiz: [
    ['What does STAR stand for?', ['Situation, Task, Action, Result', 'Smile, Talk, Agree, Relax', 'Start, Try, Answer, Rest', 'Skills, Training, Awards, References'], 0, 'A simple structure for answering "Tell me about a time..."'],
    ['How can AI help you prepare for an interview?', ['Answer the interview for you', 'Act as an interviewer, ask likely questions one at a time, and give feedback on your answers', 'Fake your references', 'Write your degree'], 1, 'Practise out loud, with feedback.'],
    ['What should you research before an interview?', ['Nothing', 'The organisation, its work, the role, and recent news', 'The interviewer\'s home address', 'Only the salary'], 1, 'Show you understand them.'],
    ['At the end of an interview they ask "Do you have any questions?" What is best?', ['"No."', 'Ask one or two thoughtful questions about the role, team or success in the first months', '"How many days off do I get?" only', 'Ask for the job now'], 1, 'Good questions show interest and thinking.'],
    ['When should you send a thank-you message after an interview?', ['Never', 'Within a day, short and polite', 'After a month', 'Only if you got the job'], 1, 'A short thank-you leaves a good final impression.'],
    ['You did not get the job. What is the best response?', ['Give up', 'Thank them, politely ask for feedback, and improve for the next application', 'Send an angry message', 'Post about them online'], 1, 'Every interview is practice for the next one.']
  ] }
];

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'gh0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Get Hired with AI', icon: '👋', line: 'Your skills, clearly told',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Get Hired with AI', sub: 'CV, cover letter and interview, with AI as your coach', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. We are really glad you are here.',
        'This is Get Hired with A I, a free course from Welile School of A I. In about two hours, you will build a stronger C V, a tailored cover letter, and confident interview answers, with A I as your personal career coach.'
      ] },
    { type: 'big', eyebrow: 'Why this course', title: 'Many good people are never called for interview. Often, the problem is how their skills are told.', emoji: '📄', lines: ['Employers spend a short time on each CV. Clear evidence wins.'],
      beats: [
        'Here is why this course matters. Many capable, hard-working people send applications again and again, and are never called for interview.',
        'Very often, the problem is not their skills. It is how their skills are told. Employers usually spend only a short time on each C V. A clear, honest application that matches the job wins that moment. That is what we will build.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['Read the job like a recruiter', 'What they really want, and job scams'],
        ['Your CV, with AI as coach', 'Honest, clear, with results'],
        ['Cover letters and emails', 'Tailored, professional, polite'],
        ['Find jobs and apply smartly', 'Where to look, and how to track'],
        ['Prepare and practise interviews', 'STAR answers and mock interviews'],
        ['Interview day and after', 'Salary, thank-you, and next steps']],
      beats: [
        'Here is our journey. Six short lessons.',
        'First, reading a job advert like a recruiter, and spotting job scams.',
        'Then, your C V, with A I as your coach.',
        'Then, cover letters and professional emails.',
        'Then, where to find real jobs, and how to apply smartly.',
        'Then, preparing and practising for interviews, including mock interviews with A I.',
        'And finally, the interview day, salary talk, the thank-you message, and what to do next.'
      ] },
    { type: 'list', eyebrow: 'How it works', title: 'Build your real application as you go', items: [
        ['Watch a short lesson', 'Pause and replay whenever you like'],
        ['Do the task on your own CV', 'Each task builds your real application'],
        ['A short quiz after every two lessons', '70% to pass, retake as often as you like'],
        ['Final assessment and certificate', 'Add it to your CV and LinkedIn']],
      beats: [
        'Here is how it works.',
        'You watch a short lesson.',
        'Then you do a task on your own C V and applications. By the end, you will have a real, improved application, ready to send.',
        'After every two lessons there is a short quiz. You need seventy percent, and you can retake it as often as you like.',
        'At the end, a final assessment. Pass with eighty percent, and you get a certificate you can add to your C V and your LinkedIn profile.'
      ] },
    { type: 'big', eyebrow: 'Our one rule', title: 'AI helps you tell the truth well. <span class="violet">It never invents it.</span>', lines: ['Keep any chatbot open: ChatGPT, Gemini, Meta AI or Claude.'],
      beats: [
        'Before we begin, our one rule. A I helps you tell the truth well. It never invents it. No fake jobs, no fake degrees, no fake skills. Employers check, and the truth is always stronger than you think.',
        'Keep a chatbot open as you study. Chat G P T, Gemini, Meta A I or Claude, any of them will do. Let us begin.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'gh1-l1', n: 1, mod: 'Lesson 1', title: 'Read the job like a recruiter', icon: '🔍', line: 'What they really want, and how to spot job scams',
  summary: 'Recruiters look for evidence that you can do what the job needs, that you will fit the team, and that you really want this job. Read every advert three times: underline the duties, circle the required skills and qualifications, and note the nice-to-haves and how to apply (deadline, documents, reference number). Paste the advert into a chatbot and ask it to list the top skills and the evidence an employer would want, then write your own matching evidence for each. Employers value transferable skills such as communication, teamwork, reliability, problem-solving and digital skills. Spot job scams: requests for fees, interviews only on WhatsApp with no company details, pay that is too good, vague duties, and requests for your ID or bank details before any interview.',
  points: [
    'Recruiters want evidence: can you do it, will you fit, do you want it?',
    'Read the advert three times: duties, required skills, how to apply',
    'Ask AI: "List the top 5 skills and the evidence an employer would want for this job"',
    'Write your own true evidence for each skill',
    'Transferable skills count: communication, teamwork, reliability, problem-solving, digital',
    'Job scams: fees, vague duties, pay too good, interviews only on WhatsApp, ID or bank details early'
  ],
  tryIt: { title: 'Decode one advert', steps: [
    'Find one real job advert you would like.',
    'Paste it into a chatbot (remove any personal names) and ask for the top five skills and the evidence an employer would want.',
    'Write one true example from your own life for each skill. Check the advert for any scam signs.'
  ] },
  glossary: [
    ['Requirements', 'What the employer says you must have', '"Diploma in accounting, 2 years\' experience"'],
    ['Transferable skill', 'A skill that is useful in many jobs', 'Handling customers, working in a team'],
    ['Evidence', 'A real example that proves a skill', '"Handled 50 customers a day at my aunt\'s shop"'],
    ['Job scam', 'A fake job offer used to steal money or information', '"Pay 50,000 for your uniform before you start"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'Read the job like a recruiter', sub: 'What employers really want, and how to spot job scams',
      beats: [
        'Welcome to lesson one. Before we write anything, we learn to read a job advert the way a recruiter does.',
        'By the end of this lesson, you will know what employers look for, decode any advert, and spot the signs of a job scam.'
      ] },
    { type: 'cards', eyebrow: 'Three questions', title: 'What every recruiter asks', cols: 3, cards: [
        ['🛠️', 'Can you do it?', 'Evidence of the skills the job needs'],
        ['🤝', 'Will you fit?', 'Reliable, works well with others'],
        ['❤️', 'Do you want it?', 'Why this job, at this organisation']],
      beats: [
        'Every recruiter, in every country, is quietly asking three questions about you.',
        'Can you do it? Do you have evidence of the skills this job needs?',
        'Will you fit? Are you reliable? Will you work well with this team and these customers?',
        'And do you want it? Do you want this job, at this organisation, or are you sending the same application everywhere? Your whole application should answer these three questions.'
      ] },
    { type: 'list', eyebrow: 'Read it three times', title: 'Decode the advert', items: [
        ['Underline the duties', 'What will you actually do each day?'],
        ['Circle the requirements', 'Skills, qualifications, experience'],
        ['Note how to apply', 'Deadline, documents, reference number, email']],
      beats: [
        'Now, read every job advert three times, with a pen.',
        'First, underline the duties. What will you actually do each day?',
        'Second, circle the requirements: the skills, qualifications and experience they say you must have. Notice also the nice to haves. You do not need all of them to apply.',
        'Third, note exactly how to apply: the deadline, the documents, any reference number, and where to send it. Many applications are rejected simply for ignoring these instructions.'
      ] },
    { type: 'big', eyebrow: 'Let AI help', title: '"List the top five skills and the evidence an employer would want for this job."', lines: ['Then write your own true example for each one.'],
      beats: [
        'Here is where A I becomes your coach. Paste the advert into a chatbot, after removing any personal names, and ask: list the top five skills, and the evidence an employer would want to see, for this job.',
        'Then, for each skill, write one true example from your own life. From school, from work, from your family business, from church or volunteering. These examples are the raw material for your C V, your letter and your interview.'
      ] },
    { type: 'cards', eyebrow: 'You have more than you think', title: 'Transferable skills', cols: 3, cards: [
        ['💬', 'Communication', 'Explaining, writing, listening'],
        ['👥', 'Teamwork', 'Clubs, church, group projects'],
        ['⏰', 'Reliability', 'Showing up, finishing tasks'],
        ['🧩', 'Problem-solving', 'Fixing things when they go wrong'],
        ['📱', 'Digital skills', 'Phones, spreadsheets, AI tools'],
        ['🛍️', 'Customer care', 'Serving people kindly']],
      beats: [
        'If this is your first job, you may think: I have no experience. But you have more than you think. Employers value transferable skills, skills that are useful in any job.',
        'Communication: explaining, writing and listening.',
        'Teamwork: in clubs, church groups or school projects.',
        'Reliability: showing up on time and finishing tasks.',
        'Problem-solving: fixing things when they go wrong.',
        'Digital skills: using phones, spreadsheets, and A I tools. Your certificate from this course is evidence too.',
        'And customer care: serving people kindly, perhaps in a family shop.'
      ] },
    { type: 'cards', eyebrow: 'Protect yourself', title: 'Job scam warning signs', cols: 3, cards: [
        ['💸', 'Fees', 'For applying, training, uniform or medical'],
        ['🌫️', 'Vague', 'Unclear duties, no real company details'],
        ['🪙', 'Too good', 'High pay, little work, hired instantly'],
        ['💬', 'Only WhatsApp', 'No office, no official email'],
        ['🪪', 'Your ID early', 'ID or bank details before any interview'],
        ['✈️', 'Abroad, in a hurry', 'Pay now to secure a visa']],
      beats: [
        'Finally, protect yourself. Job scams are common. Here are the warning signs.',
        'Fees: any request to pay for applying, training, a uniform or a medical check before you are hired.',
        'Vague: unclear duties, and no real company address or website.',
        'Too good to be true: very high pay for little work, or being hired without any interview.',
        'Only What\'s App: no office, no official email, just a phone number.',
        'Asking for your I D or bank details before any interview.',
        'And jobs abroad that push you to pay quickly to secure a visa. Check that the company exists, and for jobs abroad, check that the recruitment agency is licensed by the government.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Decode one advert', items: [
        'Find one real job advert you would like',
        'Ask AI for the top 5 skills and the evidence wanted',
        'Write one true example for each, and check for scam signs'],
      beats: [
        'Your task. Pause the video.',
        'Find one real job advert you would like to apply for.',
        'Paste it into a chatbot, and ask for the top five skills and the evidence an employer would want.',
        'Write one true example from your own life for each skill, and check the advert for any scam signs. In the next lesson, we turn your examples into a strong C V.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'gh2-l1', n: 2, mod: 'Lesson 2', title: 'Your CV, with AI as coach', icon: '📄', line: 'Honest, clear, and full of results',
  summary: 'A strong CV is one to two pages, simple and easy to scan: contact details (phone, professional email, town, LinkedIn if you have one), a short profile of two or three lines aimed at the job, skills, experience (including part-time, family business, internships and volunteering), education, and certificates. Write achievement bullets: action verb plus what you did plus a result, with a number where possible ("Grew weekly sales from 40 to 65 customers in 3 months by starting WhatsApp follow-ups"). Use AI as a coach: ask it to interview you one question at a time about each role, to turn your answers into achievement bullets, and to check spelling. Every fact must be true. Use a simple layout without tables, photos or graphics that confuse applicant tracking systems, tailor the profile and skills to each job, and save it as a PDF.',
  points: [
    'One to two pages, simple layout, easy to scan',
    'Contact details, short profile, skills, experience, education, certificates',
    'Count everything real: part-time work, family business, internships, volunteering',
    'Achievement bullets: action verb + what you did + result with a number',
    'AI as coach: "Interview me one question at a time, then write achievement bullets." Every fact true',
    'Tailor the profile and skills to each job; save as PDF; no fancy tables or graphics'
  ],
  tryIt: { title: 'Upgrade your CV', steps: [
    'Ask a chatbot: "You are a careful career coach. Interview me one question at a time about my last role or activity, then write three achievement bullets. Do not invent anything."',
    'Rewrite your CV profile in two or three lines aimed at the job from lesson 1.',
    'Check every fact is true, ask AI to check spelling, and save your CV as a PDF.'
  ] },
  glossary: [
    ['Profile', 'Two or three lines at the top of a CV saying who you are and what you offer', '"Friendly sales assistant with 2 years in retail..."'],
    ['Achievement bullet', 'A line showing what you did and the result', '"Cut stock losses by 20% by starting a daily count"'],
    ['ATS (applicant tracking system)', 'Software some employers use to read and sort CVs', 'Simple layouts are read more reliably'],
    ['Tailoring', 'Adjusting your CV to match each job', 'Putting the skills the advert asks for first']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Your CV, with AI as coach', sub: 'Honest, clear, and full of results',
      beats: [
        'Welcome to lesson two. Today we build your C V.',
        'By the end of this lesson, you will know what goes in a strong C V, how to write achievement bullets, and how to use A I as a coach, while every word stays true.'
      ] },
    { type: 'list', eyebrow: 'The shape', title: 'What goes in a CV', items: [
        ['Contact details', 'Phone, professional email, town, LinkedIn'],
        ['Profile', 'Two or three lines aimed at this job'],
        ['Skills', 'The ones the advert asks for, first'],
        ['Experience', 'Jobs, internships, family business, volunteering'],
        ['Education and certificates', 'Including short courses like this one']],
      beats: [
        'Here is the shape of a strong C V. One to two pages, simple and easy to scan.',
        'Contact details: your phone, a professional email address, your town, and LinkedIn if you have it. An email like cool boy two thousand at gmail does not help you. Use your name.',
        'A short profile: two or three lines about who you are and what you offer, aimed at this job.',
        'Skills: put the ones the advert asks for first.',
        'Experience. Count everything real: jobs, internships, helping in the family business, volunteering, leading a club.',
        'And education and certificates, including short courses like this one.'
      ] },
    { type: 'compare', eyebrow: 'Achievement bullets', title: 'Duties tell. Results sell.', left: ['😶', 'Duty', '"Responsible for sales at a phone accessories shop."'], right: ['📈', 'Achievement', '"Grew weekly customers from 40 to 65 in 3 months by starting WhatsApp follow-ups."'], note: 'Action verb + what you did + result, with a number where you can.',
      beats: [
        'Now, the most important skill in C V writing: achievement bullets.',
        'Most C Vs list duties. Responsible for sales at a phone accessories shop. That tells the employer what you were supposed to do, not what you achieved.',
        'An achievement bullet shows the result. Grew weekly customers from forty to sixty five in three months, by starting What\'s App follow-ups. Now the employer can see you.',
        'The formula: an action verb, plus what you did, plus the result, with a number where you can. Numbers can be customers, money, time saved, or people trained.'
      ] },
    { type: 'big', eyebrow: 'AI as your coach', title: '"Interview me one question at a time about my last role, then write three achievement bullets. Do not invent anything."', lines: ['You bring the truth. AI helps you find the words.'],
      beats: [
        'Here is how to use A I as your coach. Most people struggle to remember their achievements. So let A I interview you.',
        'Type: you are a careful career coach. Interview me one question at a time about my last role, then write three achievement bullets. Do not invent anything. Answer its questions honestly. Then check every word it writes. If it adds a number you did not give, remove it. You bring the truth. A I helps you find the words.'
      ] },
    { type: 'list', eyebrow: 'Format', title: 'Simple wins', items: [
        ['Clean layout', 'Clear headings, one simple font'],
        ['No tables or graphics', 'Some employers\' software cannot read them'],
        ['No photo, age or ID number', 'Unless the advert asks'],
        ['Save as PDF', 'Named "Firstname-Lastname-CV.pdf"']],
      beats: [
        'Now, the format. Simple wins.',
        'A clean layout, with clear headings and one simple font.',
        'Avoid tables, columns and graphics. Some employers use software, called an applicant tracking system, that reads C Vs automatically, and fancy layouts can confuse it.',
        'Leave out your photo, age, and I D number, unless the advert asks for them.',
        'And save it as a P D F, named with your first and last name. It keeps your formatting, and the recruiter can find it easily.'
      ] },
    { type: 'big', eyebrow: 'Tailor it', title: 'One master CV. A tailored version for every job.', lines: ['Change the profile and the order of skills to match each advert. Ten minutes per job, much better results.'],
      beats: [
        'Finally, tailoring. Keep one master C V with everything in it. Then, for each job, make a tailored copy.',
        'Change the profile, and the order of your skills and bullets, to match the advert you decoded in lesson one. You can ask A I: compare my C V with this advert, and tell me which of my real experiences to move higher. It takes ten minutes per job, and it makes a real difference.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Upgrade your CV', items: [
        'Let AI interview you, and write three achievement bullets',
        'Rewrite your profile for the job from lesson 1',
        'Check every fact, fix spelling, and save as PDF'],
      beats: [
        'Your task. Pause the video.',
        'Let A I interview you about your last role or activity, and write three achievement bullets.',
        'Rewrite your C V profile in two or three lines, aimed at the job from lesson one.',
        'Check that every fact is true, ask A I to check your spelling, and save it as a P D F. Then take the first quiz. Next, cover letters and emails.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'gh3-l1', n: 3, mod: 'Lesson 3', title: 'Cover letters and professional emails', icon: '✉️', line: 'Tailored, professional and polite',
  summary: 'A cover letter answers "why this job, why you, why now" in under one page. Structure: a greeting to a named person if possible; an opening that names the role and why you want it at this organisation; one or two paragraphs that match your strongest evidence to their top requirements; and a confident close with your availability and thanks. Use AI to draft from your CV and the advert, then rewrite it in your own voice and remove anything generic or untrue. For application emails use a clear subject (role, reference, your name), a short polite message, attachments as PDF with clear names, a professional signature, and check the recipient address and attachments before you press Send. Follow up politely after about a week if there is no reply.',
  points: [
    'Cover letter: why this job, why you, why now, in under one page',
    'Opening: the role and why this organisation; middle: your evidence for their top needs; close: availability and thanks',
    'AI drafts from your CV and the advert; you rewrite it in your own voice',
    'Email subject: role, reference and your name',
    'Short polite email, PDF attachments with clear names, professional signature',
    'Check address and attachments before sending; follow up politely after about a week'
  ],
  tryIt: { title: 'Your application pack', steps: [
    'Give a chatbot your CV and the advert, and ask for a cover letter draft under 300 words, using only facts from the CV.',
    'Rewrite it in your own voice, removing anything generic or untrue.',
    'Write the application email with a clear subject, attach both as PDFs, and send it to yourself first to check.'
  ] },
  glossary: [
    ['Cover letter', 'A short letter explaining why you want the job and why you fit', 'Sent with your CV'],
    ['Subject line', 'The title of an email', '"Application: Accounts Assistant (Ref AA-07), John Okello"'],
    ['Signature', 'Your name and contacts at the end of an email', 'John Okello | 07XX XXX XXX | Kampala'],
    ['Follow-up', 'A polite message to ask about your application', 'Sent after about a week with no reply']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Cover letters and professional emails', sub: 'Tailored, professional and polite',
      beats: [
        'Welcome to lesson three. Your C V shows what you have done. Your cover letter shows why you want this job, and why you fit.',
        'By the end of this lesson, you will write a tailored cover letter, and send a professional application email.'
      ] },
    { type: 'flow', eyebrow: 'The cover letter', title: 'Why this job · Why you · Why now', steps: [
        ['🎯', 'OPEN', 'The role, and why this organisation'],
        ['🧱', 'EVIDENCE', 'Your best proof for their top needs'],
        ['🤝', 'CLOSE', 'Availability, and thanks']],
      beats: [
        'A cover letter answers three questions, in under one page: why this job, why you, and why now. It has three parts.',
        'The opening. Name the role, and say why you want it at this organisation. Something real: their work, their customers, their reputation. Not, I am writing to apply for any vacancy.',
        'The evidence. One or two short paragraphs that match your strongest evidence to their top requirements. Use your achievement bullets from lesson two.',
        'And the close. Your availability for interview, and a sincere thank you. Confident, not desperate.'
      ] },
    { type: 'compare', eyebrow: 'Make it yours', title: 'AI drafts. You make it real.', left: ['🤖', 'Generic AI', '"I am a highly motivated, results-driven individual passionate about excellence..."'], right: ['🙋', 'Your voice', '"At my aunt\'s pharmacy I learned that customers remember kindness. I would bring that to your front desk."'],
      beats: [
        'A I can draft a cover letter in seconds. Give it your C V and the advert, and ask for a letter under three hundred words, using only facts from your C V.',
        'But A I drafts often sound generic. Highly motivated. Results driven. Passionate about excellence. Recruiters read these phrases all day, and they say nothing about you.',
        'So rewrite it in your own voice, with a real detail. At my aunt\'s pharmacy, I learned that customers remember kindness. I would bring that to your front desk. That sentence is memorable, because it is true and it is yours.'
      ] },
    { type: 'list', eyebrow: 'The application email', title: 'Five parts', items: [
        ['Clear subject', 'Application: Sales Assistant (Ref SA-12), Sarah Namutebi'],
        ['Polite greeting', 'Dear Ms Akello, or Dear Hiring Manager'],
        ['Two or three short lines', 'The role, attached documents, availability'],
        ['PDF attachments', 'Sarah-Namutebi-CV.pdf, Sarah-Namutebi-Letter.pdf'],
        ['Professional signature', 'Full name, phone, town, LinkedIn']],
      beats: [
        'Now, the email that carries your application. Five parts.',
        'A clear subject: the role, any reference number, and your name. For example: application, sales assistant, reference S A twelve, Sarah Namutebi.',
        'A polite greeting. Use the person\'s name if the advert gives it. Otherwise, dear hiring manager.',
        'Two or three short lines. Say which role you are applying for, that your C V and letter are attached, and when you are available.',
        'Attach your documents as P D Fs, with clear names.',
        'And end with a professional signature: your full name, phone, town, and LinkedIn if you have it.'
      ] },
    { type: 'list', eyebrow: 'Before you press Send', title: 'Three checks, and one follow-up', items: [
        ['Right address?', 'Copy it exactly from the advert'],
        ['Attachments there?', 'Open them to check'],
        ['Send it to yourself first', 'See exactly what they will see'],
        ['No reply after a week?', 'One short, polite follow-up']],
      check: true,
      beats: [
        'Before you press send, three checks.',
        'Is the address right? Copy it exactly from the advert.',
        'Are the attachments there, and the right versions? Open them to check. Forgetting the attachment is one of the most common mistakes.',
        'Send it to yourself first, and see exactly what the employer will see.',
        'And if there is no reply after about a week, send one short, polite follow-up, asking whether they need anything else from you.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your application pack', items: [
        'Ask AI for a cover letter draft, using only facts from your CV',
        'Rewrite it in your own voice, with one real detail',
        'Write the email, attach PDFs, and send it to yourself first'],
      beats: [
        'Your task. Pause the video.',
        'Give a chatbot your C V and the advert, and ask for a cover letter draft under three hundred words, using only facts from your C V.',
        'Rewrite it in your own voice, with one real detail, and remove anything generic or untrue.',
        'Then write the application email, attach both documents as P D Fs, and send it to yourself first, to check. In the next lesson, we find real jobs and apply smartly.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'gh4-l1', n: 4, mod: 'Lesson 4', title: 'Find jobs and apply smartly', icon: '🧭', line: 'Where to look, and how to keep going',
  summary: 'Look where real jobs are posted: company and organisation websites and pages, trusted job sites and newspapers, LinkedIn, professional associations, university and college career offices, and official government notices. A complete LinkedIn profile with a clear photo, a headline, an About section, your experience and skills helps employers find you. Many jobs come through people: tell friends, family, lecturers and former bosses what work you want, join professional groups and events, and ask people in your field for short advice conversations rather than asking directly for a job. Apply for fewer, better-matched jobs with tailored applications, and keep a simple tracker (job, organisation, date applied, deadline, contact, status, follow-up date). Review it each week to see what gets replies.',
  points: [
    'Real sources: organisation websites, trusted job sites, LinkedIn, career offices, official notices',
    'Complete LinkedIn: photo, headline, About, experience, skills, certificates',
    'Many jobs come through people: tell your network what you want',
    'Ask for advice conversations, not jobs',
    'Fewer, better-matched, tailored applications beat many generic ones',
    'Tracker: job, organisation, date, deadline, contact, status, follow-up; review weekly'
  ],
  tryIt: { title: 'Your job search system', steps: [
    'List five places where real jobs in your field are posted, and check each one is genuine.',
    'Update or create your LinkedIn profile: photo, headline, About and skills. Ask AI to suggest a headline from your CV.',
    'Start a tracker with at least three jobs you will apply to this week.'
  ] },
  glossary: [
    ['LinkedIn', 'A professional networking site where employers and job seekers connect', 'A profile with your experience and skills'],
    ['Headline', 'The short line under your name on LinkedIn', '"Accounts assistant | QuickBooks | Excel"'],
    ['Network', 'The people you know who can share advice and opportunities', 'Former lecturers, colleagues, friends'],
    ['Application tracker', 'A simple table of where you applied and what happened', 'Job, date, status, follow-up']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Find jobs and apply smartly', sub: 'Where to look, and how to keep going',
      beats: [
        'Welcome to lesson four. You now have a strong C V and letter. Where do you send them?',
        'By the end of this lesson, you will know where real jobs are found, how to use LinkedIn and your network, and how to keep track so nothing is forgotten.'
      ] },
    { type: 'cards', eyebrow: 'Where to look', title: 'Real job sources', cols: 3, cards: [
        ['🏢', 'Organisation websites', 'Careers pages and official social pages'],
        ['📰', 'Trusted job sites and papers', 'Well-known job boards and newspapers'],
        ['💼', 'LinkedIn', 'Jobs, and people who hire'],
        ['🎓', 'Career offices', 'Universities, colleges, associations'],
        ['🏛️', 'Official notices', 'Government and service commissions'],
        ['👥', 'Your network', 'People who know you']],
      beats: [
        'Here is where real jobs are found.',
        'Organisation websites: many companies, NGOs and banks post jobs on their own careers pages and official social pages.',
        'Trusted job sites and newspapers: well known job boards, and the jobs pages of national newspapers.',
        'LinkedIn: both for job adverts and for finding the people who hire.',
        'Career offices at universities and colleges, and professional associations.',
        'Official government notices and service commissions, for public jobs.',
        'And your network: the people who know you. Always check that a job is genuine, using the scam signs from lesson one.'
      ] },
    { type: 'list', eyebrow: 'LinkedIn', title: 'A profile that works for you', items: [
        ['Clear, friendly photo', 'Plain background, good light'],
        ['Headline', '"Accounts assistant | Excel | Customer care"'],
        ['About section', 'Three to five sentences in your own voice'],
        ['Experience, skills, certificates', 'Copy your achievement bullets']],
      beats: [
        'LinkedIn is a professional networking site, where employers look for people. A complete profile works for you, even while you sleep.',
        'Add a clear, friendly photo, with a plain background and good light.',
        'Write a headline. Not just job seeker, but what you offer. For example: accounts assistant, Excel, customer care. A I can suggest headlines from your C V.',
        'Write an About section: three to five sentences, in your own voice.',
        'And add your experience, skills and certificates. Copy your achievement bullets from your C V.'
      ] },
    { type: 'big', eyebrow: 'Your network', title: 'Ask for advice, not for a job.', lines: ['"I am starting my career in accounting. Could I ask you three questions about how you got started?"', 'People love to give advice. Opportunities often follow.'],
      beats: [
        'Many jobs are filled through people, before they are ever advertised. So tell friends, family, lecturers and former bosses what kind of work you are looking for.',
        'And here is a professional secret. When you contact someone in your field, ask for advice, not for a job. For example: I am starting my career in accounting. Could I ask you three questions about how you got started? People love to give advice. And when they get to know you, opportunities often follow.'
      ] },
    { type: 'compare', eyebrow: 'Quality over quantity', title: 'Fewer, better applications', left: ['📤', '50 generic', 'The same CV and letter to every job. Few replies.'], right: ['🎯', '10 tailored', 'Each one matched to the advert. More interviews.'],
      beats: [
        'Now, a common mistake. Many job seekers send the same C V and letter to fifty jobs, and hear nothing back.',
        'Fifty generic applications get very few replies, because they do not answer the recruiter\'s three questions.',
        'Ten tailored applications, each matched to the advert, usually get more interviews. Quality beats quantity.'
      ] },
    { type: 'list', eyebrow: 'Stay organised', title: 'Your application tracker', items: [
        ['Job and organisation', 'And where you found it'],
        ['Date applied and deadline', 'Never miss a closing date'],
        ['Contact and status', 'Applied, interview, offer, no'],
        ['Follow-up date', 'One polite message after a week']],
      beats: [
        'Finally, stay organised with a simple tracker, on paper or in a spreadsheet.',
        'The job and organisation, and where you found it.',
        'The date you applied, and the deadline.',
        'The contact person, and the status: applied, interview, offer, or no.',
        'And a follow-up date. Review your tracker every week. Which applications got replies? Do more of what works. Job searching is hard, and a tracker helps you keep going.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your job search system', items: [
        'List five genuine places where jobs in your field are posted',
        'Update or create your LinkedIn profile',
        'Start a tracker with three jobs to apply for this week'],
      beats: [
        'Your task. Pause the video.',
        'List five genuine places where jobs in your field are posted.',
        'Update or create your LinkedIn profile, with a photo, headline, About section and skills.',
        'And start a tracker, with at least three jobs you will apply to this week. Then take the second quiz. Next, we prepare for interviews.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'gh5-l1', n: 5, mod: 'Lesson 5', title: 'Prepare and practise interviews', icon: '🎤', line: 'STAR answers and mock interviews with AI',
  summary: 'Preparation beats nerves. Research the organisation (what it does, its customers, recent news) and the role. Prepare for the common questions: tell me about yourself, why this job, your strengths and a weakness, a time you solved a problem or worked in a team, and where you see yourself. Answer behaviour questions with STAR: Situation, Task, Action, Result, keeping most of the answer on your action and the result. Prepare five STAR stories from your evidence. Practise out loud with AI: ask it to act as the interviewer for this job, ask one question at a time, and give feedback on clarity, structure and length; voice mode lets you practise speaking. Prepare two or three thoughtful questions to ask them, such as what success looks like in the first three months.',
  points: [
    'Research the organisation, its customers, recent news and the role',
    'Common questions: about yourself, why this job, strengths and weakness, problem solved, teamwork',
    'STAR: Situation, Task, Action, Result. Most of the answer on Action and Result',
    'Prepare five true STAR stories',
    'Mock interview with AI: one question at a time, feedback after each; practise out loud',
    'Prepare 2 or 3 thoughtful questions to ask them'
  ],
  tryIt: { title: 'Your mock interview', steps: [
    'Write five STAR stories from your evidence in lesson 1.',
    'Ask a chatbot: "Act as an interviewer for [job]. Ask me one question at a time. After each answer, give feedback on clarity, structure and length."',
    'Answer at least five questions out loud (voice mode if available) and improve your weakest answer.'
  ] },
  glossary: [
    ['STAR', 'Situation, Task, Action, Result: a way to answer "tell me about a time" questions', 'A story about calming an angry customer'],
    ['Behavioural question', 'A question about what you did in the past', '"Tell me about a time you made a mistake"'],
    ['Mock interview', 'A practice interview', 'Practising with AI or a friend'],
    ['Elevator pitch', 'A 30 to 60 second answer to "Tell me about yourself"', 'Who you are, what you offer, why this job']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Prepare and practise interviews', sub: 'STAR answers and mock interviews with AI',
      beats: [
        'Welcome to lesson five. You have been invited to an interview. Congratulations. Now we prepare.',
        'By the end of this lesson, you will research well, answer with the STAR method, and practise with A I until you feel ready.'
      ] },
    { type: 'big', eyebrow: 'The truth about nerves', title: 'Preparation is the best cure for nerves.', lines: ['Everyone feels nervous. Prepared people feel nervous and still answer well.'],
      beats: [
        'Let us start with nerves. Everyone feels nervous before an interview, even experienced professionals.',
        'The difference is preparation. Prepared people still feel nervous, but they answer well anyway, because they have done it before, in practice.'
      ] },
    { type: 'list', eyebrow: 'Expect these', title: 'Common interview questions', items: [
        ['Tell me about yourself', 'A 60-second pitch: who you are, what you offer, why this job'],
        ['Why do you want this job?', 'Something specific about them'],
        ['Your strengths, and a weakness', 'A real weakness, and what you do about it'],
        ['Tell me about a time...', 'A problem solved, teamwork, a mistake'],
        ['Do you have any questions?', 'Always say yes']],
      beats: [
        'Most interviews include some version of these questions.',
        'Tell me about yourself. Prepare a sixty second answer: who you are, what you offer, and why this job. Not your life story.',
        'Why do you want this job? Say something specific about them, from your research.',
        'Your strengths, and a weakness. For the weakness, choose a real one, and say what you are doing to improve it.',
        'Tell me about a time when. A time you solved a problem, worked in a team, or made a mistake. These are behaviour questions, and we answer them with STAR.',
        'And, do you have any questions for us? Always say yes.'
      ] },
    { type: 'flow', eyebrow: 'The STAR method', title: 'Situation · Task · Action · Result', steps: [
        ['📍', 'SITUATION', 'Where and when, briefly'],
        ['🎯', 'TASK', 'What needed doing'],
        ['🛠️', 'ACTION', 'What YOU did, step by step'],
        ['🏆', 'RESULT', 'What happened, with a number']],
      beats: [
        'Here is the STAR method, used by interviewers all over the world.',
        'Situation. Briefly, where and when. During the Christmas rush at my aunt\'s shop.',
        'Task. What needed doing. Customers were waiting too long, and some were leaving.',
        'Action. What you did, step by step. Say I, not we. I suggested a numbered queue, and took What\'s App orders for pick-up.',
        'Result. What happened, with a number if possible. Waiting time halved, and sales that week were our best of the year. Spend most of your answer on action and result.'
      ] },
    { type: 'big', eyebrow: 'Practise with AI', title: '"Act as an interviewer for this job. Ask one question at a time. After each answer, give me feedback."', lines: ['Answer out loud. Voice mode makes it feel real.'],
      beats: [
        'Now, practise with A I. This is one of the most useful things A I can do for a job seeker.',
        'Type: act as an interviewer for this job, and paste the advert. Ask me one question at a time. After each answer, give me feedback on clarity, structure and length. Then answer out loud, ideally in voice mode, so you practise speaking, not just typing. Do five questions a day for a week, and you will feel the difference.'
      ] },
    { type: 'list', eyebrow: 'Your questions', title: 'Questions that impress', items: [
        ['"What would success look like in the first three months?"', ''],
        ['"What do the best people in this team do well?"', ''],
        ['"What are the next steps in the process?"', '']],
      beats: [
        'Finally, prepare two or three questions to ask them. Good questions show interest and thinking.',
        'What would success look like in the first three months?',
        'What do the best people in this team do well?',
        'And: what are the next steps in the process? Avoid asking about salary and days off in a first interview, unless they raise it.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Your mock interview', items: [
        'Write five true STAR stories',
        'Ask AI to interview you for your target job, with feedback',
        'Answer five questions out loud, and improve your weakest'],
      beats: [
        'Your task. Pause the video.',
        'Write five true STAR stories from your evidence.',
        'Ask a chatbot to interview you for your target job, one question at a time, with feedback.',
        'Answer at least five questions out loud, and improve your weakest answer. In the final lesson, the interview day and beyond.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'gh6-l1', n: 6, mod: 'Lesson 6', title: 'Interview day and after', icon: '🌟', line: 'Show up well, follow up well, keep growing',
  summary: 'The day before: confirm the time, place or link, plan your journey to arrive 10 to 15 minutes early, and prepare clothes, copies of your CV and certificates, and a pen. For online interviews, test the link, camera, sound and data, find a quiet, well-lit place, and dress fully. In the room: greet everyone, listen to the whole question, pause before answering, use your STAR stories and be honest when you do not know something. On salary: research the typical range, let them raise it if possible, give a range you can justify, and consider the whole offer. Within a day, send a short thank-you message. If the answer is no, thank them, ask politely for feedback and keep improving; if yes, read the offer carefully before accepting. Keep learning and add new certificates to your CV.',
  points: [
    'Day before: confirm details, plan to arrive 10 to 15 minutes early, prepare clothes and documents',
    'Online: test link, camera, sound and data; quiet, well-lit place; dress fully',
    'In the room: listen fully, pause, use STAR stories, be honest if you do not know',
    'Salary: research the range, give a range you can justify, consider the whole offer',
    'Thank-you message within a day',
    'No? Ask for feedback and improve. Yes? Read the offer carefully before accepting'
  ],
  tryIt: { title: 'Ready for the day', steps: [
    'Write your interview-day checklist (documents, clothes, route or online set-up).',
    'Ask AI to draft a short thank-you message for after an interview, then rewrite it in your own words and save it.',
    'Research the typical salary range for your target job from at least two sources.'
  ] },
  glossary: [
    ['Salary range', 'The lowest and highest pay you would discuss', '"Between 900,000 and 1.1 million shillings"'],
    ['Offer letter', 'The written job offer with pay and conditions', 'Read it fully before you sign'],
    ['Probation', 'A trial period at the start of a job', 'Three months before the job is confirmed'],
    ['Feedback', 'Information on how you did and how to improve', '"Your answers were strong; give more examples"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Interview day and after', sub: 'Show up well, follow up well, keep growing',
      beats: [
        'Welcome to the final lesson. You are prepared. Now, the day itself, and what comes after.',
        'By the end of this lesson, you will know how to get ready, how to handle the interview room and salary talk, and how to follow up, whatever the answer.'
      ] },
    { type: 'compare', eyebrow: 'The day before', title: 'In person, or online', left: ['🏢', 'In person', 'Confirm time and place. Plan to arrive 10 to 15 minutes early. Clothes ready. CV copies, certificates, a pen.'], right: ['💻', 'Online', 'Test the link, camera, sound and data. Quiet, well-lit place. Charged phone. Dress fully.'],
      beats: [
        'The day before, get ready, so the day itself is calm.',
        'For an in-person interview: confirm the time and place, and plan your journey to arrive ten to fifteen minutes early. Kampala traffic does not care about your interview. Prepare your clothes, copies of your C V and certificates, and a pen.',
        'For an online interview: test the link, the camera, the sound and your data bundle. Find a quiet place with light on your face, not behind you. Charge your phone. And dress fully, not just from the waist up. You never know when you will need to stand.'
      ] },
    { type: 'list', eyebrow: 'In the room', title: 'Four habits', items: [
        ['Greet everyone warmly', 'Smile, and use their names'],
        ['Listen to the whole question', 'Then pause before you answer'],
        ['Use your STAR stories', 'Clear, true and specific'],
        ['Be honest', '"I have not done that yet, but here is how I would learn it."']],
      beats: [
        'In the room, four habits.',
        'Greet everyone warmly, including the receptionist. Smile, and use their names.',
        'Listen to the whole question, then pause before you answer. A short pause looks thoughtful, not slow.',
        'Use your STAR stories. Clear, true and specific.',
        'And be honest. If you do not know something, say so, and show how you would learn it. I have not used that software yet, but I learned Excel in two weeks, and I would do the same. Honesty builds trust.'
      ] },
    { type: 'list', eyebrow: 'Salary', title: 'Talking about money', items: [
        ['Research the range', 'From job adverts and people in the field'],
        ['Let them raise it if you can', 'Focus first on the role'],
        ['Give a range you can justify', '"Based on the role and my skills, between..."'],
        ['Consider the whole offer', 'Training, transport, growth, stability']],
      beats: [
        'Salary talk makes many people nervous. Here is a calm approach.',
        'Research the typical range first, from similar job adverts and from people in the field.',
        'If you can, let them raise it. Focus first on the role, and on showing your value.',
        'When asked, give a range you can justify. Based on the role and my skills, I am looking for between this, and this.',
        'And consider the whole offer, not only the salary: training, transport, growth, and stability. Especially for a first job, learning can be worth a lot.'
      ] },
    { type: 'compare', eyebrow: 'After the interview', title: 'Thank-you, then next steps', left: ['💌', 'Within a day', '"Thank you for your time today. I enjoyed learning about the role, and I am even more keen to contribute."'], right: ['🔁', 'Whatever the answer', 'No: thank them, ask for feedback, improve. Yes: read the offer fully before you accept.'],
      beats: [
        'After the interview, within a day, send a short thank-you message. Thank you for your time today. I enjoyed learning about the role, and I am even more keen to contribute. A I can draft it, and you make it personal. Few candidates do this, so it stands out.',
        'Then, whatever the answer, take the next step well. If it is no, thank them, ask politely for feedback, and improve for the next one. Every interview is practice. If it is yes, congratulations. Read the offer letter fully, including pay, probation and duties, before you accept.'
      ] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment, and add your certificate to your CV.', lines: ['20 questions · 80% to pass · 3 tries in 24 hours', 'Thank you for learning with us. Tell your story clearly, and go get that job.'],
      beats: [
        'Here is how you finish. Take the last short quiz, and then the final assessment. Twenty questions, eighty percent to pass, three tries in twenty four hours. When you pass, your certificate is ready straight away. Add it to your C V and your LinkedIn profile, under certificates.',
        'Thank you for learning with us. Keep learning, keep practising, and tell your story clearly. Now go and get that job.'
      ] },
    { type: 'try', eyebrow: 'Your task', title: 'Ready for the day', items: [
        'Write your interview-day checklist',
        'Draft and save your thank-you message',
        'Research the salary range for your target job'],
      beats: [
        'One last task. Pause the video.',
        'Write your interview day checklist: documents, clothes, and your route or online set-up.',
        'Ask A I to draft a short thank-you message, rewrite it in your own words, and save it.',
        'And research the typical salary range for your target job, from at least two sources. Well done. You are ready.'
      ] }
  ]
}
];

export const FINAL = [
  ['Which three questions is every recruiter quietly asking?', ['Can you do it, will you fit, do you want it?', 'How old are you, where do you live, are you married?', 'Do you have a car, a house, a phone?', 'None'], 0, 'Your whole application should answer these.'],
  ['When reading a job advert, what should you circle?', ['The logo', 'The required skills, qualifications and experience', 'The page number', 'Nothing'], 1, 'Then show evidence for each requirement.'],
  ['Why note the "how to apply" details?', ['They are decoration', 'Many applications are rejected for ignoring the deadline, documents or reference', 'To share on WhatsApp', 'They do not matter'], 1, 'Follow instructions exactly.'],
  ['Which is a transferable skill?', ['Being tall', 'Customer care learned in a family shop', 'Owning a phone', 'Having many friends online'], 1, 'Skills from any setting count.'],
  ['A job offer asks you to pay 70,000 shillings for "training materials" before starting. What is this?', ['A normal step', 'A job scam warning sign', 'A tax', 'A bonus'], 1, 'Real employers do not charge you to get a job.'],
  ['Which is a warning sign of a fake job abroad?', ['A licensed agency with an office', 'Pressure to pay quickly to "secure the visa"', 'A written contract you can read first', 'An interview with the employer'], 1, 'Check the agency is licensed and never pay under pressure.'],
  ['How long should a first-job CV usually be?', ['One to two pages', 'Eight pages', 'One line', 'As long as possible'], 0, 'Clear and short is easier to read.'],
  ['Which CV bullet is an achievement?', ['Responsible for the till', 'Hard-working', 'Reduced till errors to zero over 6 months by double-checking each evening', 'Good with people'], 2, 'Action, what you did, and a result with a number.'],
  ['What is the honest way to use AI on your CV?', ['Ask it to add a degree', 'Let it interview you and improve the wording, while every fact stays true', 'Copy someone else\'s CV', 'Let it invent experience'], 1, 'AI coaches; you provide the truth.'],
  ['Why avoid tables and graphics in a CV?', ['They are illegal', 'Some employers use software that cannot read them reliably', 'They are too colourful', 'They cost money'], 1, 'Simple layouts are read more reliably.'],
  ['Which email address is best on a CV?', ['coolboy2000@...', 'sarah.namutebi@...', 'partyqueen@...', 'No email'], 1, 'Use your name.'],
  ['In what format should you send your CV?', ['A photo of a printed page', 'A PDF with a clear file name', 'A voice note', 'Many screenshots'], 1, 'PDF keeps your formatting.'],
  ['What does tailoring a CV mean?', ['Sewing it', 'Adjusting the profile and order of skills and bullets to match each advert', 'Making it longer', 'Changing your name'], 1, 'Ten minutes per job, better results.'],
  ['What should a cover letter answer?', ['Why this job, why you, why now', 'Your full life story', 'Your salary history only', 'Nothing, it is optional'], 0, 'In under one page.'],
  ['An AI cover letter says "highly motivated, results-driven individual". What should you do?', ['Keep it', 'Replace it with a real, specific detail from your own experience', 'Add more such phrases', 'Make it bold'], 1, 'Specific and true is memorable.'],
  ['Which email subject line is best?', ['Hello', 'Application: Accounts Assistant (Ref AA-07), John Okello', 'Job', 'PLEASE READ'], 1, 'Role, reference and your name.'],
  ['What should you do before pressing Send on an application?', ['Nothing', 'Check the address and attachments, and send it to yourself first', 'Send it to everyone', 'Remove the attachments'], 1, 'Missing attachments are a common mistake.'],
  ['No reply a week after applying. What now?', ['Send ten messages', 'Send one short, polite follow-up', 'Call them every day', 'Give up immediately'], 1, 'One polite follow-up is professional.'],
  ['What makes a strong LinkedIn headline?', ['"Job seeker"', 'What you offer, e.g. "Accounts assistant | Excel | Customer care"', 'Your phone number', 'Nothing'], 1, 'Say what you offer.'],
  ['When contacting someone in your field, what should you ask for?', ['A job immediately', 'Advice, such as how they got started', 'Money', 'Their password'], 1, 'Advice builds relationships; opportunities follow.'],
  ['Which approach usually gets more interviews?', ['50 identical applications', '10 tailored applications matched to each advert', 'One application a year', 'Applying without reading adverts'], 1, 'Quality beats quantity.'],
  ['Why keep an application tracker?', ['To show friends', 'To follow up on time, never miss deadlines, and learn what works', 'Employers require it', 'It is pointless'], 1, 'Track, follow up, improve.'],
  ['What does STAR stand for?', ['Situation, Task, Action, Result', 'Smile, Talk, Act, Relax', 'Skills, Training, Awards, References', 'Start, Test, Answer, Repeat'], 0, 'A structure for behaviour questions.'],
  ['In a STAR answer, where should you spend most of your time?', ['Situation', 'Action and Result', 'Greeting', 'Salary'], 1, 'Show what you did and what happened.'],
  ['In a STAR answer, should you say "I" or "we"?', ['Always "we"', 'Mostly "I", to show what you personally did', 'Never speak', 'Use their name'], 1, 'Interviewers want your contribution.'],
  ['How can AI help you prepare for an interview?', ['By attending for you', 'By acting as an interviewer, asking one question at a time and giving feedback', 'By writing fake references', 'By guessing the questions exactly'], 1, 'Practise out loud with feedback.'],
  ['How should you answer "What is your weakness?"', ['"I have none."', 'Name a real weakness and what you are doing to improve it', 'Name a serious problem and stop', 'Refuse to answer'], 1, 'Honest and growing.'],
  ['Which is a good question to ask the interviewer?', ['"What would success look like in the first three months?"', '"How soon can I take leave?" only', '"Can I leave early?"', '"No questions."'], 0, 'It shows interest and thinking.'],
  ['For an online interview, which is best?', ['Light behind you and no test', 'Test the link, camera, sound and data; light on your face; quiet place', 'Join from a noisy taxi', 'Keep the camera off'], 1, 'Prepare like an in-person interview.'],
  ['You are asked about a skill you do not have. What is best?', ['Pretend you have it', 'Be honest and explain how you would learn it, with an example of learning fast', 'Change the subject', 'Leave'], 1, 'Honesty builds trust.'],
  ['When should you send a thank-you message?', ['Within a day after the interview', 'After a month', 'Never', 'Only if you get the job'], 0, 'Short, polite and personal.'],
  ['You receive a job offer. What should you do before accepting?', ['Accept immediately without reading', 'Read the offer letter fully, including pay, probation and duties', 'Ask AI to accept for you', 'Ignore it'], 1, 'Understand what you are agreeing to.']
];
