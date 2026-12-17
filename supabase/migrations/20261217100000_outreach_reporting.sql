-- =============================================================================
-- Agent outreach reporting, in the shape of the "Weekly Outreach Template" workbook.
--
-- ADDITIVE ONLY. Three new tables (one per template sheet: People, Lessons, Requests) and new functions.
-- No existing table, column, policy or function is changed. The agent's Register form, staff_registrations,
-- stats, points and leaderboard are untouched.
--
-- Column names are the template's grey "system name" row, in the same order, so the Excel export and import
-- are a straight copy.
--
-- Who can do what (all through the functions below; the tables are closed to direct access):
--   * any active agent (staff_members row linked to the signed-in user): read and write ONLY their own rows
--   * CEO, COO and Marketing desks and admins: read the roll-up for all agents or one agent
--   * COO desk and admins: mark rent requests as sent to Tenant Ops
-- Dates are Kampala calendar dates. A week is Monday to Sunday.
-- =============================================================================

-- 1. Tables ---------------------------------------------------------------------------------------------------
CREATE SEQUENCE IF NOT EXISTS public.outreach_learner_seq;
CREATE SEQUENCE IF NOT EXISTS public.outreach_request_seq;

CREATE TABLE IF NOT EXISTS public.outreach_people (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID NOT NULL REFERENCES public.staff_members(id) ON DELETE RESTRICT,
    learner_id TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,                                   -- as typed, e.g. 0772123456
    phone_key TEXT,                               -- last 9 digits, used to match the same person
    sex TEXT,
    age_band TEXT,
    parent_consent TEXT,
    district TEXT,
    sub_county TEXT,
    village TEXT,
    latitude NUMERIC(9, 6),
    longitude NUMERIC(9, 6),
    occupation TEXT,
    smartphone TEXT,
    channel TEXT,
    reached_by TEXT,
    first_reached_on DATE NOT NULL DEFAULT ((now() AT TIME ZONE 'Africa/Kampala')::date),
    consent TEXT NOT NULL CHECK (consent IN ('Yes', 'No')),
    learnt TEXT,
    tags TEXT,
    feedback TEXT,
    account_opened TEXT,
    enrolled TEXT,
    completed TEXT,
    certificate_no TEXT,
    certificate_date DATE,
    using_ai TEXT,
    got_job TEXT,
    outcome TEXT,
    follow_up TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_outreach_people_learner ON public.outreach_people (staff_id, lower(learner_id));
CREATE UNIQUE INDEX IF NOT EXISTS uq_outreach_people_phone ON public.outreach_people (staff_id, phone_key) WHERE phone_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_outreach_people_first ON public.outreach_people (first_reached_on);
CREATE INDEX IF NOT EXISTS idx_outreach_people_key ON public.outreach_people (phone_key);

CREATE TABLE IF NOT EXISTS public.outreach_lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID NOT NULL REFERENCES public.staff_members(id) ON DELETE RESTRICT,
    person_id UUID REFERENCES public.outreach_people(id) ON DELETE SET NULL,
    learner_id TEXT,
    phone TEXT,
    course TEXT NOT NULL,
    lesson TEXT,
    date DATE NOT NULL,
    mode TEXT,
    teacher TEXT,
    quiz_score NUMERIC(5, 1) CHECK (quiz_score IS NULL OR (quiz_score >= 0 AND quiz_score <= 100)),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_outreach_lessons ON public.outreach_lessons
    (staff_id, coalesce(person_id::text, lower(coalesce(learner_id, '')) || '|' || coalesce(phone, '')), lower(course), lower(coalesce(lesson, '')), date);
CREATE INDEX IF NOT EXISTS idx_outreach_lessons_date ON public.outreach_lessons (date);

CREATE TABLE IF NOT EXISTS public.outreach_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID NOT NULL REFERENCES public.staff_members(id) ON DELETE RESTRICT,
    request_id TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('rent', 'job', 'partnership')),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    learner_id TEXT,
    district TEXT,
    area TEXT,
    rent_amount BIGINT CHECK (rent_amount IS NULL OR rent_amount >= 0),
    landlord_name TEXT,
    landlord_phone TEXT,
    date DATE NOT NULL DEFAULT ((now() AT TIME ZONE 'Africa/Kampala')::date),
    note TEXT,
    coo_status TEXT NOT NULL DEFAULT 'new' CHECK (coo_status IN ('new', 'sent_to_tenant_ops', 'closed')),
    coo_note TEXT,
    handled_by TEXT,
    handled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_outreach_requests ON public.outreach_requests (staff_id, lower(request_id));
CREATE INDEX IF NOT EXISTS idx_outreach_requests_date ON public.outreach_requests (date);

ALTER TABLE public.outreach_people ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outreach_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outreach_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.outreach_people, public.outreach_lessons, public.outreach_requests FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.outreach_learner_seq, public.outreach_request_seq FROM PUBLIC, anon, authenticated;

-- 2. Helpers --------------------------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public._op_today() RETURNS DATE
LANGUAGE sql STABLE AS $$ SELECT (now() AT TIME ZONE 'Africa/Kampala')::date $$;

