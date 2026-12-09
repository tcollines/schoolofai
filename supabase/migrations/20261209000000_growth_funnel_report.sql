-- =============================================================================
-- Growth report for the COO, CEO and Marketing desk (Daily / Weekly / Monthly).
-- One answer to: who registered, how did they come (on their own, through an agent's link, or registered by an
-- agent), who opened an account, who started studying, who finished the lessons and who graduated, for every course.
--
-- A "person" is one account (profile) where there is one, otherwise the email or phone they gave. Each person has ONE
-- channel for ever:
--   agent  = an agent registered them (staff_registrations)
--   link   = they signed up through an agent's link (leads.staff_id or profiles.referred_by / registered_by)
--   own    = they came on their own
-- Stages (a person is counted in the period their stage happened, once per course):
--   registered = left their details online (leads) or were registered by an agent
--   account    = opened an account (counted once, not per course)
--   started    = opened their first lesson of the course
--   completed  = finished every lesson and quiz of the course (final assessment excluded)
--   graduated  = certificate issued
-- Read-only and admin-only. Days are Kampala days. Nothing is specific to a course: new courses appear by themselves.
-- =============================================================================

CREATE OR REPLACE FUNCTION public._funnel_events()
RETURNS TABLE (stage TEXT, pk TEXT, course TEXT, channel TEXT, agent UUID, ts TIMESTAMPTZ)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    WITH prof AS (
        SELECT id, 'p:' || id::text AS pk, lower(nullif(trim(email), '')) AS em, created_at,
               coalesce(registered_by_staff_id, referred_by_staff_id) AS agent
        FROM profiles
    ),
    sreg AS (
        SELECT sr.created_at, sr.registered_by_staff_id AS agent,
               coalesce('p:' || coalesce(sr.profile_id, p.id)::text, 'e:' || lower(nullif(trim(sr.email), '')), 'n:' || sr.phone) AS pk,
               CASE WHEN nullif(sr.course_slug, '') IS NOT NULL THEN sr.course_slug
                    WHEN sr.course_title ILIKE '%fundamental%' THEN 'ai-fundamentals'
                    ELSE trim(both '-' from lower(regexp_replace(sr.course_title, '[^a-zA-Z0-9]+', '-', 'g'))) END AS course
        FROM staff_registrations sr LEFT JOIN prof p ON p.em = lower(sr.email)
    ),
    ld AS (
        SELECT l.created_at, l.staff_id AS agent,
               coalesce('p:' || p.id::text, 'e:' || lower(l.email)) AS pk,
               CASE WHEN nullif(l.course_slug, '') IS NOT NULL THEN l.course_slug
                    WHEN l.course_title ILIKE '%fundamental%' THEN 'ai-fundamentals'
                    ELSE trim(both '-' from lower(regexp_replace(l.course_title, '[^a-zA-Z0-9]+', '-', 'g'))) END AS course
        FROM leads l LEFT JOIN prof p ON p.em = lower(l.email)
    ),
    allpk AS (SELECT pk FROM sreg UNION SELECT pk FROM ld UNION SELECT pk FROM prof),
    sreg_a AS (SELECT pk, (array_agg(agent ORDER BY created_at))[1] AS agent FROM sreg GROUP BY pk),
    ld_a AS (SELECT pk, (array_agg(agent ORDER BY created_at) FILTER (WHERE agent IS NOT NULL))[1] AS agent FROM ld GROUP BY pk),
    who AS (
        SELECT a.pk,
               CASE WHEN s.pk IS NOT NULL THEN 'agent'
                    WHEN l.agent IS NOT NULL OR p.agent IS NOT NULL THEN 'link'
                    ELSE 'own' END AS channel,
               coalesce(s.agent, l.agent, p.agent) AS agent
        FROM allpk a
        LEFT JOIN sreg_a s ON s.pk = a.pk
        LEFT JOIN ld_a l ON l.pk = a.pk
        LEFT JOIN prof p ON p.pk = a.pk
    ),
    started AS (
        SELECT 'p:' || u::text AS pk, course_slug AS course, min(t) AS ts
        FROM (SELECT user_id AS u, course_slug, created_at AS t FROM learn_events WHERE event_type = 'lesson_started' AND user_id IS NOT NULL
              UNION ALL SELECT user_id, course_slug, updated_at FROM learn_progress) x
        GROUP BY u, course_slug
    ),
    done AS (
        SELECT 'p:' || p.user_id::text AS pk, p.course_slug AS course, max(p.completed_at) AS ts
        FROM learn_progress p JOIN learn_course_requirements r ON r.course_slug = p.course_slug
        WHERE p.status = 'completed' AND p.completed_at IS NOT NULL AND p.item_id = ANY (r.required_item_ids) AND p.item_id <> 'final'
        GROUP BY p.user_id, p.course_slug, r.required_item_ids
        HAVING count(DISTINCT p.item_id) >= (SELECT count(*) FROM unnest(r.required_item_ids) i WHERE i <> 'final')
    ),
    grad AS (
        SELECT 'p:' || user_id::text AS pk, course_slug AS course, min(issued_at) AS ts
        FROM learn_certificates WHERE status = 'valid' GROUP BY user_id, course_slug
    ),
    ev AS (
        SELECT 'registered'::text AS stage, e.pk, e.course, min(e.created_at) AS ts
        FROM (SELECT pk, course, created_at FROM sreg UNION ALL SELECT pk, course, created_at FROM ld) e GROUP BY e.pk, e.course
        UNION ALL SELECT 'account', pk, NULL, created_at FROM prof
        UNION ALL SELECT 'started', pk, course, ts FROM started
        UNION ALL SELECT 'completed', pk, course, ts FROM done
        UNION ALL SELECT 'graduated', pk, course, ts FROM grad
    )
    SELECT ev.stage, ev.pk, ev.course, coalesce(w.channel, 'own'), w.agent, ev.ts
    FROM ev LEFT JOIN who w ON w.pk = ev.pk
    WHERE ev.ts IS NOT NULL;
