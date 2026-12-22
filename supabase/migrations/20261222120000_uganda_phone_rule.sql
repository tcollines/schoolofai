-- One rule for every phone number: a Uganda number, stored as 256 and 9 digits (for example 256772123456).
--   * What people may type: 0772 123 456, 772 123 456, +256 772 123 456 or 256 772 123 456, with spaces or dashes.
--     Anything else is refused with a plain message, including foreign numbers.
--   * The rule is checked only when a phone is added or changed. Old wrong numbers stay as they are, and every other
--     detail of those people can still be edited, until somebody corrects the number.
--   * Registration dates (staff_registrations.created_at, outreach_people.first_reached_on) never change after saving.
--   * Agents get a list of their wrong numbers and may correct the number only.
-- Function bodies below start from the live definitions of 22 Dec 2026. Undo: supabase/manual/uganda_phone_rule_rollback.sql
-- Apply this BEFORE the new app is published: the old app keeps working with it, the new app needs it.

BEGIN;
SET LOCAL lock_timeout = '5s';

-- ---- The rule --------------------------------------------------------------------------------------------------------
CREATE FUNCTION public._ug_phone(p text)
 RETURNS text LANGUAGE sql IMMUTABLE
AS $function$
    SELECT CASE WHEN s ~ '^(\+?256|0)[1-9][0-9]{8}$' OR s ~ '^7[0-9]{8}$' THEN '256' || right(s, 9) END
    FROM (SELECT regexp_replace(coalesce(p, ''), '[\s\u00A0\u2010-\u2015\u2212-]', '', 'g') AS s) x
$function$;

CREATE FUNCTION public._ug_phone_help()
 RETURNS text LANGUAGE sql IMMUTABLE
AS $function$ SELECT 'Enter a Uganda phone number: 256 and then 9 digits, for example 256772123456. You can also type it as 0772123456.' $function$;

-- Old numbers that look like a real number from another country. They are not put on anybody's list to correct.
CREATE FUNCTION public._foreign_phone(p text)
 RETURNS boolean LANGUAGE sql IMMUTABLE
AS $function$
    SELECT length(g) BETWEEN 11 AND 15 AND g !~ '^(0|256)'
       AND g ~ '^(254|255|250|257|211|243|249|251|252|253|234|233|260|263|265|27|20|44|49|33|31|46|47|90|91|92|86|971|966|974|968|965|973|1)'
    FROM (SELECT regexp_replace(coalesce(p, ''), '\D', '', 'g') AS g) x
$function$;

-- The time to store for a registration: the date written on the paper form, else the moment the phone saved it, else now.
-- A phone with a wrong clock (future, or before 2025) is ignored rather than refused.
CREATE FUNCTION public._reg_time(p_on date, p_captured timestamptz)
 RETURNS timestamptz LANGUAGE sql STABLE
AS $function$
    WITH c AS (SELECT CASE WHEN p_captured BETWEEN timestamptz '2025-01-01 00:00+03' AND now() THEN p_captured ELSE now() END AS t)
    SELECT CASE WHEN p_on IS NULL OR p_on = (t AT TIME ZONE 'Africa/Kampala')::date THEN t
                WHEN p_on = (now() AT TIME ZONE 'Africa/Kampala')::date THEN now()
                ELSE (p_on::timestamp + interval '12 hours') AT TIME ZONE 'Africa/Kampala' END FROM c
$function$;

-- ---- The guards on the tables ----------------------------------------------------------------------------------------
-- Arguments: the column, and 'required' or 'optional'. Runs on every way in: the app, the desks, uploads and direct writes.
CREATE FUNCTION public._phone_guard()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $function$
DECLARE v_col TEXT := TG_ARGV[0]; v_new TEXT := to_jsonb(NEW) ->> v_col; v_ok TEXT;
BEGIN
    IF TG_OP = 'UPDATE' AND v_new IS NOT DISTINCT FROM (to_jsonb(OLD) ->> v_col) THEN RETURN NEW; END IF;
    v_ok := public._ug_phone(v_new);
    IF v_ok IS NULL AND (trim(coalesce(v_new, '')) <> '' OR TG_ARGV[1] = 'required') THEN
        RAISE EXCEPTION USING ERRCODE = 'invalid_parameter_value', MESSAGE = public._ug_phone_help();
    END IF;
    IF v_ok IS DISTINCT FROM v_new THEN NEW := jsonb_populate_record(NEW, jsonb_build_object(v_col, v_ok)); END IF;
    RETURN NEW;
END $function$;

CREATE TRIGGER phone_guard BEFORE INSERT OR UPDATE OF phone ON public.staff_registrations FOR EACH ROW EXECUTE FUNCTION public._phone_guard('phone', 'required');
CREATE TRIGGER phone_guard BEFORE INSERT OR UPDATE OF phone ON public.outreach_people FOR EACH ROW EXECUTE FUNCTION public._phone_guard('phone', 'optional');   -- empty for an Under 18 without consent
CREATE TRIGGER phone_guard BEFORE INSERT OR UPDATE OF phone ON public.outreach_requests FOR EACH ROW EXECUTE FUNCTION public._phone_guard('phone', 'required');
CREATE TRIGGER landlord_phone_guard BEFORE INSERT OR UPDATE OF landlord_phone ON public.outreach_requests FOR EACH ROW EXECUTE FUNCTION public._phone_guard('landlord_phone', 'optional');
CREATE TRIGGER phone_guard BEFORE INSERT OR UPDATE OF phone ON public.staff_members FOR EACH ROW EXECUTE FUNCTION public._phone_guard('phone', 'optional');
CREATE TRIGGER phone_guard BEFORE INSERT OR UPDATE OF phone ON public.profiles FOR EACH ROW EXECUTE FUNCTION public._phone_guard('phone', 'optional');
CREATE TRIGGER phone_guard BEFORE INSERT OR UPDATE OF phone ON public.leads FOR EACH ROW EXECUTE FUNCTION public._phone_guard('phone', 'optional');
CREATE TRIGGER phone_guard BEFORE INSERT OR UPDATE OF phone ON public.hq_enquiries FOR EACH ROW EXECUTE FUNCTION public._phone_guard('phone', 'optional');

-- Dates people were registered or first reached: checked when added, kept for good afterwards.
CREATE FUNCTION public._registered_date_guard()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $function$
BEGIN
    IF TG_OP = 'UPDATE' THEN
        NEW.created_at := OLD.created_at;
        IF TG_TABLE_NAME = 'outreach_people' THEN NEW.first_reached_on := OLD.first_reached_on; END IF;
        RETURN NEW;
    END IF;
    IF NEW.created_at > now() + interval '1 day' OR NEW.created_at < timestamptz '2025-01-01 00:00+03' THEN
        RAISE EXCEPTION USING ERRCODE = 'invalid_datetime_format', MESSAGE = 'Check the registration date. It cannot be in the future or before 2025.';
    END IF;
    IF TG_TABLE_NAME = 'outreach_people' THEN
        IF NEW.first_reached_on > public._op_today() OR NEW.first_reached_on < date '2025-01-01' THEN
            RAISE EXCEPTION USING ERRCODE = 'invalid_datetime_format', MESSAGE = 'Check the date first reached. It cannot be in the future or before 2025.';
        END IF;
    END IF;
    RETURN NEW;
END $function$;
CREATE TRIGGER registered_date_guard BEFORE INSERT OR UPDATE ON public.staff_registrations FOR EACH ROW EXECUTE FUNCTION public._registered_date_guard();
CREATE TRIGGER registered_date_guard BEFORE INSERT OR UPDATE ON public.outreach_people FOR EACH ROW EXECUTE FUNCTION public._registered_date_guard();

