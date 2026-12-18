-- Super agent: the Marketing desk can act for any agent from an on-site phone, for agents who have no
-- smartphone or email. Everything they enter belongs to the chosen agent: registrations count as that agent's,
-- people go on that agent's outreach list. Additive: new functions only, plus _op_staff (from the outreach
-- reporting migration) learns to accept a chosen agent when, and only when, the caller is allowed to act for agents.
-- staff_register_student and current_staff_id are not changed.

CREATE OR REPLACE FUNCTION public._sa_can() RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    -- Marketing desk only (every desk user is also a console admin, so is_admin() would let Finance in too)
    SELECT coalesce(public.my_workspace() = 'marketing', false)
$$;
REVOKE ALL ON FUNCTION public._sa_can() FROM PUBLIC, anon;

-- The agent being acted for in this request, after checking the caller may do so.
CREATE OR REPLACE FUNCTION public._sa_agent(p_staff UUID) RETURNS UUID
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public._sa_can() THEN RAISE EXCEPTION 'Only the Marketing desk can register for agents'; END IF;
    IF p_staff IS NULL OR NOT EXISTS (SELECT 1 FROM public.staff_members s WHERE s.id = p_staff AND coalesce(s.active, true)) THEN
        RAISE EXCEPTION 'Choose an active agent';
    END IF;
    RETURN p_staff;
END $$;
REVOKE ALL ON FUNCTION public._sa_agent(UUID) FROM PUBLIC, anon;

-- The outreach functions find "their" agent through _op_staff. Inside a super-agent request (set just below, for
-- this transaction only) it is the chosen agent; otherwise it is the signed-in agent, exactly as before.
CREATE OR REPLACE FUNCTION public._op_staff() RETURNS UUID
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_for TEXT := nullif(current_setting('welile.sa_staff', true), '');
    v UUID;
BEGIN
    IF v_for IS NOT NULL THEN RETURN public._sa_agent(v_for::uuid); END IF;
    v := public.current_staff_id();
    IF v IS NULL THEN RAISE EXCEPTION 'Only agents can use the outreach report'; END IF;
    RETURN v;
END $$;
REVOKE ALL ON FUNCTION public._op_staff() FROM PUBLIC, anon;

CREATE OR REPLACE FUNCTION public._sa_begin(p_staff UUID) RETURNS VOID
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
    PERFORM public._sa_agent(p_staff);
    PERFORM set_config('welile.sa_staff', p_staff::text, true);  -- this transaction only
END $$;
REVOKE ALL ON FUNCTION public._sa_begin(UUID) FROM PUBLIC, anon, authenticated;

-- Agents to choose from, with how many people each has registered (today and in all).
CREATE OR REPLACE FUNCTION public.sa_agents() RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public._sa_can() THEN RAISE EXCEPTION 'Only the Marketing desk can register for agents'; END IF;
    RETURN coalesce((
        SELECT jsonb_agg(jsonb_build_object(
            'staff_id', s.id, 'name', s.display_name, 'code', s.staff_code, 'phone', s.phone, 'agent_type', s.agent_type,
            'registered_today', (SELECT count(*) FROM public.staff_registrations r WHERE r.registered_by_staff_id = s.id
                                   AND (r.created_at AT TIME ZONE 'Africa/Kampala')::date = (now() AT TIME ZONE 'Africa/Kampala')::date),
            'registered', (SELECT count(*) FROM public.staff_registrations r WHERE r.registered_by_staff_id = s.id),
            'listed', (SELECT count(*) FROM public.outreach_people o WHERE o.staff_id = s.id)
        ) ORDER BY lower(s.display_name))
        FROM public.staff_members s WHERE coalesce(s.active, true)
    ), '[]'::jsonb);
END $$;

-- Register a person for the chosen agent: the same checks and the same record as the agent's own Register tab
-- (copied from staff_register_student, with the chosen agent in place of the signed-in one).
CREATE OR REPLACE FUNCTION public.sa_register_student(
    p_staff UUID, p_name TEXT, p_email TEXT, p_phone TEXT, p_course_title TEXT,
    p_course_slug TEXT DEFAULT NULL, p_campaign TEXT DEFAULT NULL, p_notes TEXT DEFAULT NULL,
    p_consent BOOLEAN DEFAULT false, p_location TEXT DEFAULT NULL
) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_staff UUID := public._sa_agent(p_staff);
    v_phone TEXT;
    v_email TEXT := nullif(lower(trim(coalesce(p_email, ''))), '');
    v_existing public.staff_registrations;
    v_new UUID;
    v_slug TEXT;
    v_who TEXT;
    v_course_title TEXT := coalesce(nullif(trim(coalesce(p_course_title, '')), ''), 'AI Fundamentals (free)');
    v_course_slug TEXT := coalesce(nullif(trim(coalesce(p_course_slug, '')), ''), CASE WHEN lower(v_course_title) LIKE '%ai fundamentals%' THEN 'ai-fundamentals' ELSE NULL END);
    v_by TEXT := coalesce((SELECT nullif(trim(full_name), '') FROM public.profiles WHERE id = auth.uid()), 'Marketing');