$$;

CREATE OR REPLACE FUNCTION public._funnel_totals(p_from TIMESTAMPTZ, p_to TIMESTAMPTZ) RETURNS JSONB
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(jsonb_object_agg(s.stage, s.j), '{}'::jsonb) FROM (
        SELECT stage, jsonb_build_object(
            'own',   count(DISTINCT pk) FILTER (WHERE channel = 'own'),
            'link',  count(DISTINCT pk) FILTER (WHERE channel = 'link'),
            'agent', count(DISTINCT pk) FILTER (WHERE channel = 'agent'),
            'total', count(DISTINCT pk)) AS j
        FROM public._funnel_events() WHERE ts >= p_from AND ts < p_to GROUP BY stage) s;
$$;

CREATE OR REPLACE FUNCTION public.admin_growth_report(p_from DATE, p_to DATE) RETURNS JSONB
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
        'totals', public._funnel_totals(v_from, v_to),
        'previous', public._funnel_totals(v_pfrom, v_pto),
        'all_time', public._funnel_totals('-infinity'::timestamptz, 'infinity'::timestamptz),

        -- one row per course: the same stages, split by how people came
        'by_course', coalesce((SELECT jsonb_agg(x ORDER BY (x->'registered'->>'total')::int DESC, (x->'started'->>'total')::int DESC) FROM (
            SELECT jsonb_build_object(
                'slug', e.course,
                'title', coalesce((SELECT short_title FROM programmes WHERE slug = e.course), (SELECT course_title FROM learn_course_requirements WHERE course_slug = e.course),
                                  (SELECT course_title FROM learn_certificates WHERE course_slug = e.course LIMIT 1), initcap(replace(e.course, '-', ' '))),
                'registered', jsonb_build_object('own', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered' AND e.channel = 'own'), 'link', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered' AND e.channel = 'link'),
                                                  'agent', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered' AND e.channel = 'agent'), 'total', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered')),
                'started', jsonb_build_object('own', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'started' AND e.channel = 'own'), 'link', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'started' AND e.channel = 'link'),
                                               'agent', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'started' AND e.channel = 'agent'), 'total', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'started')),
                'completed', jsonb_build_object('own', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'completed' AND e.channel = 'own'), 'link', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'completed' AND e.channel = 'link'),
                                                 'agent', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'completed' AND e.channel = 'agent'), 'total', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'completed')),
                'graduated', jsonb_build_object('own', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'graduated' AND e.channel = 'own'), 'link', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'graduated' AND e.channel = 'link'),
                                                 'agent', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'graduated' AND e.channel = 'agent'), 'total', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'graduated'))
            ) x
            FROM public._funnel_events() e
            WHERE e.course IS NOT NULL AND e.ts >= v_from AND e.ts < v_to
            GROUP BY e.course) s), '[]'::jsonb),

        -- the agents behind the people who registered or moved on in this period
        'agents', coalesce((SELECT jsonb_agg(x ORDER BY (x->>'registered')::int DESC, (x->>'started')::int DESC) FROM (
            SELECT jsonb_build_object(
                'staff_id', e.agent, 'name', coalesce(sm.display_name, 'Unknown agent'),
                'registered_by_agent', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered' AND e.channel = 'agent'),
                'registered_by_link',  count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered' AND e.channel = 'link'),
                'registered', count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered'),
                'account',    count(DISTINCT e.pk) FILTER (WHERE e.stage = 'account'),
                'started',    count(DISTINCT e.pk) FILTER (WHERE e.stage = 'started'),
                'completed',  count(DISTINCT e.pk) FILTER (WHERE e.stage = 'completed'),
                'graduated',  count(DISTINCT e.pk) FILTER (WHERE e.stage = 'graduated')) x
            FROM public._funnel_events() e JOIN staff_members sm ON sm.id = e.agent
            WHERE e.agent IS NOT NULL AND e.channel IN ('agent', 'link') AND e.ts >= v_from AND e.ts < v_to
            GROUP BY e.agent, sm.display_name ORDER BY count(DISTINCT e.pk) FILTER (WHERE e.stage = 'registered') DESC LIMIT 25) s), '[]'::jsonb),

        'daily', coalesce((SELECT jsonb_agg(jsonb_build_object('day', d.day, 'registered', coalesce(c.registered, 0), 'account', coalesce(c.account, 0), 'started', coalesce(c.started, 0),
                                                                'completed', coalesce(c.completed, 0), 'graduated', coalesce(c.graduated, 0)) ORDER BY d.day)
            FROM (SELECT g.day_ts::date AS day FROM generate_series(p_from, p_to, interval '1 day') AS g(day_ts)) d
            LEFT JOIN (
                SELECT (ts AT TIME ZONE 'Africa/Kampala')::date AS day,
                       count(DISTINCT pk) FILTER (WHERE stage = 'registered') AS registered, count(DISTINCT pk) FILTER (WHERE stage = 'account') AS account,
                       count(DISTINCT pk) FILTER (WHERE stage = 'started') AS started, count(DISTINCT pk) FILTER (WHERE stage = 'completed') AS completed,
                       count(DISTINCT pk) FILTER (WHERE stage = 'graduated') AS graduated
                FROM public._funnel_events() WHERE ts >= v_from AND ts < v_to GROUP BY 1) c ON c.day = d.day), '[]'::jsonb)
    );
    RETURN r;
END $$;

GRANT EXECUTE ON FUNCTION public.admin_growth_report(DATE, DATE) TO authenticated;
REVOKE ALL ON FUNCTION public._funnel_events() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._funnel_totals(TIMESTAMPTZ, TIMESTAMPTZ) FROM PUBLIC, anon, authenticated;
NOTIFY pgrst, 'reload schema';