CREATE OR REPLACE FUNCTION public._op_key(p_phone TEXT) RETURNS TEXT
LANGUAGE sql IMMUTABLE AS $$
    SELECT CASE WHEN length(d) >= 9 THEN right(d, 9) END FROM (SELECT regexp_replace(coalesce(p_phone, ''), '\D', '', 'g') AS d) x
$$;

CREATE OR REPLACE FUNCTION public._op_txt(p JSONB, k TEXT) RETURNS TEXT
LANGUAGE sql IMMUTABLE AS $$ SELECT nullif(trim(coalesce(p ->> k, '')), '') $$;

-- Yes/No style answers: accept yes/y/true/1 and no/n/false/0, keep anything else as typed.
CREATE OR REPLACE FUNCTION public._op_yn(p TEXT) RETURNS TEXT
LANGUAGE sql IMMUTABLE AS $$
    SELECT CASE WHEN p IS NULL OR trim(p) = '' THEN NULL
                WHEN lower(trim(p)) IN ('yes', 'y', 'true', '1') THEN 'Yes'
                WHEN lower(trim(p)) IN ('no', 'n', 'false', '0') THEN 'No'
                ELSE trim(p) END
$$;

-- Dates may arrive as 2026-12-15, 15/12/2026 or an Excel serial number.
CREATE OR REPLACE FUNCTION public._op_date(p TEXT) RETURNS DATE
LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE s TEXT := nullif(trim(coalesce(p, '')), '');
BEGIN
    IF s IS NULL THEN RETURN NULL; END IF;
    IF s ~ '^\d{4}-\d{2}-\d{2}' THEN RETURN left(s, 10)::date; END IF;
    IF s ~ '^\d{1,2}/\d{1,2}/\d{4}$' THEN RETURN to_date(s, 'DD/MM/YYYY'); END IF;
    IF s ~ '^\d{4,5}(\.\d+)?$' THEN RETURN DATE '1899-12-30' + floor(s::numeric)::int; END IF;
    RETURN NULL;
EXCEPTION WHEN others THEN RETURN NULL;
END $$;

CREATE OR REPLACE FUNCTION public._op_num(p TEXT) RETURNS NUMERIC
LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE s TEXT := regexp_replace(coalesce(p, ''), '[^0-9.\-]', '', 'g');
BEGIN
    IF s = '' OR s = '-' OR s = '.' THEN RETURN NULL; END IF;
    RETURN s::numeric;
EXCEPTION WHEN others THEN RETURN NULL;
END $$;

CREATE OR REPLACE FUNCTION public._op_staff() RETURNS UUID
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v UUID := public.current_staff_id();
BEGIN
    IF v IS NULL THEN RAISE EXCEPTION 'Only agents can use the outreach report'; END IF;
    RETURN v;
END $$;

CREATE OR REPLACE FUNCTION public._op_can_read_all() RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT public.is_admin() OR coalesce(public.my_workspace() IN ('ceo', 'coo', 'marketing'), false)
$$;

REVOKE ALL ON FUNCTION public._op_staff(), public._op_can_read_all() FROM PUBLIC, anon;

-- What Welile already knows about a phone: account, enrolment, completion, certificate.
CREATE OR REPLACE FUNCTION public._op_system(p_keys TEXT[])
RETURNS TABLE (phone_key TEXT, account_opened BOOLEAN, enrolled BOOLEAN, completed BOOLEAN, certificate_no TEXT, certificate_date DATE)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    WITH prof AS (
        SELECT public._op_key(p.phone) AS k, p.id
        FROM public.profiles p
        WHERE public._op_key(p.phone) = ANY (p_keys)
    ),
    sreg AS (
        SELECT public._op_key(sr.phone) AS k, sr.profile_id AS id
        FROM public.staff_registrations sr
        WHERE sr.profile_id IS NOT NULL AND public._op_key(sr.phone) = ANY (p_keys)
    ),
    ids AS (SELECT k, id FROM prof UNION SELECT k, id FROM sreg)
    SELECT i.k,
           true,
           EXISTS (SELECT 1 FROM public.learn_enrollments e WHERE e.user_id IN (SELECT id FROM ids j WHERE j.k = i.k)),
           EXISTS (SELECT 1 FROM public.learn_enrollments e WHERE e.completed_at IS NOT NULL AND e.user_id IN (SELECT id FROM ids j WHERE j.k = i.k))
             OR EXISTS (SELECT 1 FROM public.learn_certificates c WHERE c.status = 'valid' AND c.user_id IN (SELECT id FROM ids j WHERE j.k = i.k)),
           (SELECT c.id FROM public.learn_certificates c WHERE c.status = 'valid' AND c.user_id IN (SELECT id FROM ids j WHERE j.k = i.k) ORDER BY c.issued_at LIMIT 1),
           (SELECT (c.issued_at AT TIME ZONE 'Africa/Kampala')::date FROM public.learn_certificates c WHERE c.status = 'valid' AND c.user_id IN (SELECT id FROM ids j WHERE j.k = i.k) ORDER BY c.issued_at LIMIT 1)
    FROM (SELECT DISTINCT k FROM ids) i
