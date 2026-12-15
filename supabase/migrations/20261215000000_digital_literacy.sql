-- =============================================================================
-- Third free course: "Digital Literacy: Meet the Computer, the Internet and AI" (slug digital-literacy).
-- For people who have never used a computer, written for P7 pupils. Same engine as the other free courses:
--   1. the certificate requirement row (every lesson, the three lesson quizzes and the final), cert prefix DIGI
--   2. the final assessment pool (30 questions, 20 drawn per attempt, answers stay on the server)
-- Additive and idempotent. Nothing existing is deleted or rewritten.
-- Source of the questions: docs/digital-literacy/final_questions.py
-- =============================================================================

INSERT INTO public.learn_course_requirements (course_slug, course_title, required_item_ids, cert_prefix)
VALUES (
    'digital-literacy',
    'Digital Literacy: Meet the Computer, the Internet and AI',
    ARRAY['d0-l1','d0-guide','d1-l1','d2-l1','d2-quiz','d3-l1','d4-l1','d4-quiz','d5-l1','d6-l1','d6-quiz','final'],
    'DIGI'
)
ON CONFLICT (course_slug) DO UPDATE SET course_title = EXCLUDED.course_title, required_item_ids = EXCLUDED.required_item_ids, cert_prefix = EXCLUDED.cert_prefix;

