-- =============================================================================
-- The raw people behind the Growth report, for the Excel and PDF downloads (CEO, COO, Marketing).
-- One row per person and course who had any stage happen in the period (registered, opened an account, started
-- studying, completed or graduated), with their contact details, how they came, WHO registered them, and the date of
-- every stage. Same people, same channels and same stage rules as admin_growth_report, so the totals always agree.
-- Read-only and admin-only. Times are returned as they are (the app shows them in Kampala time).
-- =============================================================================
CREATE OR REPLACE FUNCTION public.admin_growth_people(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_from TIMESTAMPTZ; v_to TIMESTAMPTZ; r JSONB;
BEGIN
    IF NOT public.is_admin() THEN RAISE EXCEPTION 'not authorized'; END IF;
    IF p_to < p_from THEN RAISE EXCEPTION 'bad range'; END IF;
    IF p_to - p_from > 92 THEN p_from := p_to - 92; END IF;
    v_from := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    v_to := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';

    WITH ev AS MATERIALIZED (SELECT * FROM public._funnel_events()),
    touched AS (
        SELECT DISTINCT pk, course FROM ev WHERE course IS NOT NULL AND ts >= v_from AND ts < v_to
        UNION
        -- someone who only opened an account in this period (no course stage in it)
        SELECT a.pk, NULL::text FROM ev a
        WHERE a.stage = 'account' AND a.ts >= v_from AND a.ts < v_to
          AND NOT EXISTS (SELECT 1 FROM ev b WHERE b.pk = a.pk AND b.course IS NOT NULL AND b.ts >= v_from AND b.ts < v_to)
    ),
    pv AS (
        SELECT pk, course,
               min(ts) FILTER (WHERE stage = 'registered') AS registered_at,
               min(ts) FILTER (WHERE stage = 'started')    AS started_at,
               min(ts) FILTER (WHERE stage = 'completed')  AS completed_at,
               min(ts) FILTER (WHERE stage = 'graduated')  AS graduated_at
        FROM ev WHERE course IS NOT NULL GROUP BY pk, course
    ),
    ac AS (SELECT pk, min(ts) AS account_at FROM ev WHERE stage = 'account' GROUP BY pk),
    who AS (SELECT DISTINCT ON (pk) pk, channel, agent FROM ev ORDER BY pk, (channel = 'agent') DESC, (channel = 'link') DESC),
    prof AS (SELECT 'p:' || id::text AS pk, id, lower(nullif(trim(email), '')) AS em, full_name, email, phone, location, signup_source, referral_source FROM profiles),
    sreg AS (
        SELECT sr.created_at, sr.full_name, sr.email, sr.phone, sr.location, sr.campaign, sr.notes,
               coalesce('p:' || coalesce(sr.profile_id, p.id)::text, 'e:' || lower(nullif(trim(sr.email), '')), 'n:' || sr.phone) AS pk
        FROM staff_registrations sr LEFT JOIN prof p ON p.em = lower(sr.email)
    ),
    sreg1 AS (SELECT DISTINCT ON (pk) * FROM sreg ORDER BY pk, created_at),
    ld AS (
        SELECT l.created_at, l.full_name, l.email, l.phone, l.location, l.source,
               coalesce('p:' || p.id::text, 'e:' || lower(l.email)) AS pk
        FROM leads l LEFT JOIN prof p ON p.em = lower(l.email)
    ),
    ld1 AS (SELECT DISTINCT ON (pk) * FROM ld ORDER BY pk, created_at),
    rows_ AS (
        SELECT t.pk, t.course, w.channel, sm.display_name AS agent_name, sm.staff_code AS agent_code,
               coalesce(nullif(trim(p.full_name), ''), nullif(trim(s.full_name), ''), nullif(trim(l.full_name), '')) AS name,
               coalesce(nullif(trim(p.email), ''), nullif(trim(s.email), ''), nullif(trim(l.email), '')) AS email,
               coalesce(nullif(trim(p.phone), ''), nullif(trim(s.phone), ''), nullif(trim(l.phone), '')) AS phone,
               coalesce(nullif(trim(p.location), ''), nullif(trim(s.location), ''), nullif(trim(l.location), '')) AS location,
               s.campaign, s.notes, l.source AS lead_source, p.signup_source, p.referral_source,
               (s.pk IS NOT NULL) AS has_sreg, (l.pk IS NOT NULL) AS has_lead,
               v.registered_at, ac.account_at, v.started_at, v.completed_at, v.graduated_at
        FROM touched t
        LEFT JOIN who w ON w.pk = t.pk
        LEFT JOIN staff_members sm ON sm.id = w.agent
        LEFT JOIN prof p ON p.pk = t.pk
        LEFT JOIN sreg1 s ON s.pk = t.pk
        LEFT JOIN ld1 l ON l.pk = t.pk
        LEFT JOIN pv v ON v.pk = t.pk AND v.course IS NOT DISTINCT FROM t.course
        LEFT JOIN ac ON ac.pk = t.pk
    )
    SELECT coalesce(jsonb_agg(jsonb_build_object(
        'name', x.name, 'email', x.email, 'phone', x.phone, 'location', x.location,
        'course', x.course,
        'course_title', CASE WHEN x.course IS NULL THEN NULL ELSE coalesce((SELECT short_title FROM programmes WHERE slug = x.course), (SELECT course_title FROM learn_course_requirements WHERE course_slug = x.course),
                                  (SELECT course_title FROM learn_certificates WHERE course_slug = x.course LIMIT 1), initcap(replace(x.course, '-', ' '))) END,
        'channel', coalesce(x.channel, 'own'),
        'registered_by', x.agent_name, 'agent_code', x.agent_code,
        'how', CASE WHEN x.channel = 'agent' THEN 'Registered by an agent'
                    WHEN x.channel = 'link' THEN 'Signed up through an agent''s link'
                    WHEN x.has_lead THEN 'Online registration form'
                    ELSE 'Opened an account directly' END,
        'campaign', x.campaign, 'notes', x.notes, 'source', coalesce(x.lead_source, x.signup_source, x.referral_source),
        'registered_at', x.registered_at, 'account_at', x.account_at, 'started_at', x.started_at, 'completed_at', x.completed_at, 'graduated_at', x.graduated_at,
        'status', CASE WHEN x.graduated_at IS NOT NULL THEN 'Graduated' WHEN x.completed_at IS NOT NULL THEN 'Completed' WHEN x.started_at IS NOT NULL THEN 'Studying'
                       WHEN x.account_at IS NOT NULL THEN 'Has an account' ELSE 'Registered, no account yet' END
    ) ORDER BY coalesce(x.registered_at, x.account_at, x.started_at) DESC NULLS LAST), '[]'::jsonb)
    INTO r FROM rows_ x;
    RETURN r;
END $$;

GRANT EXECUTE ON FUNCTION public.admin_growth_people(DATE, DATE) TO authenticated;
NOTIFY pgrst, 'reload schema';