$$;
REVOKE ALL ON FUNCTION public._op_system(TEXT[]) FROM PUBLIC, anon, authenticated;

-- One person as the template row (system facts fill the blanks: what Welile knows wins over "No").
CREATE OR REPLACE FUNCTION public._op_person_json(p public.outreach_people, s JSONB, agent_name TEXT) RETURNS JSONB
LANGUAGE sql STABLE AS $$
    SELECT jsonb_build_object(
        'id', p.id, 'staff_id', p.staff_id, 'agent', agent_name,
        'learner_id', p.learner_id, 'name', p.name, 'phone', p.phone, 'sex', p.sex, 'age_band', p.age_band,
        'parent_consent', p.parent_consent, 'district', p.district, 'sub_county', p.sub_county, 'village', p.village,
        'latitude', p.latitude, 'longitude', p.longitude, 'occupation', p.occupation, 'smartphone', p.smartphone,
        'channel', p.channel, 'reached_by', p.reached_by, 'first_reached_on', p.first_reached_on, 'consent', p.consent,
        'learnt', p.learnt, 'tags', p.tags, 'feedback', p.feedback,
        'account_opened', CASE WHEN coalesce((s ->> 'account_opened')::boolean, false) THEN 'Yes' ELSE p.account_opened END,
        'enrolled', CASE WHEN coalesce((s ->> 'enrolled')::boolean, false) THEN 'Yes' ELSE p.enrolled END,
        'completed', CASE WHEN coalesce((s ->> 'completed')::boolean, false) THEN 'Yes' ELSE p.completed END,
        'certificate_no', coalesce(p.certificate_no, s ->> 'certificate_no'),
        'certificate_date', coalesce(p.certificate_date, (s ->> 'certificate_date')::date),
        'using_ai', p.using_ai, 'got_job', p.got_job, 'outcome', p.outcome, 'follow_up', p.follow_up,
        'created_at', p.created_at, 'updated_at', p.updated_at)
$$;

