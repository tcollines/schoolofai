-- =============================================================================
-- Numbers report: also count once a person an agent registered (by phone) who signed up on that agent's link the
-- same day with only an email (e.g. "Martha Asiimwe" / "Asiimwe Martha"). Names match with the words in any order.
-- =============================================================================
-- Everyone who registered in the period, each person once (same phone, else same email = same person; a mistyped
-- phone (wrong length) or a missing phone is joined to the same agent's entry of the same name on the same day).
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
                   s.registered_by_staff_id::text || '|' || (SELECT string_agg(w, ' ' ORDER BY w) FROM regexp_split_to_table(lower(trim(s.full_name)), '\s+') w) || '|'
                       || (s.created_at AT TIME ZONE 'Africa/Kampala')::date::text AS nk,
                   NOT public._wr_phone_ok(s.phone) AS bad
            FROM staff_registrations s WHERE s.created_at >= p_from AND s.created_at < p_to
            UNION ALL
            SELECT 'l:' || l.id::text, CASE WHEN l.staff_id IS NOT NULL OR l.source = 'agent_link' THEN 'link_lead' ELSE 'personal_lead' END,
                   public._op_key(l.phone), lower(nullif(trim(l.email), '')), NULL::uuid,
                   CASE WHEN l.staff_id IS NOT NULL THEN l.staff_id::text || '|' || (SELECT string_agg(w, ' ' ORDER BY w) FROM regexp_split_to_table(lower(trim(l.full_name)), '\s+') w) || '|'
                       || (l.created_at AT TIME ZONE 'Africa/Kampala')::date::text END,
                   NOT public._wr_phone_ok(l.phone)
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
    -- the same agent, the same name (words in any order) and the same day, where one entry has a phone of the wrong
    -- length or no phone at all: an agent who mistyped a phone and entered the person again, or a person the agent
    -- registered who then signed up on the agent's link with only an email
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



REVOKE ALL ON FUNCTION public._wr_people(TIMESTAMPTZ, TIMESTAMPTZ) FROM PUBLIC, anon, authenticated;
