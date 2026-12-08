INSERT INTO public.exam_questions (exam_id, position, section, kind, prompt, options, correct, marks, model_answer, lines)
SELECT e.id, v.position, v.section, v.kind, v.prompt, v.options::jsonb, v.correct::jsonb, v.marks, v.model_answer, v.lines
FROM public.exams e, (VALUES
  (1, 'A', 'choice', $q$A computer is a machine that...$q$, $q$["makes food for us", "follows instructions", "thinks and feels like a person", "only works on the internet"]$q$, '1', 1, NULL, 0),
  (2, 'A', 'choice', $q$What are the three steps of how a computer works?$q$, $q$["Start, play, stop", "Type, print, save", "In, think, out", "Open, shut, sleep"]$q$, '2', 1, NULL, 0),
  (3, 'A', 'choice', $q$Which one is hardware?$q$, $q$["A game on a phone", "The keyboard", "A song on the radio", "A website"]$q$, '1', 1, NULL, 0),
  (4, 'A', 'choice', $q$Which one is software?$q$, $q$["The screen", "The mouse", "A writing program or an app", "The speaker"]$q$, '2', 1, NULL, 0),
  (5, 'A', 'choice', $q$What is the internet?$q$, $q$["One very big computer in Kampala", "A TV channel", "Millions of computers joined together to share information", "A kind of battery"]$q$, '2', 1, NULL, 0),
  (6, 'A', 'choice', $q$What is a browser?$q$, $q$["An app that takes you to websites", "A part inside the computer", "A kind of password", "A printer"]$q$, '0', 1, NULL, 0),
  (7, 'A', 'choice', $q$Which is the strongest password?$q$, $q$["12345", "My own name", "My birthday", "blue-goat-dances-7"]$q$, '3', 1, NULL, 0),
  (8, 'A', 'choice', $q$A pop-up says: "You have won a prize! Click here." What do you do?$q$, $q$["Click quickly", "Send it to ten friends", "Stop, do not click, tell a grown-up", "Type my phone number"]$q$, '2', 1, NULL, 0),
  (9, 'A', 'choice', $q$What does AI stand for?$q$, $q$["Artificial Intelligence", "Active Internet", "Always Informed", "Automatic Input"]$q$, '0', 1, NULL, 0),
  (10, 'A', 'choice', $q$How does AI learn?$q$, $q$["It goes to school", "From lots and lots of examples", "A person types every answer by hand", "It does not learn"]$q$, '1', 1, NULL, 0),
  (11, 'B', 'truefalse', $q$AI is always right, so we never need to check what it says.$q$, $q$[]$q$, 'false', 1, $q$AI can be wrong, and it can invent facts. Always check.$q$, 0),
  (12, 'B', 'truefalse', $q$It is safe to type your phone number and home address into an AI app.$q$, $q$[]$q$, 'false', 1, $q$Never type private things such as your name, school, phone number or address.$q$, 0),
  (13, 'B', 'truefalse', $q$AI can help translate languages and find the quickest road.$q$, $q$[]$q$, 'true', 1, NULL, 0),
  (14, 'B', 'truefalse', $q$AI can make fake pictures, voices or messages that look real, so people can be tricked.$q$, $q$[]$q$, 'true', 1, NULL, 0),
  (15, 'B', 'truefalse', $q$If AI does my homework for me, I have learned the lesson.$q$, $q$[]$q$, 'false', 1, $q$AI should help me learn, but I must do the learning. Letting it do the work is cheating.$q$, 0),
  (16, 'C', 'written', $q$Write two things you must never share with a stranger online.$q$, $q$[]$q$, 'null', 2, $q$Any two (1 mark each): full name, home address, school name, phone number, photos, password.$q$, 2),
  (17, 'C', 'written', $q$Write one good question you could ask an AI to get facts about elephants.$q$, $q$[]$q$, 'null', 2, $q$1 mark for a clear topic and number (e.g. "three facts about elephants"), 1 mark for who it is for or how (e.g. "in simple words, for a P7 child"). Example: Tell me three facts about elephants, in simple words, for a P7 child.$q$, 2),
  (18, 'C', 'written', $q$Give two examples of how AI can help people.$q$, $q$[]$q$, 'null', 2, $q$Any two (1 mark each): helps a doctor find sickness, helps a farmer know the weather or find crop disease, translates languages, finds the quickest road, helps a student understand a lesson, helps write or draw ideas, catches fraud on mobile money. Accept any sensible example.$q$, 2),
  (19, 'C', 'written', $q$Write two dangers of AI.$q$, $q$[]$q$, 'null', 2, $q$Any two (1 mark each): it can give wrong or invented answers; fake pictures, voices or videos can trick people; people may type private information and lose it; students may cheat instead of learning; people may trust it too much and stop thinking for themselves; strangers may use it to scam people.$q$, 2),
  (20, 'C', 'written', $q$Your friend says, "AI told me this, so it must be true." What do you tell your friend to do?$q$, $q$[]$q$, 'null', 2, $q$1 mark for saying AI can be wrong, 1 mark for a way to check: ask a teacher or grown-up, look in a school book, or find the same fact in two other places.$q$, 3)
) AS v(position, section, kind, prompt, options, correct, marks, model_answer, lines)
WHERE e.slug = 'p7-computers-internet-ai'
  AND NOT EXISTS (SELECT 1 FROM public.exam_questions x WHERE x.exam_id = e.id);