-- 3. Saving (shared by the forms and the sheet upload) ----------------------------------------------------------
CREATE OR REPLACE FUNCTION public._op_upsert_person(p_staff UUID, p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_id UUID; v_learner TEXT := public._op_txt(p, 'learner_id'); v_name TEXT := public._op_txt(p, 'name');
    v_phone TEXT := public._op_txt(p, 'phone'); v_key TEXT; v_age TEXT := public._op_txt(p, 'age_band');
    v_pc TEXT := public._op_yn(public._op_txt(p, 'parent_consent')); v_consent TEXT := public._op_yn(public._op_txt(p, 'consent'));
    v_first DATE := public._op_date(p ->> 'first_reached_on'); v_agent TEXT; v_row public.outreach_people;
BEGIN
    IF v_name IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Full name is needed'); END IF;
    IF v_consent NOT IN ('Yes', 'No') OR v_consent IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Say Yes or No for "May Welile contact?"'); END IF;
    IF v_learner IS NOT NULL AND upper(v_learner) LIKE 'EXAMPLE%' THEN RETURN jsonb_build_object('ok', false, 'skip', true, 'error', 'Example row'); END IF;
    -- Under 18 without a parent's consent: keep name and school only, never the phone.
    IF v_age = 'Under 18' AND coalesce(v_pc, '') <> 'Yes' THEN v_phone := NULL; END IF;
    v_key := public._op_key(v_phone);
    IF v_phone IS NOT NULL AND v_key IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Phone number looks too short'); END IF;
    IF v_phone IS NULL AND coalesce(v_age, '') <> 'Under 18' THEN RETURN jsonb_build_object('ok', false, 'error', 'Phone is needed (only an Under 18 without parent consent may have no phone)'); END IF;

    -- find the row: by id, then learner id, then phone (one phone = one person)
    IF public._op_txt(p, 'id') IS NOT NULL THEN
        SELECT id INTO v_id FROM outreach_people WHERE id = (p ->> 'id')::uuid AND staff_id = p_staff;
        IF v_id IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Not on your list'); END IF;
    END IF;
    IF v_id IS NULL AND v_learner IS NOT NULL THEN SELECT id INTO v_id FROM outreach_people WHERE staff_id = p_staff AND lower(learner_id) = lower(v_learner); END IF;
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

    -- update: a blank field in the update keeps what is there (rows are never wiped), first_reached_on never moves later
    UPDATE outreach_people SET
        learner_id = coalesce(v_learner, learner_id), name = v_name,
        phone = CASE WHEN v_age = 'Under 18' AND coalesce(v_pc, parent_consent, '') <> 'Yes' THEN NULL WHEN v_key IS NOT DISTINCT FROM phone_key THEN coalesce(phone, v_phone) ELSE coalesce(v_phone, phone) END,
        phone_key = CASE WHEN v_age = 'Under 18' AND coalesce(v_pc, parent_consent, '') <> 'Yes' THEN NULL ELSE coalesce(v_key, phone_key) END,
        sex = coalesce(public._op_txt(p, 'sex'), sex), age_band = coalesce(v_age, age_band), parent_consent = coalesce(v_pc, parent_consent),
        district = coalesce(public._op_txt(p, 'district'), district), sub_county = coalesce(public._op_txt(p, 'sub_county'), sub_county),
        village = coalesce(public._op_txt(p, 'village'), village),
        latitude = coalesce(public._op_num(p ->> 'latitude'), latitude), longitude = coalesce(public._op_num(p ->> 'longitude'), longitude),
        occupation = coalesce(public._op_txt(p, 'occupation'), occupation), smartphone = coalesce(public._op_yn(public._op_txt(p, 'smartphone')), smartphone),
        channel = coalesce(public._op_txt(p, 'channel'), channel), reached_by = coalesce(public._op_txt(p, 'reached_by'), reached_by),
        first_reached_on = least(first_reached_on, coalesce(v_first, first_reached_on)), consent = v_consent,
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
END $$;
REVOKE ALL ON FUNCTION public._op_upsert_person(UUID, JSONB) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._op_add_lesson(p_staff UUID, p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_person outreach_people; v_learner TEXT := public._op_txt(p, 'learner_id'); v_phone TEXT := public._op_txt(p, 'phone');
    v_course TEXT := public._op_txt(p, 'course'); v_date DATE := coalesce(public._op_date(p ->> 'date'), CASE WHEN p ? 'date' AND public._op_txt(p, 'date') IS NOT NULL THEN NULL ELSE public._op_today() END);
    v_score NUMERIC := public._op_num(p ->> 'quiz_score'); v_teacher TEXT;
BEGIN
    IF v_learner IS NOT NULL AND upper(v_learner) LIKE 'EXAMPLE%' THEN RETURN jsonb_build_object('ok', false, 'skip', true, 'error', 'Example row'); END IF;
    IF v_course IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Course is needed'); END IF;
    IF v_date IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Date taught is needed'); END IF;
    IF v_score IS NOT NULL AND (v_score < 0 OR v_score > 100) THEN RETURN jsonb_build_object('ok', false, 'error', 'Quiz score must be 0 to 100'); END IF;
    IF public._op_txt(p, 'person_id') IS NOT NULL THEN
        SELECT * INTO v_person FROM outreach_people WHERE id = (p ->> 'person_id')::uuid AND staff_id = p_staff;
    ELSIF v_learner IS NOT NULL THEN
        SELECT * INTO v_person FROM outreach_people WHERE staff_id = p_staff AND lower(learner_id) = lower(v_learner);
    ELSIF public._op_key(v_phone) IS NOT NULL THEN
        SELECT * INTO v_person FROM outreach_people WHERE staff_id = p_staff AND phone_key = public._op_key(v_phone);
    END IF;
    IF v_person.id IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'The person must be on your People list first'); END IF;
    SELECT display_name INTO v_teacher FROM staff_members WHERE id = p_staff;
    INSERT INTO outreach_lessons (staff_id, person_id, learner_id, phone, course, lesson, date, mode, teacher, quiz_score)
    VALUES (p_staff, v_person.id, v_person.learner_id, CASE WHEN v_learner IS NULL THEN v_person.phone END, v_course, public._op_txt(p, 'lesson'), v_date,
            public._op_txt(p, 'mode'), coalesce(public._op_txt(p, 'teacher'), v_teacher), v_score)
    ON CONFLICT (staff_id, coalesce(person_id::text, lower(coalesce(learner_id, '')) || '|' || coalesce(phone, '')), lower(course), lower(coalesce(lesson, '')), date)
    DO UPDATE SET quiz_score = coalesce(EXCLUDED.quiz_score, outreach_lessons.quiz_score), mode = coalesce(EXCLUDED.mode, outreach_lessons.mode),
                  teacher = coalesce(EXCLUDED.teacher, outreach_lessons.teacher);
    RETURN jsonb_build_object('ok', true);
END $$;
REVOKE ALL ON FUNCTION public._op_add_lesson(UUID, JSONB) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._op_upsert_request(p_staff UUID, p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_rid TEXT := public._op_txt(p, 'request_id'); v_type TEXT := lower(coalesce(public._op_txt(p, 'type'), ''));
    v_name TEXT := public._op_txt(p, 'name'); v_phone TEXT := public._op_txt(p, 'phone'); v_row outreach_requests;
BEGIN
    IF v_rid IS NOT NULL AND upper(v_rid) LIKE 'EXAMPLE%' THEN RETURN jsonb_build_object('ok', false, 'skip', true, 'error', 'Example row'); END IF;
    IF v_type NOT IN ('rent', 'job', 'partnership') THEN RETURN jsonb_build_object('ok', false, 'error', 'Type must be rent, job or partnership'); END IF;
    IF v_name IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Full name is needed'); END IF;
    IF public._op_key(v_phone) IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Phone is needed'); END IF;
    IF public._op_txt(p, 'id') IS NOT NULL THEN
        SELECT request_id INTO v_rid FROM outreach_requests WHERE id = (p ->> 'id')::uuid AND staff_id = p_staff;
        IF v_rid IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Not one of your requests'); END IF;
    END IF;
    INSERT INTO outreach_requests (staff_id, request_id, type, name, phone, learner_id, district, area, rent_amount, landlord_name, landlord_phone, date, note)
    VALUES (p_staff, coalesce(v_rid, 'REQ-' || lpad(nextval('public.outreach_request_seq')::text, 5, '0')), v_type, v_name, v_phone, public._op_txt(p, 'learner_id'),
            public._op_txt(p, 'district'), public._op_txt(p, 'area'), public._op_num(p ->> 'rent_amount')::bigint, public._op_txt(p, 'landlord_name'),
            public._op_txt(p, 'landlord_phone'), coalesce(public._op_date(p ->> 'date'), public._op_today()), public._op_txt(p, 'note'))
    ON CONFLICT (staff_id, lower(request_id)) DO UPDATE SET
        type = EXCLUDED.type, name = EXCLUDED.name, phone = EXCLUDED.phone, learner_id = coalesce(EXCLUDED.learner_id, outreach_requests.learner_id),
        district = coalesce(EXCLUDED.district, outreach_requests.district), area = coalesce(EXCLUDED.area, outreach_requests.area),
        rent_amount = coalesce(EXCLUDED.rent_amount, outreach_requests.rent_amount), landlord_name = coalesce(EXCLUDED.landlord_name, outreach_requests.landlord_name),
        landlord_phone = coalesce(EXCLUDED.landlord_phone, outreach_requests.landlord_phone), date = EXCLUDED.date,
        note = coalesce(EXCLUDED.note, outreach_requests.note), updated_at = now()
    RETURNING * INTO v_row;
    RETURN jsonb_build_object('ok', true, 'id', v_row.id, 'request_id', v_row.request_id);
END $$;
REVOKE ALL ON FUNCTION public._op_upsert_request(UUID, JSONB) FROM PUBLIC, anon, authenticated;

-- 4. Agent functions ------------------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.op_save_person(p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN RETURN public._op_upsert_person(public._op_staff(), p); END $$;

CREATE OR REPLACE FUNCTION public.op_add_lessons(p_rows JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_staff UUID := public._op_staff(); r JSONB; res JSONB; ok INT := 0; bad JSONB := '[]'::jsonb; i INT := 0;
BEGIN
    FOR r IN SELECT * FROM jsonb_array_elements(coalesce(p_rows, '[]'::jsonb)) LOOP
        i := i + 1;
        res := public._op_add_lesson(v_staff, r);
        IF (res ->> 'ok')::boolean THEN ok := ok + 1; ELSIF NOT coalesce((res ->> 'skip')::boolean, false) THEN bad := bad || jsonb_build_object('row', i, 'error', res ->> 'error'); END IF;
    END LOOP;
    RETURN jsonb_build_object('ok', jsonb_array_length(bad) = 0, 'saved', ok, 'errors', bad);
END $$;

CREATE OR REPLACE FUNCTION public.op_save_request(p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN RETURN public._op_upsert_request(public._op_staff(), p); END $$;

-- Upload of a filled template: { people: [...], lessons: [...], requests: [...] }, each row keyed by system names.
-- Each row is saved on its own; one bad row never blocks the others. Returns counts and the rows that failed.
CREATE OR REPLACE FUNCTION public.op_import(p JSONB) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_staff UUID := public._op_staff(); r JSONB; res JSONB; i INT;
    pa INT := 0; pu INT := 0; la INT := 0; ra INT := 0; bad JSONB := '[]'::jsonb;
BEGIN
    IF jsonb_array_length(coalesce(p -> 'people', '[]')) + jsonb_array_length(coalesce(p -> 'lessons', '[]')) + jsonb_array_length(coalesce(p -> 'requests', '[]')) > 6000 THEN
        RAISE EXCEPTION 'The file is too big (more than 6000 rows)';
    END IF;
    i := 3;
    FOR r IN SELECT * FROM jsonb_array_elements(coalesce(p -> 'people', '[]'::jsonb)) LOOP
        i := i + 1; res := public._op_upsert_person(v_staff, r);
        IF (res ->> 'ok')::boolean THEN IF (res ->> 'created')::boolean THEN pa := pa + 1; ELSE pu := pu + 1; END IF;
        ELSIF NOT coalesce((res ->> 'skip')::boolean, false) THEN bad := bad || jsonb_build_object('sheet', 'People', 'row', coalesce((r ->> '_row')::int, i), 'error', res ->> 'error'); END IF;
    END LOOP;
    i := 3;
    FOR r IN SELECT * FROM jsonb_array_elements(coalesce(p -> 'lessons', '[]'::jsonb)) LOOP
        i := i + 1; res := public._op_add_lesson(v_staff, r);
        IF (res ->> 'ok')::boolean THEN la := la + 1;
        ELSIF NOT coalesce((res ->> 'skip')::boolean, false) THEN bad := bad || jsonb_build_object('sheet', 'Lessons', 'row', coalesce((r ->> '_row')::int, i), 'error', res ->> 'error'); END IF;
    END LOOP;
    i := 3;
    FOR r IN SELECT * FROM jsonb_array_elements(coalesce(p -> 'requests', '[]'::jsonb)) LOOP
        i := i + 1; res := public._op_upsert_request(v_staff, r);
        IF (res ->> 'ok')::boolean THEN ra := ra + 1;
        ELSIF NOT coalesce((res ->> 'skip')::boolean, false) THEN bad := bad || jsonb_build_object('sheet', 'Requests', 'row', coalesce((r ->> '_row')::int, i), 'error', res ->> 'error'); END IF;
    END LOOP;
    RETURN jsonb_build_object('people_added', pa, 'people_updated', pu, 'lessons_saved', la, 'requests_saved', ra, 'errors', bad);
END $$;

-- Everything on the agent's own list (the template is one list that grows).
CREATE OR REPLACE FUNCTION public.op_my_rows() RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_staff UUID := public._op_staff(); v_name TEXT; v_keys TEXT[];
BEGIN
    SELECT display_name INTO v_name FROM staff_members WHERE id = v_staff;
    SELECT coalesce(array_agg(DISTINCT phone_key) FILTER (WHERE phone_key IS NOT NULL), '{}') INTO v_keys FROM outreach_people WHERE staff_id = v_staff;
    RETURN jsonb_build_object(
        'agent', v_name,
        'people', coalesce((SELECT jsonb_agg(public._op_person_json(p, to_jsonb(s), v_name) ORDER BY p.first_reached_on, p.created_at)
                            FROM outreach_people p LEFT JOIN public._op_system(v_keys) s ON s.phone_key = p.phone_key
                            WHERE p.staff_id = v_staff), '[]'::jsonb),
        'lessons', coalesce((SELECT jsonb_agg(to_jsonb(l) - 'staff_id' || jsonb_build_object('name', p.name) ORDER BY l.date, l.created_at)
                             FROM outreach_lessons l LEFT JOIN outreach_people p ON p.id = l.person_id WHERE l.staff_id = v_staff), '[]'::jsonb),
        'requests', coalesce((SELECT jsonb_agg(to_jsonb(r) - 'staff_id' ORDER BY r.date, r.created_at) FROM outreach_requests r WHERE r.staff_id = v_staff), '[]'::jsonb));
END $$;

-- People this agent registered in Welile (the existing Register form) who are not on their outreach list yet.
CREATE OR REPLACE FUNCTION public.op_registered_not_listed() RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_staff UUID := public._op_staff();
BEGIN
    RETURN coalesce((
        SELECT jsonb_agg(jsonb_build_object('name', sr.full_name, 'phone', sr.phone, 'location', sr.location, 'course', sr.course_title,
                                            'consent', sr.consent_contact, 'registered_on', (sr.created_at AT TIME ZONE 'Africa/Kampala')::date) ORDER BY sr.created_at DESC)
        FROM staff_registrations sr
        WHERE sr.registered_by_staff_id = v_staff
          AND NOT EXISTS (SELECT 1 FROM outreach_people p WHERE p.staff_id = v_staff AND p.phone_key = public._op_key(sr.phone))
    ), '[]'::jsonb);
END $$;

-- 5. The Week check numbers --------------------------------------------------------------------------------------
-- Same rules as the template's Week check sheet: lists count everything up to the end of the period, "new" and
-- "lessons" count only inside the period. Across agents a person (same phone) is counted once, for the agent who
-- reached them first.
CREATE OR REPLACE FUNCTION public._op_counted_people(p_to DATE, p_staff UUID)
RETURNS SETOF public.outreach_people
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT x.id, x.staff_id, x.learner_id, x.name, x.phone, x.phone_key, x.sex, x.age_band, x.parent_consent, x.district, x.sub_county, x.village,
           x.latitude, x.longitude, x.occupation, x.smartphone, x.channel, x.reached_by, x.first_reached_on, x.consent, x.learnt, x.tags, x.feedback,
           x.account_opened, x.enrolled, x.completed, x.certificate_no, x.certificate_date, x.using_ai, x.got_job, x.outcome, x.follow_up, x.created_at, x.updated_at
    FROM (
        SELECT p.*, row_number() OVER (PARTITION BY coalesce(p.phone_key, p.id::text) ORDER BY p.first_reached_on, p.created_at) AS rn
        FROM outreach_people p
        WHERE p.first_reached_on <= p_to
    ) x
    WHERE x.rn = 1 AND (p_staff IS NULL OR x.staff_id = p_staff)
$$;
REVOKE ALL ON FUNCTION public._op_counted_people(DATE, UUID) FROM PUBLIC, anon, authenticated;

-- The people a check counts: an agent's own list, or the list counted once across agents.
CREATE OR REPLACE FUNCTION public._op_people_for(p_to DATE, p_staff UUID, p_own_list BOOLEAN)
RETURNS SETOF public.outreach_people
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT * FROM outreach_people WHERE p_own_list AND staff_id = p_staff AND first_reached_on <= p_to
    UNION ALL
    SELECT * FROM public._op_counted_people(p_to, p_staff) WHERE NOT p_own_list
$$;
REVOKE ALL ON FUNCTION public._op_people_for(DATE, UUID, BOOLEAN) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._op_check(p_from DATE, p_to DATE, p_staff UUID, p_own_list BOOLEAN) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_keys TEXT[]; r JSONB;
BEGIN
    SELECT coalesce(array_agg(DISTINCT x.phone_key) FILTER (WHERE x.phone_key IS NOT NULL), '{}') INTO v_keys
    FROM public._op_people_for(p_to, p_staff, p_own_list) x;
    SELECT jsonb_build_object(
        'people', count(*),
        'new', count(*) FILTER (WHERE p.first_reached_on >= p_from),
        'no_phone', count(*) FILTER (WHERE p.phone IS NULL),
        'consent_yes', count(*) FILTER (WHERE p.consent = 'Yes'),
        'certificates', count(*) FILTER (WHERE coalesce(p.certificate_no, s.certificate_no) IS NOT NULL),
        'account_opened', count(*) FILTER (WHERE s.account_opened OR p.account_opened = 'Yes'),
        'enrolled', count(*) FILTER (WHERE s.enrolled OR p.enrolled = 'Yes'),
        'completed', count(*) FILTER (WHERE s.completed OR p.completed = 'Yes'),
        'using_ai', count(*) FILTER (WHERE p.using_ai = 'Yes'),
        'got_job', count(*) FILTER (WHERE p.got_job = 'Yes'),
        'follow_up', count(*) FILTER (WHERE p.follow_up = 'Yes'),
        'under_18', count(*) FILTER (WHERE p.age_band = 'Under 18'),
        'female', count(*) FILTER (WHERE p.sex = 'F'),
        'male', count(*) FILTER (WHERE p.sex = 'M'))
    INTO r
    FROM public._op_people_for(p_to, p_staff, p_own_list) p LEFT JOIN public._op_system(v_keys) s ON s.phone_key = p.phone_key;
    r := r || jsonb_build_object(
        'growth', CASE WHEN (r ->> 'people')::int - (r ->> 'new')::int > 0 THEN round(((r ->> 'new')::numeric / ((r ->> 'people')::int - (r ->> 'new')::int)), 4) ELSE 0 END,
        'lessons', (SELECT count(*) FROM outreach_lessons l WHERE l.date BETWEEN p_from AND p_to AND (p_staff IS NULL OR l.staff_id = p_staff)),
        'days_taught', (SELECT count(DISTINCT l.date) FROM outreach_lessons l WHERE l.date BETWEEN p_from AND p_to AND (p_staff IS NULL OR l.staff_id = p_staff)),
        'rent', (SELECT count(*) FROM outreach_requests q WHERE q.type = 'rent' AND q.date <= p_to AND (p_staff IS NULL OR q.staff_id = p_staff)),
        'job', (SELECT count(*) FROM outreach_requests q WHERE q.type = 'job' AND q.date <= p_to AND (p_staff IS NULL OR q.staff_id = p_staff)),
        'partnership', (SELECT count(*) FROM outreach_requests q WHERE q.type = 'partnership' AND q.date <= p_to AND (p_staff IS NULL OR q.staff_id = p_staff)),
        'requests_in_period', (SELECT count(*) FROM outreach_requests q WHERE q.date BETWEEN p_from AND p_to AND (p_staff IS NULL OR q.staff_id = p_staff)));
    RETURN r;
END $$;
REVOKE ALL ON FUNCTION public._op_check(DATE, DATE, UUID, BOOLEAN) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.op_my_check(p_from DATE, p_to DATE) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF p_to < p_from OR p_to - p_from > 400 THEN RAISE EXCEPTION 'bad range'; END IF;
    RETURN public._op_check(p_from, p_to, public._op_staff(), true);
END $$;

-- 6. Desk functions (CEO, COO, Marketing, admins) -----------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.op_report(p_from DATE, p_to DATE, p_staff UUID DEFAULT NULL) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_agents JSONB := '[]'::jsonb; a RECORD;
BEGIN
    IF NOT public._op_can_read_all() THEN RAISE EXCEPTION 'not authorized'; END IF;
    IF p_to < p_from OR p_to - p_from > 400 THEN RAISE EXCEPTION 'bad range'; END IF;
    FOR a IN
        SELECT s.id, s.display_name, s.staff_code, s.agent_type, s.active
        FROM staff_members s
        WHERE (p_staff IS NULL OR s.id = p_staff)
          AND (s.active OR EXISTS (SELECT 1 FROM outreach_people p WHERE p.staff_id = s.id))
        ORDER BY s.display_name
    LOOP
        v_agents := v_agents || (jsonb_build_object('staff_id', a.id, 'name', a.display_name, 'code', a.staff_code, 'agent_type', a.agent_type, 'active', a.active,
                                                    'listed', (SELECT count(*) FROM outreach_people p WHERE p.staff_id = a.id AND p.first_reached_on <= p_to))
                                 || public._op_check(p_from, p_to, a.id, false));
    END LOOP;
    RETURN jsonb_build_object(
        'from', p_from, 'to', p_to, 'staff_id', p_staff,
        'totals', public._op_check(p_from, p_to, p_staff, false),
        'by_agent', (SELECT coalesce(jsonb_agg(x ORDER BY (x ->> 'new')::int DESC, (x ->> 'people')::int DESC, x ->> 'name'), '[]'::jsonb) FROM jsonb_array_elements(v_agents) x),
        'agents', (SELECT coalesce(jsonb_agg(jsonb_build_object('staff_id', s.id, 'name', s.display_name, 'code', s.staff_code, 'active', s.active) ORDER BY s.display_name), '[]'::jsonb)
                   FROM staff_members s WHERE s.active OR EXISTS (SELECT 1 FROM outreach_people p WHERE p.staff_id = s.id)));
END $$;

-- The rows behind the report, for the lists and the Excel and PDF downloads: everything up to the end of the period
-- (the template list grows), people counted once across agents.
CREATE OR REPLACE FUNCTION public.op_report_rows(p_from DATE, p_to DATE, p_staff UUID DEFAULT NULL) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_keys TEXT[];
BEGIN
    IF NOT public._op_can_read_all() THEN RAISE EXCEPTION 'not authorized'; END IF;
    IF p_to < p_from OR p_to - p_from > 400 THEN RAISE EXCEPTION 'bad range'; END IF;
    SELECT coalesce(array_agg(DISTINCT phone_key) FILTER (WHERE phone_key IS NOT NULL), '{}') INTO v_keys FROM public._op_counted_people(p_to, p_staff);
    RETURN jsonb_build_object(
        'people', coalesce((SELECT jsonb_agg(public._op_person_json(p, to_jsonb(s), sm.display_name) ORDER BY p.first_reached_on, p.created_at)
                            FROM public._op_counted_people(p_to, p_staff) p
                            JOIN staff_members sm ON sm.id = p.staff_id
                            LEFT JOIN public._op_system(v_keys) s ON s.phone_key = p.phone_key), '[]'::jsonb),
        'lessons', coalesce((SELECT jsonb_agg(to_jsonb(l) || jsonb_build_object('agent', sm.display_name, 'name', p.name) ORDER BY l.date, l.created_at)
                             FROM outreach_lessons l JOIN staff_members sm ON sm.id = l.staff_id LEFT JOIN outreach_people p ON p.id = l.person_id
                             WHERE l.date <= p_to AND (p_staff IS NULL OR l.staff_id = p_staff)), '[]'::jsonb),
        'requests', coalesce((SELECT jsonb_agg(to_jsonb(r) || jsonb_build_object('agent', sm.display_name) ORDER BY r.date, r.created_at)
                              FROM outreach_requests r JOIN staff_members sm ON sm.id = r.staff_id
                              WHERE r.date <= p_to AND (p_staff IS NULL OR r.staff_id = p_staff)), '[]'::jsonb));
END $$;

-- COO: rent requests go to the COO, then Tenant Ops.
CREATE OR REPLACE FUNCTION public.op_set_request_status(p_id UUID, p_status TEXT, p_note TEXT DEFAULT NULL) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT (public.is_admin() OR public.my_workspace() = 'coo') THEN RAISE EXCEPTION 'Only the COO can do this'; END IF;
    IF p_status NOT IN ('new', 'sent_to_tenant_ops', 'closed') THEN RAISE EXCEPTION 'bad status'; END IF;
    UPDATE outreach_requests SET coo_status = p_status, coo_note = nullif(trim(coalesce(p_note, '')), ''),
           handled_by = public._req_name(auth.uid()), handled_at = now(), updated_at = now()
    WHERE id = p_id;
    IF NOT FOUND THEN RAISE EXCEPTION 'Request not found'; END IF;
    RETURN jsonb_build_object('ok', true);
END $$;

-- 7. Grants ---------------------------------------------------------------------------------------------------
REVOKE ALL ON FUNCTION public.op_save_person(JSONB), public.op_add_lessons(JSONB), public.op_save_request(JSONB), public.op_import(JSONB),
    public.op_my_rows(), public.op_registered_not_listed(), public.op_my_check(DATE, DATE),
    public.op_report(DATE, DATE, UUID), public.op_report_rows(DATE, DATE, UUID), public.op_set_request_status(UUID, TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.op_save_person(JSONB), public.op_add_lessons(JSONB), public.op_save_request(JSONB), public.op_import(JSONB),
    public.op_my_rows(), public.op_registered_not_listed(), public.op_my_check(DATE, DATE),
    public.op_report(DATE, DATE, UUID), public.op_report_rows(DATE, DATE, UUID), public.op_set_request_status(UUID, TEXT, TEXT) TO authenticated;