-- ---- Existing functions, now using the rule --------------------------------------------------------------------------

DROP FUNCTION public.staff_register_student(text, text, text, text, text, text, text, boolean, text);
CREATE OR REPLACE FUNCTION public.staff_register_student(p_name text, p_email text, p_phone text, p_course_title text, p_course_slug text DEFAULT NULL::text, p_campaign text DEFAULT NULL::text, p_notes text DEFAULT NULL::text, p_consent boolean DEFAULT false, p_location text DEFAULT NULL::text, p_registered_on date DEFAULT NULL::date, p_captured_at timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_staff UUID := public.current_staff_id();
    v_phone TEXT;
    v_at TIMESTAMPTZ;
    v_dated TEXT;
    v_email TEXT := nullif(lower(trim(coalesce(p_email, ''))), '');
    v_existing public.staff_registrations;
    v_new UUID;
    v_slug TEXT;
    v_who TEXT;
    v_course_title TEXT := coalesce(nullif(trim(coalesce(p_course_title, '')), ''), 'AI Fundamentals (free)');
    v_course_slug TEXT := coalesce(nullif(trim(coalesce(p_course_slug, '')), ''), CASE WHEN lower(v_course_title) LIKE '%ai fundamentals%' THEN 'ai-fundamentals' ELSE NULL END);
BEGIN
    IF v_staff IS NULL THEN RAISE EXCEPTION 'not a staff member'; END IF;
    IF p_name IS NULL OR length(trim(p_name)) < 2 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'invalid', 'message', 'Please enter the student''s full name.');
    END IF;
    IF NOT coalesce(p_consent, false) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'invalid', 'message', 'The student must agree to be contacted.');
    END IF;
    v_phone := public._ug_phone(p_phone);
    IF v_phone IS NULL THEN
        -- its own code: an app that is still open from before this change keeps a waiting entry on 'bad_phone' instead of dropping it
        RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'message', public._ug_phone_help());
    END IF;
    IF p_registered_on IS NOT NULL AND (p_registered_on > public._op_today() OR p_registered_on < date '2025-01-01') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'bad_date', 'message', 'Check the date on the form. It cannot be in the future or before 2025.');
    END IF;
    v_at := public._reg_time(p_registered_on, p_captured_at);
    IF p_registered_on IS NOT NULL AND p_registered_on < public._op_today() THEN
        v_dated := 'Form dated ' || to_char(p_registered_on, 'FMDD Mon YYYY') || ', sent ' || to_char(public._op_today(), 'FMDD Mon YYYY');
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
                       || CASE WHEN v_existing.registered_by_staff_id = v_staff THEN 'you' ELSE coalesce(v_who, 'another agent') END
                       || ' on ' || to_char(v_existing.created_at AT TIME ZONE 'Africa/Kampala', 'DD Mon') || '). Use a different '
                       || CASE WHEN v_existing.phone = v_phone THEN 'phone number' ELSE 'email' END || ' if this is a different person.');
    END IF;
    INSERT INTO public.staff_registrations (created_at, registered_by_staff_id, full_name, email, phone, course_slug, course_title, campaign, notes, consent_contact, location)
    VALUES (v_at, v_staff, trim(p_name), v_email, v_phone, v_course_slug, v_course_title,
            nullif(trim(coalesce(p_campaign, '')), ''), nullif(concat_ws(' | ', nullif(trim(coalesce(p_notes, '')), ''), v_dated), ''), true, nullif(trim(coalesce(p_location, '')), ''))
    RETURNING id INTO v_new;
    SELECT slug INTO v_slug FROM public.staff_members WHERE id = v_staff;
    RETURN jsonb_build_object('ok', true, 'id', v_new, 'slug', v_slug, 'phone', v_phone);
END $function$;
REVOKE ALL ON FUNCTION public.staff_register_student(text, text, text, text, text, text, text, boolean, text, date, timestamptz) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.staff_register_student(text, text, text, text, text, text, text, boolean, text, date, timestamptz) TO PUBLIC, anon, authenticated, service_role;

DROP FUNCTION public.sa_register_student(uuid, text, text, text, text, text, text, text, boolean, text);
CREATE OR REPLACE FUNCTION public.sa_register_student(p_staff uuid, p_name text, p_email text, p_phone text, p_course_title text, p_course_slug text DEFAULT NULL::text, p_campaign text DEFAULT NULL::text, p_notes text DEFAULT NULL::text, p_consent boolean DEFAULT false, p_location text DEFAULT NULL::text, p_registered_on date DEFAULT NULL::date, p_captured_at timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_staff UUID := public._sa_agent(p_staff);
    v_phone TEXT;
    v_at TIMESTAMPTZ;
    v_dated TEXT;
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
    v_phone := public._ug_phone(p_phone);
    IF v_phone IS NULL THEN
        -- its own code: an app that is still open from before this change keeps a waiting entry on 'bad_phone' instead of dropping it
        RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'message', public._ug_phone_help());
    END IF;
    IF p_registered_on IS NOT NULL AND (p_registered_on > public._op_today() OR p_registered_on < date '2025-01-01') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'bad_date', 'message', 'Check the date on the form. It cannot be in the future or before 2025.');
    END IF;
    v_at := public._reg_time(p_registered_on, p_captured_at);
    IF p_registered_on IS NOT NULL AND p_registered_on < public._op_today() THEN
        v_dated := 'Form dated ' || to_char(p_registered_on, 'FMDD Mon YYYY') || ', sent ' || to_char(public._op_today(), 'FMDD Mon YYYY');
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
    INSERT INTO public.staff_registrations (created_at, registered_by_staff_id, full_name, email, phone, course_slug, course_title, campaign, notes, consent_contact, location)
    VALUES (v_at, v_staff, trim(p_name), v_email, v_phone, v_course_slug, v_course_title,
            nullif(trim(coalesce(p_campaign, '')), ''),
            concat_ws(' | ', nullif(trim(coalesce(p_notes, '')), ''), v_dated, 'Entered by ' || v_by || ' for the agent'),
            true, nullif(trim(coalesce(p_location, '')), ''))
    RETURNING id INTO v_new;
    SELECT slug INTO v_slug FROM public.staff_members WHERE id = v_staff;
    RETURN jsonb_build_object('ok', true, 'id', v_new, 'slug', v_slug, 'phone', v_phone);
