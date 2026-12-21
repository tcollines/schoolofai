-- =============================================================================
-- Numbers report: an agent who mistyped a phone (wrong length, e.g. 07831880354) and then entered the same person
-- again with the right phone was counted twice. Such entries (same agent, same name, same day, one phone of the
-- wrong length) now count as one person, and the Excel shows the entry with the good phone.
-- =============================================================================
CREATE OR REPLACE FUNCTION public._wr_phone_ok(p_phone TEXT) RETURNS BOOLEAN
LANGUAGE sql IMMUTABLE AS $$
    SELECT regexp_replace(coalesce(p_phone, ''), '\D', '', 'g') ~ '^(0[0-9]{9}|256[0-9]{9}|[1-9][0-9]{8})$';
$$;

-- Everyone who registered in the period, each person once (same phone, else same email = same person; a mistyped
-- phone (wrong length) is joined to the same agent's entry of the same name on the same day).
-- One source per person: scanned form > entered by an agent > agent link > personal.
CREATE OR REPLACE FUNCTION public._wr_people(p_from TIMESTAMPTZ, p_to TIMESTAMPTZ)
RETURNS TABLE (grp INT, src TEXT, has_account BOOLEAN, ids TEXT[], has_email BOOLEAN)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    WITH RECURSIVE
    rec AS (
        SELECT row_number() OVER ()::int AS id, x.* FROM (
            SELECT 's:' || s.id::text AS rid, CASE WHEN s.campaign = 'paper-form' THEN 'scanned' ELSE 'entered' END AS kind,
                   public._op_key(s.phone) AS k, lower(nullif(trim(s.email), '')) AS em, s.profile_id AS prof,
                   -- same agent, same name, same day: used to join a mistyped phone to the person's other entry
                   s.registered_by_staff_id::text || '|' || lower(regexp_replace(trim(s.full_name), '\s+', ' ', 'g')) || '|'
                       || (s.created_at AT TIME ZONE 'Africa/Kampala')::date::text AS nk,
                   NOT public._wr_phone_ok(s.phone) AS bad
            FROM staff_registrations s WHERE s.created_at >= p_from AND s.created_at < p_to
            UNION ALL
            SELECT 'l:' || l.id::text, CASE WHEN l.staff_id IS NOT NULL OR l.source = 'agent_link' THEN 'link_lead' ELSE 'personal_lead' END,
                   public._op_key(l.phone), lower(nullif(trim(l.email), '')), NULL::uuid, NULL::text, false
            FROM leads l WHERE l.created_at >= p_from AND l.created_at < p_to
            UNION ALL
            SELECT 'p:' || p.id::text,
                   CASE WHEN coalesce(p.registered_by_staff_id, p.referred_by_staff_id) IS NULL THEN 'own_acct'
                        WHEN EXISTS (SELECT 1 FROM staff_registrations r2 WHERE r2.profile_id = p.id
                                     OR (r2.email IS NOT NULL AND p.email IS NOT NULL AND lower(r2.email) = lower(p.email))) THEN 'agent_acct'
                        ELSE 'link_acct' END,
                   public._op_key(p.phone), lower(nullif(trim(p.email), '')), p.id, NULL::text, false
            FROM profiles p WHERE p.created_at >= p_from AND p.created_at < p_to AND upper(coalesce(p.role, '')) <> 'FIELD_AGENT'
        ) x
    ),
    -- an agent who typed a phone wrong (wrong length) and entered the person again the same day
    badnk AS (SELECT nk FROM rec WHERE nk IS NOT NULL GROUP BY nk HAVING count(*) > 1 AND bool_or(bad)),
    keys AS (
        SELECT id, 'k:' || k AS key FROM rec WHERE k IS NOT NULL AND NOT bad
        UNION SELECT id, 'e:' || em FROM rec WHERE em IS NOT NULL
        UNION SELECT id, 'n:' || nk FROM rec WHERE nk IN (SELECT nk FROM badnk)
        -- a mistyped phone still joins an identical mistyped phone
        UNION SELECT id, 'b:' || k FROM rec WHERE k IS NOT NULL AND bad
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
           array_agg(rid ORDER BY rid),
           bool_or(em IS NOT NULL)
    FROM rec2 GROUP BY grp;
$$;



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
            SELECT DISTINCT ON (w.grp) r.*, w.src, w.has_account, w.has_email, public._op_key(r.phone) AS k,
                   coalesce(r.profile_id,
                            (SELECT id FROM pk WHERE pk.em = lower(nullif(trim(r.email), '')) LIMIT 1),
                            (SELECT id FROM pk WHERE pk.k = public._op_key(r.phone) AND public._op_key(r.phone) IS NOT NULL LIMIT 1)) AS prof
            FROM public._wr_people(f, t) w JOIN reg r ON r.rid = ANY (w.ids)
            ORDER BY w.grp, r.rank, public._wr_phone_ok(r.phone) DESC, r.created_at
        )
        SELECT jsonb_build_object(
            'people', coalesce((SELECT jsonb_agg(jsonb_build_object(
                'at', created_at, 'name', name, 'phone', phone, 'email', email, 'location', location, 'course', course,
                'src', src, 'agent', agent, 'consent', consent, 'k', k, 'account', has_account OR prof IS NOT NULL, 'online', has_email,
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

REVOKE ALL ON FUNCTION public._wr_people(TIMESTAMPTZ, TIMESTAMPTZ) FROM PUBLIC, anon, authenticated;
