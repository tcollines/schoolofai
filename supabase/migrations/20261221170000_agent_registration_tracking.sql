-- Agents track all their own registrations in the agent view (People tab).
-- Adds two keys to each row of staff_my_students, nothing else changes:
--   source     'paper' (scanned paper form, campaign 'paper-form'), 'typed' (typed in), 'link' (joined by the agent's link)
--   entered_by name of the desk user who entered it for the agent (super agent), else null
-- Same signature and same existing keys, so the current app keeps working before the new app ships.

CREATE OR REPLACE FUNCTION public.staff_my_students(p_course text DEFAULT 'ai-fundamentals'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_id UUID := public.current_staff_id();
BEGIN
    IF v_id IS NULL THEN RAISE EXCEPTION 'not a staff member'; END IF;
    RETURN coalesce((
        SELECT jsonb_agg(t.row ORDER BY t.sort DESC)
        FROM (
            SELECT r.created_at AS sort,
                   jsonb_build_object(
                       'kind', 'assisted', 'id', r.id, 'name', r.full_name, 'email', r.email, 'phone', r.phone,
                       'course', r.course_title, 'registered_at', r.created_at,
                       'account_linked', r.profile_id IS NOT NULL,
                       'items_done', coalesce(pr.n, 0), 'last_active', pr.last,
                       'completed', c.id IS NOT NULL,
                       'source', CASE WHEN r.campaign = 'paper-form' THEN 'paper' ELSE 'typed' END,
                       'entered_by', nullif(trim(substring(coalesce(r.notes, '') FROM 'Entered by (.*) for the agent')), '')) AS row
            FROM public.staff_registrations r
            LEFT JOIN LATERAL (
                SELECT count(*) FILTER (WHERE lp.status = 'completed') AS n, max(lp.updated_at) AS last
                FROM public.learn_progress lp WHERE lp.user_id = r.profile_id AND lp.course_slug = p_course
            ) pr ON true
            LEFT JOIN public.learn_certificates c ON c.user_id = r.profile_id AND c.course_slug = p_course
            WHERE r.registered_by_staff_id = v_id
            UNION ALL
            SELECT e.enrolled_at AS sort,
                   jsonb_build_object(
                       'kind', 'link', 'id', p.id, 'name', coalesce(p.full_name, ''), 'email', p.email, 'phone', NULL,
                       'course', 'AI Fundamentals (free)', 'registered_at', e.enrolled_at,
                       'account_linked', true,
                       'items_done', coalesce(pr.n, 0), 'last_active', pr.last,
                       'completed', c.id IS NOT NULL,
                       'source', 'link', 'entered_by', NULL) AS row
            FROM public.profiles p
            JOIN public.learn_enrollments e ON e.user_id = p.id AND e.course_slug = p_course
            LEFT JOIN LATERAL (
                SELECT count(*) FILTER (WHERE lp.status = 'completed') AS n, max(lp.updated_at) AS last
                FROM public.learn_progress lp WHERE lp.user_id = p.id AND lp.course_slug = p_course
            ) pr ON true
            LEFT JOIN public.learn_certificates c ON c.user_id = p.id AND c.course_slug = p_course
            WHERE coalesce(p.registered_by_staff_id, p.referred_by_staff_id) = v_id
              AND NOT EXISTS (SELECT 1 FROM public.staff_registrations r2 WHERE r2.profile_id = p.id)
        ) t
    ), '[]'::jsonb);
END $function$;
