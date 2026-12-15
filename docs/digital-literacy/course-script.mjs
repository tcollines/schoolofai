// Digital Literacy: the slides and the narration for every video, in one place.
// Each slide has `beats`: one narration paragraph per beat. Beat 0 shows the slide; each later beat reveals the
// next element on it (item i appears with beat i+1). Timings come from the synthesised narration, so the slides
// stay in step with the voice automatically.  Built by build.mjs (see README.md).

export const LESSONS = [
// ============================================================================ WELCOME
{
  id: 'd0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Digital Literacy', minutes: 3,
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Digital Literacy', sub: 'Meet the computer, the internet, and AI', pills: ['Free', 'About 1½ hours', 'Certificate at the end'],
      beats: [
        'Hello, and welcome. I am so glad you are here.',
        'This is Digital Literacy, a free course from Welile School of A I. In a few short lessons, you will meet the computer, learn to use the internet safely, and then take your very first look at artificial intelligence.'
      ] },
    { type: 'cards', eyebrow: 'Who is this course for?', title: 'This course is for you', cols: 2, cards: [
        ['🎒', 'P7 pupils', 'Getting ready for secondary school'],
        ['👵', 'Parents and grandparents', 'Who never had the chance to learn'],
        ['🛒', 'Traders and workers', 'Who want to use a phone or computer with confidence'],
        ['🙋', 'Anyone at all', 'Who has never used a computer before']],
      beats: [
        'Who is this course for?',
        'It is for pupils in primary seven, getting ready for secondary school.',
        'It is for parents and grandparents who never had the chance to learn.',
        'It is for traders and workers who want to use a phone or a computer with confidence.',
        'And it is for anyone who has never touched a computer at all. If that is you, you are in exactly the right place. We start from the very beginning.'
      ] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['Meet the computer', 'What a computer is, and its parts'],
        ['Your first steps', 'Mouse, keyboard and touch screen'],
        ['Files, folders and apps', 'Make something and keep it'],
        ['The internet', 'Search well, and check what you find'],
        ['Safe and kind online', 'Passwords, scams and good manners'],
        ['A first look at AI', 'What it is, and how to use it wisely']],
      beats: [
        'Here is our journey. Six short lessons, each one about six minutes long.',
        'First, we meet the computer.',
        'Then, your first steps with the mouse, the keyboard and the touch screen.',
        'Then, files, folders and apps, so you can make something and keep it.',
        'Then, the internet, and how to search for good information.',
        'Then, how to stay safe and kind online.',
        'And finally, a first look at A I, the clever computers everyone is talking about.'
      ] },
    { type: 'list', eyebrow: 'How it works', title: 'Watch, try, check', items: [
        ['Watch a short video', 'Pause it and watch again whenever you like'],
        ['Try it yourself', 'A small task after each lesson'],
        ['Take a short quiz', 'After every two lessons. Retake it as often as you like'],
        ['Final quiz and certificate', 'Pass it, and your certificate is ready straight away']],
      beats: [
        'Here is how the course works.',
        'You watch a short video. You can pause it, and you can watch it again as many times as you like.',
        'Then you try it yourself. There is a small task after each lesson. Doing is how we learn.',
        'After every two lessons there is a short quiz. Do not worry about it. You can take it again as often as you like.',
        'At the end there is a final quiz. Pass it, and your certificate is ready straight away, with your name on it.'
      ] },
    { type: 'big', eyebrow: 'One promise', title: 'There are no silly questions.', lines: ['Go slowly. Pause. Watch again. Everyone learns this way.'],
      beats: [
        'Before we begin, I want to make you one promise. In this course, there are no silly questions.',
        'Go slowly. Pause the video when you need to. Watch a part again if it was not clear. That is not being slow. That is how everyone learns, including me. Now, let us meet the computer.'
      ] }
  ]
},

