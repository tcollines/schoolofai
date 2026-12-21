-- =============================================================================
-- Reporting page for the CEO, COO and Marketing desks: the weekly numbers report, for any period.
-- The report the COO used to put together by hand every Monday ("Registrations on portal ... Physical stats"),
-- for a day, a week (Monday to Sunday), a month or any period (Kampala days), with the period before beside every line.
--
-- Where each line comes from (the same counting used for the 14-20 Dec 2026 report, checked against the COO's own
-- figures for 7-13 Dec):
--   Every person counts ONCE (same phone, else same email = same person; _wr_people), with one source, in order:
--     1 scanned paper form (staff_registrations, campaign 'paper-form')   2 entered by an agent (other staff_registrations)
--     3 agent link (lead with an agent, or account tagged to an agent; with or without an account)
--     4 personal (everyone else new this week: website form with no agent, or an account opened with no lead/agent)
--   By agents = 1 + 2; Registrations on portal = 1 + 2 + 3; Total new people = 1 + 2 + 3 + 4
--   Accounts, enrolments, studying, lectures, minutes, quizzes, certificates, views = _report_totals
--   Course breakdown     = website sign-ups (leads) by the course chosen at sign-up
--   Unique visitors, came back, Welile Technologies = the same visit model as the Analytics page
--   Outreach             = _op_check (agents' outreach list) and outreach_scan_log
--   Physical stats (HQ)  = weekly_hq_stats, typed in per week on the desk (nothing else records them); a longer
--                          period adds up the weeks that lie wholly inside it
-- Read-only except weekly_hq_stats. Reading: admin or the CEO / COO / Marketing desk. HQ entry: those three desks.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.weekly_hq_stats (
    week_start              DATE PRIMARY KEY CHECK (extract(isodow FROM week_start) = 1),
    vibe_coding_lessons     INT CHECK (vibe_coding_lessons >= 0),
    ai_fundamentals_lessons INT CHECK (ai_fundamentals_lessons >= 0),
    google_call_lessons     INT CHECK (google_call_lessons >= 0),
    google_call_attendees   INT CHECK (google_call_attendees >= 0),
    other_lessons           INT CHECK (other_lessons >= 0),
    other_lessons_note      TEXT,
    hq_attendees            INT CHECK (hq_attendees >= 0),
    hq_certificates         INT CHECK (hq_certificates >= 0),
    note                    TEXT,
    updated_by              UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.weekly_hq_stats ENABLE ROW LEVEL SECURITY;
-- No policies: read and written only through the functions below.
REVOKE ALL ON public.weekly_hq_stats FROM anon, authenticated;

-- The HQ numbers the COO gave for the first two weeks.
INSERT INTO public.weekly_hq_stats (week_start, vibe_coding_lessons, ai_fundamentals_lessons, google_call_lessons, google_call_attendees, hq_certificates, note)
VALUES ('2026-12-07', 3, 12, 2, NULL, 3, 'From the COO''s weekly report'),
       ('2026-12-14', 3, 12, 2, 36, 4, 'From the COO''s weekly report')
ON CONFLICT (week_start) DO NOTHING;

-- Everyone who registered in the week, each person once (same phone, else same email = same person).
-- One source per person: scanned form > entered by an agent > agent link > personal.
CREATE OR REPLACE FUNCTION public._wr_people(p_from TIMESTAMPTZ, p_to TIMESTAMPTZ)
RETURNS TABLE (grp INT, src TEXT, has_account BOOLEAN, ids TEXT[])
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    WITH RECURSIVE
    rec AS (
        SELECT row_number() OVER ()::int AS id, x.* FROM (
            SELECT 's:' || s.id::text AS rid, CASE WHEN s.campaign = 'paper-form' THEN 'scanned' ELSE 'entered' END AS kind,
                   public._op_key(s.phone) AS k, lower(nullif(trim(s.email), '')) AS em, s.profile_id AS prof
            FROM staff_registrations s WHERE s.created_at >= p_from AND s.created_at < p_to
            UNION ALL
            SELECT 'l:' || l.id::text, CASE WHEN l.staff_id IS NOT NULL OR l.source = 'agent_link' THEN 'link_lead' ELSE 'personal_lead' END,
                   public._op_key(l.phone), lower(nullif(trim(l.email), '')), NULL::uuid
            FROM leads l WHERE l.created_at >= p_from AND l.created_at < p_to
            UNION ALL
            SELECT 'p:' || p.id::text,
                   CASE WHEN coalesce(p.registered_by_staff_id, p.referred_by_staff_id) IS NULL THEN 'own_acct'
                        WHEN EXISTS (SELECT 1 FROM staff_registrations r2 WHERE r2.profile_id = p.id
                                     OR (r2.email IS NOT NULL AND p.email IS NOT NULL AND lower(r2.email) = lower(p.email))) THEN 'agent_acct'
                        ELSE 'link_acct' END,
                   public._op_key(p.phone), lower(nullif(trim(p.email), '')), p.id
            FROM profiles p WHERE p.created_at >= p_from AND p.created_at < p_to AND upper(coalesce(p.role, '')) <> 'FIELD_AGENT'
        ) x
    ),
    keys AS (
        SELECT id, 'k:' || k AS key FROM rec WHERE k IS NOT NULL
        UNION SELECT id, 'e:' || em FROM rec WHERE em IS NOT NULL
    ),
    edge AS (SELECT DISTINCT a.id AS a, b.id AS b FROM keys a JOIN keys b ON a.key = b.key AND a.id <> b.id),
    reach (a, b) AS (
        SELECT id, id FROM rec
        UNION
        SELECT r.a, e.b FROM reach r JOIN edge e ON e.a = r.b
    ),
    g AS (SELECT a AS id, min(b) AS grp FROM reach GROUP BY a),
    pk AS (SELECT public._op_key(phone) AS k, lower(nullif(trim(email), '')) AS em FROM profiles),
    rec2 AS (
        SELECT g.grp, r.*,
               (r.prof IS NOT NULL
                OR (r.k IS NOT NULL AND EXISTS (SELECT 1 FROM pk WHERE pk.k = r.k))
                OR (r.em IS NOT NULL AND EXISTS (SELECT 1 FROM pk WHERE pk.em = r.em))) AS acct
        FROM rec r JOIN g ON g.id = r.id
    )
    SELECT grp,
           CASE WHEN bool_or(kind = 'scanned') THEN 'paper'
                WHEN bool_or(kind = 'entered') THEN 'agent'
                WHEN bool_or(kind IN ('link_lead', 'link_acct')) THEN 'link'
                WHEN bool_or(kind IN ('personal_lead', 'own_acct')) THEN 'own'
                ELSE 'agent' END,
           bool_or(acct),
           array_agg(rid ORDER BY rid)
    FROM rec2 GROUP BY grp;
$$;

-- Website: unique visitors, people who came back 2+ times, clicks to Welile Technologies.
-- Same visit model as admin_site_analytics (site events, logins, course activity, sign-ups, agent-link clicks).
CREATE OR REPLACE FUNCTION public._wr_site(p_from TIMESTAMPTZ, p_to TIMESTAMPTZ) RETURNS JSONB
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    WITH se AS (SELECT * FROM site_events WHERE created_at >= p_from AND created_at < p_to),
    sess AS (SELECT id, user_id, created_at FROM auth.sessions WHERE created_at >= p_from AND created_at < p_to),
    le AS (SELECT user_id, created_at FROM learn_events WHERE created_at >= p_from AND created_at < p_to),
    enr AS (SELECT user_id FROM learn_enrollments WHERE enrolled_at >= p_from AND enrolled_at < p_to),
    ld AS (SELECT id, email, created_at FROM leads WHERE created_at >= p_from AND created_at < p_to),
    rc AS (SELECT id FROM referral_clicks WHERE created_at >= p_from AND created_at < p_to),
    visits AS (
        SELECT coalesce('u:' || user_id::text, 'v:' || visitor_id) AS pk, 'se:' || coalesce(nullif(session_id, ''), id::text) AS vk FROM se GROUP BY 1, 2
        UNION ALL SELECT 'u:' || user_id::text, 'as:' || id::text FROM sess
        UNION ALL SELECT 'u:' || user_id::text, 'le:' || user_id::text || ':' || floor(extract(epoch FROM created_at) / 1800)::bigint::text FROM le GROUP BY 1, 2
        UNION ALL SELECT 'l:' || lower(email), 'ld:' || id::text FROM ld
        UNION ALL SELECT 'rc:' || id::text, 'rc:' || id::text FROM rc
    ),
    per AS (SELECT pk, count(*) AS n FROM visits GROUP BY pk),
    people AS (
        SELECT coalesce('u:' || user_id::text, 'v:' || visitor_id) AS pk FROM se
        UNION SELECT 'u:' || user_id::text FROM sess
        UNION SELECT 'u:' || user_id::text FROM le
        UNION SELECT 'u:' || user_id::text FROM enr
        UNION SELECT 'l:' || lower(email) FROM ld
        UNION SELECT 'rc:' || id::text FROM rc
    )
    SELECT jsonb_build_object(
        'unique_visitors', (SELECT count(*) FROM people),
        'came_back', (SELECT count(*) FROM per WHERE n >= 2),
        'welile_tech', (SELECT count(*) FROM se WHERE category = 'welile_tech' OR lower(coalesce(target_url, '')) LIKE '%welile.com%')
    );
$$;

-- Every number of one period (p_from .. p_to are Kampala days).
CREATE OR REPLACE FUNCTION public._wr_period(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    f TIMESTAMPTZ := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    t TIMESTAMPTZ := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
    tot JSONB; site JSONB; op JSONB; hq JSONB;
    pc RECORD;
BEGIN
    tot := public._report_totals(f, t);
    site := public._wr_site(f, t);
    op := public._op_check(p_from, p_to, NULL, false);
    SELECT count(*) FILTER (WHERE src = 'paper') AS paper, count(*) FILTER (WHERE src = 'agent') AS agent,
           count(*) FILTER (WHERE src = 'link') AS link, count(*) FILTER (WHERE src = 'link' AND has_account) AS link_acct,
           count(*) FILTER (WHERE src = 'own') AS own, count(*) AS total
    INTO pc FROM public._wr_people(f, t);
    SELECT CASE WHEN count(*) = 0 THEN NULL ELSE jsonb_build_object(
               'weeks', count(*), 'week_start', CASE WHEN count(*) = 1 THEN min(week_start) END,
               'vibe_coding_lessons', sum(vibe_coding_lessons), 'ai_fundamentals_lessons', sum(ai_fundamentals_lessons),
               'google_call_lessons', sum(google_call_lessons), 'google_call_attendees', sum(google_call_attendees),
               'other_lessons', sum(other_lessons), 'other_lessons_note', string_agg(other_lessons_note, '; ' ORDER BY week_start),
               'hq_attendees', sum(hq_attendees), 'hq_certificates', sum(hq_certificates),
               'note', string_agg(note, '; ' ORDER BY week_start), 'updated_at', max(updated_at)) END
    INTO hq FROM weekly_hq_stats WHERE week_start >= p_from AND week_start + 6 <= p_to;

    RETURN jsonb_build_object(
        'from', p_from, 'to', p_to,
        'portal', pc.paper + pc.agent + pc.link,
        'agents', pc.paper + pc.agent,
        'agents_paper', pc.paper,
        'agents_direct', pc.agent,
        'agent_links', pc.link,
        'agent_links_account', pc.link_acct,
        'agent_links_no_account', pc.link - pc.link_acct,
        'personal', pc.own,
        'new_people', pc.total,
        'accounts', tot->'accounts',
        'enrolments', tot->'enrolments',
        'courses', coalesce((SELECT jsonb_object_agg(c, n) FROM (
            SELECT CASE WHEN course_title ILIKE '%fundamental%' OR course_slug = 'ai-fundamentals' THEN 'ai_fundamentals'
                        WHEN course_title ILIKE '%beyond%' OR course_slug = 'beyond-class' THEN 'beyond_class'
                        WHEN course_title ILIKE '%gemini%' OR course_slug ILIKE '%gemini%' THEN 'gemini'
                        WHEN course_title ILIKE '%advanced%vibe%' THEN 'advanced_vibe'
                        WHEN course_title ILIKE '%vibe%' THEN 'vibe'
                        WHEN course_title IS NULL OR course_title ILIKE 'general%' THEN 'general'
                        ELSE 'other' END AS c, count(*) AS n
            FROM leads WHERE created_at >= f AND created_at < t GROUP BY 1) x), '{}'::jsonb),
        'students_studying', tot->'active_learners',
        'lectures_completed', tot->'lessons_completed',
        'minutes_watched', tot->'minutes_watched',
        'quizzes', tot->'quizzes',
        'certificates', tot->'certificates',
        'views', tot->'visits',
        'unique_visitors', site->'unique_visitors',
        'came_back', site->'came_back',
        'welile_tech', site->'welile_tech',
        'outreach_people', op->'people',
        'outreach_new', op->'new',
        'scans', (SELECT count(*) FROM outreach_scan_log WHERE created_at >= f AND created_at < t),
        'scan_photos', (SELECT coalesce(sum(images), 0) FROM outreach_scan_log WHERE created_at >= f AND created_at < t),
        'hq', hq,
        'hq_attendance_recorded', (SELECT count(*) FROM physical_lesson_attendance WHERE attended_on BETWEEN p_from AND p_to)
    );
END $$;

CREATE OR REPLACE FUNCTION public._wr_can_read() RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT public.is_admin() OR coalesce(public.my_workspace() IN ('ceo', 'coo', 'marketing'), false);
$$;

CREATE OR REPLACE FUNCTION public._wr_check(p_from DATE, p_to DATE) RETURNS VOID
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public._wr_can_read() THEN RAISE EXCEPTION 'not authorized'; END IF;
    IF p_from IS NULL OR p_to IS NULL OR p_to < p_from THEN RAISE EXCEPTION 'Pick a start day on or before the end day'; END IF;
    IF p_to - p_from > 400 THEN RAISE EXCEPTION 'Pick a period of at most 400 days'; END IF;
    IF p_from > (now() AT TIME ZONE 'Africa/Kampala')::date THEN RAISE EXCEPTION 'That period has not started yet'; END IF;
END $$;

-- The report for p_from .. p_to (Kampala days), with the period before: the month before for a calendar month,
-- otherwise the same number of days just before.
CREATE OR REPLACE FUNCTION public.report_numbers(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    today DATE := (now() AT TIME ZONE 'Africa/Kampala')::date;
    is_month BOOLEAN := extract(day FROM p_from) = 1 AND p_to = (date_trunc('month', p_from) + interval '1 month - 1 day')::date;
    pf DATE; pt DATE;
BEGIN
    PERFORM public._wr_check(p_from, p_to);
    IF is_month THEN pf := (p_from - interval '1 month')::date; pt := p_from - 1;
    ELSE pf := p_from - (p_to - p_from + 1); pt := p_from - 1; END IF;
    RETURN jsonb_build_object(
        'from', p_from, 'to', p_to,
        'complete', p_to < today,
        'this', public._wr_period(p_from, p_to),
        'last', public._wr_period(pf, pt),
        'can_edit_hq', coalesce(public.my_workspace() IN ('ceo', 'coo', 'marketing'), false),
        'read_at', now()
    );
END $$;

-- Everyone registered in the period, one row per person with how they came in, plus accounts and enrolments (for the Excel).
CREATE OR REPLACE FUNCTION public.report_numbers_rows(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    f TIMESTAMPTZ := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    t TIMESTAMPTZ := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
BEGIN
    PERFORM public._wr_check(p_from, p_to);
    RETURN (
        WITH pk AS (SELECT p.id, lower(nullif(trim(p.email), '')) AS em, public._op_key(p.phone) AS k FROM profiles p),
        reg AS (
            SELECT 's:' || s.id::text AS rid, 1 AS rank, s.created_at, s.full_name AS name, s.phone, s.email, s.location,
                   coalesce(s.course_title, s.course_slug) AS course, sm.display_name AS agent, s.consent_contact::text AS consent, s.profile_id
            FROM staff_registrations s LEFT JOIN staff_members sm ON sm.id = s.registered_by_staff_id
            WHERE s.created_at >= f AND s.created_at < t
            UNION ALL
            SELECT 'l:' || l.id::text, 2, l.created_at, l.full_name, l.phone, l.email, l.location, coalesce(l.course_title, l.course_slug),
                   sm.display_name, l.consent::text, NULL::uuid
            FROM leads l LEFT JOIN staff_members sm ON sm.id = l.staff_id
            WHERE l.created_at >= f AND l.created_at < t
            UNION ALL
            SELECT 'p:' || p.id::text, 3, p.created_at, p.full_name, p.phone, p.email, p.location, NULL, sm.display_name, NULL, p.id
            FROM profiles p LEFT JOIN staff_members sm ON sm.id = coalesce(p.registered_by_staff_id, p.referred_by_staff_id)
            WHERE p.created_at >= f AND p.created_at < t
        ),
        reg2 AS (
            SELECT DISTINCT ON (w.grp) r.*, w.src, w.has_account, public._op_key(r.phone) AS k,
                   coalesce(r.profile_id,
                            (SELECT id FROM pk WHERE pk.em = lower(nullif(trim(r.email), '')) LIMIT 1),
                            (SELECT id FROM pk WHERE pk.k = public._op_key(r.phone) AND public._op_key(r.phone) IS NOT NULL LIMIT 1)) AS prof
            FROM public._wr_people(f, t) w JOIN reg r ON r.rid = ANY (w.ids)
            ORDER BY w.grp, r.rank, r.created_at
        )
        SELECT jsonb_build_object(
            'people', coalesce((SELECT jsonb_agg(jsonb_build_object(
                'at', created_at, 'name', name, 'phone', phone, 'email', email, 'location', location, 'course', course,
                'src', src, 'agent', agent, 'consent', consent, 'k', k, 'account', has_account OR prof IS NOT NULL,
                'enrolled', (SELECT string_agg(DISTINCT e.course_slug, ', ') FROM learn_enrollments e WHERE e.user_id = reg2.prof),
                'cert_date', (SELECT min((c.issued_at AT TIME ZONE 'Africa/Kampala')::date) FROM learn_certificates c WHERE c.user_id = reg2.prof AND c.status = 'valid'),
                'op', (SELECT jsonb_build_object('learner_id', o.learner_id, 'sex', o.sex, 'age_band', o.age_band, 'district', o.district,
                              'sub_county', o.sub_county, 'village', o.village, 'occupation', o.occupation, 'smartphone', o.smartphone,
                              'channel', o.channel, 'first_reached_on', o.first_reached_on, 'consent', o.consent, 'certificate_no', o.certificate_no)
                       FROM outreach_people o WHERE o.phone_key = reg2.k AND reg2.k IS NOT NULL ORDER BY o.first_reached_on LIMIT 1)
            ) ORDER BY created_at) FROM reg2), '[]'::jsonb),
            'accounts', coalesce((SELECT jsonb_agg(jsonb_build_object('name', p.full_name, 'phone', p.phone, 'email', p.email, 'at', p.created_at,
                'location', p.location, 'signup_source', p.signup_source,
                'agent', (SELECT display_name FROM staff_members WHERE id = coalesce(p.registered_by_staff_id, p.referred_by_staff_id)),
                'courses', (SELECT string_agg(DISTINCT e.course_slug, ', ') FROM learn_enrollments e WHERE e.user_id = p.id)) ORDER BY p.created_at)
                FROM profiles p WHERE p.created_at >= f AND p.created_at < t), '[]'::jsonb),
            'enrolments', coalesce((SELECT jsonb_agg(jsonb_build_object('name', p.full_name, 'phone', p.phone, 'email', p.email, 'at', e.enrolled_at,
                'course', e.course_slug, 'source', e.source) ORDER BY e.enrolled_at)
                FROM learn_enrollments e LEFT JOIN profiles p ON p.id = e.user_id WHERE e.enrolled_at >= f AND e.enrolled_at < t), '[]'::jsonb)
        )
    );
END $$;

-- The HQ numbers for one week, typed in on the CEO, COO or Marketing desk. A blank box clears that number.
CREATE OR REPLACE FUNCTION public.weekly_hq_stats_save(
    p_week DATE, p_vibe INT, p_ai INT, p_google INT, p_google_attendees INT,
    p_other INT, p_other_note TEXT, p_attendees INT, p_certificates INT, p_note TEXT
) RETURNS JSONB
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
DECLARE mon DATE := p_week - (extract(isodow FROM p_week)::int - 1); r weekly_hq_stats;
BEGIN
    IF NOT coalesce(public.my_workspace() IN ('ceo', 'coo', 'marketing'), false) THEN
        RAISE EXCEPTION 'Only the CEO, COO and Marketing desks can enter HQ numbers';
    END IF;
    IF mon > (now() AT TIME ZONE 'Africa/Kampala')::date THEN RAISE EXCEPTION 'That week has not started yet'; END IF;
    IF least(p_vibe, p_ai, p_google, p_google_attendees, p_other, p_attendees, p_certificates) < 0 THEN RAISE EXCEPTION 'Numbers cannot be below 0'; END IF;
    INSERT INTO weekly_hq_stats AS h (week_start, vibe_coding_lessons, ai_fundamentals_lessons, google_call_lessons, google_call_attendees,
                                      other_lessons, other_lessons_note, hq_attendees, hq_certificates, note, updated_by, updated_at)
    VALUES (mon, p_vibe, p_ai, p_google, p_google_attendees, p_other, nullif(trim(p_other_note), ''), p_attendees, p_certificates,
            nullif(trim(p_note), ''), auth.uid(), now())
    ON CONFLICT (week_start) DO UPDATE SET
        vibe_coding_lessons = EXCLUDED.vibe_coding_lessons, ai_fundamentals_lessons = EXCLUDED.ai_fundamentals_lessons,
        google_call_lessons = EXCLUDED.google_call_lessons, google_call_attendees = EXCLUDED.google_call_attendees,
        other_lessons = EXCLUDED.other_lessons, other_lessons_note = EXCLUDED.other_lessons_note,
        hq_attendees = EXCLUDED.hq_attendees, hq_certificates = EXCLUDED.hq_certificates, note = EXCLUDED.note,
        updated_by = EXCLUDED.updated_by, updated_at = EXCLUDED.updated_at
    RETURNING * INTO r;
    RETURN to_jsonb(r) - 'updated_by';
END $$;

REVOKE ALL ON FUNCTION public._wr_people(TIMESTAMPTZ, TIMESTAMPTZ) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._wr_site(TIMESTAMPTZ, TIMESTAMPTZ) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._wr_period(DATE, DATE) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._wr_check(DATE, DATE) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._wr_can_read() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.report_numbers(DATE, DATE) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.report_numbers_rows(DATE, DATE) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.weekly_hq_stats_save(DATE, INT, INT, INT, INT, INT, TEXT, INT, INT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.report_numbers(DATE, DATE) TO authenticated;
GRANT EXECUTE ON FUNCTION public.report_numbers_rows(DATE, DATE) TO authenticated;
GRANT EXECUTE ON FUNCTION public.weekly_hq_stats_save(DATE, INT, INT, INT, INT, INT, TEXT, INT, INT, TEXT) TO authenticated;