END $function$;
REVOKE ALL ON FUNCTION public.sa_register_student(uuid, text, text, text, text, text, text, text, boolean, text, date, timestamptz) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sa_register_student(uuid, text, text, text, text, text, text, text, boolean, text, date, timestamptz) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public._op_upsert_person(p_staff uuid, p jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_id UUID; v_learner TEXT := public._op_txt(p, 'learner_id'); v_name TEXT := public._op_txt(p, 'name');
    v_phone TEXT := public._op_txt(p, 'phone'); v_key TEXT; v_age TEXT := public._op_txt(p, 'age_band');
    v_pc TEXT := public._op_yn(public._op_txt(p, 'parent_consent')); v_consent TEXT := public._op_yn(public._op_txt(p, 'consent'));
    v_first DATE := public._op_date(p ->> 'first_reached_on'); v_agent TEXT; v_row public.outreach_people; v_clean TEXT;
BEGIN
    IF v_name IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Full name is needed'); END IF;
    IF v_consent NOT IN ('Yes', 'No') OR v_consent IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Say Yes or No for "May Welile contact?"'); END IF;
    IF v_learner IS NOT NULL AND upper(v_learner) LIKE 'EXAMPLE%' THEN RETURN jsonb_build_object('ok', false, 'skip', true, 'error', 'Example row'); END IF;
    -- Under 18 without a parent's consent: keep name and school only, never the phone.
    IF v_age = 'Under 18' AND coalesce(v_pc, '') <> 'Yes' THEN v_phone := NULL; END IF;
    IF v_phone IS NULL AND coalesce(v_age, '') <> 'Under 18' THEN RETURN jsonb_build_object('ok', false, 'error', 'Phone is needed (only an Under 18 without parent consent may have no phone)'); END IF;

    -- find the row: by id, then learner id, then phone (one phone = one person)
    IF public._op_txt(p, 'id') IS NOT NULL THEN
        SELECT id INTO v_id FROM outreach_people WHERE id = (p ->> 'id')::uuid AND staff_id = p_staff;
        IF v_id IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Not on your list'); END IF;
    END IF;
    IF v_id IS NULL AND v_learner IS NOT NULL THEN SELECT id INTO v_id FROM outreach_people WHERE staff_id = p_staff AND lower(learner_id) = lower(v_learner); END IF;
    -- The phone must be a Uganda number. An old wrong number that is sent back unchanged is let through, so the rest of that row can still be edited.
    IF v_phone IS NOT NULL THEN
        v_clean := public._ug_phone(v_phone);
        IF v_clean IS NULL AND NOT EXISTS (SELECT 1 FROM outreach_people WHERE id = v_id AND trim(phone) = v_phone) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'error', public._ug_phone_help());
        END IF;
        v_phone := coalesce(v_clean, v_phone);
    END IF;
    v_key := public._op_key(v_phone);
    IF v_id IS NULL AND v_key IS NOT NULL THEN SELECT id INTO v_id FROM outreach_people WHERE staff_id = p_staff AND phone_key = v_key; END IF;
    -- the "Add person" form never overwrites someone already listed; the sheet upload does update them
    IF v_id IS NOT NULL AND coalesce(p ->> '_mode', '') = 'new' THEN
        RETURN jsonb_build_object('ok', false, 'exists', true, 'id', v_id, 'error', 'This person is already on your list. Open them from the list to update.');
    END IF;
    IF v_key IS NOT NULL AND EXISTS (SELECT 1 FROM outreach_people WHERE staff_id = p_staff AND phone_key = v_key AND id IS DISTINCT FROM v_id) THEN
        RETURN jsonb_build_object('ok', false, 'error', 'This phone is already on your list for another person');
    END IF;
    SELECT display_name INTO v_agent FROM staff_members WHERE id = p_staff;

    IF v_id IS NULL THEN
        IF v_first > public._op_today() OR v_first < date '2025-01-01' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'bad_date', 'error', 'Check the date first reached. It cannot be in the future or before 2025.');
        END IF;
        INSERT INTO outreach_people (staff_id, learner_id, name, phone, phone_key, sex, age_band, parent_consent, district, sub_county, village,
            latitude, longitude, occupation, smartphone, channel, reached_by, first_reached_on, consent, learnt, tags, feedback,
            account_opened, enrolled, completed, certificate_no, certificate_date, using_ai, got_job, outcome, follow_up)
        VALUES (p_staff, coalesce(v_learner, 'SOA-' || lpad(nextval('public.outreach_learner_seq')::text, 5, '0')), v_name, v_phone, v_key,
            public._op_txt(p, 'sex'), v_age, v_pc, public._op_txt(p, 'district'), public._op_txt(p, 'sub_county'), public._op_txt(p, 'village'),
            public._op_num(p ->> 'latitude'), public._op_num(p ->> 'longitude'), public._op_txt(p, 'occupation'), public._op_yn(public._op_txt(p, 'smartphone')),
            public._op_txt(p, 'channel'), coalesce(public._op_txt(p, 'reached_by'), v_agent), coalesce(v_first, public._op_today()), v_consent,
            public._op_txt(p, 'learnt'), public._op_txt(p, 'tags'), public._op_txt(p, 'feedback'),
            public._op_yn(public._op_txt(p, 'account_opened')), public._op_yn(public._op_txt(p, 'enrolled')), public._op_yn(public._op_txt(p, 'completed')),
            public._op_txt(p, 'certificate_no'), public._op_date(p ->> 'certificate_date'), public._op_yn(public._op_txt(p, 'using_ai')),
            public._op_yn(public._op_txt(p, 'got_job')), public._op_txt(p, 'outcome'), public._op_yn(public._op_txt(p, 'follow_up')))
        RETURNING * INTO v_row;
        RETURN jsonb_build_object('ok', true, 'id', v_row.id, 'learner_id', v_row.learner_id, 'created', true);
    END IF;

    -- update: a blank field in the update keeps what is there (rows are never wiped), and first_reached_on never changes
    UPDATE outreach_people SET
        learner_id = coalesce(v_learner, learner_id), name = v_name,
        phone = CASE WHEN v_age = 'Under 18' AND coalesce(v_pc, parent_consent, '') <> 'Yes' THEN NULL ELSE coalesce(v_phone, phone) END,
        phone_key = CASE WHEN v_age = 'Under 18' AND coalesce(v_pc, parent_consent, '') <> 'Yes' THEN NULL ELSE coalesce(v_key, phone_key) END,
        sex = coalesce(public._op_txt(p, 'sex'), sex), age_band = coalesce(v_age, age_band), parent_consent = coalesce(v_pc, parent_consent),
        district = coalesce(public._op_txt(p, 'district'), district), sub_county = coalesce(public._op_txt(p, 'sub_county'), sub_county),
        village = coalesce(public._op_txt(p, 'village'), village),
        latitude = coalesce(public._op_num(p ->> 'latitude'), latitude), longitude = coalesce(public._op_num(p ->> 'longitude'), longitude),
        occupation = coalesce(public._op_txt(p, 'occupation'), occupation), smartphone = coalesce(public._op_yn(public._op_txt(p, 'smartphone')), smartphone),
        channel = coalesce(public._op_txt(p, 'channel'), channel), reached_by = coalesce(public._op_txt(p, 'reached_by'), reached_by),
        consent = v_consent,
        learnt = coalesce(public._op_txt(p, 'learnt'), learnt), tags = coalesce(public._op_txt(p, 'tags'), tags), feedback = coalesce(public._op_txt(p, 'feedback'), feedback),
        account_opened = coalesce(public._op_yn(public._op_txt(p, 'account_opened')), account_opened),
        enrolled = coalesce(public._op_yn(public._op_txt(p, 'enrolled')), enrolled),
        completed = coalesce(public._op_yn(public._op_txt(p, 'completed')), completed),
        certificate_no = coalesce(public._op_txt(p, 'certificate_no'), certificate_no),
        certificate_date = coalesce(public._op_date(p ->> 'certificate_date'), certificate_date),
        using_ai = coalesce(public._op_yn(public._op_txt(p, 'using_ai')), using_ai), got_job = coalesce(public._op_yn(public._op_txt(p, 'got_job')), got_job),
        outcome = coalesce(public._op_txt(p, 'outcome'), outcome), follow_up = coalesce(public._op_yn(public._op_txt(p, 'follow_up')), follow_up),
        updated_at = now()
    WHERE id = v_id RETURNING * INTO v_row;
    RETURN jsonb_build_object('ok', true, 'id', v_row.id, 'learner_id', v_row.learner_id, 'created', false);
