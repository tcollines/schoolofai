-- =============================================================================
-- One reporting model for the COO: the same Daily / Weekly (Mon-Sun) / Monthly logic for
-- website traffic, registrations, learning and courses, driven only by what already exists:
--   site_events (traffic), leads + profiles (registrations), learn_enrollments / learn_progress /
--   learn_events / learn_quiz_attempts / learn_certificates (learning, keyed by course_slug).
-- Nothing is specific to a course: every new free course or programme appears by itself the moment
-- it has a course_slug, so adding courses never means adding reports.
-- Read-only and admin-only. Days are Kampala days.
-- =============================================================================
CREATE OR REPLACE FUNCTION public._report_totals(p_from TIMESTAMPTZ, p_to TIMESTAMPTZ) RETURNS JSONB
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT jsonb_build_object(
        'visits',        (SELECT count(*) FROM site_events WHERE event_type = 'page_view' AND created_at >= p_from AND created_at < p_to AND coalesce(path, '') NOT LIKE '/admin%'),
        'visitors',      (SELECT count(DISTINCT visitor_id) FROM site_events WHERE event_type = 'page_view' AND created_at >= p_from AND created_at < p_to AND coalesce(path, '') NOT LIKE '/admin%'),
        'app_opens',     (SELECT count(*) FROM site_events WHERE event_type = 'app_launch' AND created_at >= p_from AND created_at < p_to),
        'registrations', (SELECT count(*) FROM leads WHERE created_at >= p_from AND created_at < p_to),
        'accounts',      (SELECT count(*) FROM profiles WHERE created_at >= p_from AND created_at < p_to),
        'enrolments',    (SELECT count(*) FROM learn_enrollments WHERE enrolled_at >= p_from AND enrolled_at < p_to),
        'active_learners', (SELECT count(DISTINCT u) FROM (
                SELECT user_id u FROM learn_progress WHERE updated_at >= p_from AND updated_at < p_to
                UNION SELECT user_id FROM learn_events WHERE created_at >= p_from AND created_at < p_to AND user_id IS NOT NULL) x),
        'lessons_completed', (SELECT count(*) FROM learn_progress WHERE status = 'completed' AND completed_at >= p_from AND completed_at < p_to),
        'minutes_watched', (SELECT coalesce(round(sum(seconds_watched) / 60.0), 0) FROM learn_progress WHERE updated_at >= p_from AND updated_at < p_to),
        'quizzes',       (SELECT count(*) FROM learn_quiz_attempts WHERE created_at >= p_from AND created_at < p_to),
        'certificates',  (SELECT count(*) FROM learn_certificates WHERE issued_at >= p_from AND issued_at < p_to AND status = 'valid')
    );
$$;

