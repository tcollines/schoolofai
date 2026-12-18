-- People agents entered: one list for Admin and the CEO, COO and Marketing desks, to call or WhatsApp them.
-- Everyone an agent registered (staff_registrations), plus anyone on an agent's outreach list who was not registered
-- by that agent. Read only; additive (one new function).

CREATE OR REPLACE FUNCTION public.op_agent_people(
    p_from DATE DEFAULT NULL, p_to DATE DEFAULT NULL, p_staff UUID DEFAULT NULL, p_q TEXT DEFAULT NULL, p_limit INT DEFAULT 300
) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_q TEXT := nullif(lower(trim(coalesce(p_q, ''))), '');
    v_qd TEXT := nullif(regexp_replace(coalesce(p_q, ''), '\D', '', 'g'), '');
    v_lim INT := least(greatest(coalesce(p_limit, 300), 1), 1000);
    v_rows JSONB; v_total INT;
BEGIN
    IF NOT public._op_can_read_all() THEN RAISE EXCEPTION 'not authorized'; END IF;
    WITH reg AS (
        SELECT r.full_name AS name, CASE WHEN r.phone LIKE '256%' AND length(r.phone) = 12 THEN '0' || substr(r.phone, 4) ELSE r.phone END AS phone,
               r.email, r.registered_by_staff_id AS staff_id, (r.created_at AT TIME ZONE 'Africa/Kampala')::date AS day, r.created_at AS at,
               r.location AS place, r.course_title AS course, r.profile_id IS NOT NULL AS has_account, r.consent_contact AS consent,
               NULL::text AS smartphone, 'registered'::text AS source, public._op_key(r.phone) AS k
        FROM staff_registrations r
    ),
    lst AS (
        SELECT o.name, o.phone, NULL::text AS email, o.staff_id, o.first_reached_on AS day, o.created_at AS at,
               nullif(concat_ws(', ', nullif(o.village, ''), nullif(o.sub_county, ''), nullif(o.district, '')), '') AS place,
               NULL::text AS course, coalesce(o.account_opened, '') = 'Yes' AS has_account, o.consent = 'Yes' AS consent,
               o.smartphone, 'outreach list'::text AS source, o.phone_key AS k
        FROM outreach_people o
        WHERE o.phone_key IS NULL OR NOT EXISTS (SELECT 1 FROM reg WHERE reg.staff_id = o.staff_id AND reg.k = o.phone_key)
    ),
    allp AS (SELECT * FROM reg UNION ALL SELECT * FROM lst),
    f AS (
        SELECT a.*, s.display_name AS agent, s.staff_code AS agent_code
        FROM allp a JOIN staff_members s ON s.id = a.staff_id
        WHERE (p_from IS NULL OR a.day >= p_from) AND (p_to IS NULL OR a.day <= p_to)
          AND (p_staff IS NULL OR a.staff_id = p_staff)
          AND (v_q IS NULL OR lower(a.name) LIKE '%' || v_q || '%' OR lower(coalesce(a.place, '')) LIKE '%' || v_q || '%'
               OR lower(s.display_name) LIKE '%' || v_q || '%' OR (v_qd IS NOT NULL AND length(v_qd) >= 4 AND regexp_replace(coalesce(a.phone, ''), '\D', '', 'g') LIKE '%' || v_qd || '%'))
    )
    SELECT (SELECT count(*) FROM f),
           coalesce((SELECT jsonb_agg(to_jsonb(x) - 'k' - 'at') FROM (SELECT * FROM f ORDER BY at DESC LIMIT v_lim) x), '[]'::jsonb)
      INTO v_total, v_rows;
    RETURN jsonb_build_object('total', v_total, 'rows', v_rows,
        'agents', coalesce((SELECT jsonb_agg(jsonb_build_object('staff_id', s.id, 'name', s.display_name, 'code', s.staff_code) ORDER BY lower(s.display_name))
                            FROM staff_members s WHERE coalesce(s.active, true)), '[]'::jsonb));
END $$;

REVOKE ALL ON FUNCTION public.op_agent_people(DATE, DATE, UUID, TEXT, INT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.op_agent_people(DATE, DATE, UUID, TEXT, INT) TO authenticated;

NOTIFY pgrst, 'reload schema';
