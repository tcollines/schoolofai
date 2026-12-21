-- =============================================================================
-- Numbers report, the whole school in one report:
--   1. Every learner gets a learner ID (SOA-00001 ...), from the same series agents' outreach sheets use. A person on an
--      outreach sheet keeps that ID; anyone else gets the next one the first time a report lists them, and keeps it
--      (learner_ids, by phone and by email). The Excel's People and Lessons sheets show it.
--   2. More numbers per period: certificates by kind, final and public exams, live classes, ratings, learner
--      questions, HQ enquiries / enrolments / graduations, outreach requests and requisitions (CEO / COO only, as on
--      the Requisitions page).
--   3. report_numbers_more: the certificates and requisitions of the period, one row each, for the Excel.
-- =============================================================================

-- 1. Learner IDs -------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.learner_ids (
    key        TEXT PRIMARY KEY,          -- 'k:' || phone key  or  'e:' || lower(email)
    learner_id TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS learner_ids_learner_id_idx ON public.learner_ids (learner_id);
ALTER TABLE public.learner_ids ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.learner_ids FROM PUBLIC, anon, authenticated;

-- Close any gap in the series (test runs that were rolled back still use up numbers)
SELECT setval('public.outreach_learner_seq', greatest(1,
    (SELECT coalesce(max(substring(learner_id FROM '^SOA-(\d+)$')::int), 0) FROM public.outreach_people),
    (SELECT coalesce(max(substring(learner_id FROM '^SOA-(\d+)$')::int), 0) FROM public.learner_ids)));

CREATE OR REPLACE FUNCTION public._wr_learner_id(p_phone TEXT, p_email TEXT) RETURNS TEXT
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    k TEXT := public._op_key(p_phone);
    e TEXT := lower(nullif(trim(p_email), ''));
    v TEXT;
BEGIN
    IF k IS NULL AND e IS NULL THEN RETURN NULL; END IF;
    IF k IS NOT NULL THEN
        SELECT learner_id INTO v FROM outreach_people WHERE phone_key = k AND learner_id IS NOT NULL ORDER BY learner_id LIMIT 1;
        IF v IS NULL THEN SELECT learner_id INTO v FROM learner_ids WHERE key = 'k:' || k; END IF;
    END IF;
    IF v IS NULL AND e IS NOT NULL THEN SELECT learner_id INTO v FROM learner_ids WHERE key = 'e:' || e; END IF;
    IF v IS NULL THEN v := 'SOA-' || lpad(nextval('public.outreach_learner_seq')::text, 5, '0'); END IF;
    IF k IS NOT NULL THEN INSERT INTO learner_ids (key, learner_id) VALUES ('k:' || k, v) ON CONFLICT DO NOTHING; END IF;
    IF e IS NOT NULL THEN INSERT INTO learner_ids (key, learner_id) VALUES ('e:' || e, v) ON CONFLICT DO NOTHING; END IF;
    RETURN v;
END $$;
REVOKE ALL ON FUNCTION public._wr_learner_id(TEXT, TEXT) FROM PUBLIC, anon, authenticated;

-- People rows: add each person's learner ID
ALTER FUNCTION public.report_numbers_rows(DATE, DATE) RENAME TO _wr_rows_base;
REVOKE ALL ON FUNCTION public._wr_rows_base(DATE, DATE) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.report_numbers_rows(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
DECLARE b JSONB := public._wr_rows_base(p_from, p_to);
BEGIN
    RETURN jsonb_set(b, '{people}', coalesce((
        SELECT jsonb_agg(x || jsonb_build_object('learner_id',
                   coalesce(x->'op'->>'learner_id', public._wr_learner_id(x->>'phone', x->>'email'))) ORDER BY n)
        FROM jsonb_array_elements(b->'people') WITH ORDINALITY AS a(x, n)), '[]'::jsonb));
END $$;
REVOKE ALL ON FUNCTION public.report_numbers_rows(DATE, DATE) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.report_numbers_rows(DATE, DATE) TO authenticated;

-- Lessons rows: learner ID on every lesson that has a learner
CREATE OR REPLACE FUNCTION public.report_numbers_lessons(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    f TIMESTAMPTZ := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    t TIMESTAMPTZ := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
BEGIN
    PERFORM public._wr_check(p_from, p_to);
    RETURN coalesce((SELECT jsonb_agg(x || jsonb_build_object('learner_id', coalesce(x->>'learner_id',
                         CASE WHEN x->>'name' IS NOT NULL OR x->>'phone' IS NOT NULL OR x->>'email' IS NOT NULL
                              THEN public._wr_learner_id(x->>'phone', x->>'email') END))
                     ORDER BY x->>'date', x->>'mode', x->>'name') FROM (
        -- online: lessons finished on the website or app
        SELECT jsonb_build_object('learner_id', NULL, 'name', pr.full_name, 'phone', pr.phone, 'email', pr.email,
                   'course', public._wr_course_name(lp.course_slug), 'lesson', lp.item_id,
                   'date', (lp.completed_at AT TIME ZONE 'Africa/Kampala')::date, 'mode', 'Online', 'teacher', 'Timothy Christian Waniaye',
                   'quiz_score', NULL) AS x
        FROM learn_progress lp LEFT JOIN profiles pr ON pr.id = lp.user_id
        WHERE lp.status = 'completed' AND lp.completed_at >= f AND lp.completed_at < t
        UNION ALL
        -- HQ attendance register
        SELECT jsonb_build_object('learner_id', NULL, 'name', a.person_name, 'phone', a.phone, 'email', a.email,
                   'course', public._wr_course_name(a.course_slug), 'lesson', 'Lesson ' || a.lesson_no, 'date', a.attended_on,
                   'mode', 'HQ', 'teacher', 'Timothy Christian Waniaye', 'quiz_score', NULL)
        FROM physical_lesson_attendance a
        WHERE a.attended_on BETWEEN p_from AND p_to AND coalesce(a.status, 'present') <> 'absent'
        UNION ALL
        -- HQ classes typed in on the desk (whole weeks inside the period): one row per class, no learner
        SELECT jsonb_build_object('learner_id', NULL, 'name', NULL, 'phone', NULL, 'email', NULL, 'course', c.course,
                   'lesson', c.label || ' (class ' || n || ' of ' || c.cnt || ')' || coalesce(', ' || c.extra, ''),
                   'date', h.week_start, 'mode', 'HQ', 'teacher', 'Timothy Christian Waniaye', 'quiz_score', NULL)
        FROM weekly_hq_stats h
        CROSS JOIN LATERAL (VALUES
            ('Vibe Coding', 'HQ class', h.vibe_coding_lessons, NULL::text),
            ('AI Fundamentals', 'HQ class', h.ai_fundamentals_lessons, NULL),
            ('AI Fundamentals', 'Google call', h.google_call_lessons, CASE WHEN h.google_call_attendees IS NOT NULL THEN h.google_call_attendees || ' students on the calls this week' END),
            ('Other', coalesce(nullif(h.other_lessons_note, ''), 'HQ class'), h.other_lessons, NULL)
        ) AS c(course, label, cnt, extra)
        CROSS JOIN LATERAL generate_series(1, coalesce(c.cnt, 0)) AS n
        WHERE h.week_start >= p_from AND h.week_start + 6 <= p_to
        UNION ALL
        -- lessons agents recorded on their outreach sheets
        SELECT jsonb_build_object('learner_id', l.learner_id, 'name', op.name, 'phone', l.phone, 'email', NULL, 'course', l.course,
                   'lesson', l.lesson, 'date', l.date, 'mode', coalesce(l.mode, 'Field'), 'teacher', coalesce(l.teacher, sm.display_name),
                   'quiz_score', l.quiz_score)
        FROM outreach_lessons l
        LEFT JOIN outreach_people op ON op.id = l.person_id
        LEFT JOIN staff_members sm ON sm.id = l.staff_id
        WHERE l.date BETWEEN p_from AND p_to
    ) s), '[]'::jsonb);
END $$;
REVOKE ALL ON FUNCTION public.report_numbers_lessons(DATE, DATE) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.report_numbers_lessons(DATE, DATE) TO authenticated;

-- 2. More numbers per period -------------------------------------------------------------------------------------
-- Requisitions are shown to the CEO and COO desks (and finance / admins without a desk), as on the Requisitions page.
CREATE OR REPLACE FUNCTION public._wr_sees_money() RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(public.my_workspace() IN ('ceo', 'coo', 'finance'), false)
        OR (public.my_workspace() IS NULL AND coalesce(public.is_admin(), false));
$$;
REVOKE ALL ON FUNCTION public._wr_sees_money() FROM PUBLIC, anon, authenticated;

ALTER FUNCTION public._wr_period(DATE, DATE) RENAME TO _wr_period_base;
REVOKE ALL ON FUNCTION public._wr_period_base(DATE, DATE) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._wr_period(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    f TIMESTAMPTZ := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    t TIMESTAMPTZ := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
    c RECORD; x RECORD; h RECORD; rq JSONB;
BEGIN
    SELECT count(*) FILTER (WHERE course_slug NOT LIKE 'exam-%') AS online_courses,
           count(*) FILTER (WHERE course_slug LIKE 'exam-%') AS exams,
           coalesce((SELECT jsonb_object_agg(course_title, n) FROM (
               SELECT coalesce(course_title, course_slug) AS course_title, count(*) AS n FROM learn_certificates
               WHERE issued_at >= f AND issued_at < t GROUP BY 1) z), '{}'::jsonb) AS by_course
      INTO c FROM learn_certificates WHERE issued_at >= f AND issued_at < t;
    SELECT (SELECT count(*) FROM learn_final_attempts WHERE submitted_at >= f AND submitted_at < t) AS finals,
           (SELECT count(*) FROM learn_final_attempts WHERE submitted_at >= f AND submitted_at < t AND passed) AS finals_passed,
           (SELECT count(*) FROM exam_submissions WHERE submitted_at >= f AND submitted_at < t) AS public_exams,
           (SELECT count(*) FROM exam_submissions WHERE submitted_at >= f AND submitted_at < t AND certificate_id IS NOT NULL) AS public_exams_passed,
           (SELECT count(*) FROM live_sessions WHERE starts_at >= f AND starts_at < t AND coalesce(is_published, true)) AS live_classes,
           (SELECT count(*) FROM learn_ratings WHERE created_at >= f AND created_at < t) AS ratings,
           (SELECT round(avg(rating)::numeric, 2) FROM learn_ratings WHERE created_at >= f AND created_at < t) AS rating_avg,
           (SELECT count(*) FROM learn_questions WHERE created_at >= f AND created_at < t) AS questions,
           (SELECT count(*) FROM outreach_requests WHERE date BETWEEN p_from AND p_to) AS outreach_requests
      INTO x;
    SELECT (SELECT count(*) FROM hq_enquiries WHERE visited_at >= f AND visited_at < t) AS enquiries,
           (SELECT count(*) FROM hq_enrolments WHERE enrolled_at >= f AND enrolled_at < t) AS enrolled,
           (SELECT count(*) FROM hq_enrolments WHERE graduated_on BETWEEN p_from AND p_to) AS graduated
      INTO h;
    IF public._wr_sees_money() THEN
        SELECT to_jsonb(z) INTO rq FROM (
        SELECT count(*) FILTER (WHERE created_at >= f AND created_at < t) AS raised,
               coalesce(sum(amount_ugx) FILTER (WHERE created_at >= f AND created_at < t), 0) AS raised_ugx,
               count(*) FILTER (WHERE approved_at >= f AND approved_at < t) AS approved,
               coalesce(sum(amount_ugx) FILTER (WHERE approved_at >= f AND approved_at < t), 0) AS approved_ugx,
               count(*) FILTER (WHERE paid_at >= f AND paid_at < t) AS paid,
               coalesce(sum(amount_ugx) FILTER (WHERE paid_at >= f AND paid_at < t), 0) AS paid_ugx,
               count(*) FILTER (WHERE status LIKE 'declined%' AND updated_at >= f AND updated_at < t) AS declined,
               count(*) FILTER (WHERE status NOT LIKE 'declined%' AND status NOT IN ('paid', 'cancelled') AND created_at < t) AS open_now
          FROM requisitions) z;
    END IF;
    RETURN public._wr_period_base(p_from, p_to) || jsonb_build_object(
        'certs_online', c.online_courses, 'certs_exam', c.exams, 'certs_by_course', c.by_course,
        'finals', x.finals, 'finals_passed', x.finals_passed,
        'public_exams', x.public_exams, 'public_exams_passed', x.public_exams_passed,
        'live_classes', x.live_classes, 'ratings', x.ratings, 'rating_avg', x.rating_avg, 'questions', x.questions,
        'outreach_requests', x.outreach_requests,
        'hq_enquiries', h.enquiries, 'hq_enrolled', h.enrolled, 'hq_graduated', h.graduated,
        'req', rq);
END $$;
REVOKE ALL ON FUNCTION public._wr_period(DATE, DATE) FROM PUBLIC, anon, authenticated;

-- 3. Certificates and requisitions of the period, one row each (Excel) -------------------------------------------
CREATE OR REPLACE FUNCTION public.report_numbers_more(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    f TIMESTAMPTZ := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    t TIMESTAMPTZ := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
BEGIN
    PERFORM public._wr_check(p_from, p_to);
    RETURN jsonb_build_object(
        'certificates', coalesce((SELECT jsonb_agg(jsonb_build_object(
                'date', (lc.issued_at AT TIME ZONE 'Africa/Kampala')::date, 'certificate_no', lc.id::text,
                'learner_id', public._wr_learner_id(pr.phone, coalesce(lc.recipient_email, pr.email)),
                'name', coalesce(lc.name_on_certificate, pr.full_name), 'phone', pr.phone,
                'email', coalesce(lc.recipient_email, pr.email), 'course', coalesce(lc.course_title, lc.course_slug),
                'kind', CASE WHEN lc.course_slug LIKE 'exam-%' THEN 'Exam' ELSE 'Online course' END, 'status', lc.status)
            ORDER BY lc.issued_at)
            FROM learn_certificates lc LEFT JOIN profiles pr ON pr.id = lc.user_id
            WHERE lc.issued_at >= f AND lc.issued_at < t), '[]'::jsonb),
        'requisitions', CASE WHEN public._wr_sees_money() THEN coalesce((SELECT jsonb_agg(jsonb_build_object(
                'no', q.seq, 'raised', (q.created_at AT TIME ZONE 'Africa/Kampala')::date, 'by', q.requester_name, 'what', q.what,
                'amount_ugx', q.amount_ugx, 'why', q.why, 'status', q.status,
                'approved', (q.approved_at AT TIME ZONE 'Africa/Kampala')::date, 'approved_by', q.approver_name,
                'paid', (q.paid_at AT TIME ZONE 'Africa/Kampala')::date, 'paid_by', q.payer_name, 'reference', q.payment_reference,
                'note', coalesce(q.payment_note, q.approval_note, q.review_note)) ORDER BY q.created_at)
            FROM requisitions q
            WHERE (q.created_at >= f AND q.created_at < t) OR (q.approved_at >= f AND q.approved_at < t)
               OR (q.paid_at >= f AND q.paid_at < t) OR (q.status LIKE 'declined%' AND q.updated_at >= f AND q.updated_at < t)), '[]'::jsonb)
            END);
END $$;
REVOKE ALL ON FUNCTION public.report_numbers_more(DATE, DATE) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.report_numbers_more(DATE, DATE) TO authenticated;
