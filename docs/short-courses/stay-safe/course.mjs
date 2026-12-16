// Stay Safe: Spot Scams, AI Fakes and Protect Your Money. Combines short courses 5, 10 and 11 of the 50-course list
// (mobile money safety, spotting AI fakes and fake news, AI and your privacy). Build: see docs/short-courses/README.md.

export const META = {
  slug: 'stay-safe-online', prefix: 'sf', cert: 'SAFE', file: 'staySafeCourse', transcriptsName: 'STAY_SAFE_TRANSCRIPTS',
  title: 'Stay Safe: Spot Scams, AI Fakes and Protect Your Money',
  short: 'Stay Safe Online',
  tagline: 'Scammers now use AI voices, fake videos and clever messages. Learn the tricks, practise spotting them, protect your mobile money and accounts, and know exactly what to do if you are tricked. Free, for everyone, with a certificate.',
  hours: 'About 2 hours',
  level: 'Everyone',
  heroTitle: 'Stop. Check. Talk. Keep your money and your family safe.',
  spokenToWritten: [['What\'s App', 'WhatsApp'], ['P I N', 'PIN'], ['O T P', 'OTP'], ['S I M', 'SIM'], ['S M S', 'SMS']],
  outcomes: [
    'Recognise the four pressure tricks every scam uses: urgency, authority, emotion and secrecy',
    'Spot the common mobile money, SMS, job, loan and prize scams',
    'Recognise AI-cloned voices, deepfake videos and fake pictures, and verify before acting',
    'Check a story, photo or video before you share it',
    'Protect your PIN, codes, SIM and accounts, and keep private information out of AI tools',
    'Act fast if you or someone you love is tricked, and help others stay safe'
  ],
  audience: [
    'Everyone who uses mobile money, WhatsApp or social media',
    'Parents and grandparents, and the young people who help them',
    'Shop owners, agents and staff who handle payments',
    'Anyone who has received a message that "felt wrong"'
  ],
  faq: [
    { q: 'Who should take this course?', a: 'Everyone. Scams target all ages. Older relatives are often targeted by phone, young people by fake jobs and investment offers, and businesses by fake payments.' },
    { q: 'Is it free?', a: 'Yes. The course and the certificate are free, sponsored by Welile Technologies.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, practice scenarios after each, three quick quizzes and the final assessment.' },
    { q: 'Why does it have so much practice?', a: 'Research with mobile money users has found that practising with realistic examples protects people better than warnings alone. So every lesson asks you to practise.' },
    { q: 'How do I get the certificate?', a: 'Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%. Your certificate is issued instantly and anyone can verify it online.' },
    { q: 'I have been tricked. What should I do now?', a: 'Act fast: call your network\'s official customer care at once to block the transaction or SIM, report to the police, and keep all the evidence. Lesson 6 explains each step. Do not pay anyone who promises to recover your money for a fee.' }
  ]
};