BEGIN
    IF p_name IS NULL OR length(trim(p_name)) < 2 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'invalid', 'message', 'Please enter the student''s full name.');
    END IF;
    IF NOT coalesce(p_consent, false) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'invalid', 'message', 'The student must agree to be contacted.');
    END IF;
    v_phone := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');
    IF v_phone LIKE '0%' AND length(v_phone) = 10 THEN v_phone := '256' || substr(v_phone, 2); END IF;
    IF length(v_phone) < 9 OR length(v_phone) > 15 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'invalid', 'message', 'Please enter a valid phone number.');
    END IF;
    IF v_email IS NOT NULL AND v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'invalid', 'message', 'That email address does not look right.');
    END IF;
    IF v_email IS NOT NULL AND EXISTS (SELECT 1 FROM public.profiles pr WHERE lower(pr.email) = v_email) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'has_account', 'message', 'This person already has an account, so they cannot be registered again.');
    END IF;
    SELECT r.* INTO v_existing FROM public.staff_registrations r
     WHERE r.phone = v_phone OR (v_email IS NOT NULL AND lower(r.email) = v_email)
     ORDER BY (r.phone = v_phone) DESC LIMIT 1;
    IF FOUND THEN
        IF v_existing.registered_by_staff_id = v_staff AND v_existing.phone = v_phone
           AND lower(trim(v_existing.full_name)) = lower(trim(p_name)) THEN
            SELECT slug INTO v_slug FROM public.staff_members WHERE id = v_staff;
            RETURN jsonb_build_object('ok', true, 'id', v_existing.id, 'slug', v_slug, 'phone', v_phone, 'already', true);
        END IF;
        SELECT display_name INTO v_who FROM public.staff_members WHERE id = v_existing.registered_by_staff_id;
        RETURN jsonb_build_object('ok', false, 'code', 'duplicate',
            'mine', v_existing.registered_by_staff_id = v_staff,
            'message', CASE WHEN v_existing.phone = v_phone THEN 'The phone number ' || p_phone || ' is already registered to ' ELSE 'The email ' || v_email || ' is already registered to ' END
                       || coalesce(v_existing.full_name, 'another student') || ' (registered by '
                       || coalesce(v_who, 'another agent')
                       || ' on ' || to_char(v_existing.created_at AT TIME ZONE 'Africa/Kampala', 'DD Mon') || ').');
    END IF;
    INSERT INTO public.staff_registrations (registered_by_staff_id, full_name, email, phone, course_slug, course_title, campaign, notes, consent_contact, location)
    VALUES (v_staff, trim(p_name), v_email, v_phone, v_course_slug, v_course_title,
            nullif(trim(coalesce(p_campaign, '')), ''),
            concat_ws(' | ', nullif(trim(coalesce(p_notes, '')), ''), 'Entered by ' || v_by || ' for the agent'),
            true, nullif(trim(coalesce(p_location, '')), ''))
    RETURNING id INTO v_new;
    SELECT slug INTO v_slug FROM public.staff_members WHERE id = v_staff;
    RETURN jsonb_build_object('ok', true, 'id', v_new, 'slug', v_slug, 'phone', v_phone);
END $$;

-- The chosen agent's outreach list, and saving to it (same functions the agent's Report tab uses)
CREATE OR REPLACE FUNCTION public.sa_op_rows(p_staff UUID) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN PERFORM public._sa_begin(p_staff); RETURN public.op_my_rows(); END $$;

CREATE OR REPLACE FUNCTION public.sa_op_save_person(p_staff UUID, p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN PERFORM public._sa_begin(p_staff); RETURN public.op_save_person(p); END $$;

CREATE OR REPLACE FUNCTION public.sa_op_import(p_staff UUID, p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN PERFORM public._sa_begin(p_staff); RETURN public.op_import(p); END $$;

-- Photo limit for scanning a chosen agent's paper forms (counts towards that agent's daily limit)
CREATE OR REPLACE FUNCTION public.sa_scan_quota(p_staff UUID, p_images INT) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_used INT; v_limit CONSTANT INT := 150;
BEGIN
    PERFORM public._sa_agent(p_staff);
    IF p_images IS NULL OR p_images < 1 OR p_images > 20 THEN RETURN jsonb_build_object('ok', false, 'message', 'Send 1 to 20 photos at a time.'); END IF;
    SELECT coalesce(sum(images), 0) INTO v_used FROM public.outreach_scan_log
     WHERE staff_id = p_staff AND created_at >= date_trunc('day', now() AT TIME ZONE 'Africa/Kampala') AT TIME ZONE 'Africa/Kampala';
    IF v_used + p_images > v_limit THEN
        RETURN jsonb_build_object('ok', false, 'message', format('%s photos were scanned for this agent today. The limit is %s a day.', v_used, v_limit));
    END IF;
    INSERT INTO public.outreach_scan_log (staff_id, images) VALUES (p_staff, p_images);
    RETURN jsonb_build_object('ok', true, 'used', v_used + p_images, 'limit', v_limit);
END $$;

REVOKE ALL ON FUNCTION public.sa_agents(), public.sa_register_student(UUID, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, BOOLEAN, TEXT),
    public.sa_op_rows(UUID), public.sa_op_save_person(UUID, JSONB), public.sa_op_import(UUID, JSONB), public.sa_scan_quota(UUID, INT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sa_agents(), public.sa_register_student(UUID, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, BOOLEAN, TEXT),
    public.sa_op_rows(UUID), public.sa_op_save_person(UUID, JSONB), public.sa_op_import(UUID, JSONB), public.sa_scan_quota(UUID, INT) TO authenticated;

NOTIFY pgrst, 'reload schema';
