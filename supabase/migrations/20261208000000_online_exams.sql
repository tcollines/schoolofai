-- =============================================================================
-- Online exams. One simple model that serves any exam the COO sets:
--   exams            : title, instructions, who can sit it (public / registered / off)
--   exam_questions   : multiple choice, true/false (marked by the server) and written (marked by hand)
--   exam_submissions : what each person answered, the automatic mark, and the hand mark
-- Questions and answers are never readable by visitors: they get the questions through exam_get (no answers)
-- and send their answers through exam_submit, which marks the objective questions on the server.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.exams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{3,60}$'),
    title TEXT NOT NULL,
    subtitle TEXT,
    instructions TEXT,
    duration_minutes INT,
    audience TEXT NOT NULL DEFAULT 'off' CHECK (audience IN ('public', 'registered', 'off')),
    show_score BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.exam_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
    position INT NOT NULL,
    section TEXT,
    kind TEXT NOT NULL CHECK (kind IN ('choice', 'truefalse', 'written')),
    prompt TEXT NOT NULL,
    options JSONB NOT NULL DEFAULT '[]'::jsonb,
    correct JSONB,                 -- choice: the option number (0 is the first); truefalse: true or false; written: null
    marks INT NOT NULL DEFAULT 1 CHECK (marks >= 0 AND marks <= 100),
    model_answer TEXT,             -- shown to the marker only
    lines INT NOT NULL DEFAULT 3
);
CREATE INDEX IF NOT EXISTS idx_exam_questions_exam ON public.exam_questions (exam_id, position);
CREATE TABLE IF NOT EXISTS public.exam_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
    taker_name TEXT NOT NULL,
    school TEXT,
    class_name TEXT,
    contact TEXT,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    answers JSONB NOT NULL DEFAULT '{}'::jsonb,
    auto_score INT NOT NULL DEFAULT 0,
    auto_total INT NOT NULL DEFAULT 0,
    written_total INT NOT NULL DEFAULT 0,
    written_score INT,             -- null until marked by hand
    written_marks JSONB NOT NULL DEFAULT '{}'::jsonb,
    feedback TEXT,
    status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'marked')),
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    marked_at TIMESTAMPTZ,
    marked_by UUID
);
CREATE INDEX IF NOT EXISTS idx_exam_submissions_exam ON public.exam_submissions (exam_id, submitted_at DESC);

ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_submissions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exams, public.exam_questions, public.exam_submissions FROM PUBLIC, anon;
DROP POLICY IF EXISTS exams_admin ON public.exams;
CREATE POLICY exams_admin ON public.exams FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS exam_questions_admin ON public.exam_questions;
CREATE POLICY exam_questions_admin ON public.exam_questions FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS exam_submissions_admin ON public.exam_submissions;
CREATE POLICY exam_submissions_admin ON public.exam_submissions FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exams, public.exam_questions, public.exam_submissions TO authenticated;

-- What a visitor sees: the questions, never the answers.
CREATE OR REPLACE FUNCTION public.exam_get(p_slug TEXT) RETURNS JSONB LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE e public.exams%ROWTYPE;
BEGIN
    SELECT * INTO e FROM public.exams WHERE slug = lower(trim(p_slug));
    IF NOT FOUND OR e.audience = 'off' THEN RETURN jsonb_build_object('ok', false, 'error', 'closed'); END IF;
    IF e.audience = 'registered' AND auth.uid() IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'error', 'login', 'title', e.title);
    END IF;
    RETURN jsonb_build_object('ok', true,
        'exam', jsonb_build_object('slug', e.slug, 'title', e.title, 'subtitle', e.subtitle, 'instructions', e.instructions,
                                   'duration_minutes', e.duration_minutes, 'show_score', e.show_score, 'audience', e.audience),
        'questions', coalesce((SELECT jsonb_agg(jsonb_build_object('id', q.id, 'section', q.section, 'kind', q.kind, 'prompt', q.prompt,
                'options', q.options, 'marks', q.marks, 'lines', q.lines) ORDER BY q.position) FROM public.exam_questions q WHERE q.exam_id = e.id), '[]'::jsonb));
