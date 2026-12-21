-- =============================================================================
-- Numbers report: every lesson of the period for the Lessons sheet of the Excel (the Weekly Outreach Template).
--   Online = lessons finished on the website / app (learn_progress completed), one row per person per lesson
--   HQ     = the HQ attendance register (physical_lesson_attendance), one row per person per lesson
--            and the HQ classes typed in on the desk (weekly_hq_stats): one row per class, no learner
--   Field  = lessons agents recorded on their outreach sheets (outreach_lessons)
-- Read-only. Admin or the CEO / COO / Marketing desk.
-- =============================================================================
CREATE OR REPLACE FUNCTION public._wr_course_name(p_slug TEXT) RETURNS TEXT
LANGUAGE sql IMMUTABLE AS $$
    SELECT CASE p_slug
        WHEN 'ai-fundamentals' THEN 'AI Fundamentals'
        WHEN 'beyond-class' THEN 'Beyond the Classroom'
        WHEN 'get-started-with-gemini' THEN 'Gemini for Work'
        WHEN 'vibe-coding' THEN 'Vibe Coding'
        WHEN 'advanced-vibe-coding' THEN 'Advanced Vibe Coding'
        ELSE initcap(replace(coalesce(p_slug, ''), '-', ' ')) END;
$$;

CREATE OR REPLACE FUNCTION public.report_numbers_lessons(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    f TIMESTAMPTZ := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    t TIMESTAMPTZ := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
BEGIN
    PERFORM public._wr_check(p_from, p_to);
    RETURN coalesce((SELECT jsonb_agg(x ORDER BY x->>'date', x->>'mode', x->>'name') FROM (
        -- online: lessons finished on the website or app
        SELECT jsonb_build_object('learner_id', NULL, 'name', pr.full_name, 'phone', pr.phone, 'course', public._wr_course_name(lp.course_slug),
                   'lesson', lp.item_id, 'date', (lp.completed_at AT TIME ZONE 'Africa/Kampala')::date, 'mode', 'Online', 'teacher', 'Online course',
                   'quiz_score', NULL) AS x
        FROM learn_progress lp LEFT JOIN profiles pr ON pr.id = lp.user_id
        WHERE lp.status = 'completed' AND lp.completed_at >= f AND lp.completed_at < t
        UNION ALL
        -- HQ attendance register
        SELECT jsonb_build_object('learner_id', NULL, 'name', a.person_name, 'phone', a.phone, 'course', public._wr_course_name(a.course_slug),
                   'lesson', 'Lesson ' || a.lesson_no, 'date', a.attended_on, 'mode', 'HQ', 'teacher', NULL, 'quiz_score', NULL)
        FROM physical_lesson_attendance a
        WHERE a.attended_on BETWEEN p_from AND p_to AND coalesce(a.status, 'present') <> 'absent'
        UNION ALL
        -- HQ classes typed in on the desk (whole weeks inside the period): one row per class
        SELECT jsonb_build_object('learner_id', NULL, 'name', NULL, 'phone', NULL, 'course', c.course,
                   'lesson', c.label || ' (class ' || n || ' of ' || c.cnt || ')' || coalesce(', ' || c.extra, ''),
                   'date', h.week_start, 'mode', 'HQ', 'teacher', NULL, 'quiz_score', NULL)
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
        SELECT jsonb_build_object('learner_id', l.learner_id, 'name', op.name, 'phone', l.phone, 'course', l.course, 'lesson', l.lesson,
                   'date', l.date, 'mode', coalesce(l.mode, 'Field'), 'teacher', coalesce(l.teacher, sm.display_name), 'quiz_score', l.quiz_score)
        FROM outreach_lessons l
        LEFT JOIN outreach_people op ON op.id = l.person_id
        LEFT JOIN staff_members sm ON sm.id = l.staff_id
        WHERE l.date BETWEEN p_from AND p_to
    ) s), '[]'::jsonb);
END $$;

REVOKE ALL ON FUNCTION public.report_numbers_lessons(DATE, DATE) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.report_numbers_lessons(DATE, DATE) TO authenticated;