// ============================================================================ LESSON 1
{
  id: 'd1-l1', n: 1, mod: 'Lesson 1', title: 'Meet the computer', minutes: 6,
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'Meet the computer', sub: 'What a computer is, and the parts that make it work',
      beats: [
        'Welcome to lesson one. Today, we meet the computer.',
        'By the end of this lesson, you will be able to say what a computer is, how every computer works, and name its main parts.'
      ] },
    { type: 'big', eyebrow: 'A story', title: 'Amina sends money to her grandmother', emoji: '📱', lines: ['The agent types the number. The phone works it out. A message comes back: sent.'],
      beats: [
        'Let me tell you a short story. Amina is twelve years old, and she lives in Entebbe. One Saturday, her mother sends her to the mobile money agent to send ten thousand shillings to her grandmother in Masaka.',
        'The agent types the phone number and the amount. The phone thinks for a moment. Then a message appears: money sent. In a few seconds, her grandmother has the money, far away in Masaka. Amina has just used a computer, and she did not even touch it.'
      ] },
    { type: 'big', eyebrow: 'The big idea', title: 'A computer is a machine that <span class="violet">follows instructions</span>.', lines: ['It is very fast and never gets tired.', 'But it does not think like a person. It does exactly what it is told.'],
      beats: [
        'So, what is a computer? Here is the big idea. A computer is a machine that follows instructions. Say it with me, quietly: a computer is a machine that follows instructions.',
        'A computer is very fast, and it never gets tired.',
        'But it does not think like you and me. It does not understand what you mean. It only does exactly what it has been told to do.'
      ] },
    { type: 'flow', eyebrow: 'How every computer works', title: 'In, think, out', steps: [
        ['⌨️', 'IN', 'You give it something: you type, tap, speak or take a photo'],
        ['🧠', 'THINK', 'The processor works on it, very fast'],
        ['🖥️', 'OUT', 'It shows the answer on a screen, through a speaker, or on paper']],
      beats: [
        'Every computer in the world, big or small, does the same three jobs. In, think, out.',
        'In. You give the computer something. You type on a keyboard, you tap a screen, you speak, or you take a photo. In Amina\'s story, the agent typed the number and the amount.',
        'Think. The computer works on what you gave it. The part that does this is called the processor. It is like the brain of the computer, and it works very, very fast.',
        'Out. The computer gives you the answer. It shows it on a screen, it says it through a speaker, or it prints it on paper. In our story, that was the message: money sent.'
      ] },
    { type: 'cards', eyebrow: 'Look around you', title: 'Computers are everywhere', cols: 3, cards: [
        ['📱', 'A smartphone', 'A small computer in your hand'],
        ['🏧', 'An ATM', 'A computer with a box of money'],
        ['🛒', 'A supermarket till', 'Reads the price of every item'],
        ['📺', 'A TV decoder', 'Turns signals into pictures'],
        ['🏥', 'Hospital machines', 'Help doctors see inside the body'],
        ['💻', 'A laptop', 'The one most people picture']],
      beats: [
        'Computers are not only the laptops you see in offices. Look around you, and you will find them everywhere.',
        'A smartphone is a computer. A small one that you hold in your hand.',
        'The A T M at the bank is a computer, with a box of money inside.',
        'The till at the supermarket is a computer. It reads the price of every item you buy.',
        'The decoder next to the television is a computer.',
        'Machines in a hospital are computers too. They help doctors see inside the body.',
        'And of course, a laptop is a computer. Each one takes something in, thinks, and gives something out.'
      ] },
    { type: 'compare', eyebrow: 'Two kinds of parts', title: 'Hardware and software',
      left: ['🔧', 'Hardware', 'The parts you can touch: the screen, the keyboard, the mouse, the processor'],
      right: ['✨', 'Software', 'The instructions inside that you cannot touch: apps, games, the camera app, WhatsApp'],
      note: 'A radio is hardware. The songs that come out of it are like software.',
      beats: [
        'A computer has two kinds of parts.',
        'The first kind is hardware. Hardware is every part you can touch. The screen, the keyboard, the mouse, and the processor inside.',
        'The second kind is software. Software is the set of instructions inside the computer. You cannot touch it, but you can see what it does. Apps, games, the camera on a phone, and WhatsApp are all software.',
        'Here is an easy way to remember. A radio is hardware, because you can hold it. The songs and the voices that come out of it are like software. A radio with no songs is just a box. A computer with no software is just a box too. It needs both.'
      ] },
    { type: 'cards', eyebrow: 'The main parts', title: 'Meet the hardware', cols: 3, cards: [
        ['🖥️', 'Screen', 'Shows words and pictures (out)'],
        ['⌨️', 'Keyboard', 'For letters and numbers (in)'],
        ['🖱️', 'Mouse', 'For pointing and clicking (in)'],
        ['🧠', 'Processor', 'The brain that does the thinking'],
        ['📝', 'Memory', 'Holds what you are doing right now'],
        ['🗄️', 'Storage', 'Keeps your files, even when switched off']],
      beats: [
        'Now let us meet the main pieces of hardware, one by one.',
        'The screen shows you words and pictures. That is out.',
        'The keyboard lets you type letters and numbers. That is in.',
        'The mouse lets you point and click. That is in, too.',
        'The processor is the brain. It does the thinking.',
        'The memory holds what you are working on right now. It is like the top of your desk. When the power goes off, it is cleared.',
        'And the storage keeps your work for a long time, even when the computer is switched off. It is like the cupboard where you keep your exercise books. A phone has all of these parts too, only smaller, and its screen is also its keyboard.'
      ] },
    { type: 'list', eyebrow: 'Recap', check: true, title: 'What we learned', items: [
        'A computer is a machine that follows instructions',
        'Every computer works in three steps: in, think, out',
        'Hardware you can touch. Software you cannot.',
        'A phone is a computer too'],
      beats: [
        'Let us go over what we learned.',
        'A computer is a machine that follows instructions.',
        'Every computer works in three steps: in, think, out.',
        'Hardware is what you can touch, and software is what you cannot.',
        'And a phone is a computer too.'
      ] },
    { type: 'try', eyebrow: 'Pause and try it', title: 'Find three computers', items: [
        'At home or on the road, find three things that are computers',
        'For each one, say what goes in, and what comes out',
        'Bonus: find one that is not a laptop or a phone'],
      beats: [
        'Now it is your turn. Pause the video, and try this.',
        'At home, or on your way to school, find three things that are computers.',
        'For each one, say what goes in, and what comes out.',
        'And for a bonus, find one that is not a laptop and not a phone. Well done today. In the next lesson, you will take your first steps with a mouse, a keyboard and a touch screen.'
      ] }
  ]
},