EXCEPTION WHEN unique_violation THEN
    RETURN jsonb_build_object('ok', false, 'error', 'This Learner ID or phone is already on your list');
END $function$;

CREATE OR REPLACE FUNCTION public._op_upsert_request(p_staff uuid, p jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_rid TEXT := public._op_txt(p, 'request_id'); v_type TEXT := lower(coalesce(public._op_txt(p, 'type'), ''));
    v_name TEXT := public._op_txt(p, 'name'); v_phone TEXT := public._op_txt(p, 'phone'); v_row outreach_requests; v_old outreach_requests; v_land TEXT := public._op_txt(p, 'landlord_phone');
BEGIN
    IF v_rid IS NOT NULL AND upper(v_rid) LIKE 'EXAMPLE%' THEN RETURN jsonb_build_object('ok', false, 'skip', true, 'error', 'Example row'); END IF;
    IF v_type NOT IN ('rent', 'job', 'partnership') THEN RETURN jsonb_build_object('ok', false, 'error', 'Type must be rent, job or partnership'); END IF;
    IF v_name IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Full name is needed'); END IF;
    IF public._op_txt(p, 'id') IS NOT NULL THEN
        SELECT request_id INTO v_rid FROM outreach_requests WHERE id = (p ->> 'id')::uuid AND staff_id = p_staff;
        IF v_rid IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Not one of your requests'); END IF;
    END IF;
    IF v_rid IS NOT NULL THEN SELECT * INTO v_old FROM outreach_requests WHERE staff_id = p_staff AND lower(request_id) = lower(v_rid); END IF;
    -- Uganda numbers only; an old wrong number sent back unchanged is let through. The landlord's phone may be left empty.
    IF public._ug_phone(v_phone) IS NULL AND (v_phone IS NULL OR v_phone IS DISTINCT FROM trim(v_old.phone)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'error', public._ug_phone_help());
    END IF;
    IF v_land IS NOT NULL AND public._ug_phone(v_land) IS NULL AND v_land IS DISTINCT FROM trim(v_old.landlord_phone) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'error', 'Landlord phone: ' || public._ug_phone_help());
    END IF;
    v_phone := coalesce(public._ug_phone(v_phone), v_phone); v_land := coalesce(public._ug_phone(v_land), v_land);
    IF v_old.id IS NOT NULL THEN
        -- its own UPDATE, so an old wrong number that is not being changed is never treated as a new one
        UPDATE outreach_requests q SET
            type = v_type, name = v_name, phone = v_phone, learner_id = coalesce(public._op_txt(p, 'learner_id'), q.learner_id),
            district = coalesce(public._op_txt(p, 'district'), q.district), area = coalesce(public._op_txt(p, 'area'), q.area),
            rent_amount = coalesce(public._op_num(p ->> 'rent_amount')::bigint, q.rent_amount), landlord_name = coalesce(public._op_txt(p, 'landlord_name'), q.landlord_name),
            landlord_phone = coalesce(v_land, q.landlord_phone), date = coalesce(public._op_date(p ->> 'date'), public._op_today()),
            note = coalesce(public._op_txt(p, 'note'), q.note), updated_at = now()
        WHERE q.id = v_old.id RETURNING * INTO v_row;
        RETURN jsonb_build_object('ok', true, 'id', v_row.id, 'request_id', v_row.request_id);
    END IF;
    INSERT INTO outreach_requests (staff_id, request_id, type, name, phone, learner_id, district, area, rent_amount, landlord_name, landlord_phone, date, note)
    VALUES (p_staff, coalesce(v_rid, 'REQ-' || lpad(nextval('public.outreach_request_seq')::text, 5, '0')), v_type, v_name, v_phone, public._op_txt(p, 'learner_id'),
            public._op_txt(p, 'district'), public._op_txt(p, 'area'), public._op_num(p ->> 'rent_amount')::bigint, public._op_txt(p, 'landlord_name'),
            v_land, coalesce(public._op_date(p ->> 'date'), public._op_today()), public._op_txt(p, 'note'))
    ON CONFLICT (staff_id, lower(request_id)) DO UPDATE SET
        type = EXCLUDED.type, name = EXCLUDED.name, phone = EXCLUDED.phone, learner_id = coalesce(EXCLUDED.learner_id, outreach_requests.learner_id),
        district = coalesce(EXCLUDED.district, outreach_requests.district), area = coalesce(EXCLUDED.area, outreach_requests.area),
        rent_amount = coalesce(EXCLUDED.rent_amount, outreach_requests.rent_amount), landlord_name = coalesce(EXCLUDED.landlord_name, outreach_requests.landlord_name),
        landlord_phone = coalesce(EXCLUDED.landlord_phone, outreach_requests.landlord_phone), date = EXCLUDED.date,
        note = coalesce(EXCLUDED.note, outreach_requests.note), updated_at = now()
    RETURNING * INTO v_row;
    RETURN jsonb_build_object('ok', true, 'id', v_row.id, 'request_id', v_row.request_id);
END $function$;

CREATE OR REPLACE FUNCTION public.sa_create_agent(p_name text, p_phone text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_name TEXT := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
    v_phone TEXT := public._ug_phone(p_phone);
    v_same public.staff_members;
    v_base TEXT; v_slug TEXT; v_code TEXT; v_id UUID; n INT := 1;
BEGIN
    IF NOT public._sa_can() THEN RAISE EXCEPTION 'Only the Marketing desk and agent supervisors can add agents here'; END IF;
    IF length(v_name) < 3 OR v_name !~ '[A-Za-z]' THEN
        RETURN jsonb_build_object('ok', false, 'message', 'Enter the agent''s full name.');
    END IF;
    IF v_phone IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'message', public._ug_phone_help());
    END IF;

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
END $function$;

CREATE OR REPLACE FUNCTION public.register_lead(p_name text, p_email text, p_phone text DEFAULT NULL::text, p_location text DEFAULT NULL::text, p_course_slug text DEFAULT NULL::text, p_course_title text DEFAULT NULL::text, p_source text DEFAULT 'website'::text, p_ref text DEFAULT NULL::text, p_consent boolean DEFAULT true, p_email_opt_in boolean DEFAULT true)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_email TEXT := lower(trim(coalesce(p_email, ''))); v_phone TEXT := public._ug_phone(p_phone); v_staff UUID;
BEGIN
    IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(v_email) > 254 THEN RETURN FALSE; END IF;
    -- No phone is fine here (the website sign-up does not ask for one). A wrong one is refused out loud.
    IF v_phone IS NULL AND trim(coalesce(p_phone, '')) <> '' THEN
        RAISE EXCEPTION USING ERRCODE = 'invalid_parameter_value', MESSAGE = public._ug_phone_help();
    END IF;
    IF p_ref IS NOT NULL AND length(trim(p_ref)) > 0 THEN v_staff := public.resolve_staff_ref(p_ref); END IF;
    INSERT INTO public.leads (full_name, email, phone, location, course_slug, course_title, source, staff_id, consent, email_opt_in)
    VALUES (left(nullif(trim(coalesce(p_name, '')), ''), 120), v_email, v_phone, left(nullif(trim(coalesce(p_location, '')), ''), 120),
            nullif(p_course_slug, ''), left(coalesce(nullif(trim(p_course_title), ''), 'General sign-up'), 120), left(coalesce(p_source, 'website'), 40), v_staff,
            coalesce(p_consent, true), coalesce(p_email_opt_in, true))
    ON CONFLICT (email, course_title) DO UPDATE SET
        full_name = coalesce(public.leads.full_name, EXCLUDED.full_name), phone = coalesce(public.leads.phone, EXCLUDED.phone),
        location = coalesce(public.leads.location, EXCLUDED.location), staff_id = coalesce(public.leads.staff_id, EXCLUDED.staff_id),
        email_opt_in = EXCLUDED.email_opt_in;
    RETURN TRUE;
