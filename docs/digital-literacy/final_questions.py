# Final assessment pool for Digital Literacy (30 questions, 20 drawn per attempt, 80% to pass).
# Writes the SQL migration. usage: python3 final_questions.py > ../../supabase/migrations/20261215000000_digital_literacy.sql
import json
Q = [
 ("What is a computer?", ["A machine that follows instructions", "A machine that thinks and feels like a person", "A kind of television", "Something that only works on the internet"], 0, "A computer follows instructions, very fast, but it does not think or feel like a person."),
 ("At the mobile money agent, the agent types the phone number and the amount. Which step is that?", ["In", "Think", "Out", "Save"], 0, "Typing is giving the computer something: that is IN."),
 ("The message 'Money sent' appears on the screen. Which step is that?", ["In", "Think", "Out", "Search"], 2, "Showing the answer on a screen is OUT."),
 ("Which of these is NOT a computer?", ["A smartphone", "An ATM", "A wooden spoon", "A supermarket till"], 2, "A spoon has no instructions inside it. It cannot take in, think or give out."),
 ("Which one is hardware?", ["A game on a phone", "The keyboard", "WhatsApp", "A song on the radio"], 1, "Hardware is any part you can touch."),
 ("A radio is hardware. The songs that come out of it are like...", ["Hardware", "Software", "Storage", "A folder"], 1, "Software is the part you cannot touch, but you can see or hear what it does."),
 ("Which part keeps your files even when the computer is switched off?", ["Memory", "Storage", "The mouse", "The speaker"], 1, "Storage is like a cupboard. Memory is like the top of a desk that is cleared when the power goes."),
 ("Which mouse action opens a file or an app?", ["A single click", "A double click", "Moving the mouse", "Pulling the wire"], 1, "Two quick presses of the left button open things."),
 ("On a phone, how do you move up and down through a long page?", ["Pinch", "Swipe", "Press the power button", "Shake the phone"], 1, "Sliding your finger up or down is a swipe, also called scrolling."),
 ("Which key do you hold down to make a capital letter?", ["Enter", "Backspace", "Shift", "Space bar"], 2, "Hold Shift, then press the letter."),
 ("What is the blinking line on the screen when you type?", ["The cursor", "The processor", "A virus", "The browser"], 0, "The cursor shows where your next letter will go."),
 ("The computer is taking a long time to start. What should you do?", ["Press the power button again and again", "Wait patiently", "Pull out the plug", "Hit the keyboard"], 1, "Starting can take a minute. Be patient."),
 ("How often should you rest your eyes when using a screen?", ["Every 20 minutes, look far away for 20 seconds", "Once a week", "Never", "Only when your eyes hurt badly"], 0, "The 20-20 habit keeps your eyes comfortable."),
 ("What is an app?", ["A tool on a computer or phone for one kind of job", "A part you can touch", "A kind of cable", "A website address"], 0, "An app, or program, is a tool for one kind of job, like a hoe is for digging."),
 ("Your school bag holds your exercise books. On a computer, what holds your files together?", ["A folder", "A mouse", "A cursor", "A password"], 0, "A folder holds files together so you can find them."),
 ("Which is the best name for a file?", ["Document 1", "Amina English letter", "xyz", "New"], 1, "A good name tells you what is inside."),
 ("The power goes off while you are typing a letter you never saved. What may happen?", ["The letter is printed", "The letter may be lost", "The letter is emailed to your teacher", "Nothing can ever be lost"], 1, "Unsaved work is only in memory, and memory is cleared when the power goes off."),
 ("What is a backup?", ["A second copy of important work kept somewhere else", "A broken computer", "A kind of mouse", "A slow internet connection"], 0, "Like a photocopy of your report card, a backup keeps you safe if the first copy is lost."),
 ("What is the internet?", ["Millions of computers joined together to share information", "One big computer in Kampala", "A TV channel", "A kind of battery"], 0, "The internet joins computers all over the world, like roads join towns."),
 ("Which app takes you to websites?", ["A browser, such as Chrome", "A calculator", "The camera", "A folder"], 0, "A browser is like a taxi that takes you to websites."),
 ("Which search is most likely to give useful results?", ["beans", "how to grow beans in Uganda in the rainy season", "help me", "farm"], 1, "Clear keywords give clear results."),
 ("A website has the word 'Sponsored' next to it. What does that tell you?", ["It is an advert", "It is from your school", "It is always true", "It is a virus"], 0, "Sponsored or Ad means someone paid to show it, often to sell you something."),
 ("Which is a correct email address?", ["amina@gmail.com", "amina gmail", "www.amina", "amina.gmail@"], 0, "An email address is a name, the @ sign, then the email service."),
 ("Which of these should you NEVER share with a stranger online?", ["Your favourite fruit", "Your mobile money PIN", "Your favourite colour", "The name of your favourite song"], 1, "Passwords and PINs are private. Not even your best friend should know them."),
 ("Which is the strongest password?", ["12345", "My name", "My birthday", "mango-drum-sleeps-9"], 3, "Several random words and a number are long and hard to guess, but easy to remember."),
 ("An SMS says: 'I sent you money by mistake, please send it back.' What should you do first?", ["Send the money back quickly", "Check your real balance and tell a grown-up", "Reply with your PIN", "Forward it to friends"], 1, "Usually no money came. Stop, think, tell."),
 ("What are the three words to remember when something online feels wrong?", ["Click, share, forget", "Stop, think, tell", "In, think, out", "Save, close, open"], 1, "Stop. Think. Tell a trusted grown-up."),
 ("How does AI learn?", ["From lots and lots of examples", "It goes to school", "It never learns", "A person types every answer by hand"], 0, "Like a child learning what a mango is, AI finds the pattern in many examples."),
 ("Which is an example of AI you may already use?", ["Google Maps finding the quickest road", "A wooden ruler", "A paper notebook", "A torch"], 0, "Maps, translation, face unlock and chatbots all use AI."),
 ("Your friend says: 'AI told me this, so it must be true.' What do you tell your friend?", ["AI is always right", "AI can be wrong, so check with a teacher, a book or two good websites", "Only believe it if it is long", "Share it quickly"], 1, "AI can make mistakes and even invent facts. Always check."),
]
assert len(Q) == 30 and all(0 <= c < len(o) for _, o, c, _ in Q)
ids = ['d0-l1','d0-guide','d1-l1','d2-l1','d2-quiz','d3-l1','d4-l1','d4-quiz','d5-l1','d6-l1','d6-quiz','final']
d = lambda s: '$fq$' + s + '$fq$'
print("""-- =============================================================================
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
    ARRAY[%s],
    'DIGI'
)
ON CONFLICT (course_slug) DO UPDATE SET course_title = EXCLUDED.course_title, required_item_ids = EXCLUDED.required_item_ids, cert_prefix = EXCLUDED.cert_prefix;

INSERT INTO public.learn_final_questions (course_slug, id, position, text, options, correct, explanation)
VALUES""" % ','.join("'%s'" % i for i in ids))
import random
rnd = random.Random(7)
rows = []
for i, (t, o, c, e) in enumerate(Q, 1):
    ans = o[c]; o = o[:]; rnd.shuffle(o); c = o.index(ans)
    rows.append("    ('digital-literacy', 'df%02d', %d, %s, %s::jsonb, %d, %s)" % (i, i, d(t), d(json.dumps(o)), c, d(e)))
print(',\n'.join(rows))
print("ON CONFLICT (course_slug, id) DO UPDATE SET position = EXCLUDED.position, text = EXCLUDED.text, options = EXCLUDED.options, correct = EXCLUDED.correct, explanation = EXCLUDED.explanation;\n\nNOTIFY pgrst, 'reload schema';")