// ============================================================================ LESSON 2
{
  id: 'd2-l1', n: 2, mod: 'Lesson 2', title: 'Your first steps', minutes: 5,
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Your first steps', sub: 'Switch on, use the mouse, the keyboard and the touch screen, and switch off safely',
      beats: [
        'Welcome back. In lesson one, you learned that a computer is a machine that follows instructions. Today, you take your first steps and give it instructions yourself.',
        'By the end of this lesson, you will know how to switch a computer on, use the mouse, the keyboard and a touch screen, and switch it off safely.'
      ] },
    { type: 'list', eyebrow: 'Step one', title: 'Switch on', items: [
        ['Press the power button once', 'It usually has this sign: ⏻'],
        ['Wait patiently', 'Starting can take a minute. Do not press again and again'],
        ['Type the password if asked', 'Then press Enter']],
      beats: [
        'Step one. Switch on.',
        'Find the power button, and press it once. It usually has a small circle with a line at the top.',
        'Now wait. Starting a computer can take a minute. Do not press the button again and again. Be patient, just as you wait for a kettle to boil.',
        'Some computers then ask for a password. Type it, and press the Enter key. Now you see the desktop, the home screen of the computer.'
      ] },
    { type: 'cards', eyebrow: 'Step two', title: 'The mouse', cols: 4, cards: [
        ['👉', 'Point', 'Move the mouse, and the arrow moves'],
        ['👆', 'Click', 'Press the left button once to choose'],
        ['✌️', 'Double click', 'Press twice, quickly, to open'],
        ['✊', 'Drag', 'Hold the button down, move, then let go']],
      beats: [
        'Step two. The mouse. Rest your hand gently on it, with your first finger on the left button.',
        'Point. When you slide the mouse on the table, a small arrow moves on the screen. Move slowly, and watch the arrow follow your hand.',
        'Click. Press the left button once, and let go. A click is how you choose something.',
        'Double click. Press the left button twice, quickly. A double click opens things, like opening the door of a house.',
        'Drag. Press the button and hold it down. Move the mouse, and then let go. It is like picking up a mango, carrying it, and putting it down in a basket.'
      ] },
    { type: 'cards', eyebrow: 'On a phone or tablet', title: 'Your finger is the mouse', cols: 4, cards: [
        ['☝️', 'Tap', 'Touch once, lightly, to choose or open'],
        ['⏱️', 'Press and hold', 'For more choices'],
        ['↕️', 'Swipe', 'Slide your finger to scroll'],
        ['🤏', 'Pinch', 'Two fingers apart to zoom in']],
      beats: [
        'On a phone or a tablet, there is no mouse. Your finger does the work.',
        'Tap. Touch the screen once, lightly. That chooses or opens something.',
        'Press and hold. Keep your finger down for a moment, and more choices appear.',
        'Swipe. Slide your finger up or down to move through a page. We call this scrolling.',
        'Pinch. Put two fingers on the screen and spread them apart, and the picture grows bigger. Bring them together, and it gets smaller.'
      ] },
    { type: 'cards', eyebrow: 'Step three', title: 'Five keys to know first', cols: 3, cards: [
        ['␣', 'Space bar', 'The long key. Makes a gap between words'],
        ['↵', 'Enter', 'Starts a new line, or says "go"'],
        ['⌫', 'Backspace', 'Rubs out the letter before the cursor'],
        ['⇧', 'Shift', 'Hold it to make a capital letter'],
        ['🔤', 'Letters and numbers', 'Find them slowly. Speed comes later']],
      beats: [
        'Step three. The keyboard. It looks busy, but you only need five things to begin.',
        'The space bar is the long key at the bottom. It makes a gap between words.',
        'The Enter key starts a new line. It also means, go, or yes, I am ready.',
        'Backspace rubs out a mistake. It removes the letter just before the blinking line. That blinking line is called the cursor. It shows where your next letter will go.',
        'Shift makes a capital letter. Hold it down, and then press the letter. You use it for the first letter of your name.',
        'Then there are the letters and the numbers. Look for them slowly. Nobody is fast on the first day. Speed comes with practice.'
      ] },
    { type: 'cards', eyebrow: 'Look after yourself and the computer', title: 'Good habits', cols: 2, cards: [
        ['🙌', 'Clean, dry hands', 'And no food or drink near the computer'],
        ['🪑', 'Sit up straight', 'Feet flat, screen about an arm away'],
        ['👀', 'Rest your eyes', 'Every 20 minutes, look far away for 20 seconds'],
        ['🤲', 'Be gentle', 'Press keys softly. Never pull a wire']],
      beats: [
        'Before we finish, some good habits to keep you and the computer healthy.',
        'Use clean, dry hands, and keep food and drink away. One spilled cup of tea can end a computer for good.',
        'Sit up straight, with your feet flat on the floor, and keep the screen about an arm\'s length away.',
        'Rest your eyes. Every twenty minutes, look at something far away, out of the window perhaps, for twenty seconds.',
        'And be gentle. Press the keys softly, and never pull on a wire.'
      ] },
    { type: 'list', eyebrow: 'The last step', title: 'Switch off safely', items: [
        ['Save your work', 'We learn how in the next lesson'],
        ['Choose Shut down', 'From the Start menu, or the power sign on the screen'],
        ['Wait for the screen to go dark', 'Never just pull out the plug']],
      beats: [
        'And the last step. Switch off safely.',
        'First, save your work. You will learn how to do this in the next lesson.',
        'Then choose Shut down. On most computers, you click the Start button at the bottom corner, then the power sign, then Shut down.',
        'Wait until the screen goes dark. Never just pull out the plug. That is like leaving a room without closing the door: things can get lost.'
      ] },
    { type: 'try', eyebrow: 'Pause and try it', title: 'Your first instructions', items: [
        'Switch on a computer, or open a phone',
        'Open something with a double click, or a tap',
        'Type your first name with a capital letter, then a space, then your age',
        'Use Backspace to fix one mistake'],
      beats: [
        'Now, pause the video, and try it yourself. If you do not have a computer, a phone is fine.',
        'Switch on the computer, or open the phone.',
        'Open something with a double click, or a tap.',
        'Find a place to type, and type your first name with a capital letter, then a space, then your age.',
        'Then use Backspace to fix one mistake. Well done. You are giving a computer instructions. Next, a short quiz, and then we make our first file.'
      ] }
  ]
},

