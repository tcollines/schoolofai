-- Super agent: the Marketing desk and agent supervisors can add an agent who has no email and no smartphone, with just
-- a name and phone number. The agent gets an agent code and link like any field agent, but no login (user_id stays
-- empty, as for other agents without an account); they show in every agents list and in the Register for an agent picker.
-- Additive: one new function.

CREATE OR REPLACE FUNCTION public.sa_create_agent(p_name TEXT, p_phone TEXT) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_name TEXT := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
    v_digits TEXT := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');
    v_phone TEXT;
    v_same public.staff_members;
    v_base TEXT; v_slug TEXT; v_code TEXT; v_id UUID; n INT := 1;
BEGIN
    IF NOT public._sa_can() THEN RAISE EXCEPTION 'Only the Marketing desk and agent supervisors can add agents here'; END IF;
    IF length(v_name) < 3 OR v_name !~ '[A-Za-z]' THEN
        RETURN jsonb_build_object('ok', false, 'message', 'Enter the agent''s full name.');
    END IF;
    IF v_digits LIKE '256%' AND length(v_digits) = 12 THEN v_digits := '0' || substr(v_digits, 4); END IF;
    IF length(v_digits) = 9 THEN v_digits := '0' || v_digits; END IF;
    IF length(v_digits) <> 10 OR v_digits NOT LIKE '0%' THEN
        RETURN jsonb_build_object('ok', false, 'message', 'Enter a valid phone number, for example 0772 123 456.');
    END IF;
    v_phone := v_digits;

    -- Same phone already an agent: use that agent instead of making a second one
    SELECT * INTO v_same FROM public.staff_members s WHERE right(regexp_replace(coalesce(s.phone, ''), '\D', '', 'g'), 9) = right(v_phone, 9) LIMIT 1;
    IF FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'exists', 'staff_id', v_same.id, 'active', v_same.active,
            'message', format('%s (%s) already uses this phone number%s.', v_same.display_name, v_same.staff_code,
                              CASE WHEN v_same.active THEN '' ELSE ' but is switched off; switch them on from the agents page' END));
    END IF;

    v_base := left(regexp_replace(lower(split_part(v_name, ' ', 1)), '[^a-z0-9]', '', 'g'), 18);
    IF v_base = '' THEN v_base := 'agent'; END IF;
    v_slug := v_base;
    WHILE EXISTS (SELECT 1 FROM public.staff_members WHERE slug = v_slug) LOOP n := n + 1; v_slug := v_base || n::text; END LOOP;
    LOOP
        v_code := 'FLD-' || upper(substr(md5(gen_random_uuid()::text), 1, 6));
        EXIT WHEN NOT EXISTS (SELECT 1 FROM public.staff_members WHERE staff_code = v_code);
    END LOOP;

    INSERT INTO public.staff_members (user_id, staff_code, slug, display_name, role, phone, active, agent_type, can_supervise_agents)
    VALUES (NULL, v_code, v_slug, v_name, 'Field Agent', v_phone, true, 'field_only', false)
    RETURNING id INTO v_id;
    RETURN jsonb_build_object('ok', true, 'staff_id', v_id, 'name', v_name, 'code', v_code, 'slug', v_slug, 'phone', v_phone);
END $$;

REVOKE ALL ON FUNCTION public.sa_create_agent(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sa_create_agent(TEXT, TEXT) TO authenticated;

NOTIFY pgrst, 'reload schema';