EXCEPTION
    WHEN invalid_parameter_value THEN RAISE;   -- a wrong phone must reach the person, not be hidden
    WHEN OTHERS THEN RETURN FALSE;
END $function$;

CREATE OR REPLACE FUNCTION public.programme_register(p_slug text, p_name text, p_email text, p_phone text DEFAULT NULL::text, p_location text DEFAULT NULL::text, p_organisation text DEFAULT NULL::text, p_ref text DEFAULT NULL::text, p_consent boolean DEFAULT true)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE pr public.programmes%ROWTYPE; v_email TEXT := lower(trim(coalesce(p_email, ''))); v_ok BOOLEAN; v_uid UUID := auth.uid();
BEGIN
    SELECT * INTO pr FROM public.programmes WHERE slug = p_slug AND is_published;
    IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'error', 'We could not find that programme.'); END IF;
    IF NOT pr.registration_open THEN RETURN jsonb_build_object('ok', false, 'error', 'Registration for this programme is closed.'); END IF;
    IF length(trim(coalesce(p_name, ''))) < 2 THEN RETURN jsonb_build_object('ok', false, 'error', 'Please enter your full name.'); END IF;
    IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(v_email) > 254 THEN RETURN jsonb_build_object('ok', false, 'error', 'Please enter a valid email address.'); END IF;
    IF public._ug_phone(p_phone) IS NULL THEN RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'error', public._ug_phone_help()); END IF;
    v_ok := public.register_lead(p_name, v_email, p_phone, p_location, pr.slug, pr.short_title, 'programme', p_ref, coalesce(p_consent, true), true);
    IF NOT v_ok THEN RETURN jsonb_build_object('ok', false, 'error', 'Something went wrong. Please try again.'); END IF;
    UPDATE public.leads SET organisation = left(nullif(trim(coalesce(p_organisation, '')), ''), 120) WHERE email = v_email AND course_title = pr.short_title AND organisation IS NULL;
    IF v_uid IS NOT NULL THEN
        INSERT INTO public.learn_enrollments (user_id, course_slug, source) VALUES (v_uid, pr.slug, 'programme') ON CONFLICT DO NOTHING;
    END IF;
    RETURN jsonb_build_object('ok', true, 'enrolled', v_uid IS NOT NULL);
END $function$;

CREATE OR REPLACE FUNCTION public.supervisor_finalize_field_agent(p_email text, p_name text, p_phone text DEFAULT NULL::text, p_role text DEFAULT 'Field Agent'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_email TEXT := lower(trim(coalesce(p_email, '')));
    v_name TEXT := trim(coalesce(p_name, ''));
    v_phone TEXT := public._ug_phone(p_phone);
    v_role TEXT := coalesce(nullif(trim(coalesce(p_role, '')), ''), 'Field Agent');
    v_user UUID;
    v_existing public.staff_members;
    v_base TEXT;
    v_slug TEXT;
    v_code TEXT;
    v_new_id UUID;
    n INT := 0;
BEGIN
    IF NOT (public.is_admin() OR public.is_agent_supervisor()) THEN
        RAISE EXCEPTION 'not authorized';
    END IF;
    IF v_email = '' OR v_name = '' THEN
        RETURN jsonb_build_object('ok', false, 'message', 'Name and email are required.');
    END IF;

    IF v_phone IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'message', public._ug_phone_help());
    END IF;

    SELECT u.id INTO v_user FROM auth.users u WHERE lower(u.email) = v_email LIMIT 1;
    IF v_user IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'message', 'Auth account not found for that email.');
    END IF;

    -- Confirm email immediately so the field agent can sign in right away
    UPDATE auth.users
       SET email_confirmed_at = coalesce(email_confirmed_at, now())
     WHERE id = v_user;

    -- Mark profile as FIELD_AGENT (not a student)
    INSERT INTO public.profiles (id, email, full_name, phone, role, onboarding_complete)
    VALUES (v_user, v_email, v_name, v_phone, 'FIELD_AGENT', true)
    ON CONFLICT (id) DO UPDATE
        SET full_name = EXCLUDED.full_name,
            phone = coalesce(EXCLUDED.phone, public.profiles.phone),
            role = CASE WHEN upper(coalesce(public.profiles.role, '')) = 'ADMIN' THEN public.profiles.role ELSE 'FIELD_AGENT' END,
            onboarding_complete = true;

    SELECT * INTO v_existing FROM public.staff_members WHERE user_id = v_user LIMIT 1;
    IF FOUND THEN
        UPDATE public.staff_members
           SET display_name = v_name,
               role = v_role,
               phone = coalesce(v_phone, phone),
               agent_type = 'field_only',
               active = true
         WHERE id = v_existing.id;
        RETURN jsonb_build_object(
            'ok', true, 'existing', true, 'id', v_existing.id,
            'slug', v_existing.slug, 'staff_code', v_existing.staff_code,
            'name', v_name, 'email', v_email, 'agent_type', 'field_only'
        );
    END IF;

    v_base := left(regexp_replace(lower(split_part(v_name, ' ', 1)), '[^a-z0-9]', '', 'g'), 18);
    IF v_base = '' THEN v_base := 'agent'; END IF;
    v_slug := v_base;
    WHILE EXISTS (SELECT 1 FROM public.staff_members WHERE slug = v_slug) LOOP
        n := n + 1;
        v_slug := v_base || (n + 1)::text;
    END LOOP;
    v_code := 'FLD-' || upper(substr(md5(v_user::text), 1, 6));

    INSERT INTO public.staff_members (user_id, staff_code, slug, display_name, role, phone, active, agent_type, can_supervise_agents)
    VALUES (v_user, v_code, v_slug, v_name, v_role, v_phone, true, 'field_only', false)
    RETURNING id INTO v_new_id;

    RETURN jsonb_build_object(
        'ok', true, 'existing', false, 'id', v_new_id,
        'slug', v_slug, 'staff_code', v_code,
        'name', v_name, 'email', v_email, 'agent_type', 'field_only'
    );
END $function$;