// ============================================================================ LESSON 3
{
  id: 'd3-l1', n: 3, mod: 'Lesson 3', title: 'Files, folders and apps', minutes: 4,
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'Files, folders and apps', sub: 'Make something, keep it safe, and find it again',
      beats: [
        'Welcome to lesson three. You can now switch on a computer and give it instructions. Today you will make something, keep it safe, and find it again.',
        'By the end of this lesson, you will know what an app is, what a file and a folder are, and why we always save our work.'
      ] },
    { type: 'big', eyebrow: 'Apps', title: 'An app is a tool for one kind of job.', emoji: '🧰', lines: ['A hoe is for digging. A pen is for writing.', 'A writing app is for letters. A camera app is for photos.'],
      beats: [
        'First, apps. An app, which is short for application, is a tool on the computer for one kind of job. Another word for it is a program.',
        'Think of the tools at home. A hoe is for digging. A pen is for writing. A sauce pan is for cooking.',
        'On a computer it is the same. A writing app is for writing letters. A calculator app is for sums. A camera app is for photos. Each app has a small picture, called an icon. You double click it, or tap it, to open the app.'
      ] },
    { type: 'compare', eyebrow: 'Files and folders', title: 'Keep your work in order',
      left: ['📄', 'A file', 'One thing you made and kept: a letter, a photo, a song'],
      right: ['📁', 'A folder', 'A place that holds files together, like a school bag holds exercise books'],
      note: 'A folder can hold other folders: School → English, Maths, Science',
      beats: [
        'Now, files and folders.',
        'A file is one thing you made and kept on the computer. A letter you typed is a file. A photo is a file. A song is a file.',
        'A folder is a place that holds files together. Think of your school bag. Your bag holds your exercise books, so you can find them. A folder holds your files in the same way.',
        'A folder can even hold other folders. You might have a folder called School, and inside it, one folder for English, one for Maths, and one for Science. Then, when you need your English work, you know just where to look.'
      ] },
    { type: 'big', eyebrow: 'Why we save', title: 'If you do not save it, you can lose it.', emoji: '💡', lines: ['Remember memory? It is cleared when the power goes off.', 'Saving puts your work into storage, where it stays.'],
      beats: [
        'Here is the most important lesson of today. If you do not save your work, you can lose it.',
        'Remember from lesson one: the memory holds what you are working on right now, like the top of your desk. When the power goes off, the desk is cleared.',
        'Saving puts your work into storage, like putting an exercise book safely in the cupboard. So if the power goes off, your work is still there. Save early, and save often.'
      ] },
    { type: 'list', eyebrow: 'Your first file', title: 'Type it, save it, find it', items: [
        ['Open the writing app', 'Double click its icon'],
        ['Type two sentences', 'My name is Amina. I like football.'],
        ['Click Save', 'Pick a folder, and type a clear name'],
        ['Give it a good name', 'Amina English letter, not "Document 1"'],
        ['Close, then open it again', 'Your work is still there']],
      beats: [
        'Now let me show you how to make your first file, step by step.',
        'Open the writing app. Double click its icon.',
        'Type two sentences. For example: my name is Amina. I like football.',
        'Now click Save. The computer asks two questions: which folder should it go in, and what should it be called?',
        'Give it a good name, a name that tells you what is inside. Amina English letter is a good name. Document one is not, because next week you will not remember what it was.',
        'Then close the app, and open your file again. There it is, safe. You have made your first file.'
      ] },
    { type: 'big', eyebrow: 'A good habit', title: 'Keep a second copy of important work.', emoji: '📋', lines: ['Just like a photocopy of your report card.', 'A flash disk, or a copy saved online.'],
      beats: [
        'One more good habit. For work that really matters, keep a second copy.',
        'Your parents might keep a photocopy of your report card, just in case the first one is lost. It is the same with files.',
        'You can keep a second copy on a flash disk, or saved online. We call this a backup.'
      ] },
    { type: 'try', eyebrow: 'Pause and try it', title: 'Make, save and find', items: [
        'Make a folder called School',
        'Type three sentences about your family in a writing app',
        'Save it in your School folder with a clear name',
        'Close everything, then find it and open it again'],
      beats: [
        'Now it is your turn. Pause the video, and try this.',
        'Make a folder called School.',
        'Open a writing app, and type three sentences about your family.',
        'Save it in your School folder, with a clear name.',
        'Then close everything, and find your file again, and open it. If you found it, well done. In the next lesson, we go out into the world, on the internet.'
      ] }
  ]
},

