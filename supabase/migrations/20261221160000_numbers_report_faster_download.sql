-- =============================================================================
-- Numbers report: the Excel download timed out for longer periods (a month took over the 8 s the website allows).
-- Same rows as before, worked out faster: phone / email keys once per record, and hash joins instead of
-- a lookup per person.
-- =============================================================================
CREATE OR REPLACE FUNCTION public._wr_rows_base(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    f TIMESTAMPTZ := p_from::timestamp AT TIME ZONE 'Africa/Kampala';
    t TIMESTAMPTZ := (p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala';
BEGIN
    PERFORM public._wr_check(p_from, p_to);
    RETURN (
        WITH pk AS (SELECT p.id, lower(nullif(trim(p.email), '')) AS em, public._op_key(p.phone) AS k FROM profiles p),
        pk_e AS (SELECT DISTINCT ON (em) em, id FROM pk WHERE em IS NOT NULL ORDER BY em, id),
        pk_k AS (SELECT DISTINCT ON (k) k, id FROM pk WHERE k IS NOT NULL ORDER BY k, id),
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
        -- keys worked out once per record (not once per pair), and groups unnested so the joins can hash
        regk AS (SELECT r.*, public._op_key(r.phone) AS k, lower(nullif(trim(r.email), '')) AS em, public._wr_phone_ok(r.phone) AS ok FROM reg r),
        grp AS (SELECT w.grp, w.src, w.has_account, w.has_email, unnest(w.ids) AS rid FROM public._wr_people(f, t) w),
        reg1 AS (
            SELECT DISTINCT ON (g.grp) r.*, g.src, g.has_account, g.has_email
            FROM grp g JOIN regk r ON r.rid = g.rid
            ORDER BY g.grp, r.rank, r.ok DESC, r.created_at
        ),
        opk AS (SELECT DISTINCT ON (phone_key) phone_key, learner_id, sex, age_band, district, sub_county, village, occupation, smartphone,
                       channel, first_reached_on, consent, certificate_no
                FROM outreach_people WHERE phone_key IS NOT NULL ORDER BY phone_key, first_reached_on),
        reg2 AS (
            SELECT r1.*, coalesce(r1.profile_id, pe.id, pkk.id) AS prof, o AS orow
            FROM reg1 r1
            LEFT JOIN pk_e pe ON pe.em = r1.em
            LEFT JOIN pk_k pkk ON pkk.k = r1.k
            LEFT JOIN opk o ON o.phone_key = r1.k
        ),
        enr AS (SELECT user_id, string_agg(DISTINCT course_slug, ', ') AS courses FROM learn_enrollments GROUP BY user_id),
        crt AS (SELECT user_id, min((issued_at AT TIME ZONE 'Africa/Kampala')::date) AS d FROM learn_certificates WHERE status = 'valid' GROUP BY user_id)
        SELECT jsonb_build_object(
            'people', coalesce((SELECT jsonb_agg(jsonb_build_object(
                'at', reg2.created_at, 'name', reg2.name, 'phone', reg2.phone, 'email', reg2.email, 'location', reg2.location, 'course', reg2.course,
                'src', src, 'agent', agent, 'consent', consent, 'k', reg2.k, 'account', has_account OR prof IS NOT NULL, 'online', has_email,
                'enrolled', enr.courses, 'cert_date', crt.d,
                'op', CASE WHEN (orow).phone_key IS NOT NULL THEN to_jsonb(orow) - 'phone_key' END
            ) ORDER BY reg2.created_at) FROM reg2 LEFT JOIN enr ON enr.user_id = reg2.prof LEFT JOIN crt ON crt.user_id = reg2.prof), '[]'::jsonb),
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

REVOKE ALL ON FUNCTION public._wr_rows_base(DATE, DATE) FROM PUBLIC, anon, authenticated;

CREATE INDEX IF NOT EXISTS idx_outreach_people_phone_key ON public.outreach_people (phone_key);

-- Close any gap in the learner ID series (test runs that were rolled back still use up numbers)
SELECT setval('public.outreach_learner_seq', greatest(1,
    (SELECT coalesce(max(substring(learner_id FROM '^SOA-(\d+)$')::int), 0) FROM public.outreach_people),
    (SELECT coalesce(max(substring(learner_id FROM '^SOA-(\d+)$')::int), 0) FROM public.learner_ids)));