CREATE OR REPLACE FUNCTION public.admin_report_period(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_from TIMESTAMPTZ; v_to TIMESTAMPTZ; v_days INT; v_pfrom TIMESTAMPTZ; v_pto TIMESTAMPTZ; r JSONB;
BEGIN
    IF NOT public.is_admin() THEN RAISE EXCEPTION 'not authorized'; END IF;
    IF p_to < p_from THEN RAISE EXCEPTION 'bad range'; END IF;
    IF p_to - p_from > 92 THEN p_from := p_to - 92; END IF;
    v_days := (p_to - p_from) + 1;
    v_from := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    v_to := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
    v_pfrom := (p_from - v_days)::timestamp AT TIME ZONE 'Africa/Kampala';
    -- compare like with like: a week or month still in progress is set against the same number of days of the one before
    v_pto := v_pfrom + ((LEAST(p_to, (now() AT TIME ZONE 'Africa/Kampala')::date) - p_from + 1) * interval '1 day');

    r := jsonb_build_object(
        'from', p_from, 'to', p_to, 'days', v_days,
        'totals', public._report_totals(v_from, v_to),
        'previous', public._report_totals(v_pfrom, v_pto),

        'by_source', coalesce((SELECT jsonb_agg(jsonb_build_object('source', src, 'visitors', v, 'visits', c) ORDER BY v DESC) FROM (
            SELECT coalesce(nullif(source, ''), 'direct') AS src, count(DISTINCT visitor_id) AS v, count(*) AS c
            FROM site_events WHERE event_type = 'page_view' AND created_at >= v_from AND created_at < v_to AND coalesce(path, '') NOT LIKE '/admin%' GROUP BY 1) s), '[]'::jsonb),
        'by_device', coalesce((SELECT jsonb_agg(jsonb_build_object('device', dev, 'visitors', v) ORDER BY v DESC) FROM (
            SELECT coalesce(nullif(device_type, ''), 'unknown') AS dev, count(DISTINCT visitor_id) AS v
            FROM site_events WHERE event_type = 'page_view' AND created_at >= v_from AND created_at < v_to AND coalesce(path, '') NOT LIKE '/admin%' GROUP BY 1) s), '[]'::jsonb),
        'top_pages', coalesce((SELECT jsonb_agg(x) FROM (
            SELECT jsonb_build_object('path', path, 'views', count(*), 'visitors', count(DISTINCT visitor_id)) x
            FROM site_events WHERE event_type = 'page_view' AND created_at >= v_from AND created_at < v_to AND path IS NOT NULL AND path NOT LIKE '/admin%'
            GROUP BY path ORDER BY count(*) DESC LIMIT 10) s), '[]'::jsonb),

        'reg_by_source', coalesce((SELECT jsonb_agg(jsonb_build_object('source', src, 'n', k) ORDER BY k DESC) FROM (
            SELECT initcap(replace(coalesce(source, 'website'), '_', ' ')) AS src, count(*) AS k
            FROM leads WHERE created_at >= v_from AND created_at < v_to GROUP BY 1) s), '[]'::jsonb),
        'reg_by_course', coalesce((SELECT jsonb_agg(jsonb_build_object('course', cr, 'n', k) ORDER BY k DESC) FROM (
            SELECT coalesce(course_title, 'General sign-up') AS cr, count(*) AS k
            FROM leads WHERE created_at >= v_from AND created_at < v_to GROUP BY 1 ORDER BY 2 DESC LIMIT 30) s), '[]'::jsonb),

        -- Every course that has had any enrolment or activity, with the same numbers for each
        'courses', coalesce((SELECT jsonb_agg(x ORDER BY (x->>'active')::int DESC, (x->>'enrolled_total')::int DESC) FROM (
            SELECT jsonb_build_object(
                'slug', c.slug,
                'title', coalesce((SELECT short_title FROM programmes WHERE slug = c.slug), (SELECT course_title FROM learn_course_requirements WHERE course_slug = c.slug),
                                  (SELECT course_title FROM learn_certificates WHERE course_slug = c.slug LIMIT 1),
                                  initcap(replace(c.slug, '-', ' '))),
                'enrolled_total', (SELECT count(*) FROM learn_enrollments e WHERE e.course_slug = c.slug),
                'new_enrolments', (SELECT count(*) FROM learn_enrollments e WHERE e.course_slug = c.slug AND e.enrolled_at >= v_from AND e.enrolled_at < v_to),
                'registrations', (SELECT count(*) FROM leads l WHERE l.course_slug = c.slug AND l.created_at >= v_from AND l.created_at < v_to),
                'active', (SELECT count(DISTINCT user_id) FROM learn_progress p WHERE p.course_slug = c.slug AND p.updated_at >= v_from AND p.updated_at < v_to),
                'lessons_completed', (SELECT count(*) FROM learn_progress p WHERE p.course_slug = c.slug AND p.status = 'completed' AND p.completed_at >= v_from AND p.completed_at < v_to),
                'minutes', (SELECT coalesce(round(sum(seconds_watched) / 60.0), 0) FROM learn_progress p WHERE p.course_slug = c.slug AND p.updated_at >= v_from AND p.updated_at < v_to),
                'certificates', (SELECT count(*) FROM learn_certificates k WHERE k.course_slug = c.slug AND k.status = 'valid' AND k.issued_at >= v_from AND k.issued_at < v_to),
                'certificates_total', (SELECT count(*) FROM learn_certificates k WHERE k.course_slug = c.slug AND k.status = 'valid')
            ) x
            FROM (SELECT course_slug AS slug FROM learn_enrollments UNION SELECT course_slug FROM learn_progress UNION SELECT slug FROM programmes
                  UNION SELECT course_slug FROM leads WHERE course_slug IS NOT NULL) c) s), '[]'::jsonb),

        -- Which modules are being studied most, across every course
        'modules', coalesce((SELECT jsonb_agg(x) FROM (
            SELECT jsonb_build_object('course', course_slug, 'module', module_id, 'learners', count(DISTINCT user_id),
                   'lessons_completed', count(*) FILTER (WHERE status = 'completed' AND completed_at >= v_from AND completed_at < v_to),
                   'minutes', coalesce(round(sum(seconds_watched) / 60.0), 0)) x
            FROM learn_progress WHERE updated_at >= v_from AND updated_at < v_to
            GROUP BY course_slug, module_id ORDER BY count(DISTINCT user_id) DESC, count(*) DESC LIMIT 40) s), '[]'::jsonb),
        'lessons', coalesce((SELECT jsonb_agg(x) FROM (
            SELECT jsonb_build_object('course', course_slug, 'item', item_id, 'learners', count(DISTINCT user_id),
                   'completed', count(*) FILTER (WHERE status = 'completed')) x
            FROM learn_progress WHERE updated_at >= v_from AND updated_at < v_to
            GROUP BY course_slug, item_id ORDER BY count(DISTINCT user_id) DESC LIMIT 10) s), '[]'::jsonb),

        'daily', coalesce((SELECT jsonb_agg(x ORDER BY x->>'day') FROM (
            SELECT jsonb_build_object('day', d.day,
                'visitors', (SELECT count(DISTINCT visitor_id) FROM site_events e WHERE e.event_type = 'page_view' AND coalesce(e.path, '') NOT LIKE '/admin%' AND (e.created_at AT TIME ZONE 'Africa/Kampala')::date = d.day),
                'registrations', (SELECT count(*) FROM leads l WHERE (l.created_at AT TIME ZONE 'Africa/Kampala')::date = d.day),
                'active_learners', (SELECT count(DISTINCT user_id) FROM learn_progress p WHERE (p.updated_at AT TIME ZONE 'Africa/Kampala')::date = d.day),
                'lessons_completed', (SELECT count(*) FROM learn_progress p WHERE p.status = 'completed' AND (p.completed_at AT TIME ZONE 'Africa/Kampala')::date = d.day)) x
            FROM generate_series(p_from, p_to, interval '1 day') AS g(day_ts), LATERAL (SELECT g.day_ts::date AS day) d) s), '[]'::jsonb)
    );
    RETURN r;
END $$;
GRANT EXECUTE ON FUNCTION public.admin_report_period(DATE, DATE) TO authenticated;
REVOKE ALL ON FUNCTION public._report_totals(TIMESTAMPTZ, TIMESTAMPTZ) FROM PUBLIC, anon, authenticated;
NOTIFY pgrst, 'reload schema';