// ============================================================================ LESSON 4
{
  id: 'd4-l1', n: 4, mod: 'Lesson 4', title: 'The internet', minutes: 5,
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'The internet', sub: 'How computers talk to each other, and how to find good information',
      beats: [
        'Welcome to lesson four. So far, we have used one computer on its own. Today we join it to millions of others. Today, we meet the internet.',
        'By the end of this lesson, you will know what the internet is, how to search for something, and how to check if what you found is true.'
      ] },
    { type: 'big', eyebrow: 'What is the internet?', title: 'Millions of computers, joined together, sharing information.', emoji: '🌍', lines: ['Like taxi roads that join every town in Uganda.', 'Information travels in small pieces, very fast, and is put back together.'],
      beats: [
        'What is the internet? The internet is millions of computers, all over the world, joined together so they can share information.',
        'Think of the roads of Uganda. The roads join Entebbe to Kampala, Kampala to Mbarara, Mbarara to Kabale. A taxi can travel from any town to any other town. The internet is like those roads, but for information.',
        'When you send a photo, it is cut into many small pieces. The pieces travel along the roads very fast, and they are put back together at the other end, in less than a second.'
      ] },
    { type: 'cards', eyebrow: 'Getting on the internet', title: 'Two ways to join', cols: 2, cards: [
        ['📶', 'Mobile data', 'Through your phone network. You buy bundles'],
        ['🛜', 'Wi-Fi', 'A wireless connection, at school, home or a café']],
      beats: [
        'To join the internet, you need a connection. There are two common ways.',
        'Mobile data comes through your phone network. You buy data bundles, just as you buy airtime.',
        'Wi-Fi is a wireless connection, often found at school, at home, or in a café. Videos use a lot of data, so watch them on Wi-Fi when you can.'
      ] },
    { type: 'compare', eyebrow: 'Browsers and websites', title: 'How you visit a website',
      left: ['🚕', 'A browser', 'The app that takes you to websites, like Chrome. It is the taxi'],
      right: ['🏠', 'A website', 'A place on the internet with its own address, like welileschoolofai.org'],
      beats: [
        'To visit the internet on a computer or a phone, you use an app called a browser.',
        'A browser is like the taxi. Chrome is one well known browser. It takes you where you want to go.',
        'Where does it take you? To websites. A website is a place on the internet, and every website has its own address, just like every house has a plot number. Our address is welile school of A I dot org. You type the address at the top of the browser, press Enter, and the taxi takes you there.'
      ] },
    { type: 'compare', eyebrow: 'Searching', title: 'Choose good keywords',
      left: ['😕', 'Too short', '“beans”'],
      right: ['🎯', 'Clear', '“how to grow beans in Uganda in the rainy season”'],
      note: 'A search engine, like Google, finds pages that match your words.',
      beats: [
        'What if you do not know the address? Then you search. A search engine, such as Google, finds pages that match the words you type. We call those words keywords.',
        'If Amina\'s grandmother types just one word, beans, she gets millions of pages: recipes, prices, songs, anything.',
        'But if she types, how to grow beans in Uganda in the rainy season, she gets exactly the help she needs. Clear words give clear results.',
        'So before you search, ask yourself: what exactly do I want to know? Then type that.'
      ] },
    { type: 'list', eyebrow: 'Is it true?', title: 'Check before you believe', items: [
        ['Who wrote it?', 'A school, a hospital, a newspaper, or a stranger?'],
        ['Can you find it in two other good places?', 'If not, be careful'],
        ['Is it an advert?', 'Look for the word Sponsored or Ad'],
        ['Does it sound too amazing?', 'Ask a teacher or a grown-up']],
      beats: [
        'Now, a very important skill. Anyone can put anything on the internet. So not everything you read there is true. Check before you believe.',
        'Ask: who wrote it? Is it a school, a hospital, a well known newspaper, or someone you do not know?',
        'Can you find the same fact in two other good places? If you cannot, be careful.',
        'Is it an advert? Adverts are often marked with the word Sponsored, or Ad. They want to sell you something.',
        'And does it sound too amazing to be true? Then it may not be true. Ask a teacher or a grown-up you trust.'
      ] },
    { type: 'compare', eyebrow: 'Sending messages', title: 'Email and messaging',
      left: ['✉️', 'Email', 'A letter sent over the internet, to an address like amina@gmail.com'],
      right: ['💬', 'Messaging apps', 'Like WhatsApp: short messages, photos and voice notes'],
      beats: [
        'Finally, the internet lets us send messages.',
        'Email is like a letter sent over the internet. Every email address has a name, then the at sign, then the name of the email service. For example, amina at gmail dot com.',
        'Messaging apps, like WhatsApp, are for short messages, photos and voice notes. Both are only for people you know and trust. We will talk more about that in the next lesson.'
      ] },
    { type: 'try', eyebrow: 'Pause and try it', title: 'Search like a pro', items: [
        'Open a browser',
        'Search: “three facts about the source of the Nile”',
        'Find one fact in two different good websites',
        'Say who wrote each website'],
      beats: [
        'Pause the video, and try this with a grown-up nearby.',
        'Open a browser.',
        'Search for: three facts about the source of the Nile.',
        'Choose one fact, and find it on two different good websites.',
        'Then say who wrote each website. That is how careful researchers work. After a short quiz, we learn how to stay safe and kind online.'
      ] }
  ]
},

