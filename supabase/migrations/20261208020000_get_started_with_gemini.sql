-- =============================================================================
-- Second free course: "Get Started with Gemini: Put AI to Work in Your Business" (slug get-started-with-gemini).
-- The learning engine already keys everything by course_slug (enrolments, progress, quiz attempts, final exam,
-- certificates, events, ratings, live sessions, reports). This migration only adds what is course-specific:
--   1. the certificate requirement row (every lesson, the four chapter quizzes and the final)
--   2. the final assessment pool (32 questions, 20 drawn per attempt, answers stay on the server)
--   3. a certificate ID prefix per course (WSAI-GEMI-2026-XXXXXXXX instead of WSAI-FUND-...)
--   4. course titles in the COO period report come from learn_course_requirements, so the new course shows by name
-- Additive and idempotent. Nothing existing is deleted or rewritten.
-- =============================================================================

ALTER TABLE public.learn_course_requirements ADD COLUMN IF NOT EXISTS cert_prefix TEXT NOT NULL DEFAULT 'FUND';

INSERT INTO public.learn_course_requirements (course_slug, course_title, required_item_ids, cert_prefix)
VALUES (
    'get-started-with-gemini',
    'Get Started with Gemini: Put AI to Work in Your Business',
    ARRAY['g0-l1','g0-guide','g1-l1','g2-l1','g2-quiz','g3-l1','g4-l1','g4-quiz','g5-l1','g6-l1','g6-quiz','g7-l1','g8-l1','g8-quiz','final'],
    'GEMI'
)
ON CONFLICT (course_slug) DO UPDATE SET course_title = EXCLUDED.course_title, required_item_ids = EXCLUDED.required_item_ids, cert_prefix = EXCLUDED.cert_prefix;

