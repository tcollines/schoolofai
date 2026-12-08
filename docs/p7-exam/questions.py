# One source of truth for the P7 exam: used for the printable PDFs and for the online exam seed.
A = [  # (question, options, correct index)
 ("A computer is a machine that...", ["makes food for us", "follows instructions", "thinks and feels like a person", "only works on the internet"], 1),
 ("What are the three steps of how a computer works?", ["Start, play, stop", "Type, print, save", "In, think, out", "Open, shut, sleep"], 2),
 ("Which one is hardware?", ["A game on a phone", "The keyboard", "A song on the radio", "A website"], 1),
 ("Which one is software?", ["The screen", "The mouse", "A writing program or an app", "The speaker"], 2),
 ("What is the internet?", ["One very big computer in Kampala", "A TV channel", "Millions of computers joined together to share information", "A kind of battery"], 2),
 ("What is a browser?", ["An app that takes you to websites", "A part inside the computer", "A kind of password", "A printer"], 0),
 ("Which is the strongest password?", ["12345", "My own name", "My birthday", "blue-goat-dances-7"], 3),
 ("A pop-up says: \"You have won a prize! Click here.\" What do you do?", ["Click quickly", "Send it to ten friends", "Stop, do not click, tell a grown-up", "Type my phone number"], 2),
 ("What does AI stand for?", ["Artificial Intelligence", "Active Internet", "Always Informed", "Automatic Input"], 0),
 ("How does AI learn?", ["It goes to school", "From lots and lots of examples", "A person types every answer by hand", "It does not learn"], 1),
]
B = [  # (statement, True/False, reason)
 ("AI is always right, so we never need to check what it says.", False, "AI can be wrong, and it can invent facts. Always check."),
 ("It is safe to type your phone number and home address into an AI app.", False, "Never type private things such as your name, school, phone number or address."),
 ("AI can help translate languages and find the quickest road.", True, ""),
 ("AI can make fake pictures, voices or messages that look real, so people can be tricked.", True, ""),
 ("If AI does my homework for me, I have learned the lesson.", False, "AI should help me learn, but I must do the learning. Letting it do the work is cheating."),
]
C = [  # (question, marks, lines, model answer)
 ("Write two things you must never share with a stranger online.", 2, 2, "Any two (1 mark each): full name, home address, school name, phone number, photos, password."),
 ("Write one good question you could ask an AI to get facts about elephants.", 2, 2, "1 mark for a clear topic and number (e.g. \"three facts about elephants\"), 1 mark for who it is for or how (e.g. \"in simple words, for a P7 child\"). Example: Tell me three facts about elephants, in simple words, for a P7 child."),
 ("Give two examples of how AI can help people.", 2, 2, "Any two (1 mark each): helps a doctor find sickness, helps a farmer know the weather or find crop disease, translates languages, finds the quickest road, helps a student understand a lesson, helps write or draw ideas, catches fraud on mobile money. Accept any sensible example."),
 ("Write two dangers of AI.", 2, 2, "Any two (1 mark each): it can give wrong or invented answers; fake pictures, voices or videos can trick people; people may type private information and lose it; students may cheat instead of learning; people may trust it too much and stop thinking for themselves; strangers may use it to scam people."),
 ("Your friend says, \"AI told me this, so it must be true.\" What do you tell your friend to do?", 2, 3, "1 mark for saying AI can be wrong, 1 mark for a way to check: ask a teacher or grown-up, look in a school book, or find the same fact in two other places."),
]