CREATE OR REPLACE FUNCTION public.supervisor_make_student_agent(p_user_id uuid, p_role text DEFAULT 'Sales agent'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_email TEXT; v_name TEXT; v_phone TEXT; v_existing public.staff_members;
    v_base TEXT; v_slug TEXT; v_code TEXT; v_id UUID; n INT := 0;
    v_role TEXT := coalesce(nullif(trim(coalesce(p_role, '')), ''), 'Sales agent');
BEGIN
    IF NOT (public.is_admin() OR public.is_agent_supervisor()) THEN RAISE EXCEPTION 'not authorized'; END IF;
    SELECT lower(u.email) INTO v_email FROM auth.users u WHERE u.id = p_user_id;
    IF v_email IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'message', 'That student account was not found.');
    END IF;

    SELECT * INTO v_existing FROM public.staff_members WHERE user_id = p_user_id LIMIT 1;
    IF FOUND THEN
        UPDATE public.staff_members SET active = true WHERE id = v_existing.id;
        RETURN jsonb_build_object('ok', true, 'existing', true, 'id', v_existing.id, 'slug', v_existing.slug, 'staff_code', v_existing.staff_code,
                                  'name', v_existing.display_name, 'email', v_email, 'agent_type', v_existing.agent_type);
    END IF;

    SELECT coalesce(nullif(trim(p.full_name), ''), split_part(v_email, '@', 1)), public._ug_phone(p.phone)
      INTO v_name, v_phone FROM public.profiles p WHERE p.id = p_user_id;
    v_name := coalesce(v_name, split_part(v_email, '@', 1));

    v_base := left(regexp_replace(lower(split_part(v_name, ' ', 1)), '[^a-z0-9]', '', 'g'), 20);
    IF v_base = '' THEN v_base := 'agent'; END IF;
    v_slug := v_base;
    WHILE EXISTS (SELECT 1 FROM public.staff_members WHERE slug = v_slug) LOOP
        n := n + 1; v_slug := v_base || (n + 1)::text;
    END LOOP;
    v_code := 'AGT-' || upper(substr(md5(p_user_id::text), 1, 6));

    INSERT INTO public.staff_members (user_id, staff_code, slug, display_name, role, phone, active, agent_type, can_supervise_agents)
    VALUES (p_user_id, v_code, v_slug, v_name, v_role, v_phone, true, 'student_agent', false)
    RETURNING id INTO v_id;

    RETURN jsonb_build_object('ok', true, 'existing', false, 'id', v_id, 'slug', v_slug, 'staff_code', v_code,
                              'name', v_name, 'email', v_email, 'agent_type', 'student_agent');
END $function$;