// ============================================================================ LESSON 5
{
  id: 'd5-l1', n: 5, mod: 'Lesson 5', title: 'Safe and kind online', minutes: 4,
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Safe and kind online', sub: 'Protect your private things, spot tricks, and treat people well',
      beats: [
        'Welcome to lesson five. The internet is a wonderful place, but like a busy market, it has some people who want to trick us. Today we learn how to stay safe, and how to be kind.',
        'By the end of this lesson, you will know what to keep private, how to make a strong password, how to spot a trick, and what to do when something feels wrong.'
      ] },
    { type: 'cards', eyebrow: 'Keep it private', title: 'Never share with strangers online', cols: 3, cards: [
        ['🏠', 'Your home address', ''],
        ['🏫', 'Your school name', ''],
        ['📞', 'Your phone number', ''],
        ['🔑', 'Passwords and PINs', ''],
        ['📸', 'Photos of yourself', ''],
        ['🪪', 'Your full name and birthday', '']],
      beats: [
        'Some things are private. Private means they belong only to you and your family. Never share them with people you do not know online.',
        'Your home address.',
        'The name of your school.',
        'Your phone number.',
        'Your passwords, and your mobile money PIN. Not even with your best friend.',
        'Photos of yourself.',
        'And your full name with your birthday. A stranger can use these things to find you, or to pretend to be you.'
      ] },
    { type: 'compare', eyebrow: 'Strong passwords', title: 'Make it long and easy to remember',
      left: ['❌', 'Weak', '12345 · your name · your birthday'],
      right: ['✅', 'Strong', 'blue-goat-dances-7'],
      note: 'Three or four random words and a number. Keep it secret. Use a different one for important accounts.',
      beats: [
        'A password is like the key to your house. If it is easy to guess, anyone can walk in.',
        'These are weak passwords: one two three four five, your own name, or your birthday. A thief would try these first.',
        'Here is a strong one: blue, goat, dances, seven. Three or four random words and a number. It is long, so it is hard to guess, but it makes a funny picture in your mind, so it is easy to remember.',
        'Keep your password secret, and use a different one for your most important accounts.'
      ] },
    { type: 'cards', eyebrow: 'Spot the trick', title: 'Messages that want to fool you', cols: 2, cards: [
        ['🎁', '“You have won a prize! Click here.”', 'You cannot win a game you never entered'],
        ['💸', '“I sent you money by mistake. Send it back.”', 'Check your real balance first. Usually no money came'],
        ['⏰', '“Hurry! Your account closes today.”', 'Tricksters rush you so you do not think'],
        ['🙂', 'A new online friend who asks for photos', 'People online can pretend to be anyone']],
      beats: [
        'Now, let us learn to spot a trick. Tricksters send messages that look real. Here are four kinds.',
        'You have won a prize, click here. But you cannot win a game you never entered. Do not click.',
        'I sent you money by mistake, please send it back. Check your real mobile money balance first. Usually, no money ever came.',
        'Hurry, your account will close today. Tricksters rush you, so that you do not have time to think.',
        'And a new friend online who asks for photos, or asks you to keep a secret from your parents. People online can pretend to be anyone. A real friend never asks for that.'
      ] },
    { type: 'flow', eyebrow: 'When something feels wrong', title: 'Stop. Think. Tell.', steps: [
        ['✋', 'STOP', 'Do not click, reply or send money'],
        ['🤔', 'THINK', 'Is this too good, too fast, or too secret?'],
        ['🗣️', 'TELL', 'A parent, teacher or grown-up you trust']],
      beats: [
        'So, when something online feels wrong, remember three words. Stop. Think. Tell.',
        'Stop. Do not click, do not reply, and do not send any money.',
        'Think. Is this too good to be true? Too fast? Too secret?',
        'Tell. Tell a parent, a teacher, or a grown-up you trust. You will never be in trouble for asking. Telling is always the brave and right thing to do.'
      ] },
    { type: 'cards', eyebrow: 'Be kind online', title: 'The internet remembers', cols: 3, cards: [
        ['🧱', 'Think before you post', 'Posting is like writing on a wall in paint that never comes off'],
        ['💛', 'Be kind', 'Behind every screen is a real person with feelings'],
        ['🚫', 'Do not forward hurtful things', 'Tell, and block, if someone is unkind']],
      beats: [
        'Being safe is half of it. The other half is being kind.',
        'Think before you post. Posting something online is like writing on a wall in paint that never comes off. Even if you delete it, someone may have kept a copy.',
        'Be kind. Behind every screen there is a real person, with real feelings. Only write what you would say to their face.',
        'If someone is unkind to you or to a friend online, do not forward it, and do not answer back. Tell a grown-up, and block that person. Being unkind online again and again is called cyberbullying, and it is never okay.'
      ] },
    { type: 'try', eyebrow: 'Pause and try it', title: 'Make your own passphrase', items: [
        'Think of three random words that make a funny picture',
        'Add a number you will remember',
        'Say it in your head. Do not write it where others can see',
        'Tell a grown-up one trick message you have seen'],
      beats: [
        'Pause the video, and try this.',
        'Think of three random words that make a funny picture together.',
        'Add a number that you will remember.',
        'Say it in your head a few times. Do not write it where other people can see it.',
        'And then tell a grown-up about one trick message you or your family have seen. Well done. In our last lesson, we take a first look at A I.'
      ] }
  ]
},