END $$;
GRANT EXECUTE ON FUNCTION public.exam_get(TEXT) TO anon, authenticated;

-- Hand in an exam: marks the multiple choice and true/false questions on the server; written answers wait for the marker.
CREATE OR REPLACE FUNCTION public.exam_submit(p_slug TEXT, p_name TEXT, p_school TEXT, p_class TEXT, p_contact TEXT, p_answers JSONB)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE e public.exams%ROWTYPE; v_name TEXT := left(trim(coalesce(p_name, '')), 120); v_auto INT := 0; v_auto_total INT := 0; v_written INT := 0; v_clean JSONB := '{}'::jsonb; q RECORD; a JSONB;
BEGIN
    SELECT * INTO e FROM public.exams WHERE slug = lower(trim(p_slug));
    IF NOT FOUND OR e.audience = 'off' THEN RETURN jsonb_build_object('ok', false, 'error', 'This exam is closed.'); END IF;
    IF e.audience = 'registered' AND auth.uid() IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Please log in to take this exam.'); END IF;
    IF length(v_name) < 2 THEN RETURN jsonb_build_object('ok', false, 'error', 'Please write your name.'); END IF;
    IF jsonb_typeof(coalesce(p_answers, '{}'::jsonb)) <> 'object' THEN RETURN jsonb_build_object('ok', false, 'error', 'Something went wrong. Please try again.'); END IF;
    -- a second tap on Submit must not hand in twice
    IF EXISTS (SELECT 1 FROM public.exam_submissions s WHERE s.exam_id = e.id AND lower(s.taker_name) = lower(v_name) AND s.submitted_at > now() - interval '2 minutes' AND s.answers = p_answers) THEN
        RETURN jsonb_build_object('ok', true, 'duplicate', true);
    END IF;
    FOR q IN SELECT * FROM public.exam_questions WHERE exam_id = e.id ORDER BY position LOOP
        a := p_answers -> q.id::text;
        IF q.kind = 'written' THEN
            v_written := v_written + q.marks;
            IF a IS NOT NULL AND jsonb_typeof(a) = 'string' THEN v_clean := v_clean || jsonb_build_object(q.id::text, to_jsonb(left(a #>> '{}', 2000))); END IF;
        ELSE
            v_auto_total := v_auto_total + q.marks;
            IF a IS NOT NULL THEN
                v_clean := v_clean || jsonb_build_object(q.id::text, a);
                IF a = q.correct THEN v_auto := v_auto + q.marks; END IF;
            END IF;
        END IF;
    END LOOP;
    INSERT INTO public.exam_submissions (exam_id, taker_name, school, class_name, contact, user_id, answers, auto_score, auto_total, written_total, status)
    VALUES (e.id, v_name, left(nullif(trim(coalesce(p_school, '')), ''), 120), left(nullif(trim(coalesce(p_class, '')), ''), 60),
            left(nullif(trim(coalesce(p_contact, '')), ''), 120), auth.uid(), v_clean, v_auto, v_auto_total, v_written,
            CASE WHEN v_written = 0 THEN 'marked' ELSE 'submitted' END);
    RETURN jsonb_build_object('ok', true, 'show_score', e.show_score, 'auto_score', v_auto, 'auto_total', v_auto_total, 'written_total', v_written);
END $$;
GRANT EXECUTE ON FUNCTION public.exam_submit(TEXT, TEXT, TEXT, TEXT, TEXT, JSONB) TO anon, authenticated;

-- First exam: the P7 holiday course. It starts closed; the COO opens it with the switch.
INSERT INTO public.exams (slug, title, subtitle, instructions, duration_minutes, audience)
VALUES ('p7-computers-internet-ai', 'Computers, the Internet and AI', 'P7 holiday course · End of course exam',
        'Answer all the questions. Choose the right answer, choose True or False, or write your own answer in your own words. Good luck!', 45, 'off')
ON CONFLICT (slug) DO NOTHING;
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