INSERT INTO public.learn_final_questions (course_slug, id, position, text, options, correct, explanation)
VALUES
    ('get-started-with-gemini', 'gf01', 1, $fq$Which sentence is the golden rule of this course?$fq$, $fq$["Trust the first answer if it looks neat", "Supply the rules, verify the totals", "Keep every prompt as short as possible", "Always use a temporary chat"]$fq$::jsonb, 1, $fq$Gemini knows nothing about your shop until you tell it, and it can still get sums wrong. You supply the rules and you check the totals.$fq$),
    ('get-started-with-gemini', 'gf02', 2, $fq$What do you need to start using Gemini the way this course teaches?$fq$, $fq$["A paid API key", "A billing account", "A free personal Google account", "An IT degree"]$fq$::jsonb, 2, $fq$No paid keys and no billing. A free personal Google account on the web or the mobile app is enough.$fq$),
    ('get-started-with-gemini', 'gf03', 3, $fq$You will work on a shared kiosk computer that others use. Which mode suits that?$fq$, $fq$["Signed-in chat", "A signed-out browser", "Your saved Gems", "Your Drive-linked chat"]$fq$::jsonb, 1, $fq$A signed-out browser keeps your history and files out of a shared machine, with basic text only.$fq$),
    ('get-started-with-gemini', 'gf04', 4, $fq$On a laptop, which layout does the course recommend?$fq$, $fq$["Gemini full screen, nothing else open", "Gemini on one side and your work apps such as Sheets and WhatsApp Web on the other", "Gemini on the laptop and nothing on the phone", "Only your phone, with the laptop closed"]$fq$::jsonb, 1, $fq$Side by side, so you can move text and figures between Gemini and your work without losing your place.$fq$),
    ('get-started-with-gemini', 'gf05', 5, $fq$Why draft long rules in a notes app before pasting them into Gemini?$fq$, $fq$["Notes apps check the maths", "A sudden disconnect cannot delete what you saved yourself", "Gemini only accepts text from notes apps", "It makes the answer shorter"]$fq$::jsonb, 1, $fq$On weak networks, your own copy protects hours of rule-writing.$fq$),
    ('get-started-with-gemini', 'gf06', 6, $fq$What is Gemini's context window?$fq$, $fq$["The settings menu", "The working memory of text, images and audio Gemini uses in your chat", "A pop-up that shows prices", "The browser tab it runs in"]$fq$::jsonb, 1, $fq$If your rates are not in the window, Gemini fills the gap with a guess.$fq$),
    ('get-started-with-gemini', 'gf07', 7, $fq$What does RCTCF stand for?$fq$, $fq$["Read, Check, Test, Copy, Finish", "Role, Context, Task, Constraints, Format", "Rules, Costs, Totals, Clients, Files", "Reply, Confirm, Track, Close, File"]$fq$::jsonb, 1, $fq$Role, Context, Task, Constraints, Format: the five parts of a strong business prompt.$fq$),
    ('get-started-with-gemini', 'gf08', 8, $fq$Which prompt is engineered rather than weak?$fq$, $fq$["Make a quote for me", "Make a quote and be accurate", "Act as our quotations clerk. Use the rates below. Give three numbered items. Never invent a price. Reply as a table with Item, Qty, Rate and Total.", "Quote 500 flyers quickly please"]$fq$::jsonb, 2, $fq$It has a role, context, numbered tasks, a constraint and an exact format.$fq$),
    ('get-started-with-gemini', 'gf09', 9, $fq$A client wants your price list as a short WhatsApp reply and also as a formal email. Which control helps most?$fq$, $fq$["Count lock", "Multi-channel tone splitting", "Silent OCR drift", "The Sources panel"]$fq$::jsonb, 1, $fq$Tone splitting gives one message in different voices for different channels.$fq$),
    ('get-started-with-gemini', 'gf10', 10, $fq$Your quotation is checked and correct. Which is a safe way to send it on?$fq$, $fq$["Export to Docs or save a Gmail draft, then review and send it yourself", "Let Gemini email it for you without looking", "Paste it into a shared public chat", "Screenshot it and delete the original"]$fq$::jsonb, 0, $fq$Export or draft, then you review and press send.$fq$),
    ('get-started-with-gemini', 'gf11', 11, $fq$Your rule: 5% off ONLY on line items of more than 100 units. A client orders 120 banners at UGX 10,000 each. What is the discount?$fq$, $fq$["UGX 0", "UGX 60,000", "UGX 120,000", "UGX 6,000"]$fq$::jsonb, 1, $fq$120 x 10,000 = 1,200,000. 5% of that is 60,000.$fq$),
    ('get-started-with-gemini', 'gf12', 12, $fq$Your rule: a 24-hour rush adds 20%. The base order is UGX 500,000. What is the total with rush?$fq$, $fq$["UGX 520,000", "UGX 600,000", "UGX 700,000", "UGX 510,000"]$fq$::jsonb, 1, $fq$20% of 500,000 is 100,000. 500,000 + 100,000 = 600,000.$fq$),
    ('get-started-with-gemini', 'gf13', 13, $fq$A client orders shirts but gives no sizes. What should a well-instructed Gemini do?$fq$, $fq$["Guess common sizes", "Flag the missing sizes and ask", "Skip the shirts", "Quote only the cheapest size"]$fq$::jsonb, 1, $fq$Flagging omissions beats guessing, because guesses become wrong orders.$fq$),
    ('get-started-with-gemini', 'gf14', 14, $fq$In Chapter 4, about how many files can you attach to Gemini in one go?$fq$, $fq$["About 3", "About 10", "About 100", "No limit"]$fq$::jsonb, 1, $fq$The chapter shows about 10 files, 100 MB of photos and documents, and 10 minutes of audio.$fq$),
    ('get-started-with-gemini', 'gf15', 15, $fq$You have a shoebox of mixed receipts. Which first instruction protects you from missed items?$fq$, $fq$["Ask Gemini to total everything quickly", "Ask Gemini to state how many items it can see before reading them", "Ask for a poem about the receipts", "Ask Gemini to ignore blurry ones"]$fq$::jsonb, 1, $fq$That is the count lock: the number comes first, so missing items show up.$fq$),
    ('get-started-with-gemini', 'gf16', 16, $fq$What should you always add to a spreadsheet Gemini builds from receipts?$fq$, $fq$["A SUM check row inside Google Sheets", "A bright colour theme", "A password", "A second tab with the receipts again"]$fq$::jsonb, 0, $fq$A check row lets you compare Gemini's total with the sheet's own arithmetic.$fq$),
    ('get-started-with-gemini', 'gf17', 17, $fq$A smudged 8 is quietly read as a 3 and nobody notices. What is this called?$fq$, $fq$["Barge-in", "Silent OCR drift", "Tone splitting", "Regeneration"]$fq$::jsonb, 1, $fq$The guess is silent, which is what makes it dangerous.$fq$),
    ('get-started-with-gemini', 'gf18', 18, $fq$You speak over Gemini Live while it is talking, and it stops and listens. What is this called?$fq$, $fq$["Barge-in", "Grounding", "Count lock", "Transcript"]$fq$::jsonb, 0, $fq$Barge-in is natural interruption with your voice, with no buttons.$fq$),
    ('get-started-with-gemini', 'gf19', 19, $fq$Which Live feature lets Gemini guide you through physical stock using your phone camera?$fq$, $fq$["Camera stream", "Transcripts", "Screen share", "Voice scroll"]$fq$::jsonb, 0, $fq$Camera stream gives Gemini guided vision of what is in front of you.$fq$),
    ('get-started-with-gemini', 'gf20', 20, $fq$What do Live transcripts do?$fq$, $fq$["They translate your voice into another language", "They save your spoken turns as text", "They remove background noise", "They book your meetings"]$fq$::jsonb, 1, $fq$Spoken turns saved as text can be reviewed and kept.$fq$),
    ('get-started-with-gemini', 'gf21', 21, $fq$In desktop voice auditing, which of these can Gemini NOT do by voice, according to the chapter?$fq$, $fq$["Move between open tabs", "Scroll a web page", "Scroll a PDF", "Compare open tabs"]$fq$::jsonb, 2, $fq$The chapter lists no PDF scroll as a limit of voice control.$fq$),
    ('get-started-with-gemini', 'gf22', 22, $fq$Which prompt turns Gemini Live into a practice partner for a hard conversation?$fq$, $fq$["Summarise my emails", "Act as a tough wholesale supplier and push back realistically so I can practise defending my discount", "List ten suppliers", "Translate this price list"]$fq$::jsonb, 1, $fq$A role plus a request to push back gives you realistic practice.$fq$),
    ('get-started-with-gemini', 'gf23', 23, $fq$Which best describes a hallucination?$fq$, $fq$["A slow reply", "A confident answer that blends real inputs with plausible but wrong details", "A polite refusal", "A very long answer"]$fq$::jsonb, 1, $fq$The confidence is what makes a hallucination dangerous.$fq$),
    ('get-started-with-gemini', 'gf24', 24, $fq$A draft says 80 items at UGX 24,000 each total UGX 1,820,000. What is the true total?$fq$, $fq$["UGX 1,720,000", "UGX 1,820,000", "UGX 1,920,000", "UGX 2,020,000"]$fq$::jsonb, 2, $fq$80 x 24,000 = 1,920,000. A plausible wrong total is a classic maths bug.$fq$),
    ('get-started-with-gemini', 'gf25', 25, $fq$A draft says a venue holds 350 guests. Your own rule says maximum 150. What should you do?$fq$, $fq$["Trust Gemini, it sounds sure", "Trust your recorded rule and correct the draft", "Average the two numbers", "Remove the venue from the quote"]$fq$::jsonb, 1, $fq$Your records are the source of truth. The draft has invented a fact.$fq$),
    ('get-started-with-gemini', 'gf26', 26, $fq$You want Gemini to check an answer against your company's own documents. Which option do you use?$fq$, $fq$["Workspace (@)", "Barge-in", "Camera stream", "Temporary chat"]$fq$::jsonb, 0, $fq$The @ option grounds Gemini in your Workspace records.$fq$),
    ('get-started-with-gemini', 'gf27', 27, $fq$A merchant code is missing from your records. With the Not Stated lock in place, what should Gemini write?$fq$, $fq$["A likely-looking number", "NOT STATED", "0000", "The merchant's name"]$fq$::jsonb, 1, $fq$Missing means missing. The lock forbids inventing digits.$fq$),
    ('get-started-with-gemini', 'gf28', 28, $fq$The Q4 rate card says a marquee tent costs UGX 750,000. A later memo says the rate is now UGX 850,000. Which should the quote use?$fq$, $fq$["UGX 750,000, the rate card is official", "UGX 850,000, the later memo overrides it", "The average of both", "Neither, leave it blank"]$fq$::jsonb, 1, $fq$When records disagree, the later instruction overrides the older baseline.$fq$),
    ('get-started-with-gemini', 'gf29', 29, $fq$What makes a Custom Gem better than pasting rules into a new chat each day?$fq$, $fq$["It runs on faster hardware", "Your stable rules are saved once and the daily input can be one line", "It never makes mistakes", "It is shared with every business automatically"]$fq$::jsonb, 1, $fq$You stop re-pasting rules, and you stop forgetting them.$fq$),
    ('get-started-with-gemini', 'gf30', 30, $fq$Your Gem is linked to a live Drive document, and you change a price in that document. What happens?$fq$, $fq$["The Gem uses the new price automatically", "You must delete and rebuild the Gem", "Nothing changes until next month", "The Gem deletes the file"]$fq$::jsonb, 0, $fq$Linking to the live document is how pricing stays current without rewriting the Gem.$fq$),
    ('get-started-with-gemini', 'gf31', 31, $fq$Which of these should never be embedded in a Canvas app?$fq$, $fq$["A UGX rate card for flyers", "A mobile money PIN", "A page title", "A button colour"]$fq$::jsonb, 1, $fq$PINs, passwords and bank credentials never go into an app.$fq$),
    ('get-started-with-gemini', 'gf32', 32, $fq$In the capstone red-team round, you compare the totals from your Gem and your Canvas app for the same order. What are you testing?$fq$, $fq$["Math parity between the two", "Colour contrast", "Internet speed", "Voice quality"]$fq$::jsonb, 0, $fq$Two tools for the same job must give the same totals.$fq$)
ON CONFLICT (course_slug, id) DO UPDATE SET position = EXCLUDED.position, text = EXCLUDED.text, options = EXCLUDED.options, correct = EXCLUDED.correct, explanation = EXCLUDED.explanation;


-- Certificate issue: same checks as before, with the ID prefix taken from the course
CREATE OR REPLACE FUNCTION public.issue_certificate(p_course TEXT, p_name TEXT)
RETURNS public.learn_certificates
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
    v_req public.learn_course_requirements;
    v_missing INT;
    v_existing public.learn_certificates;
    v_new public.learn_certificates;
BEGIN
    IF auth.uid() IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
    IF p_name IS NULL OR length(trim(p_name)) < 2 THEN RAISE EXCEPTION 'name required'; END IF;

    SELECT * INTO v_existing FROM public.learn_certificates WHERE user_id = auth.uid() AND course_slug = p_course;
    IF FOUND THEN RETURN v_existing; END IF;

    SELECT * INTO v_req FROM public.learn_course_requirements WHERE course_slug = p_course;
    IF NOT FOUND THEN RAISE EXCEPTION 'unknown course'; END IF;

    SELECT count(*) INTO v_missing
    FROM unnest(v_req.required_item_ids) AS rid
    WHERE rid <> 'final'
      AND NOT EXISTS (
          SELECT 1 FROM public.learn_progress lp
          WHERE lp.user_id = auth.uid() AND lp.course_slug = p_course AND lp.item_id = rid AND lp.status = 'completed'
      );
    IF v_missing > 0 THEN RAISE EXCEPTION 'course not complete'; END IF;

    IF NOT EXISTS (
        SELECT 1 FROM public.learn_quiz_attempts a
        WHERE a.user_id = auth.uid() AND a.course_slug = p_course AND a.quiz_id = 'final' AND a.passed
    ) THEN RAISE EXCEPTION 'final assessment not passed'; END IF;

    INSERT INTO public.learn_certificates (id, user_id, course_slug, course_title, name_on_certificate)
    VALUES (
        'WSAI-' || coalesce(v_req.cert_prefix, 'FUND') || '-' || to_char(now(), 'YYYY') || '-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8)),
        auth.uid(), p_course, v_req.course_title, trim(p_name)
    ) RETURNING * INTO v_new;

    UPDATE public.learn_enrollments SET completed_at = now() WHERE user_id = auth.uid() AND course_slug = p_course AND completed_at IS NULL;
    RETURN v_new;
END $$;
GRANT EXECUTE ON FUNCTION public.issue_certificate(TEXT, TEXT) TO authenticated;

-- COO period report: name each course from learn_course_requirements first (no change if the function already does)
DO $$
DECLARE d TEXT;
BEGIN
    SELECT pg_get_functiondef('public.admin_report_period(date,date)'::regprocedure) INTO d;
    IF d NOT LIKE '%FROM learn_course_requirements WHERE course_slug = c.slug%' THEN
        d := replace(d, 'coalesce((SELECT short_title FROM programmes WHERE slug = c.slug),',
                        'coalesce((SELECT short_title FROM programmes WHERE slug = c.slug), (SELECT course_title FROM learn_course_requirements WHERE course_slug = c.slug),');
        EXECUTE d;
    END IF;
END $$;

NOTIFY pgrst, 'reload schema';