CREATE OR REPLACE FUNCTION public.admin_register_walk_in(p_name text, p_phone text, p_email text DEFAULT NULL::text, p_location text DEFAULT NULL::text, p_lessons integer[] DEFAULT '{}'::integer[], p_date date DEFAULT NULL::date, p_note text DEFAULT NULL::text, p_course text DEFAULT 'ai-fundamentals'::text, p_fee integer DEFAULT NULL::integer, p_paid integer DEFAULT NULL::integer, p_start date DEFAULT NULL::date, p_intake text DEFAULT NULL::text, p_enquiry_id uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_staff UUID := public.current_staff_id();
    v_digits TEXT := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');
    v_phone TEXT;
    v_email TEXT := nullif(lower(trim(coalesce(p_email, ''))), '');
    v_key TEXT;
    v_exists BOOLEAN := false;
    v_created BOOLEAN := false;
    v_lesson INT;
    v_course public.hq_courses;
    v_title TEXT;
BEGIN
    IF NOT public._can_manage_physical_attendance() THEN RAISE EXCEPTION 'not authorized'; END IF;
    IF v_staff IS NULL THEN RAISE EXCEPTION 'You need an active agent profile to register people. Ask an admin to add you as an agent.'; END IF;
    IF coalesce(trim(p_name), '') = '' THEN RAISE EXCEPTION 'name required'; END IF;
    SELECT * INTO v_course FROM public.hq_courses WHERE slug = coalesce(nullif(p_course, ''), 'ai-fundamentals') AND active;
    IF NOT FOUND THEN RAISE EXCEPTION 'that course is not open for enrolment at HQ'; END IF;
    v_title := CASE WHEN v_course.slug = 'ai-fundamentals' THEN 'AI Fundamentals (free)' ELSE v_course.title END;
    v_phone := public._ug_phone(p_phone);
    -- Someone already registered with an old wrong or foreign number can still be enrolled at HQ
    IF v_phone IS NULL THEN SELECT r.phone INTO v_phone FROM public.staff_registrations r WHERE r.phone = v_digits; END IF;
    IF v_phone IS NULL THEN RAISE EXCEPTION '%', public._ug_phone_help(); END IF;
    v_key := coalesce(v_email, 'tel:' || v_phone);
    SELECT EXISTS (
        SELECT 1 FROM public.staff_registrations r WHERE r.phone = v_phone OR (v_email IS NOT NULL AND lower(r.email) = v_email)
    ) OR (v_email IS NOT NULL AND (
        EXISTS (SELECT 1 FROM public.leads l WHERE lower(l.email) = v_email)
        OR EXISTS (SELECT 1 FROM auth.users u WHERE lower(u.email) = v_email)))
    INTO v_exists;
    IF NOT v_exists THEN
        INSERT INTO public.staff_registrations (registered_by_staff_id, full_name, email, phone, course_slug, course_title, campaign, notes, consent_contact, location, status)
        VALUES (v_staff, left(trim(p_name), 120), v_email, v_phone, v_course.slug, v_title, 'hq_walk_in', left(p_note, 500), true,
                nullif(trim(coalesce(p_location, '')), ''), 'registered');
        v_created := true;
    ELSE
        IF v_email IS NULL THEN
            SELECT coalesce(nullif(lower(r.email), ''), 'tel:' || r.phone) INTO v_key
              FROM public.staff_registrations r WHERE r.phone = v_phone LIMIT 1;
            v_key := coalesce(v_key, 'tel:' || v_phone);
        END IF;
    END IF;
    PERFORM public.admin_hq_enrol(v_key, trim(p_name), v_email, v_phone, v_course.slug, p_fee, p_paid, p_start, p_intake, p_note, 'walk_in');
    FOREACH v_lesson IN ARRAY coalesce(p_lessons, '{}'::int[]) LOOP
        IF v_lesson BETWEEN 1 AND v_course.lessons_count THEN
            PERFORM public.admin_set_hq_attendance(v_key, trim(p_name), v_email, v_phone, v_lesson, 'present', p_date, v_course.slug, NULL);
        END IF;
    END LOOP;
    IF p_enquiry_id IS NOT NULL THEN
        UPDATE public.hq_enquiries SET outcome = 'registered', converted_key = v_key, updated_at = now() WHERE id = p_enquiry_id;
    END IF;
    RETURN jsonb_build_object('ok', true, 'key', v_key, 'created', v_created, 'already_registered', v_exists, 'course', v_course.slug);
END $function$;

CREATE OR REPLACE FUNCTION public.admin_import_paper_forms(p_rows jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_row JSONB;
    v_i INT := 0;
    v_name TEXT;
    v_phone TEXT;
    v_email TEXT;
    v_loc TEXT;
    v_note TEXT;
    v_on DATE;
    v_agent UUID;
    v_agent_name TEXT;
    v_existing public.staff_registrations;
    v_who TEXT;
    v_inserted INT := 0;
    v_skipped JSONB := '[]'::jsonb;
    v_stamp TIMESTAMPTZ;
BEGIN
    IF NOT public._can_manage_physical_attendance() THEN RAISE EXCEPTION 'not authorized'; END IF;
    IF p_rows IS NULL OR jsonb_typeof(p_rows) <> 'array' THEN RAISE EXCEPTION 'rows must be a list'; END IF;
    IF jsonb_array_length(p_rows) > 300 THEN RAISE EXCEPTION 'send at most 300 forms at a time'; END IF;
    FOR v_row IN SELECT * FROM jsonb_array_elements(p_rows) LOOP
        v_i := v_i + 1;
        v_name := nullif(trim(coalesce(v_row->>'name', '')), '');
        v_email := nullif(lower(trim(coalesce(v_row->>'email', ''))), '');
        v_loc := nullif(trim(coalesce(v_row->>'location', '')), '');
        v_note := nullif(trim(coalesce(v_row->>'note', '')), '');
        v_agent := nullif(v_row->>'agent_id', '')::uuid;
        BEGIN v_on := nullif(v_row->>'registered_on', '')::date; EXCEPTION WHEN OTHERS THEN v_on := NULL; END;
        IF v_name IS NULL OR length(v_name) < 2 THEN
            v_skipped := v_skipped || jsonb_build_object('row', v_i, 'name', v_name, 'reason', 'Name is missing.'); CONTINUE;
        END IF;
        v_phone := public._ug_phone(v_row->>'phone');
        IF v_phone IS NULL THEN
            v_skipped := v_skipped || jsonb_build_object('row', v_i, 'name', v_name, 'reason', public._ug_phone_help()); CONTINUE;
        END IF;
        IF v_email IS NOT NULL AND v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
            v_skipped := v_skipped || jsonb_build_object('row', v_i, 'name', v_name, 'reason', 'Email does not look right.'); CONTINUE;
        END IF;
        IF v_on IS NULL OR v_on > (now() AT TIME ZONE 'Africa/Kampala')::date OR v_on < date '2025-01-01' THEN
            v_skipped := v_skipped || jsonb_build_object('row', v_i, 'name', v_name, 'reason', 'Registration date is missing or not valid.'); CONTINUE;
        END IF;
        SELECT s.display_name INTO v_agent_name FROM public.staff_members s WHERE s.id = v_agent;
        IF v_agent IS NULL OR v_agent_name IS NULL THEN
            v_skipped := v_skipped || jsonb_build_object('row', v_i, 'name', v_name, 'reason', 'Agent was not chosen.'); CONTINUE;
        END IF;
        IF v_email IS NOT NULL AND EXISTS (SELECT 1 FROM public.profiles pr WHERE lower(pr.email) = v_email) THEN
            v_skipped := v_skipped || jsonb_build_object('row', v_i, 'name', v_name, 'reason', 'Already has an account with this email.'); CONTINUE;
        END IF;
        SELECT r.* INTO v_existing FROM public.staff_registrations r
         WHERE r.phone = v_phone OR (v_email IS NOT NULL AND lower(r.email) = v_email)
         ORDER BY (r.phone = v_phone) DESC LIMIT 1;
        IF FOUND THEN
            SELECT display_name INTO v_who FROM public.staff_members WHERE id = v_existing.registered_by_staff_id;
            v_skipped := v_skipped || jsonb_build_object('row', v_i, 'name', v_name,
                'reason', 'Already registered as ' || coalesce(v_existing.full_name, 'someone') || ' by ' || coalesce(v_who, 'an agent')
                          || ' on ' || to_char(v_existing.created_at AT TIME ZONE 'Africa/Kampala', 'DD Mon YYYY') || '.');
            CONTINUE;
        END IF;
        v_stamp := ((v_on::timestamp + interval '12 hours') AT TIME ZONE 'Africa/Kampala');
        INSERT INTO public.staff_registrations (created_at, registered_by_staff_id, full_name, email, phone, course_slug, course_title, campaign, notes, consent_contact, location, status)
        VALUES (v_stamp, v_agent, left(v_name, 120), v_email, v_phone, 'ai-fundamentals', 'AI Fundamentals (free)', 'paper_form',
                left(coalesce(v_note, 'Paper form'), 500), true, v_loc, 'registered');
        v_inserted := v_inserted + 1;
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'inserted', v_inserted, 'skipped', v_skipped, 'total', v_i);
END $function$;

CREATE OR REPLACE FUNCTION public.submit_outreach_registration(p_row jsonb)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  r public.courses;
begin
  if p_row is null or jsonb_typeof(p_row) <> 'object' then
    raise exception 'Invalid registration';
  end if;
  if length(p_row::text) > 200000 then
    raise exception 'Registration too large';
  end if;
  r := jsonb_populate_record(null::public.courses, p_row);
  if r.id is null then
    raise exception 'Registration id is required';
  end if;
  if coalesce(p_row #>> '{sections,outreach_record,full_name}', '') = '' then
    raise exception 'Name is required';
  end if;

  if public._ug_phone(p_row #>> '{sections,outreach_record,phone}') is null then
    raise exception using errcode = 'invalid_parameter_value', message = public._ug_phone_help();
  end if;
  if trim(coalesce(p_row #>> '{sections,outreach_record,guardian_phone}', '')) <> '' and public._ug_phone(p_row #>> '{sections,outreach_record,guardian_phone}') is null then
    raise exception using errcode = 'invalid_parameter_value', message = 'Parent or guardian phone: ' || public._ug_phone_help();
  end if;

  insert into public.courses (id, title, category, instructor, instructor_email, duration, description, price,
                              status, is_draft, is_verified, platform, "accessTier", sections)
  values (r.id, r.title, '__OUTREACH_REGISTRATION__', r.instructor, coalesce(r.instructor_email, ''), r.duration,
          r.description, r.price, coalesce(r.status, 'NEW'), true, false, coalesce(r.platform, 'Welile'),
          coalesce(r."accessTier", 'PAID'), r.sections)
  on conflict (id) do nothing;
  return true;
end;
$function$;

-- ---- Correcting wrong numbers ----------------------------------------------------------------------------------------
-- Every correction is written down (old and new number, who, when), so a mistake can be undone.
CREATE TABLE IF NOT EXISTS public.phone_corrections (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    at timestamptz NOT NULL DEFAULT now(),
    by_user uuid,
    staff_id uuid NOT NULL,
    kind text NOT NULL,
    row_id uuid NOT NULL,
    old_phone text,
    new_phone text NOT NULL
);
ALTER TABLE public.phone_corrections ENABLE ROW LEVEL SECURITY;   -- no policies: only the functions below write to it
REVOKE ALL ON public.phone_corrections FROM PUBLIC, anon, authenticated;

-- People without an email are followed up under 'tel:<phone>'. When the number changes, that history moves with it.
CREATE FUNCTION public._phone_rekey(p_old text, p_new text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE o TEXT := 'tel:' || p_old; n TEXT := 'tel:' || p_new; t TEXT[];
BEGIN
    FOREACH t SLICE 1 IN ARRAY ARRAY[['registration_followups', 'key'], ['call_log', 'person_key'], ['call_list_last', 'person_key'],
                                     ['hq_enrolments', 'person_key'], ['physical_lesson_attendance', 'person_key'], ['learner_ids', 'key'], ['hq_enquiries', 'converted_key']] LOOP
        BEGIN
            EXECUTE format('UPDATE public.%I SET %I = $1 WHERE %I = $2', t[1], t[2], t[2]) USING n, o;
        EXCEPTION WHEN unique_violation THEN NULL;   -- the new number already has its own record there: leave both
        END;
    END LOOP;
END $function$;

CREATE FUNCTION public._wrong_phone(p text)
 RETURNS boolean LANGUAGE sql IMMUTABLE
AS $function$ SELECT trim(coalesce(p, '')) <> '' AND public._ug_phone(p) IS NULL AND NOT public._foreign_phone(p) $function$;

CREATE FUNCTION public._phone_fixes(p_staff uuid)
 RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
    SELECT coalesce(jsonb_agg(jsonb_build_object('kind', kind, 'id', id, 'name', name, 'phone', phone, 'registered_on', day) ORDER BY day DESC, name), '[]'::jsonb)
    FROM (
        SELECT 'registration' AS kind, r.id, r.full_name AS name, r.phone, (r.created_at AT TIME ZONE 'Africa/Kampala')::date AS day
          FROM staff_registrations r WHERE r.registered_by_staff_id = p_staff AND public._wrong_phone(r.phone)
        UNION ALL
        SELECT 'person', o.id, o.name, o.phone, o.first_reached_on
          FROM outreach_people o WHERE o.staff_id = p_staff AND public._wrong_phone(o.phone)
           AND NOT EXISTS (SELECT 1 FROM staff_registrations r WHERE r.registered_by_staff_id = p_staff AND public._wrong_phone(r.phone) AND public._op_key(r.phone) = o.phone_key)
    ) x
$function$;

-- Changes the phone and nothing else: on the registration and on the same person's outreach row, together or not at all.
CREATE FUNCTION public._fix_phone(p_staff uuid, p_kind text, p_id uuid, p_phone text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
    v_new TEXT := public._ug_phone(p_phone); v_old TEXT; v_person UUID; v_person_old TEXT;
    c_office CONSTANT TEXT := 'This number is already used for another registration. Please ask the office to help with this one.';
BEGIN
    IF v_new IS NULL THEN RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'message', public._ug_phone_help()); END IF;
    IF p_kind = 'registration' THEN
        SELECT phone INTO v_old FROM staff_registrations WHERE id = p_id AND registered_by_staff_id = p_staff FOR UPDATE;
    ELSIF p_kind = 'person' THEN
        SELECT phone INTO v_old FROM outreach_people WHERE id = p_id AND staff_id = p_staff FOR UPDATE;
    END IF;
    IF v_old IS NULL THEN RETURN jsonb_build_object('ok', false, 'code', 'not_yours', 'message', 'This person is not on your list.'); END IF;
    IF public._ug_phone(v_old) IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'already_right', 'message', 'This number is already in the right format. Ask the office if it still needs to change.');
    END IF;
    IF p_kind = 'registration' THEN
        IF EXISTS (SELECT 1 FROM staff_registrations WHERE phone IN (v_new, '0' || right(v_new, 9), right(v_new, 9)) AND id <> p_id) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'clash', 'message', c_office);
        END IF;
        SELECT id, phone INTO v_person, v_person_old FROM outreach_people
         WHERE staff_id = p_staff AND phone_key = public._op_key(v_old) AND public._ug_phone(phone) IS NULL FOR UPDATE;
    ELSE
        v_person := p_id; v_person_old := v_old;
    END IF;
    IF v_person IS NOT NULL AND EXISTS (SELECT 1 FROM outreach_people WHERE staff_id = p_staff AND phone_key = right(v_new, 9) AND id <> v_person) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'clash', 'message', c_office);
    END IF;
    IF p_kind = 'registration' THEN
        UPDATE staff_registrations SET phone = v_new WHERE id = p_id;
        INSERT INTO phone_corrections (by_user, staff_id, kind, row_id, old_phone, new_phone) VALUES (auth.uid(), p_staff, 'registration', p_id, v_old, v_new);
        PERFORM public._phone_rekey(v_old, v_new);
    END IF;
    IF v_person IS NOT NULL THEN
        UPDATE outreach_people SET phone = v_new, phone_key = right(v_new, 9), updated_at = now() WHERE id = v_person;
        INSERT INTO phone_corrections (by_user, staff_id, kind, row_id, old_phone, new_phone) VALUES (auth.uid(), p_staff, 'person', v_person, v_person_old, v_new);
    END IF;
    RETURN jsonb_build_object('ok', true, 'phone', v_new);
EXCEPTION WHEN unique_violation THEN
    RETURN jsonb_build_object('ok', false, 'code', 'clash', 'message', c_office);
END $function$;

-- For the signed-in agent
CREATE FUNCTION public.staff_phone_fixes()
 RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$ SELECT public._phone_fixes(public.current_staff_id()) $function$;
CREATE FUNCTION public.staff_fix_phone(p_kind text, p_id uuid, p_phone text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_staff UUID := public.current_staff_id();
BEGIN
    IF v_staff IS NULL THEN RAISE EXCEPTION 'not a staff member'; END IF;
    RETURN public._fix_phone(v_staff, p_kind, p_id, p_phone);
END $function$;

-- For the desk that registers for an agent without a login
CREATE FUNCTION public.sa_phone_fixes(p_staff uuid)
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$ BEGIN RETURN public._phone_fixes(public._sa_agent(p_staff)); END $function$;
CREATE FUNCTION public.sa_fix_phone(p_staff uuid, p_kind text, p_id uuid, p_phone text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$ BEGIN RETURN public._fix_phone(public._sa_agent(p_staff), p_kind, p_id, p_phone); END $function$;

-- ---- A person's own number: asked once at sign-in, only when we do not have a good one ---------------------------------
CREATE FUNCTION public.my_phone_status()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_uid UUID := auth.uid(); v_role TEXT; v_email TEXT; v_staff BOOLEAN; v_all TEXT[];
BEGIN
    SELECT upper(coalesce(p.role, '')), lower(u.email) INTO v_role, v_email FROM profiles p JOIN auth.users u ON u.id = p.id WHERE p.id = v_uid;
    IF NOT FOUND THEN RETURN jsonb_build_object('ask', false); END IF;
    v_staff := public.current_staff_id() IS NOT NULL;
    IF v_role IN ('ADMIN', 'INSTRUCTOR') AND NOT v_staff THEN RETURN jsonb_build_object('ask', false); END IF;
    -- everywhere this person's number may already be
    SELECT array_agg(x.phone) INTO v_all FROM (
        SELECT phone FROM profiles WHERE id = v_uid
        UNION ALL SELECT phone FROM staff_members WHERE user_id = v_uid
        UNION ALL SELECT raw_user_meta_data ->> 'phone' FROM auth.users WHERE id = v_uid
        UNION ALL SELECT phone FROM staff_registrations WHERE profile_id = v_uid OR lower(email) = v_email
        UNION ALL SELECT phone FROM leads WHERE lower(email) = v_email
    ) x WHERE trim(coalesce(x.phone, '')) <> '';
    IF EXISTS (SELECT 1 FROM unnest(v_all) n WHERE public._ug_phone(n) IS NOT NULL OR public._foreign_phone(n)) THEN RETURN jsonb_build_object('ask', false); END IF;
    RETURN jsonb_build_object('ask', true, 'reason', CASE WHEN v_all IS NULL THEN 'missing' ELSE 'wrong' END, 'phone', v_all[1]);
END $function$;
CREATE FUNCTION public.save_my_phone(p_phone text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_new TEXT := public._ug_phone(p_phone);
BEGIN
    IF auth.uid() IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
    IF v_new IS NULL THEN RETURN jsonb_build_object('ok', false, 'code', 'bad_phone', 'message', public._ug_phone_help()); END IF;
    UPDATE profiles SET phone = v_new WHERE id = auth.uid();
    IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'message', 'Could not save. Please try again.'); END IF;
    UPDATE staff_members SET phone = v_new WHERE user_id = auth.uid() AND public._ug_phone(phone) IS NULL;
    RETURN jsonb_build_object('ok', true, 'phone', v_new);
END $function$;

-- ---- Who may call what -----------------------------------------------------------------------------------------------
REVOKE ALL ON FUNCTION public._phone_rekey(text, text), public._phone_fixes(uuid), public._fix_phone(uuid, text, uuid, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.staff_phone_fixes(), public.staff_fix_phone(text, uuid, text), public.sa_phone_fixes(uuid), public.sa_fix_phone(uuid, text, uuid, text),
    public.my_phone_status(), public.save_my_phone(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.staff_phone_fixes(), public.staff_fix_phone(text, uuid, text), public.sa_phone_fixes(uuid), public.sa_fix_phone(uuid, text, uuid, text),
    public.my_phone_status(), public.save_my_phone(text) TO authenticated, service_role;
NOTIFY pgrst, 'reload schema';
COMMIT;