INSERT INTO public.learn_final_questions (course_slug, id, position, text, options, correct, explanation)
VALUES
    ('digital-literacy', 'df01', 1, $fq$What is a computer?$fq$, $fq$["Something that only works on the internet", "A machine that thinks and feels like a person", "A machine that follows instructions", "A kind of television"]$fq$::jsonb, 2, $fq$A computer follows instructions, very fast, but it does not think or feel like a person.$fq$),
    ('digital-literacy', 'df02', 2, $fq$At the mobile money agent, the agent types the phone number and the amount. Which step is that?$fq$, $fq$["Think", "Out", "Save", "In"]$fq$::jsonb, 3, $fq$Typing is giving the computer something: that is IN.$fq$),
    ('digital-literacy', 'df03', 3, $fq$The message 'Money sent' appears on the screen. Which step is that?$fq$, $fq$["Think", "In", "Search", "Out"]$fq$::jsonb, 3, $fq$Showing the answer on a screen is OUT.$fq$),
    ('digital-literacy', 'df04', 4, $fq$Which of these is NOT a computer?$fq$, $fq$["A supermarket till", "A wooden spoon", "A smartphone", "An ATM"]$fq$::jsonb, 1, $fq$A spoon has no instructions inside it. It cannot take in, think or give out.$fq$),
    ('digital-literacy', 'df05', 5, $fq$Which one is hardware?$fq$, $fq$["WhatsApp", "A game on a phone", "The keyboard", "A song on the radio"]$fq$::jsonb, 2, $fq$Hardware is any part you can touch.$fq$),
    ('digital-literacy', 'df06', 6, $fq$A radio is hardware. The songs that come out of it are like...$fq$, $fq$["Storage", "A folder", "Hardware", "Software"]$fq$::jsonb, 3, $fq$Software is the part you cannot touch, but you can see or hear what it does.$fq$),
    ('digital-literacy', 'df07', 7, $fq$Which part keeps your files even when the computer is switched off?$fq$, $fq$["Storage", "The speaker", "The mouse", "Memory"]$fq$::jsonb, 0, $fq$Storage is like a cupboard. Memory is like the top of a desk that is cleared when the power goes.$fq$),
    ('digital-literacy', 'df08', 8, $fq$Which mouse action opens a file or an app?$fq$, $fq$["Pulling the wire", "A single click", "Moving the mouse", "A double click"]$fq$::jsonb, 3, $fq$Two quick presses of the left button open things.$fq$),
    ('digital-literacy', 'df09', 9, $fq$On a phone, how do you move up and down through a long page?$fq$, $fq$["Swipe", "Press the power button", "Pinch", "Shake the phone"]$fq$::jsonb, 0, $fq$Sliding your finger up or down is a swipe, also called scrolling.$fq$),
    ('digital-literacy', 'df10', 10, $fq$Which key do you hold down to make a capital letter?$fq$, $fq$["Backspace", "Space bar", "Shift", "Enter"]$fq$::jsonb, 2, $fq$Hold Shift, then press the letter.$fq$),
    ('digital-literacy', 'df11', 11, $fq$What is the blinking line on the screen when you type?$fq$, $fq$["The browser", "The cursor", "The processor", "A virus"]$fq$::jsonb, 1, $fq$The cursor shows where your next letter will go.$fq$),
    ('digital-literacy', 'df12', 12, $fq$The computer is taking a long time to start. What should you do?$fq$, $fq$["Hit the keyboard", "Wait patiently", "Pull out the plug", "Press the power button again and again"]$fq$::jsonb, 1, $fq$Starting can take a minute. Be patient.$fq$),
    ('digital-literacy', 'df13', 13, $fq$How often should you rest your eyes when using a screen?$fq$, $fq$["Only when your eyes hurt badly", "Never", "Every 20 minutes, look far away for 20 seconds", "Once a week"]$fq$::jsonb, 2, $fq$The 20-20 habit keeps your eyes comfortable.$fq$),
    ('digital-literacy', 'df14', 14, $fq$What is an app?$fq$, $fq$["A part you can touch", "A website address", "A tool on a computer or phone for one kind of job", "A kind of cable"]$fq$::jsonb, 2, $fq$An app, or program, is a tool for one kind of job, like a hoe is for digging.$fq$),
    ('digital-literacy', 'df15', 15, $fq$Your school bag holds your exercise books. On a computer, what holds your files together?$fq$, $fq$["A mouse", "A password", "A cursor", "A folder"]$fq$::jsonb, 3, $fq$A folder holds files together so you can find them.$fq$),
    ('digital-literacy', 'df16', 16, $fq$Which is the best name for a file?$fq$, $fq$["Document 1", "Amina English letter", "xyz", "New"]$fq$::jsonb, 1, $fq$A good name tells you what is inside.$fq$),
    ('digital-literacy', 'df17', 17, $fq$The power goes off while you are typing a letter you never saved. What may happen?$fq$, $fq$["The letter is printed", "Nothing can ever be lost", "The letter may be lost", "The letter is emailed to your teacher"]$fq$::jsonb, 2, $fq$Unsaved work is only in memory, and memory is cleared when the power goes off.$fq$),
    ('digital-literacy', 'df18', 18, $fq$What is a backup?$fq$, $fq$["A slow internet connection", "A second copy of important work kept somewhere else", "A broken computer", "A kind of mouse"]$fq$::jsonb, 1, $fq$Like a photocopy of your report card, a backup keeps you safe if the first copy is lost.$fq$),
    ('digital-literacy', 'df19', 19, $fq$What is the internet?$fq$, $fq$["A kind of battery", "Millions of computers joined together to share information", "A TV channel", "One big computer in Kampala"]$fq$::jsonb, 1, $fq$The internet joins computers all over the world, like roads join towns.$fq$),
    ('digital-literacy', 'df20', 20, $fq$Which app takes you to websites?$fq$, $fq$["A folder", "A calculator", "The camera", "A browser, such as Chrome"]$fq$::jsonb, 3, $fq$A browser is like a taxi that takes you to websites.$fq$),
    ('digital-literacy', 'df21', 21, $fq$Which search is most likely to give useful results?$fq$, $fq$["beans", "help me", "how to grow beans in Uganda in the rainy season", "farm"]$fq$::jsonb, 2, $fq$Clear keywords give clear results.$fq$),
    ('digital-literacy', 'df22', 22, $fq$A website has the word 'Sponsored' next to it. What does that tell you?$fq$, $fq$["It is from your school", "It is an advert", "It is a virus", "It is always true"]$fq$::jsonb, 1, $fq$Sponsored or Ad means someone paid to show it, often to sell you something.$fq$),
    ('digital-literacy', 'df23', 23, $fq$Which is a correct email address?$fq$, $fq$["amina.gmail@", "amina gmail", "www.amina", "amina@gmail.com"]$fq$::jsonb, 3, $fq$An email address is a name, the @ sign, then the email service.$fq$),
    ('digital-literacy', 'df24', 24, $fq$Which of these should you NEVER share with a stranger online?$fq$, $fq$["Your favourite colour", "Your favourite fruit", "The name of your favourite song", "Your mobile money PIN"]$fq$::jsonb, 3, $fq$Passwords and PINs are private. Not even your best friend should know them.$fq$),
    ('digital-literacy', 'df25', 25, $fq$Which is the strongest password?$fq$, $fq$["My birthday", "12345", "My name", "mango-drum-sleeps-9"]$fq$::jsonb, 3, $fq$Several random words and a number are long and hard to guess, but easy to remember.$fq$),
    ('digital-literacy', 'df26', 26, $fq$An SMS says: 'I sent you money by mistake, please send it back.' What should you do first?$fq$, $fq$["Forward it to friends", "Check your real balance and tell a grown-up", "Reply with your PIN", "Send the money back quickly"]$fq$::jsonb, 1, $fq$Usually no money came. Stop, think, tell.$fq$),
    ('digital-literacy', 'df27', 27, $fq$What are the three words to remember when something online feels wrong?$fq$, $fq$["Click, share, forget", "Stop, think, tell", "Save, close, open", "In, think, out"]$fq$::jsonb, 1, $fq$Stop. Think. Tell a trusted grown-up.$fq$),
    ('digital-literacy', 'df28', 28, $fq$How does AI learn?$fq$, $fq$["From lots and lots of examples", "It goes to school", "It never learns", "A person types every answer by hand"]$fq$::jsonb, 0, $fq$Like a child learning what a mango is, AI finds the pattern in many examples.$fq$),
    ('digital-literacy', 'df29', 29, $fq$Which is an example of AI you may already use?$fq$, $fq$["A paper notebook", "A wooden ruler", "A torch", "Google Maps finding the quickest road"]$fq$::jsonb, 3, $fq$Maps, translation, face unlock and chatbots all use AI.$fq$),
    ('digital-literacy', 'df30', 30, $fq$Your friend says: 'AI told me this, so it must be true.' What do you tell your friend?$fq$, $fq$["AI can be wrong, so check with a teacher, a book or two good websites", "AI is always right", "Only believe it if it is long", "Share it quickly"]$fq$::jsonb, 0, $fq$AI can make mistakes and even invent facts. Always check.$fq$)
ON CONFLICT (course_slug, id) DO UPDATE SET position = EXCLUDED.position, text = EXCLUDED.text, options = EXCLUDED.options, correct = EXCLUDED.correct, explanation = EXCLUDED.explanation;

NOTIFY pgrst, 'reload schema';
