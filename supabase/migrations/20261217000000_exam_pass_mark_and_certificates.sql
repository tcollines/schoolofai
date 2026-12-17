-- =============================================================================
-- Exams: a pass mark, a "name only" form for adults, and certificates for people who pass.
--   exams.pass_mark          : percent needed to pass (of the whole paper, written questions included)
--   exams.certificate_title  : the course named on the certificate; empty means this exam gives no certificate
--   exams.certificate_prefix : the middle of the certificate number, e.g. WSAI-FUND-2026-1A2B3C4D
--   exams.name_only          : the taker only gives a name (and an optional phone or email), no school or class
--   exam_submissions.certificate_id : the certificate issued for this submission
-- Certificates are issued only by an admin through exam_certificate(), and only when the submission is fully
-- marked and at or above the pass mark. They go in learn_certificates, so the public verify page and QR code work.
-- No exam questions or answers are in this file: exam papers are loaded separately and never committed.
-- =============================================================================
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS pass_mark INT NOT NULL DEFAULT 50 CHECK (pass_mark BETWEEN 0 AND 100);
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS certificate_title TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS certificate_prefix TEXT NOT NULL DEFAULT 'EXAM' CHECK (certificate_prefix ~ '^[A-Z0-9]{2,8}$');
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS name_only BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.exam_submissions ADD COLUMN IF NOT EXISTS certificate_id TEXT REFERENCES public.learn_certificates(id) ON DELETE SET NULL;

-- What a visitor sees: the questions, never the answers. Now also says whether to ask for the name only.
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
                                   'duration_minutes', e.duration_minutes, 'show_score', e.show_score, 'audience', e.audience,
                                   'name_only', e.name_only, 'certificate', e.certificate_title IS NOT NULL),
        'questions', coalesce((SELECT jsonb_agg(jsonb_build_object('id', q.id, 'section', q.section, 'kind', q.kind, 'prompt', q.prompt,
                'options', q.options, 'marks', q.marks, 'lines', q.lines) ORDER BY q.position) FROM public.exam_questions q WHERE q.exam_id = e.id), '[]'::jsonb));
END $$;
GRANT EXECUTE ON FUNCTION public.exam_get(TEXT) TO anon, authenticated;

-- Issue (or fetch) the certificate for one submission. Admin only. Refuses until the paper is marked and passed.
CREATE OR REPLACE FUNCTION public.exam_certificate(p_submission UUID) RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s public.exam_submissions%ROWTYPE; e public.exams%ROWTYPE; c public.learn_certificates%ROWTYPE; v_total INT; v_out INT;
BEGIN
    IF NOT public.is_admin() THEN RAISE EXCEPTION 'not authorized'; END IF;
    SELECT * INTO s FROM public.exam_submissions WHERE id = p_submission FOR UPDATE;
    IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'error', 'Submission not found.'); END IF;
    SELECT * INTO e FROM public.exams WHERE id = s.exam_id;
    IF e.certificate_title IS NULL OR length(trim(e.certificate_title)) = 0 THEN RETURN jsonb_build_object('ok', false, 'error', 'This exam does not give certificates. Turn them on in Edit exam.'); END IF;
    IF s.status <> 'marked' THEN RETURN jsonb_build_object('ok', false, 'error', 'Mark the written answers first.'); END IF;
    v_total := s.auto_score + coalesce(s.written_score, 0);
    v_out := s.auto_total + s.written_total;
    IF v_out = 0 OR v_total * 100 < e.pass_mark * v_out THEN RETURN jsonb_build_object('ok', false, 'error', 'This person did not reach the pass mark.'); END IF;

    IF s.certificate_id IS NOT NULL THEN
        SELECT * INTO c FROM public.learn_certificates WHERE id = s.certificate_id;
        IF FOUND THEN
            -- keep the name on the certificate in step with a corrected name
            IF c.name_on_certificate <> trim(s.taker_name) THEN
                UPDATE public.learn_certificates SET name_on_certificate = trim(s.taker_name) WHERE id = c.id RETURNING * INTO c;
            END IF;
            RETURN jsonb_build_object('ok', true, 'id', c.id, 'name', c.name_on_certificate, 'course_title', c.course_title, 'issued_at', c.issued_at, 'status', c.status);
        END IF;
    END IF;

    INSERT INTO public.learn_certificates (id, user_id, course_slug, course_title, name_on_certificate)
    VALUES ('WSAI-' || e.certificate_prefix || '-' || to_char(now(), 'YYYY') || '-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8)),
            NULL, 'exam-' || e.slug, trim(e.certificate_title), trim(s.taker_name))
    RETURNING * INTO c;
    UPDATE public.exam_submissions SET certificate_id = c.id WHERE id = s.id;
    RETURN jsonb_build_object('ok', true, 'id', c.id, 'name', c.name_on_certificate, 'course_title', c.course_title, 'issued_at', c.issued_at, 'status', c.status);
END $$;
REVOKE ALL ON FUNCTION public.exam_certificate(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.exam_certificate(UUID) TO authenticated;

NOTIFY pgrst, 'reload schema';