export const MODULES = [
  { title: 'How scams work', blurb: 'The pressure tricks behind every scam, and the mobile money and SMS tricks you will meet.', lessons: [1, 2], quiz: [
    ['Which four pressure tricks do scams use?', ['Urgency, authority, emotion and secrecy', 'Speed, colour, music and dance', 'Price, place, product and promotion', 'None, scams are random'], 0, 'If you feel rushed, impressed, emotional or told to keep it secret, slow down.'],
    ['What are the three words to remember when something feels wrong?', ['Pay, then ask', 'Stop, check, talk', 'Click, share, forget', 'Hurry, trust, send'], 1, 'Stop. Check through a channel you trust. Talk to someone you trust.'],
    ['"I sent money to your number by mistake, please send it back." What should you do first?', ['Send it back quickly', 'Check your real balance in the official app or USSD menu, not the SMS', 'Reply with your PIN', 'Call the number back immediately and send money'], 1, 'Fake "sent" SMS messages are common. Check your real balance first.'],
    ['Who will ever ask for your mobile money PIN?', ['Customer care', 'Your network', 'A real agent', 'Nobody. Never share your PIN'], 3, 'No genuine person or company will ever ask for your PIN.'],
    ['A message says you won a prize but must pay a "processing fee". This is...', ['A normal bank charge', 'A scam: real prizes do not ask you to pay first', 'A government programme', 'A lucky day'], 1, 'If you must pay to receive a prize, it is a scam.'],
    ['A job offer asks you to pay for "training" or "registration" before you start. What does this usually mean?', ['A great opportunity', 'A likely job scam', 'A normal step', 'A promotion'], 1, 'Real employers do not ask you to pay to get a job.']
  ] },
  { title: 'AI fakes and fake news', blurb: 'Cloned voices, deepfake videos, fake pictures, and how to check before you share.', lessons: [3, 4], quiz: [
    ['How much of someone\'s voice can AI need to copy it?', ['Several hours', 'Sometimes only a short recording, such as a voice note or video', 'It is impossible', 'Only in a studio'], 1, 'Short clips from social media can be enough.'],
    ['Your "brother" sends an urgent voice note asking for money. What is the best step?', ['Send the money', 'Call him back on the number you already have, or ask the family safe word', 'Send half', 'Forward it to the family group'], 1, 'Verify through a channel you trust.'],
    ['A video shows a well-known leader promising to double money sent to a number. This is most likely...', ['An official programme', 'A deepfake or scam', 'A bank offer', 'A news report'], 1, 'Real leaders and companies do not ask you to send money to double it.'],
    ['Before sharing a shocking story, what should you do first?', ['Share it fast', 'Stop, and check who published it and whether trusted news reports the same', 'Add an angry comment', 'Send it to all groups'], 1, 'Pause before you share: strong emotion is a warning sign.'],
    ['What can a reverse image search (for example Google Lens) tell you?', ['Your phone\'s battery level', 'Where else a photo has appeared, and whether it is old or from another place', 'Who is calling you', 'Your PIN'], 1, 'Many "new" photos are old pictures shared with a false story.'],
    ['Which is a sign a picture may be AI-made?', ['It is a photo', 'Strange hands, blurred or wrong text, odd shadows, or skin that looks too smooth', 'It has colour', 'It is on WhatsApp'], 1, 'Look closely, but remember fakes are improving: checking the source matters most.']
  ] },
  { title: 'Protect yourself, and act fast', blurb: 'PINs, codes, SIM and accounts, privacy in AI tools, and what to do if you are tricked.', lessons: [5, 6], quiz: [
    ['What is a one-time code (OTP) for?', ['To share with customer care', 'To prove it is you, and never to share with anyone', 'To win prizes', 'To unlock your phone screen'], 1, 'Anyone asking for your code is trying to get into your account.'],
    ['Which is a strong protection for your WhatsApp account?', ['Two-step verification with a PIN only you know', 'Sharing your code with friends', 'No screen lock', 'Using the same PIN everywhere'], 0, 'Two-step verification stops people taking over your account.'],
    ['Your phone suddenly shows "No service" for a long time and you did not change anything. What could it be?', ['Nothing', 'A possible SIM swap; call your network from another phone at once', 'A free upgrade', 'A good sign'], 1, 'A SIM swap lets a criminal receive your codes. Act fast.'],
    ['Which is safe to type into an AI chatbot?', ['Your mobile money PIN', 'Your national ID number', 'A general question such as how to spot a fake SMS', 'Your bank card number'], 2, 'Private details stay out of AI chats.'],
    ['You were tricked into sending money 10 minutes ago. What should you do first?', ['Wait a week', 'Call your network\'s official customer care at once to try to block the transaction', 'Pay someone online who promises to recover it', 'Delete all the messages'], 1, 'Speed matters. Keep the evidence too.'],
    ['Someone offers to recover your lost money for a fee. This is usually...', ['Helpful', 'A second scam', 'The police', 'Your bank'], 1, 'Recovery scams target people who were already tricked.']
  ] }
];

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'sf0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Stay Safe Online', icon: '👋', line: 'Spot the tricks before they cost you',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Stay Safe Online', sub: 'Spot scams, AI fakes and protect your money', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. We are really glad you are here.',
        'This is Stay Safe Online, a free course from Welile School of A I. In about two hours, you will learn to spot scams and A I fakes, protect your money and your accounts, and know exactly what to do if something goes wrong.'
      ] },
    { type: 'big', eyebrow: 'Why now', title: 'Scams have changed. Now they can use AI.', emoji: '🎭', lines: ['A copied voice. A fake video of a famous face. A perfect-looking message. The old warning signs are not enough.'],
      beats: [
        'Why does this matter now? Because scams have changed. Thousands of fraud cases are reported in Uganda every year, and criminals are now using A I.',
        'They can copy a person\'s voice from a short voice note. They can make a video of a famous person saying things they never said. They can write messages with perfect spelling. The old warning signs, like bad grammar, are no longer enough. You need new skills.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['How scammers think', 'The four pressure tricks'],
        ['Mobile money and SMS tricks', 'The scams you will meet most'],
        ['AI voices and deepfakes', 'When seeing and hearing is not believing'],
        ['Check before you share', 'Fake news, photos and videos'],
        ['Protect your accounts', 'PINs, codes, SIM, and privacy with AI'],
        ['If you are tricked', 'Act fast, and help others']],
      beats: [
        'Here is our journey. Six short lessons.',
        'First, how scammers think: the four pressure tricks behind every scam.',
        'Then, the mobile money and SMS tricks you are most likely to meet.',
        'Then, A I voices and deepfake videos.',
        'Then, how to check a story, photo or video before you share it.',
        'Then, how to protect your PIN, your codes, your SIM, your accounts, and your privacy when you use A I.',
        'And finally, exactly what to do if you, or someone you love, is tricked.'
      ] },
    { type: 'big', eyebrow: 'Practice, not just warnings', title: 'Practising with real examples protects you better than warnings alone.', lines: ['A large study of mobile money users found that people who practised spotting scams lost less money afterwards. So in every lesson, you will practise.'],
      beats: [
        'Here is something important about how this course is built. Researchers ran a large study with thousands of mobile money users. They found that warnings alone did not change much. But people who practised spotting realistic scams lost noticeably less money in the months that followed.',
        'So in every lesson you will practise, with real kinds of messages and calls. After every two lessons there is a short quiz, and at the end, a final assessment and your certificate.'
      ] },
    { type: 'big', eyebrow: 'Our promise', title: 'Being tricked is not stupid. Scammers are professionals.', lines: ['No blame, no shame. Just skills, and a plan.'],
      beats: [
        'Before we begin, one promise. Being tricked is not a sign of being stupid. Scammers are professionals. They practise every day, and they trick clever, educated people too.',
        'So in this course there is no blame and no shame. Just skills, and a plan. Let us begin.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'sf1-l1', n: 1, mod: 'Lesson 1', title: 'How scammers think', icon: '🧠', line: 'The four pressure tricks behind every scam',
  summary: 'Almost every scam, old or new, uses the same four pressure tricks to stop you thinking: urgency ("act now or lose it"), authority (pretending to be your network, a bank, police, a boss or a pastor), emotion (fear, excitement, love, pity, greed) and secrecy ("do not tell anyone"). The aim is to rush you past your own good sense. Your defence is three words: Stop (do not click, pay or share anything while the pressure is on), Check (contact the person or company through a number or app you already trust, never the one in the message), and Talk (tell someone you trust before you act). A real organisation will never be upset that you checked.',
  points: [
    'Urgency: "Act now, or you will lose it"',
    'Authority: pretending to be your network, a bank, police, your boss or a pastor',
    'Emotion: fear, excitement, love, pity, or greed',
    'Secrecy: "Do not tell anyone"',
    'Stop. Check through a channel you already trust. Talk to someone you trust',
    'A real organisation will never be upset that you checked'
  ],
  tryIt: { title: 'Name the tricks', steps: [
    'Find a suspicious message you received (or think of one you heard about).',
    'Write which of the four tricks it uses: urgency, authority, emotion, secrecy.',
    'Write how you would Stop, Check and Talk. Share the "four tricks" with one family member.'
  ] },
  glossary: [
    ['Scam', 'A trick to steal money or information', 'A fake prize message'],
    ['Urgency', 'Pressure to act immediately', '"Your account will be blocked in 10 minutes"'],
    ['Impersonation', 'Pretending to be someone else', 'A caller saying he is from your network'],
    ['Trusted channel', 'A number, app or place you already know is real', 'The number printed on your bank card']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'How scammers think', sub: 'The four pressure tricks behind every scam',
      beats: [
        'Welcome to lesson one. To beat a scammer, it helps to understand how they think.',
        'By the end of this lesson, you will recognise the four pressure tricks that almost every scam uses, and know the three words that protect you.'
      ] },
    { type: 'big', eyebrow: 'A story', title: '"Your line will be blocked in 10 minutes."', emoji: '📞', lines: ['Mrs Nankya was calm, careful and clever. The caller made her feel rushed, scared and alone. That was the plan.'],
      beats: [
        'Mrs Nankya is a retired teacher in Masaka. She is calm, careful and clever. One afternoon, her phone rings. A polite man says he is from her mobile network. Her line has a problem, he says, and it will be blocked in ten minutes unless she confirms her details.',
        'He sounds professional. He knows her name. He says do not hang up, or you will lose your money. In three minutes she was rushed, scared, and alone with the problem. That was the plan. Scammers do not need you to be foolish. They need you to be rushed.'
      ] },
    { type: 'cards', eyebrow: 'The four tricks', title: 'Pressure buttons', cols: 2, cards: [
        ['⏰', 'Urgency', '"Act now, or you lose it"'],
        ['🎖️', 'Authority', '"I am from your network, the bank, the police"'],
        ['💓', 'Emotion', 'Fear, excitement, love, pity, greed'],
        ['🤫', 'Secrecy', '"Do not tell anyone"']],
      beats: [
        'Almost every scam presses the same four buttons.',
        'Urgency. Act now, or you will lose it. The account will be blocked. The offer ends tonight. Urgency stops you thinking.',
        'Authority. I am from your network. I am from the bank. I am a police officer. Or even, I am your boss, or your pastor. We tend to obey authority, and scammers know it.',
        'Emotion. Fear that you will lose money. Excitement that you have won. Love, when your child seems to be in trouble. Pity. Or greed, the hope of quick, easy money. Strong emotion switches off careful thinking.',
        'And secrecy. Do not tell anyone. Do not hang up. Keep this between us. Secrecy stops you from asking someone who would spot the trick.'
      ] },
    { type: 'flow', eyebrow: 'Your defence', title: 'Stop · Check · Talk', steps: [
        ['✋', 'STOP', 'Do not click, pay or share while the pressure is on'],
        ['🔍', 'CHECK', 'Contact them through a number or app you already trust'],
        ['🗣️', 'TALK', 'Tell someone you trust before you act']],
      beats: [
        'Your defence is three words. Stop. Check. Talk.',
        'Stop. When you feel any of the four pressure buttons, stop. Do not click, pay or share anything while the pressure is on. You can always hang up.',
        'Check. Contact the person or company yourself, through a number or app you already trust. The number on your bank card. Your network\'s official customer care. Your son\'s number saved in your phone. Never the number in the message or the call.',
        'Talk. Tell someone you trust before you act: a family member, a friend, a colleague. Scams hate daylight.'
      ] },
    { type: 'big', eyebrow: 'Remember', title: 'A real organisation will <span class="violet">never</span> be upset that you checked.', lines: ['Only a scammer gets angry when you say "I will call you back".'],
      beats: [
        'Here is a simple test to remember. A real bank, a real network, a real employer will never be upset that you checked.',
        'Only a scammer gets angry, or pushes harder, when you say: I will call you back on the official number. That reaction itself tells you the truth.'
      ] },
    { type: 'try', eyebrow: 'Practise', title: 'Name the tricks', items: [
        'Find a suspicious message you received, or one you heard of',
        'Name the tricks it uses: urgency, authority, emotion, secrecy',
        'Write how you would Stop, Check and Talk, and teach one person'],
      beats: [
        'Now, practise. Pause the video.',
        'Find a suspicious message you have received, or think of one you heard about from a friend.',
        'Write down which of the four tricks it uses. Most use two or three.',
        'Then write how you would stop, check and talk. And teach the four tricks to one family member today. In the next lesson, we look at the mobile money and SMS tricks you will meet most.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'sf2-l1', n: 2, mod: 'Lesson 2', title: 'Mobile money and SMS tricks', icon: '📲', line: 'The scams you will meet most',
  summary: 'The most common tricks: "sent by mistake" (a fake SMS says money arrived and asks you to send it back; check your real balance through the official app or USSD menu, never the SMS); fake customer care calls asking for your PIN or a code, or asking you to dial a code that moves your money; fake promotions and prizes that ask for a fee; fake agents and fake payment screenshots at shops; fake jobs and loans that ask for an upfront fee; and investment offers promising to double your money. Rules: never share your PIN or one-time codes with anyone; never dial codes or follow instructions from a caller; check your balance yourself; get your network\'s customer care number from the official app, website or SIM pack; and remember that if you must pay to receive money, it is a scam.',
  points: [
    '"Sent by mistake": check your real balance yourself, never trust the SMS',
    'Fake customer care: no real staff will ask for your PIN or a code',
    'Never dial a code or follow step-by-step instructions from a caller',
    'Prizes, jobs and loans that need a fee first are scams',
    'Shops: confirm payment in your own account, not on the customer\'s screenshot',
    '"Double your money" is always a scam'
  ],
  tryIt: { title: 'Real or fake?', steps: [
    'Message 1: "You have received UGX 85,000 from JOHN K. New balance: UGX 92,300." Then a call begging you to send it back.',
    'Message 2: "Congratulations! Your number has won UGX 2,000,000 in our anniversary promotion. Pay UGX 30,000 to release your prize."',
    'Message 3: "Your data bundle expires tomorrow. To renew, use the official app or menu." (No link, no PIN, no code, no money asked.)',
    'Message 4: A caller says: "This is customer care. Dial the code I send you to upgrade your SIM to 5G, then read me the number you receive."',
    'Message 5: "Your loan of UGX 1,000,000 is approved. Pay insurance of UGX 40,000 to receive it today." Answers: only 3 can be genuine, and you should still check it in the official app. 1, 2, 4 and 5 are scams.',
    'Now save your network\'s official customer care number (from the official app or SIM pack), and write a five-rule "never do this" list for your family or shop.'
  ] },
  glossary: [
    ['PIN', 'Your secret number that approves payments', 'Never share it, not even with customer care'],
    ['USSD', 'The menu you open by dialling a short code', 'Checking your balance through the official menu'],
    ['Advance-fee scam', 'Asking you to pay first to receive a prize, job or loan', '"Pay 50,000 to release your winnings"'],
    ['Fake screenshot', 'An edited picture of a payment that never happened', 'A customer shows a "paid" message that is not in your account']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Mobile money and SMS tricks', sub: 'The scams you will meet most, and the rules that beat them',
      beats: [
        'Welcome to lesson two. Mobile money has changed life in Uganda for the better. It is also where many scams begin.',
        'By the end of this lesson, you will recognise the tricks you are most likely to meet, and know the simple rules that beat them.'
      ] },
    { type: 'compare', eyebrow: 'Trick 1', title: '"I sent money to you by mistake"', left: ['📩', 'The trick', 'A fake SMS says money arrived. Then a call: "Please send it back, it was my school fees."'], right: ['✅', 'The rule', 'Check your real balance in the official app or menu. The SMS can be faked; your balance cannot.'], note: 'If money really arrived by mistake, the network can reverse it. You never need to send it back yourself.',
      beats: [
        'Trick number one. I sent money to you by mistake.',
        'You receive an SMS that looks exactly like a mobile money message, saying money has arrived. Then a call, or a message: please, I sent it by mistake, it was my child\'s school fees. Send it back. The person sounds desperate and kind.',
        'The rule: check your real balance yourself, in the official app or the official menu. A message can be faked. Your real balance cannot. Usually, no money arrived at all.',
        'And remember: if money really did arrive by mistake, the sender can ask the network to reverse it. You never need to send it back yourself.'
      ] },
    { type: 'big', eyebrow: 'Trick 2', title: '"Customer care" calling you', emoji: '🎧', lines: ['They know your name. They want your PIN, a code, or for you to dial something.', 'Rule: No real staff will ever ask for your PIN or code. Hang up and call the official number yourself.'],
      beats: [
        'Trick number two. Customer care calling you.',
        'The caller knows your name, and sometimes your recent transactions. They say there is a problem, or an upgrade, or a refund. Then they ask for your PIN, or a code that was just sent to you, or they ask you to dial something and follow their steps. Those steps move your money to them.',
        'The rule: no real staff will ever ask for your PIN or a code, or tell you to dial codes. Hang up, and call your network\'s official customer care yourself. Find the number in the official app, on the official website, or on your SIM pack. Many networks in Uganda use one hundred.'
      ] },
    { type: 'cards', eyebrow: 'Trick 3', title: 'Pay first to receive', cols: 3, cards: [
        ['🎁', 'Prizes', '"You won! Pay a fee to release it"'],
        ['💼', 'Jobs', '"Pay for training or a uniform first"'],
        ['💸', 'Loans', '"Pay insurance before we send the loan"']],
      beats: [
        'Trick number three. Pay first to receive. It comes in three common forms.',
        'Prizes. You won a promotion you never entered. Just pay a small processing fee to release it.',
        'Jobs. A great job, in Uganda or abroad. Just pay for registration, training, a medical check, or a uniform first. Real employers do not charge you to get a job.',
        'Loans. A quick loan, no questions. Just pay the insurance or the processing fee first. The rule for all three is simple. If you must pay to receive money, it is a scam.'
      ] },
    { type: 'compare', eyebrow: 'Trick 4', title: 'For shops and agents: the fake payment', left: ['🖼️', 'The trick', 'A customer shows a "payment sent" screenshot or SMS, takes the goods, and leaves.'], right: ['✅', 'The rule', 'Confirm the money in your own account before handing over goods. Not their screen.'],
      beats: [
        'Trick number four is for shops, agents and anyone who sells.',
        'A customer shows you a screenshot, or an SMS on their phone, saying payment was sent. They seem in a hurry. They take the goods and leave. But the payment never arrived. Screenshots are easy to fake.',
        'The rule: confirm the money in your own account before you hand over the goods. Not on their screen. Train every member of your staff to do the same, politely, every time.'
      ] },
    { type: 'big', eyebrow: 'Trick 5', title: '"Double your money in a week."', lines: ['Investment groups, crypto "opportunities", pyramid schemes. Early members are paid with new members\' money, until it collapses.', 'If it sounds too good to be true, it is.'],
      beats: [
        'Trick number five. Double your money in a week.',
        'It might be an investment group on What\'s App, a crypto opportunity, or a scheme where you earn by recruiting friends. Often the first people really are paid, with money from new members, so it looks real. Then it collapses, and most people lose everything.',
        'If it sounds too good to be true, it is. Real investments never guarantee high, fast returns.'
      ] },
    { type: 'try', eyebrow: 'Practise', title: 'Real or fake?', items: [
        'Read the five practice messages under the video: real or fake?',
        'Save your network\'s official customer care number',
        'Write a five-rule "never do this" list for your family or shop'],
      beats: [
        'Now, practise. Pause the video.',
        'Read the five practice messages in the Try it section under this video, and decide: real or fake, and why.',
        'Find your network\'s official customer care number, in the official app or on your SIM pack, and save it in your contacts.',
        'And write a short never do this list, with five rules, and share it with your family or your shop staff. Then take the first quiz. Next, we meet A I voices and deepfakes.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'sf3-l1', n: 3, mod: 'Lesson 3', title: 'AI voices and deepfakes', icon: '🎭', line: 'When seeing and hearing is not believing',
  summary: 'AI can now copy a voice from a short recording, make videos of real people saying things they never said, and create realistic photos. Scammers use this in three main ways: the urgent family call or voice note ("Mum, I have been arrested, send money now"), fake videos of famous people, leaders, pastors or business people promoting investments or giveaways, and fake calls or messages from a "boss" asking staff to pay a supplier urgently. Warning signs exist (odd pauses, flat emotion, mouth movements that do not match, strange hands or text), but fakes improve every month, so do not rely on spotting them. Rely on verifying: hang up and call back on the number you know, ask a question only the real person knows, use a family safe word, and for business payments follow a two-person rule.',
  points: [
    'AI can copy a voice from a short clip, and make realistic fake videos and photos',
    'The urgent family voice: "I am in trouble, send money now"',
    'Famous faces promoting investments or giveaways are almost always fake',
    'The fake boss: "Pay this supplier urgently, I will explain later"',
    'Do not rely on spotting fakes; rely on verifying',
    'Call back on a number you know, ask a personal question, use a family safe word, two-person rule for payments'
  ],
  tryIt: { title: 'Set your defences', steps: [
    'Agree a family safe word (not a birthday or name) with your closest family members.',
    'At work, agree that no urgent payment request by voice or message is paid without a call-back and a second person approving.',
    'Look at your own public voice notes and videos, and consider who can see them.'
  ] },
  glossary: [
    ['Voice cloning', 'Using AI to copy a person\'s voice', 'A fake voice note that sounds like your daughter'],
    ['Deepfake', 'An AI-made video or picture that looks real', 'A famous singer "promoting" a crypto scheme'],
    ['Safe word', 'A secret word that proves a call is really from family', '"Blue mango"'],
    ['Two-person rule', 'Two people must approve a payment', 'The cashier and the manager both confirm']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'AI voices and deepfakes', sub: 'When seeing and hearing is not believing',
      beats: [
        'Welcome to lesson three. For all of human history, if you heard your mother\'s voice, it was your mother. That is no longer guaranteed.',
        'By the end of this lesson, you will understand how scammers use A I voices and videos, and have simple defences that work even when the fake is perfect.'
      ] },
    { type: 'flow', eyebrow: 'What AI can do now', title: 'A few seconds is enough', steps: [
        ['🎙️', 'COPY', 'A short voice note or video'],
        ['🤖', 'CLONE', 'AI learns how the voice sounds'],
        ['📞', 'SPEAK', 'Says anything, in that voice']],
      beats: [
        'Here is what A I can do now.',
        'A scammer takes a short recording of someone\'s voice, perhaps from a voice note, a Tik Tok video, or a Facebook live.',
        'A I learns how that voice sounds.',
        'And then it can say anything, in that voice. The same is true for faces in videos. This is real, it is cheap, and it is already being used by criminals.'
      ] },
    { type: 'cards', eyebrow: 'Three fakes to expect', title: 'How scammers use AI', cols: 3, cards: [
        ['👨‍👩‍👧', 'The family emergency', '"Mum, I am arrested. Send money now. Do not tell Dad."'],
        ['⭐', 'The famous face', 'A leader, pastor or celebrity "promoting" an investment'],
        ['👔', 'The fake boss', '"Pay this supplier today. I am in a meeting."']],
      beats: [
        'Expect three kinds of A I fakes.',
        'The family emergency. A voice note that sounds exactly like your son: Mum, I have been arrested. Send money for the police bond now. Please do not tell Dad. Notice the four pressure tricks: urgency, authority, emotion, and secrecy.',
        'The famous face. A video of a well-known leader, pastor, business person or celebrity, promoting an investment, a giveaway, or a get rich scheme. Real public figures do not ask you to send money to double it.',
        'The fake boss. A call or voice note that sounds like your manager: pay this supplier today, I am in a meeting, I will explain later. Businesses around the world have lost large sums this way.'
      ] },
    { type: 'compare', eyebrow: 'Can you spot it?', title: 'Clues help, but do not rely on them', left: ['👀', 'Possible clues', 'Odd pauses, flat emotion, lips not matching words, strange hands or blurry text'], right: ['⚠️', 'But', 'Fakes improve every month. A perfect fake has no clues at all.'], note: 'Do not rely on spotting. Rely on verifying.',
      beats: [
        'Can you spot a fake? Sometimes.',
        'Possible clues include odd pauses, a voice with flat emotion, lips that do not quite match the words, strange hands, or blurry text in the background.',
        'But fakes improve every month, and a good fake may have no clues at all.',
        'So here is the key idea of this lesson. Do not rely on spotting the fake. Rely on verifying the request.'
      ] },
    { type: 'list', eyebrow: 'Verify, every time', title: 'Four defences that always work', items: [
        ['Hang up and call back', 'On the number already saved in your phone'],
        ['Ask a personal question', 'Something only the real person knows'],
        ['Use a family safe word', 'Agreed in person, never posted online'],
        ['Two-person rule at work', 'No urgent payment without a call-back and a second approval']],
      check: true,
      beats: [
        'Here are four defences that work, even against a perfect fake.',
        'Hang up, and call back on the number already saved in your phone. If your son is really in trouble, he, or someone with him, will answer.',
        'Ask a personal question, something only the real person would know, and that is not on social media.',
        'Use a family safe word. Agree it in person, never post it online. If someone calls for urgent money and cannot say it, it is not your family.',
        'And at work, use a two-person rule. No urgent payment request, by voice or message, is paid without a call-back and a second person approving.'
      ] },
    { type: 'try', eyebrow: 'Practise', title: 'Set your defences', items: [
        'Agree a family safe word today',
        'At work, agree the call-back and two-person rule',
        'Check who can see your public voice notes and videos'],
      beats: [
        'Now, practise. Pause the video.',
        'Agree a family safe word today, with your closest family. Not a birthday, and not a name.',
        'At work, agree that no urgent payment is made without a call-back and a second person approving.',
        'And look at your own public voice notes and videos, and think about who can see them. In the next lesson, we learn to check stories, photos and videos before we share them.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'sf4-l1', n: 4, mod: 'Lesson 4', title: 'Check before you share', icon: '🔎', line: 'Fake news, photos and videos',
  summary: 'False stories spread fastest when they make us angry, scared or excited, and every share gives them more power. Before you share, use four quick moves: Stop (strong emotion is a warning sign), Investigate the source (who published it, do they exist, are they reliable?), Find other coverage (do trusted news outlets or official pages report the same?), and Trace the original (use a reverse image search such as Google Lens to see where a photo first appeared; many "new" pictures are old or from another country). For health and emergencies, check official sources such as the Ministry of Health. If you cannot verify it, do not share it. If you shared something false, correct it kindly in the same place.',
  points: [
    'Strong emotion is a warning sign: anger, fear and excitement spread lies fastest',
    'Stop: do not share while you feel the urge',
    'Investigate the source: who published it, and are they reliable?',
    'Find other coverage: do trusted outlets or official pages report the same?',
    'Trace the original: reverse image search (Google Lens) shows where a photo came from',
    'Cannot verify it? Do not share it. Shared something false? Correct it kindly'
  ],
  tryIt: { title: 'Check one forward', steps: [
    'Take one forwarded story, photo or video from a group.',
    'Do the four moves: Stop, Investigate the source, Find other coverage, Trace the original with Google Lens.',
    'Decide: share, do not share, or correct. Write one kind sentence you could post if it is false.'
  ] },
  glossary: [
    ['Misinformation', 'False information shared by mistake', 'An aunt forwarding a fake cure she believes'],
    ['Disinformation', 'False information spread on purpose', 'A fake story made to cause panic'],
    ['Reverse image search', 'Searching with a photo to see where else it appears', 'Google Lens shows the photo is from 2015'],
    ['Official source', 'The organisation responsible for the topic', 'The Ministry of Health for a disease outbreak']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Check before you share', sub: 'Fake news, photos and videos',
      beats: [
        'Welcome to lesson four. Not every fake is trying to steal your money. Some are trying to steal your attention, your trust, or your peace.',
        'By the end of this lesson, you will be able to check a story, photo or video in a few minutes, before you share it.'
      ] },
    { type: 'big', eyebrow: 'Why lies travel fast', title: 'Anger, fear and excitement spread faster than truth.', lines: ['Every share gives a false story more power, and more people who trust you believe it.'],
      beats: [
        'First, why do false stories spread so fast? Because they are designed to make us feel something strong: anger, fear, or excitement. Strong feelings make us share before we think.',
        'And every share gives a false story more power, because the people who receive it trust you. When you share, you lend your name to the story.'
      ] },
    { type: 'flow', eyebrow: 'Four quick moves', title: 'Stop · Investigate · Find · Trace', steps: [
        ['✋', 'STOP', 'Feel the urge? Pause'],
        ['🏷️', 'SOURCE', 'Who published it?'],
        ['📰', 'FIND', 'Do trusted outlets agree?'],
        ['🧭', 'TRACE', 'Where did it first appear?']],
      beats: [
        'Here are four quick moves, used by fact checkers around the world.',
        'Stop. If you feel a strong urge to share, that is the moment to pause.',
        'Investigate the source. Who published it? A known news outlet, an official page, or an account created last week with a dramatic name?',
        'Find other coverage. Do trusted news outlets, or the official organisation, report the same thing? If something huge happened, many reliable sources will say so.',
        'And trace the original. Where did the photo, video or quote first appear? Often, the true story is very different.'
      ] },
    { type: 'big', eyebrow: 'A powerful tool', title: 'Reverse image search: search with the photo', emoji: '🖼️', lines: ['Google Lens: long-press a photo, or open Lens and choose the image. See where else it appears, and when.', 'Many "breaking" photos are years old, or from another country.'],
      beats: [
        'Here is a powerful tool that anyone can use: reverse image search. Instead of searching with words, you search with the photo.',
        'With Google Lens, you can long-press a photo in your browser, or open Lens and choose the picture from your gallery. It shows you where else the photo appears online, and often when it first appeared. You will be surprised how many breaking news photos are years old, or from another country, shared with a false story.'
      ] },
    { type: 'list', eyebrow: 'Special cases', title: 'Health, emergencies and elections', items: [
        ['Health', 'Check the Ministry of Health and your health worker'],
        ['Emergencies', 'Check official police and government pages'],
        ['Elections and money', 'Official commissions and your bank, not forwards']],
      beats: [
        'For some topics, the stakes are especially high. Go straight to the official source.',
        'Health: cures, outbreaks and vaccines. Check the Ministry of Health, and ask your health worker. A fake cure can cost a life.',
        'Emergencies: check official police and government pages before you spread panic.',
        'And elections and money: rely on the official commissions and your own bank, not on forwarded messages.'
      ] },
    { type: 'compare', eyebrow: 'The golden rule', title: 'If you cannot verify it, do not share it', left: ['🛑', 'Not sure?', 'Do not share. Silence spreads nothing.'], right: ['🤝', 'Shared something false?', 'Correct it kindly, in the same place: "I checked, and this is not true. Here is the real information."'],
      beats: [
        'Here is the golden rule. If you cannot verify it, do not share it.',
        'Not sure? Do not share. Silence spreads nothing.',
        'And if you already shared something false, that happens to everyone. Correct it kindly, in the same place where you shared it. For example: I checked, and this is not true. Here is the real information. Without blaming anyone. That is how trusted people behave.'
      ] },
    { type: 'try', eyebrow: 'Practise', title: 'Check one forward', items: [
        'Take one forwarded story, photo or video from a group',
        'Do the four moves, including Google Lens',
        'Decide: share, do not share, or correct kindly'],
      beats: [
        'Now, practise. Pause the video.',
        'Take one forwarded story, photo or video from one of your groups.',
        'Do the four moves: stop, investigate the source, find other coverage, and trace the original with Google Lens.',
        'Then decide: share, do not share, or correct kindly. Then take the second quiz. In the next lesson, we lock down your accounts.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'sf5-l1', n: 5, mod: 'Lesson 5', title: 'Protect your accounts and privacy', icon: '🔐', line: 'PINs, codes, SIM, and what never to type into AI',
  summary: 'Lock the doors. Use a mobile money PIN that is not your birthday or 1234, cover the keypad, never share it, and change it if anyone saw it. One-time codes (OTPs) are keys: anyone asking for one is trying to get into your account. Turn on two-step verification in WhatsApp and on your email and social accounts, and use a screen lock. Watch for SIM swap signs (your phone suddenly loses service for a long time, or you get messages about a SIM change you did not request) and call your network from another phone at once. Use strong, different passwords; a long passphrase of random words is strong and easy to remember. Keep private information out of AI chatbots: no PINs, passwords, ID or bank numbers, or other people\'s details, and check privacy settings so only people you trust see your posts.',
  points: [
    'PIN: not your birthday or 1234; cover the keypad; never share it; change it if seen',
    'One-time codes are keys: never share them with anyone',
    'Turn on two-step verification on WhatsApp, email and social media; use a screen lock',
    'SIM swap signs: long, sudden loss of service; act at once from another phone',
    'Long passphrases, different for each important account',
    'AI chatbots: never type PINs, passwords, ID or bank numbers, or others\' details'
  ],
  tryIt: { title: 'Lock the doors', steps: [
    'Turn on two-step verification in WhatsApp (Settings, Account, Two-step verification).',
    'Change any PIN or password that is a birthday, 1234 or used in several places.',
    'Check your Facebook and WhatsApp privacy settings so only people you know see your profile photo, status and posts.'
  ] },
  glossary: [
    ['OTP (one-time code)', 'A short code sent to prove it is you', 'A 6-digit WhatsApp registration code'],
    ['Two-step verification', 'A second lock, such as a PIN, on top of your password', 'WhatsApp asks for your 6-digit PIN'],
    ['SIM swap', 'A criminal getting your number moved to their SIM', 'Your phone shows "No service" and codes go to them'],
    ['Passphrase', 'A password made of several random words', 'river-mango-drum-sleeps']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Protect your accounts and privacy', sub: 'PINs, codes, SIM, and what never to type into AI',
      beats: [
        'Welcome to lesson five. So far, we have learned to spot tricks. Now, we lock the doors, so even a clever trick finds nothing to steal.',
        'By the end of this lesson, you will protect your PIN, your codes, your SIM and your accounts, and know what never to type into an A I chatbot.'
      ] },
    { type: 'list', eyebrow: 'Your PIN', title: 'The key to your money', items: [
        ['Not obvious', 'Not your birthday, not 1234, not 0000'],
        ['Cover the keypad', 'At agents, in taxis, in queues'],
        ['Never share it', 'Not with family helpers, not with "customer care"'],
        ['Change it if seen', 'Do it the same day']],
      beats: [
        'Let us start with your mobile money PIN. It is the key to your money.',
        'Make it not obvious. Not your birthday, not one two three four, and not zero zero zero zero.',
        'Cover the keypad when you type it, at agents, in taxis and in queues.',
        'Never share it. Not with customer care, and ideally not even with the person helping you. If a relative helps you, change the PIN afterwards.',
        'And if anyone may have seen it, change it the same day.'
      ] },
    { type: 'big', eyebrow: 'One-time codes', title: 'A code is a key. <span class="violet">Never</span> give it to anyone.', lines: ['"Please send me the code I sent you by mistake" is how WhatsApp and other accounts are stolen.'],
      beats: [
        'Next, one-time codes, the short codes sent to your phone by SMS. A code is a key. It proves that you are you.',
        'A very common trick: a friend\'s account messages you, saying, I sent you a code by mistake, please send it to me. But the friend\'s account was already stolen, and the code is the key to yours. Never give a code to anyone, for any reason.'
      ] },
    { type: 'cards', eyebrow: 'Lock it down', title: 'Three settings to turn on today', cols: 3, cards: [
        ['🔢', 'Two-step verification', 'WhatsApp: Settings, Account, Two-step verification'],
        ['📱', 'Screen lock', 'PIN, pattern or fingerprint on your phone'],
        ['🔑', 'Passphrases', 'Long, random words, different for each account']],
      beats: [
        'Now, three settings to turn on today.',
        'Two-step verification on What\'s App. Open settings, then account, then two-step verification, and choose a six digit PIN. Now, even with a stolen code, a criminal cannot take your account. Turn it on for your email and Facebook too.',
        'A screen lock on your phone: a PIN, a pattern, or a fingerprint. A lost phone without a lock is an open wallet.',
        'And passphrases. A passphrase is several random words, like river, mango, drum, sleeps. It is long, hard to guess, and easy to remember. Use a different one for each important account.'
      ] },
    { type: 'big', eyebrow: 'SIM swap', title: 'Phone suddenly says "No service"? Act at once.', emoji: '📵', lines: ['A criminal may have moved your number to their SIM, to receive your codes.', 'Call your network from another phone immediately.'],
      beats: [
        'Now, a quieter danger: the SIM swap. A criminal tricks or bribes their way into getting your phone number moved to a new SIM card that they hold. Then your codes go to them.',
        'The sign: your phone suddenly shows no service for a long time, when everyone else around you has signal, or you get a message about a SIM change you did not ask for. Act at once. Call your network from another phone immediately, and ask them to block the line.'
      ] },
    { type: 'cards', eyebrow: 'Privacy and AI', title: 'Never type these into a chatbot', cols: 3, cards: [
        ['🔑', 'PINs and passwords', ''],
        ['🪪', 'ID and bank numbers', ''],
        ['👥', 'Other people\'s details', '']],
      beats: [
        'Finally, privacy when you use A I chatbots, like Chat G P T, Gemini or Meta A I. They are useful, but treat them like a public place. What you type may be stored, and may be used to improve the A I.',
        'Never type PINs or passwords. Not even to ask if they are strong.',
        'Never type your national I D, bank or card numbers.',
        'And never type other people\'s private details. And on social media, check your privacy settings, so only people you know can see your profile photo, your status and your posts. Scammers collect these details to sound convincing.'
      ] },
    { type: 'try', eyebrow: 'Practise', title: 'Lock the doors', items: [
        'Turn on two-step verification in WhatsApp',
        'Change any weak or reused PIN or password',
        'Check your WhatsApp and Facebook privacy settings'],
      beats: [
        'Now, practise. Pause the video, and do this today, not tomorrow.',
        'Turn on two-step verification in What\'s App.',
        'Change any PIN or password that is a birthday, one two three four, or used in several places.',
        'And check your What\'s App and Facebook privacy settings. Then help one older relative do the same. In the final lesson, we learn what to do if you are tricked.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'sf6-l1', n: 6, mod: 'Lesson 6', title: 'If you are tricked', icon: '🚑', line: 'Act fast, and help others',
  summary: 'If you are tricked, speed matters and shame does not. In the first minutes: call your network\'s official customer care (from another phone if needed) to try to block or reverse the transaction and secure your line; if a bank account or card is involved, call your bank\'s official number. Change your PIN and passwords, and log out of other devices. Keep all the evidence: screenshots of messages, numbers, transaction IDs, times and amounts. Report to the police and get a reference number; you can also report to your network\'s fraud team. Warn your contacts if your account was taken over. Beware of "recovery" scams that ask for a fee to get your money back. Then help others: share what happened, check on older relatives, and teach the four tricks and Stop, Check, Talk.',
  points: [
    'First minutes: call your network\'s official customer care to block or reverse, and secure your line',
    'Bank or card involved: call your bank\'s official number at once',
    'Change PINs and passwords; log out of other devices',
    'Keep the evidence: screenshots, numbers, transaction IDs, times, amounts',
    'Report to the police for a reference number, and to your network\'s fraud team',
    'Beware "recovery" offers for a fee; then help others with no shame'
  ],
  tryIt: { title: 'Your emergency card', steps: [
    'Write an emergency card: your network\'s official customer care number, your bank\'s official number, and your nearest police station.',
    'Add the five first steps from this lesson, and keep the card in your phone cover or wallet.',
    'Teach Stop, Check, Talk and the family safe word to one older relative this week.'
  ] },
  glossary: [
    ['Transaction ID', 'The unique number of a payment', 'Found in the payment message, needed when you report'],
    ['Evidence', 'Proof of what happened', 'Screenshots of the messages and the number'],
    ['Police reference number', 'The number the police give your report', 'Used by your network or bank to follow up'],
    ['Recovery scam', 'A second scam promising to recover lost money for a fee', '"Pay 100,000 and we will get your money back"']
  ],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'If you are tricked', sub: 'Act fast, keep the evidence, and help others',
      beats: [
        'Welcome to the final lesson. Even careful people are sometimes tricked. What matters most is what happens next.',
        'By the end of this lesson, you will know exactly what to do in the first minutes, the first hours, and the days after a scam.'
      ] },
    { type: 'big', eyebrow: 'Two truths', title: 'Speed matters. Shame does not.', lines: ['The faster you act, the better the chance of stopping the money.', 'Scammers count on you being too embarrassed to tell anyone.'],
      beats: [
        'Two truths to remember. First: speed matters. The faster you act, the better the chance of stopping the money before it is withdrawn.',
        'Second: shame does not matter. Scammers count on you being too embarrassed to tell anyone. Telling quickly is not weakness. It is the smartest thing you can do.'
      ] },
    { type: 'list', eyebrow: 'The first minutes', title: 'Block it', items: [
        ['Call your network\'s official customer care', 'To block or reverse, and secure your line'],
        ['Bank or card involved?', 'Call your bank\'s official number'],
        ['Change PINs and passwords', 'Log out of other devices']],
      beats: [
        'In the first minutes, focus on blocking.',
        'Call your network\'s official customer care, from another phone if yours is not working. Tell them it is fraud, and ask them to block or reverse the transaction, and to secure your line.',
        'If a bank account or card is involved, call your bank\'s official number, from the back of your card or the bank\'s official website.',
        'Then change your PINs and passwords, and log out of other devices in your What\'s App and email settings.'
      ] },
    { type: 'list', eyebrow: 'The first hours', title: 'Keep the evidence, and report', items: [
        ['Screenshot everything', 'Messages, numbers, profiles, payment messages'],
        ['Write the details', 'Transaction IDs, times, amounts'],
        ['Report to the police', 'Get a reference number'],
        ['Warn your contacts', 'If your account was taken over']],
      beats: [
        'In the first hours, keep the evidence, and report.',
        'Screenshot everything: the messages, the phone numbers, the profiles, and the payment messages. Do not delete the chat, even if you feel embarrassed.',
        'Write down the details: transaction I Ds, times and amounts.',
        'Report to the police, and ask for a reference number. Your network or bank may need it to follow up.',
        'And if your What\'s App or Facebook was taken over, warn your contacts at once, so the scammer cannot trick them using your name.'
      ] },
    { type: 'compare', eyebrow: 'Beware', title: 'The second scam', left: ['🪤', 'The trick', '"We are recovery experts. Pay a fee and we will get your money back."'], right: ['✅', 'The truth', 'Only your network, bank and the police can help, and they do not charge you to report.'],
      beats: [
        'Now, beware of the second scam. After people are tricked, they are often contacted again.',
        'Someone says: we are recovery experts, or we are from a special police unit. Pay a fee, and we will get your money back. This is a recovery scam, and it targets people who are already hurting.',
        'The truth: only your network, your bank and the police can help. They do not charge you to report, and they will not ask for your PIN.'
      ] },
    { type: 'big', eyebrow: 'Help others', title: 'Your story can protect someone else.', lines: ['Share what happened. Check on older relatives. Teach Stop, Check, Talk and the family safe word.', 'Then take the final assessment and earn your certificate.'],
      beats: [
        'Finally, help others. Your story, told without shame, can protect someone else. Share what happened in your family group. Check on older relatives and neighbours. Teach them the four tricks, stop, check, talk, and the family safe word.',
        'Then take the last quiz, and the final assessment. Twenty questions, eighty percent to pass, three tries in twenty four hours. When you pass, your certificate is ready straight away. Thank you for learning with us. Stay alert, stay kind, and stay safe.'
      ] },
    { type: 'try', eyebrow: 'Practise', title: 'Your emergency card', items: [
        'Write the official numbers: network, bank, nearest police',
        'Add the first five steps, and keep it in your wallet',
        'Teach one older relative this week'],
      beats: [
        'One last task. Pause the video.',
        'Write an emergency card: your network\'s official customer care number, your bank\'s official number, and your nearest police station.',
        'Add the five first steps from this lesson, and keep the card in your phone cover or wallet.',
        'And teach stop, check, talk, and the family safe word, to one older relative this week. Well done. You are ready.'
      ] }
  ]
}
];

export const FINAL = [
  ['Which four pressure tricks do almost all scams use?', ['Urgency, authority, emotion, secrecy', 'Colour, music, speed, size', 'Price, place, product, promotion', 'Rain, sun, wind, cold'], 0, 'If you feel rushed, impressed, emotional or told to keep quiet, slow down.'],
  ['What are the three protective words in this course?', ['Stop, check, talk', 'Pay, pray, hope', 'Click, like, share', 'Run, hide, delete'], 0, 'Stop. Check through a trusted channel. Talk to someone you trust.'],
  ['"Do not hang up and do not tell anyone." Which trick is this?', ['Secrecy', 'Generosity', 'Humour', 'Patience'], 0, 'Secrecy stops you from asking someone who would spot the trick.'],
  ['How should you contact a company to check a message?', ['Call the number in the message', 'Use a number or app you already trust, such as the official app or your card', 'Reply to the SMS', 'Ask the caller for their manager\'s number'], 1, 'Never use contact details supplied by the suspicious message.'],
  ['A caller gets angry when you say you will call back on the official number. This suggests...', ['Good customer service', 'A likely scam', 'A busy office', 'Nothing'], 1, 'Real organisations are never upset that you checked.'],
  ['An SMS says money arrived "by mistake" and a caller begs you to return it. First step?', ['Send it back', 'Check your real balance in the official app or menu', 'Give them your PIN', 'Forward the SMS'], 1, 'A message can be faked; your real balance cannot.'],
  ['Who may ask for your mobile money PIN?', ['Customer care', 'An agent', 'Your network', 'No one, ever'], 3, 'Never share your PIN.'],
  ['A caller from "customer care" asks you to dial a code and follow his steps. What do you do?', ['Follow the steps', 'Hang up and call the official customer care yourself', 'Dial twice to be sure', 'Give him your code'], 1, 'Those steps usually move your money to the scammer.'],
  ['You "won" a promotion you never entered, but must pay a release fee. This is...', ['A lucky day', 'An advance-fee scam', 'A government grant', 'A bank charge'], 1, 'If you must pay to receive, it is a scam.'],
  ['A job abroad asks you to pay for a medical check and uniform before you are hired. This is most likely...', ['Normal', 'A job scam', 'A visa rule', 'A training course'], 1, 'Real employers do not charge you to get a job.'],
  ['A customer shows a "payment sent" screenshot and wants to leave with goods quickly. What do you do?', ['Hand over the goods', 'Confirm the money in your own account first', 'Take a photo of the screenshot', 'Ask for a second screenshot'], 1, 'Screenshots are easy to fake.'],
  ['A WhatsApp group promises to double your money in a week. What is true?', ['It is a safe investment', 'Guaranteed fast high returns are a sign of a scam or pyramid scheme', 'Only the first week is risky', 'It is legal if friends joined'], 1, 'If it sounds too good to be true, it is.'],
  ['What can AI do with a short voice note?', ['Nothing', 'Learn the voice and make it say new things', 'Only make it louder', 'Translate it only'], 1, 'Voice cloning is real and cheap.'],
  ['Your "daughter" sends a voice note: arrested, send bail now, do not tell Dad. Best response?', ['Send it fast', 'Call her back on her saved number, or ask the family safe word', 'Send half', 'Reply asking for her account'], 1, 'Verify through a channel you trust.'],
  ['A video shows a famous businessman promising to double money sent to him. What is it most likely?', ['A real offer', 'A deepfake or scam', 'A bank programme', 'A lottery'], 1, 'Real public figures do not ask you to send money to double it.'],
  ['What is the most reliable defence against a perfect deepfake?', ['Looking for blurry hands', 'Verifying the request through a trusted channel', 'Turning the volume up', 'Asking the caller if they are real'], 1, 'Do not rely on spotting; rely on verifying.'],
  ['What is a family safe word?', ['Your PIN', 'A secret word agreed in person to prove an urgent call is really family', 'Your birthday', 'A WhatsApp group name'], 1, 'A fake caller cannot say it.'],
  ['What is the two-person rule at work?', ['Two people share one phone', 'No urgent payment without a call-back and a second person approving', 'Two people answer every call', 'Two passwords for email'], 1, 'It stops "fake boss" payment scams.'],
  ['Why do false stories spread fast?', ['They are boring', 'They trigger strong emotion such as anger, fear or excitement', 'They are short', 'Phones prefer them'], 1, 'Strong feelings make us share before we think.'],
  ['What does "Find other coverage" mean?', ['Look for the same story from trusted outlets or official pages', 'Cover the phone screen', 'Find a new phone', 'Search for funny comments'], 0, 'Big true news is reported by many reliable sources.'],
  ['A "breaking news" photo might be old or from another country. Which tool helps check?', ['A calculator', 'Reverse image search, such as Google Lens', 'The torch', 'Mobile money'], 1, 'It shows where else the photo has appeared.'],
  ['For a forwarded "cure" for a disease, where should you check?', ['The forward itself', 'The Ministry of Health and a health worker', 'A random video', 'Nowhere'], 1, 'Health claims need official sources.'],
  ['You shared a story, then found out it was false. What should you do?', ['Delete your phone', 'Correct it kindly in the same place', 'Say nothing', 'Blame the group'], 1, 'Correcting kindly stops the spread.'],
  ['Which mobile money PIN is safest?', ['1234', 'Your birth year', 'A number that is not linked to you, kept secret and changed if seen', '0000'], 2, 'Avoid obvious numbers and never share.'],
  ['A friend\'s WhatsApp says: "I sent you a code by mistake, please send it to me." What is happening?', ['A normal mistake', 'Their account may be stolen, and the code is the key to yours', 'A prize', 'A software update'], 1, 'Never share a code with anyone.'],
  ['What does two-step verification on WhatsApp do?', ['Makes calls clearer', 'Adds a PIN so a stolen code is not enough to take your account', 'Deletes old chats', 'Saves data'], 1, 'A second lock protects you.'],
  ['Your phone suddenly shows "No service" for a long time while others have signal. What could it be, and what do you do?', ['Nothing, wait a week', 'A possible SIM swap; call your network from another phone at once', 'A free upgrade', 'Restart it daily'], 1, 'Act fast before codes go to a criminal.'],
  ['Which is the strongest password?', ['password1', 'Your name and birthday', 'river-mango-drum-sleeps (a long passphrase)', '123456'], 2, 'Long random words are strong and memorable.'],
  ['Which should you never type into an AI chatbot?', ['A question about farming', 'Your PIN, ID number or bank details', 'A request to explain a word', 'A recipe question'], 1, 'Treat AI chats like a public place.'],
  ['You were tricked 5 minutes ago. What is the first thing to do?', ['Wait until tomorrow', 'Call your network\'s official customer care to try to block or reverse it', 'Pay a recovery expert', 'Delete the messages'], 1, 'Speed matters.'],
  ['Why should you keep screenshots and transaction IDs after a scam?', ['For social media', 'They are evidence for your network, bank and the police', 'They are not useful', 'To send to the scammer'], 1, 'Evidence helps them follow up.'],
  ['Someone offers to recover your lost money for a fee. This is...', ['A kind service', 'A recovery scam', 'The police', 'Your bank'], 1, 'Real helpers do not charge you to report.']
];