// ============================================================================ LESSON 6
{
  id: 'd6-l1', n: 6, mod: 'Lesson 6', title: 'A first look at AI', minutes: 5,
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'A first look at AI', sub: 'What AI is, how it learns, and how to use it wisely',
      beats: [
        'Welcome to our last lesson. You have come a long way. You know the computer, you can make and save files, you can search the internet, and you know how to stay safe. Now, let us meet A I.',
        'By the end of this lesson, you will know what A I is, how it learns, where you already meet it, and the rules for using it wisely.'
      ] },
    { type: 'big', eyebrow: 'What is AI?', title: 'AI is a computer that has <span class="violet">learned from examples</span>.', lines: ['A I stands for Artificial Intelligence.', 'It can do jobs that normally need human thinking.'],
      beats: [
        'What is A I? A I is a computer that has learned from examples, so it can do jobs that normally need human thinking.',
        'A I stands for artificial intelligence. Artificial means made by people. Intelligence means the ability to understand and solve problems.',
        'Remember, in lesson one we said a computer only follows instructions. A I is different in one way: instead of being told every step, it learned from examples.'
      ] },
    { type: 'flow', eyebrow: 'How AI learns', title: 'Just like a child learns what a mango is', steps: [
        ['🥭', 'Many examples', 'Thousands of pictures, each labelled “mango” or “not a mango”'],
        ['🔍', 'Find the pattern', 'Colour, shape, size, skin'],
        ['✅', 'A good guess', 'It sees a new picture and says: mango']],
      beats: [
        'How does A I learn? In the same way a small child learns what a mango is.',
        'Nobody gives a child a list of rules for a mango. The child just sees many mangoes, and someone says, mango. A I is shown thousands of pictures, each one labelled, mango, or not a mango.',
        'Slowly, it finds the pattern: the colour, the shape, the size, the skin.',
        'Then, when it sees a new picture it has never seen before, it can make a good guess: that is a mango. But notice the word guess. A I can be wrong, just like a child can mistake a pawpaw for a mango.'
      ] },
    { type: 'cards', eyebrow: 'You already meet AI', title: 'AI in everyday life', cols: 3, cards: [
        ['🗺️', 'Google Maps', 'Finds the quickest road and avoids traffic jams'],
        ['🌐', 'Translation', 'Turns Luganda into English, and back'],
        ['🔓', 'Face unlock', 'A phone that knows your face'],
        ['🌿', 'Crop doctor apps', 'A photo of a cassava leaf shows if it is sick'],
        ['🏦', 'Mobile money safety', 'Spots strange payments'],
        ['💬', 'Chatbots', 'Like ChatGPT and Gemini: you ask, they answer']],
      beats: [
        'You may already meet A I every day, without knowing it.',
        'Google Maps uses A I to find the quickest road and to avoid traffic jams.',
        'Translation apps use A I to turn Luganda into English, and back again.',
        'Some phones use A I to recognise your face, and unlock.',
        'Farmers can take a photo of a cassava leaf, and an A I app tells them if the plant is sick.',
        'Mobile money companies use A I to spot strange payments and stop thieves.',
        'And chatbots, like ChatGPT and Gemini, let you type a question and get an answer back, almost like talking to a very well read helper.'
      ] },
    { type: 'compare', eyebrow: 'Asking AI well', title: 'Clear question, clear answer',
      left: ['😕', 'Unclear', '“elephants”'],
      right: ['🎯', 'Clear', '“Tell me three facts about elephants, in simple words, for a P7 pupil.”'],
      note: 'Say what you want, how much, and who it is for.',
      beats: [
        'When you use a chatbot, how you ask matters, just like with searching.',
        'If you type only the word, elephants, you get a long answer that may not help you.',
        'But if you type, tell me three facts about elephants, in simple words, for a P seven pupil, you get just what you need.',
        'So say what you want, how much of it, and who it is for.'
      ] },
    { type: 'list', eyebrow: 'Use AI wisely', title: 'Four golden rules', items: [
        ['AI can be wrong', 'Check with a teacher, a book, or two good websites'],
        ['Keep private things private', 'Never type your name, address, school or passwords'],
        ['Let AI help you learn, not think for you', 'Your homework is your learning. Do it yourself'],
        ['Not every picture or voice is real', 'AI can make fake ones. Stop, think, tell']],
      beats: [
        'Now, the most important part. Here are four golden rules for using A I wisely.',
        'Rule one. A I can be wrong. It can even make up facts that sound true. So check what it says, with a teacher, a book, or two good websites.',
        'Rule two. Keep private things private. Never type your full name, address, school, or passwords into an A I app.',
        'Rule three. Let A I help you learn, not think for you. If A I does your homework, you have not learned anything. Use it to explain a hard idea, then do the work yourself.',
        'Rule four. Not every picture or voice is real. A I can make fake photos, fake videos, and even copy a person\'s voice. If something seems strange, remember: stop, think, tell.'
      ] },
    { type: 'big', eyebrow: 'Remember', title: 'AI is a tool. <span class="violet">You</span> are in charge.', lines: ['Like a calculator, it helps you. You still decide what is right.'],
      beats: [
        'Here is the one idea I want you to keep. A I is a tool, and you are in charge.',
        'Like a calculator, it can help you do things faster. But you still think, you still check, and you still decide what is right.'
      ] },
    { type: 'list', eyebrow: 'You did it', check: true, title: 'Look how far you have come', items: [
        'You know what a computer is, and how it works',
        'You can use a mouse, a keyboard and a touch screen',
        'You can make, save and find a file',
        'You can search the internet and check what you find',
        'You know how to stay safe and kind online',
        'You know what AI is, and how to use it wisely'],
      beats: [
        'Now, look how far you have come.',
        'You know what a computer is, and how it works.',
        'You can use a mouse, a keyboard and a touch screen.',
        'You can make, save and find a file.',
        'You can search the internet, and check what you find.',
        'You know how to stay safe and kind online.',
        'And you know what A I is, and how to use it wisely.'
      ] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final quiz, and earn your certificate.', emoji: '🎓', lines: ['Then, when you are ready, try our free AI Fundamentals course.'],
      beats: [
        'There is one more short quiz on this lesson and the last one. Then take the final quiz, and earn your certificate, with your name on it.',
        'And when you are ready to learn more, our free A I Fundamentals course is waiting for you. Thank you for learning with me. I am very proud of you. Goodbye for now, and keep learning.'
      ] }
  ]
}
];
