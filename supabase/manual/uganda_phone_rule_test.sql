-- Tests for the phone rule, with made-up people. Run ONLY on a throwaway local database that has the live structure
-- and the migration: psql -d <local copy> -v ON_ERROR_STOP=0 -f this file. Every line prints PASS or FAIL. Rolls back at the end.
\set QUIET on
\pset tuples_only on
\pset format unaligned
BEGIN;
DO $$ BEGIN IF inet_server_port() IS NOT NULL AND inet_server_port() = 5432 AND current_database() = 'postgres' THEN RAISE EXCEPTION 'Not on a live database'; END IF; END $$;
CREATE TEMP TABLE res (n serial, ok boolean, what text);
GRANT ALL ON res TO PUBLIC; GRANT USAGE ON SEQUENCE res_n_seq TO PUBLIC;
CREATE FUNCTION pg_temp.t(what text, ok boolean) RETURNS void LANGUAGE sql AS $f$ INSERT INTO res (ok, what) VALUES (coalesce(ok, false), what) $f$;
CREATE FUNCTION pg_temp.as_user(u uuid) RETURNS void LANGUAGE sql AS $f$ SELECT set_config('request.jwt.claims', json_build_object('sub', u, 'role', 'authenticated')::text, true) $f$;
-- does this statement raise the phone (or date) message?
CREATE FUNCTION pg_temp.refused(q text) RETURNS boolean LANGUAGE plpgsql AS $f$ BEGIN EXECUTE q; RETURN false; EXCEPTION WHEN invalid_parameter_value OR invalid_datetime_format THEN RETURN true; END $f$;

-- old data from before the rule, put in with the triggers off
SET LOCAL session_replication_role = replica;
INSERT INTO auth.users (id, email, raw_user_meta_data) VALUES
 ('00000000-0000-0000-0000-0000000000a1', 'agent.one@example.com', '{}'), ('00000000-0000-0000-0000-0000000000a2', 'agent.two@example.com', '{}'),
 ('00000000-0000-0000-0000-0000000000b1', 'nophone@example.com', '{}'), ('00000000-0000-0000-0000-0000000000b2', 'hasmeta@example.com', '{"phone":"0772 000 111"}'),
 ('00000000-0000-0000-0000-0000000000b3', 'wrongmeta@example.com', '{"phone":"07720001"}'), ('00000000-0000-0000-0000-0000000000b4', 'boss@example.com', '{}'),
 ('00000000-0000-0000-0000-0000000000b5', 'foreign@example.com', '{"phone":"+254 712 345 678"}'), ('00000000-0000-0000-0000-0000000000b6', 'inreg@example.com', '{}'),
 ('00000000-0000-0000-0000-0000000000b7', 'newagent@example.com', '{}');
INSERT INTO public.profiles (id, email, full_name, role, onboarding_complete)
 SELECT id, email, split_part(email, '@', 1), CASE WHEN email LIKE 'boss%' THEN 'ADMIN' ELSE 'student' END, true FROM auth.users WHERE email <> 'newagent@example.com';
INSERT INTO public.staff_members (id, user_id, staff_code, slug, display_name, phone, agent_type, can_supervise_agents) VALUES
 ('00000000-0000-0000-0000-0000000005a1', '00000000-0000-0000-0000-0000000000a1', 'T-1', 't1', 'Agent One', '0772000001', 'field_only', false),
 ('00000000-0000-0000-0000-0000000005a2', '00000000-0000-0000-0000-0000000000a2', 'T-2', 't2', 'Agent Two', NULL, 'student_agent', true),
 ('00000000-0000-0000-0000-0000000005a3', NULL, 'T-3', 't3', 'No Login', '0772000003', 'field_only', false);
INSERT INTO public.staff_registrations (id, created_at, registered_by_staff_id, full_name, email, phone, course_title, consent_contact) VALUES
 ('00000000-0000-0000-0000-000000000001', '2026-12-01 10:00+03', '00000000-0000-0000-0000-0000000005a1', 'Old Long',    NULL, '2567720000101',  'AI', true),
 ('00000000-0000-0000-0000-000000000002', '2026-12-02 10:00+03', '00000000-0000-0000-0000-0000000005a1', 'Old Short',   NULL, '25677200',       'AI', true),
 ('00000000-0000-0000-0000-000000000003', '2026-12-03 10:00+03', '00000000-0000-0000-0000-0000000005a1', 'Old Foreign', NULL, '254712345678',   'AI', true),
 ('00000000-0000-0000-0000-000000000004', '2026-12-04 10:00+03', '00000000-0000-0000-0000-0000000005a2', 'Secret Person', 'inreg@example.com', '256772000020', 'AI', true),
 ('00000000-0000-0000-0000-000000000005', '2026-12-05 10:00+03', '00000000-0000-0000-0000-0000000005a3', 'No Login Student', NULL, '2567720003', 'AI', true),
 ('00000000-0000-0000-0000-000000000006', '2026-12-06 10:00+03', '00000000-0000-0000-0000-0000000005a1', 'Old Local',   NULL, '772000066',      'AI', true),
 ('00000000-0000-0000-0000-000000000007', '2026-12-07 10:00+03', '00000000-0000-0000-0000-0000000005a1', 'Clash Row',   NULL, '25677200007',    'AI', true),
 ('00000000-0000-0000-0000-000000000008', '2026-12-08 10:00+03', '00000000-0000-0000-0000-0000000005a1', 'Bad Foreign', NULL, '2547123456789',  'AI', true);
INSERT INTO public.outreach_people (id, staff_id, learner_id, name, phone, phone_key, first_reached_on, consent) VALUES
 ('00000000-0000-0000-0000-0000000000c1', '00000000-0000-0000-0000-0000000005a1', 'X-1', 'Old Long', '2567720000101', '720000101', '2026-12-11', 'Yes'),
 ('00000000-0000-0000-0000-0000000000c2', '00000000-0000-0000-0000-0000000005a1', 'X-2', 'List Only', '07720000222',  '720000222', '2026-12-12', 'Yes'),
 ('00000000-0000-0000-0000-0000000000c3', '00000000-0000-0000-0000-0000000005a1', 'X-3', 'Good Old',  '0772 000 333', '772000333', '2026-12-13', 'Yes');
INSERT INTO public.outreach_requests (id, staff_id, request_id, type, name, phone) VALUES ('00000000-0000-0000-0000-0000000000d1', '00000000-0000-0000-0000-0000000005a1', 'R-1', 'job', 'Old Req', '077200');
INSERT INTO public.registration_followups (key, status) VALUES ('tel:2567720000101', 'contacted');
SET LOCAL session_replication_role = origin;
CREATE TEMP TABLE before AS SELECT id, created_at FROM public.staff_registrations;
CREATE TEMP TABLE before_p AS SELECT id, first_reached_on, created_at FROM public.outreach_people;

-- 1. the rule
SELECT pg_temp.t('rule: takes ' || i, public._ug_phone(i) = '256772123456') FROM unnest(ARRAY['0772123456', '772123456', '+256772123456', '256772123456', '0772 123 456', '0772-123-456', '+256 772 123-456']) i;
SELECT pg_temp.t('rule: refuses "' || coalesce(i, 'nothing') || '"', public._ug_phone(i) IS NULL) FROM unnest(ARRAY['', NULL, ' ', '077212345', '07721234567', '25677212345', '2567721234567', '2560772123456', '254712345678', '+447700900123', '07?2123456', 'phone', '0072123456']) i;

-- 2. registering (agent one, field agent)
SELECT pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
SET LOCAL ROLE authenticated;
SELECT pg_temp.t('register: 07 form is saved as 256', (r ->> 'ok')::boolean AND r ->> 'phone' = '256772111001') FROM public.staff_register_student('Made Up A', NULL, '0772 111 001', 'AI', p_consent => true) r;
SELECT pg_temp.t('register: wrong number refused', r ->> 'code' = 'bad_phone') FROM unnest(ARRAY['07721110', '254712345678', '', NULL]) p, public.staff_register_student('Made Up B', NULL, p, 'AI', p_consent => true) r;
SELECT pg_temp.t('register: old app call (no dates) still works', (r ->> 'ok')::boolean) FROM public.staff_register_student(p_name => 'Made Up C', p_email => NULL, p_phone => '0772111003', p_course_title => 'AI', p_course_slug => NULL, p_campaign => NULL, p_notes => NULL, p_consent => true, p_location => 'Kampala') r;
SELECT pg_temp.t('scan: registration uses the date on the form', (r ->> 'ok')::boolean) FROM public.staff_register_student('Made Up D', NULL, '0772111004', 'AI', p_campaign => 'paper-form', p_consent => true, p_registered_on => '2026-12-10') r;
SELECT pg_temp.t('scan: future form date refused', r ->> 'code' = 'bad_date') FROM public.staff_register_student('Made Up E', NULL, '0772111005', 'AI', p_consent => true, p_registered_on => current_date + 3) r;
SELECT pg_temp.t('scan: form date before 2025 refused', r ->> 'code' = 'bad_date') FROM public.staff_register_student('Made Up E', NULL, '0772111005', 'AI', p_consent => true, p_registered_on => '2019-01-01') r;
SELECT public.staff_register_student('Made Up F', NULL, '0772111006', 'AI', p_consent => true, p_captured_at => now() - interval '2 days') \g /dev/null
SELECT public.staff_register_student('Made Up G', NULL, '0772111007', 'AI', p_consent => true, p_captured_at => now() + interval '400 days') \g /dev/null
SELECT pg_temp.t('register again: same person keeps one row', (r ->> 'already')::boolean) FROM public.staff_register_student('Made Up F', NULL, '0772111006', 'AI', p_consent => true) r;
RESET ROLE;
SELECT pg_temp.t('scan: stored on 10 Dec with a note', (created_at AT TIME ZONE 'Africa/Kampala')::date = '2026-12-10' AND notes LIKE 'Form dated 10 Dec 2026%') FROM public.staff_registrations WHERE phone = '256772111004';
SELECT pg_temp.t('offline: keeps the day it was captured', created_at = now() - interval '2 days') FROM public.staff_registrations WHERE phone = '256772111006';
SELECT pg_temp.t('offline: a phone clock in the future is ignored', created_at = now()) FROM public.staff_registrations WHERE phone = '256772111007';

-- 3. outreach list
SET LOCAL ROLE authenticated;
SELECT pg_temp.t('list: wrong number refused', r ->> 'code' = 'bad_phone') FROM public.op_save_person('{"name":"P1","phone":"07721","consent":"Yes","_mode":"new"}') r;
SELECT pg_temp.t('list: blank number refused for an adult', NOT (r ->> 'ok')::boolean) FROM public.op_save_person('{"name":"P1","phone":"","consent":"Yes","_mode":"new"}') r;
SELECT pg_temp.t('list: under 18 without consent saved with no phone', (r ->> 'ok')::boolean) FROM public.op_save_person('{"name":"Young One","phone":"0772222001","age_band":"Under 18","parent_consent":"No","consent":"Yes","_mode":"new"}') r;
SELECT pg_temp.t('list: future first-reached date refused', r ->> 'code' = 'bad_date') FROM public.op_save_person(jsonb_build_object('name', 'P2', 'phone', '0772222002', 'consent', 'Yes', 'first_reached_on', (current_date + 5)::text)) r;
SELECT pg_temp.t('list: old wrong number, other details can be edited', (r ->> 'ok')::boolean) FROM public.op_save_person('{"id":"00000000-0000-0000-0000-0000000000c2","name":"List Only","phone":"07720000222","consent":"Yes","district":"Wakiso","first_reached_on":"2026-01-01"}') r;
SELECT pg_temp.t('list: old wrong number cannot become another wrong one', r ->> 'code' = 'bad_phone') FROM public.op_save_person('{"id":"00000000-0000-0000-0000-0000000000c2","name":"List Only","phone":"0772000022","consent":"Yes"}'::jsonb || '{"phone":"077200002299"}') r;
SELECT pg_temp.t('list: saving an old 07 number tidies it to 256', (r ->> 'ok')::boolean) FROM public.op_save_person('{"id":"00000000-0000-0000-0000-0000000000c3","name":"Good Old","phone":"0772 000 333","consent":"Yes"}') r;
SELECT pg_temp.t('upload: good rows saved (one Kenyan with +), wrong row reported with the row number', (r ->> 'people_added')::int = 2 AND jsonb_array_length(r -> 'errors') = 1 AND r #>> '{errors,0,row}' = '5')
  FROM public.op_import('{"people":[{"_row":4,"name":"Up A","phone":"772333001","consent":"Yes"},{"_row":5,"name":"Up B","phone":"12345","consent":"Yes"},{"_row":6,"name":"Up C","phone":"+254712345678","consent":"Yes"}]}') r;
SELECT pg_temp.t('upload: under 18 row has no phone', (SELECT count(*) = 1 FROM jsonb_array_elements(public.op_my_rows() -> 'people') p WHERE p ->> 'name' = 'Young One' AND p ->> 'phone' IS NULL));
SELECT pg_temp.t('request: wrong phone refused', r ->> 'code' = 'bad_phone') FROM public.op_save_request('{"type":"rent","name":"Q","phone":"0772"}') r;
SELECT pg_temp.t('request: empty landlord phone is fine', (r ->> 'ok')::boolean) FROM public.op_save_request('{"type":"rent","name":"Q","phone":"0772444001"}') r;
SELECT pg_temp.t('request: wrong landlord phone refused', r ->> 'error' LIKE 'Landlord%') FROM public.op_save_request('{"type":"rent","name":"Q","phone":"0772444001","landlord_phone":"123"}') r;
SELECT pg_temp.t('request: old wrong number, note can be edited', (r ->> 'ok')::boolean) FROM public.op_save_request('{"id":"00000000-0000-0000-0000-0000000000d1","type":"job","name":"Old Req","phone":"077200","note":"hello"}') r;
RESET ROLE;
SELECT pg_temp.t('list: edit did not move the first-reached date', first_reached_on = '2026-12-12' AND district = 'Wakiso') FROM public.outreach_people WHERE id = '00000000-0000-0000-0000-0000000000c2';
SELECT pg_temp.t('list: number tidied, date kept', phone = '256772000333' AND phone_key = '772000333' AND first_reached_on = '2026-12-13') FROM public.outreach_people WHERE id = '00000000-0000-0000-0000-0000000000c3';

-- 4. direct writes to old rows
UPDATE public.staff_registrations SET notes = 'x', status = 'account_created' WHERE full_name = 'Old Long';
SELECT pg_temp.t('old wrong row: other details can change', notes = 'x') FROM public.staff_registrations WHERE full_name = 'Old Long';
SELECT pg_temp.t('direct: wrong number refused on ' || tb, pg_temp.refused(format('UPDATE public.%I SET phone = %L', tb, '12345'))) FROM unnest(ARRAY['staff_registrations', 'outreach_people', 'outreach_requests', 'staff_members', 'profiles']) tb;
SELECT pg_temp.t('direct: wrong lead number refused', pg_temp.refused($q$INSERT INTO public.leads (email, course_title, phone) VALUES ('q@example.com', 'x', '0772')$q$));
SELECT pg_temp.t('direct: wrong enquiry number refused', pg_temp.refused($q$INSERT INTO public.hq_enquiries (phone, channel, topic, outcome) VALUES ('0772', 'walk_in', 'course_info', 'answered')$q$));
SELECT pg_temp.t('direct: registration date in the future refused', pg_temp.refused($q$INSERT INTO public.staff_registrations (registered_by_staff_id, full_name, phone, course_title, created_at) VALUES ('00000000-0000-0000-0000-0000000005a1', 'Z', '0772999001', 'AI', now() + interval '9 days')$q$));
UPDATE public.staff_registrations SET created_at = now() WHERE full_name = 'Old Long';
UPDATE public.outreach_people SET first_reached_on = '2026-12-20', created_at = now() WHERE learner_id = 'X-1';

-- 5. the list to correct, and correcting
SELECT pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
SET LOCAL ROLE authenticated;
SELECT pg_temp.t('list to correct: long, short, clash and list-only; not foreign, not 07-style, person counted once',
    (SELECT array_agg(x ->> 'name' ORDER BY x ->> 'name') FROM jsonb_array_elements(public.staff_phone_fixes()) x) = ARRAY['Bad Foreign', 'Clash Row', 'List Only', 'Old Long', 'Old Short']);
SELECT pg_temp.t('correct: wrong format refused', r ->> 'code' = 'bad_phone') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000001', '0772') r;
SELECT pg_temp.t('correct: another agent''s person refused', r ->> 'code' = 'not_yours') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000005', '0772000905') r;
SELECT pg_temp.t('correct: number of another agent''s student refused, no names shown', r ->> 'code' = 'clash' AND r ->> 'message' LIKE '%office%' AND r::text !~ 'Secret|Agent Two') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000007', '0772000020') r;
SELECT pg_temp.t('correct: clash with an old 9-digit number refused', r ->> 'code' = 'clash') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000007', '0772000066') r;
SELECT pg_temp.t('correct: clash on the agent''s own list refused', r ->> 'code' = 'clash') FROM public.staff_fix_phone('person', '00000000-0000-0000-0000-0000000000c2', '0772000333') r;
SELECT pg_temp.t('correct: saved', (r ->> 'ok')::boolean AND r ->> 'phone' = '256772000101') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000001', '0772000101') r;
SELECT pg_temp.t('correct: a right number cannot be swapped here', r ->> 'code' = 'already_right') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000001', '0772000102') r;
SELECT pg_temp.t('correct: list-only person saved', (r ->> 'ok')::boolean) FROM public.staff_fix_phone('person', '00000000-0000-0000-0000-0000000000c2', '0772000222') r;
SELECT pg_temp.t('correct: corrected people leave the list', jsonb_array_length(public.staff_phone_fixes()) = 3);
DO $$ BEGIN PERFORM public.sa_phone_fixes('00000000-0000-0000-0000-0000000005a3'); PERFORM pg_temp.t('desk list: ordinary agent refused', false); EXCEPTION WHEN raise_exception THEN PERFORM pg_temp.t('desk list: ordinary agent refused', true); END $$;
DO $$ BEGIN PERFORM public._fix_phone('00000000-0000-0000-0000-0000000005a3', 'registration', '00000000-0000-0000-0000-000000000005', '0772000905'); PERFORM pg_temp.t('inner function closed to agents', false); EXCEPTION WHEN insufficient_privilege THEN PERFORM pg_temp.t('inner function closed to agents', true); END $$;
DO $$ BEGIN PERFORM 1 FROM public.phone_corrections; PERFORM pg_temp.t('corrections log closed to agents', false); EXCEPTION WHEN insufficient_privilege THEN PERFORM pg_temp.t('corrections log closed to agents', true); END $$;
RESET ROLE;
SELECT pg_temp.t('correct: registration and list row changed together', (SELECT phone FROM public.outreach_people WHERE learner_id = 'X-1') = '256772000101' AND (SELECT phone_key FROM public.outreach_people WHERE learner_id = 'X-1') = '772000101');
SELECT pg_temp.t('correct: follow-up history moved to the new number', EXISTS (SELECT 1 FROM public.registration_followups WHERE key = 'tel:256772000101') AND NOT EXISTS (SELECT 1 FROM public.registration_followups WHERE key = 'tel:2567720000101'));
SELECT pg_temp.t('correct: written in the log', count(*) = 3) FROM public.phone_corrections;
SELECT pg_temp.as_user('00000000-0000-0000-0000-0000000000a2');
SET LOCAL ROLE authenticated;
SELECT pg_temp.t('desk: sees the no-login agent''s wrong number', jsonb_array_length(public.sa_phone_fixes('00000000-0000-0000-0000-0000000005a3')) = 1);
SELECT pg_temp.t('desk: corrects it', (r ->> 'ok')::boolean) FROM public.sa_fix_phone('00000000-0000-0000-0000-0000000005a3', 'registration', '00000000-0000-0000-0000-000000000005', '0772000305') r;
SELECT pg_temp.t('desk scan: form date kept, entered-by note still readable', (r ->> 'ok')::boolean) FROM public.sa_register_student('00000000-0000-0000-0000-0000000005a3', 'Desk Scan', NULL, '0772555001', 'AI', p_campaign => 'paper-form', p_consent => true, p_registered_on => '2026-12-09') r;
SELECT pg_temp.t('desk: wrong number refused', r ->> 'code' = 'bad_phone') FROM public.sa_register_student('00000000-0000-0000-0000-0000000005a3', 'Desk Bad', NULL, '07725', 'AI', p_consent => true) r;
SELECT pg_temp.t('add agent: saved as 256', r ->> 'phone' = '256772555100') FROM public.sa_create_agent('New Agent', '0772 555 100') r;
SELECT pg_temp.t('add agent: same phone written the old way is found', r ->> 'code' = 'exists') FROM public.sa_create_agent('New Agent', '256772000003') r;
SELECT pg_temp.t('add agent: wrong number refused', r ->> 'code' = 'bad_phone') FROM public.sa_create_agent('New Agent', '0772') r;
SELECT pg_temp.t('create field agent: no phone refused', r ->> 'code' = 'bad_phone') FROM public.supervisor_finalize_field_agent('newagent@example.com', 'New Field', NULL) r;
SELECT pg_temp.t('create field agent: saved', (r ->> 'ok')::boolean) FROM public.supervisor_finalize_field_agent('newagent@example.com', 'New Field', '0772555200') r;
RESET ROLE;
SELECT pg_temp.t('desk scan: stored on 9 Dec', (created_at AT TIME ZONE 'Africa/Kampala')::date = '2026-12-09' AND substring(notes FROM 'Entered by (.*) for the agent') = 'agent.two') FROM public.staff_registrations WHERE phone = '256772555001';
SELECT pg_temp.t('create field agent: login and agent row both have 256', (SELECT phone FROM public.profiles WHERE email = 'newagent@example.com') = '256772555200' AND EXISTS (SELECT 1 FROM public.staff_members WHERE phone = '256772555200'));

-- 6. dates never moved
SELECT pg_temp.t('dates: every old registration keeps its date', NOT EXISTS (SELECT 1 FROM before b JOIN public.staff_registrations r USING (id) WHERE r.created_at <> b.created_at));
SELECT pg_temp.t('dates: every old list entry keeps its dates', NOT EXISTS (SELECT 1 FROM before_p b JOIN public.outreach_people r USING (id) WHERE r.first_reached_on <> b.first_reached_on OR r.created_at <> b.created_at));

-- 7. public forms
SELECT set_config('request.jwt.claims', '', true); SET LOCAL ROLE anon;
SELECT pg_temp.t('agent link: wrong number is an error, not hidden', pg_temp.refused($q$SELECT public.register_lead('L', 'l1@example.com', '0772')$q$));
SELECT pg_temp.t('agent link: good number saved', public.register_lead('L', 'l2@example.com', '0772666001'));
SELECT pg_temp.t('website sign-up without a phone still works', public.register_lead('L', 'l3@example.com'));
SELECT pg_temp.t('outreach form: wrong number refused', pg_temp.refused($q$SELECT public.submit_outreach_registration('{"id":"00000000-0000-0000-0000-00000000f001","sections":{"outreach_record":{"full_name":"O","phone":"0772"}}}')$q$));
RESET ROLE;
SELECT pg_temp.t('agent link: stored as 256', phone = '256772666001') FROM public.leads WHERE email = 'l2@example.com';

-- 8. the sign-in question
CREATE FUNCTION pg_temp.ask(e text) RETURNS jsonb LANGUAGE plpgsql AS $f$ BEGIN PERFORM pg_temp.as_user((SELECT id FROM auth.users WHERE email = e)); RETURN public.my_phone_status(); END $f$;
SELECT pg_temp.t('sign-in: no number is asked for', pg_temp.ask('nophone@example.com') ->> 'reason' = 'missing');
SELECT pg_temp.t('sign-in: wrong number is asked for', pg_temp.ask('wrongmeta@example.com') ->> 'reason' = 'wrong');
SELECT pg_temp.t('sign-in: not asked when we have a good one (' || e || ')', NOT (pg_temp.ask(e) ->> 'ask')::boolean) FROM unnest(ARRAY['hasmeta@example.com', 'inreg@example.com', 'agent.one@example.com', 'foreign@example.com', 'boss@example.com']) e;
SELECT pg_temp.t('sign-in: agent with no number is asked', (pg_temp.ask('agent.two@example.com') ->> 'ask')::boolean);
SELECT pg_temp.t('sign-in: wrong answer refused', public.save_my_phone('0772') ->> 'code' = 'bad_phone');
SELECT pg_temp.t('sign-in: answer accepted', public.save_my_phone('0772777001') ->> 'phone' = '256772777001');
SELECT pg_temp.t('sign-in: answer saved and not asked again', (SELECT phone FROM public.staff_members WHERE slug = 't2') = '256772777001' AND NOT (public.my_phone_status() ->> 'ask')::boolean);

-- 9. other countries: only with + and the country code
SELECT pg_temp.t('country: takes ' || i, public._in_phone(i) = replace(replace(i, '+', ''), ' ', '')) FROM unnest(ARRAY['+254712345678', '+254 712 345 678', '+250788123456', '+447912345678', '+211912345678', '+12025550143', '+27821234567']) i;
SELECT pg_temp.t('country: refuses ' || i, public._in_phone(i) IS NULL) FROM unnest(ARRAY['+25471234567', '+2547123456789', '+25078812345', '+250988123456', '+44791234567', '+4479123456789', '254712345678', '447912345678', '+256077212345', '+25677212345', '+999123456789', '+0772123456', '77212345678', '+']) i;
SELECT pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
SET LOCAL ROLE authenticated;
SELECT pg_temp.t('country: Kenyan number registered as digits', r ->> 'phone' = '254722000101') FROM public.staff_register_student('Made Up KE', NULL, '+254 722 000 101', 'AI', p_consent => true) r;
SELECT pg_temp.t('country: Kenyan number without + refused', r ->> 'code' = 'bad_phone') FROM public.staff_register_student('Made Up KE2', NULL, '254722000102', 'AI', p_consent => true) r;
SELECT pg_temp.t('country: Kenyan number one digit short refused', r ->> 'code' = 'bad_phone') FROM public.staff_register_student('Made Up KE3', NULL, '+25472200010', 'AI', p_consent => true) r;
-- same last 9 digits as a Uganda number on the same list: two people, not one
SELECT pg_temp.t('match: Uganda person added', (r ->> 'ok')::boolean) FROM public.op_save_person('{"name":"Ug Same","phone":"0722000303","consent":"Yes","_mode":"new"}') r;
SELECT pg_temp.t('match: Kenyan person with the same last 9 digits is somebody else', (r ->> 'ok')::boolean) FROM public.op_save_person('{"name":"Ke Same","phone":"+254722000303","consent":"Yes","_mode":"new"}') r;
SELECT pg_temp.t('match: the same Kenyan number twice is one person', NOT (r ->> 'ok')::boolean) FROM public.op_save_person('{"name":"Ke Again","phone":"+254 722 000 303","consent":"Yes","_mode":"new"}') r;
SELECT pg_temp.t('upload: foreign only with +', (r ->> 'people_added')::int = 1 AND jsonb_array_length(r -> 'errors') = 1) FROM public.op_import('{"people":[{"_row":1,"name":"Up KE","phone":"+254722000401","consent":"Yes"},{"_row":2,"name":"Up KE2","phone":"254722000402","consent":"Yes"}]}') r;
SELECT pg_temp.t('request: foreign person and landlord saved', (r ->> 'ok')::boolean) FROM public.op_save_request('{"type":"rent","name":"Q2","phone":"+254722000501","landlord_phone":"+250788000501"}') r;
SELECT pg_temp.t('correct: a wrong number can become a foreign one', r ->> 'phone' = '211912000777') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000002', '+211 912 000 777') r;
SELECT pg_temp.t('correct: a valid old foreign number is not on the list and cannot be swapped', r ->> 'code' = 'already_right') FROM public.staff_fix_phone('registration', '00000000-0000-0000-0000-000000000003', '0772000999') r;
SELECT pg_temp.t('correct: an old foreign number that is not valid is on the list', (SELECT count(*) = 1 FROM jsonb_array_elements(public.staff_phone_fixes()) x WHERE x ->> 'name' = 'Bad Foreign'));
RESET ROLE;
SELECT pg_temp.t('match: both kept with their own key', array_agg(phone_key ORDER BY phone_key) = ARRAY['254722000303', '722000303']) FROM public.outreach_people WHERE name IN ('Ug Same', 'Ke Same');
SELECT pg_temp.t('request: stored without +', phone = '254722000501' AND landlord_phone = '250788000501') FROM public.outreach_requests WHERE name = 'Q2';
SELECT pg_temp.t('direct: bare foreign digits refused, with + stored as digits', pg_temp.refused($q$UPDATE public.staff_members SET phone = '254733000001' WHERE slug = 't3'$q$) AND NOT pg_temp.refused($q$UPDATE public.staff_members SET phone = '+254733000001' WHERE slug = 't3'$q$));
SELECT pg_temp.t('direct: stored as digits', phone = '254733000001') FROM public.staff_members WHERE slug = 't3';
SELECT pg_temp.as_user('00000000-0000-0000-0000-0000000000a2'); SET LOCAL ROLE authenticated;
SELECT pg_temp.t('desk: foreign agent, same agent found again', a ->> 'phone' = '254733000002' AND public.sa_create_agent('Foreign Agent', '+254 733 000 002') ->> 'code' = 'exists') FROM public.sa_create_agent('Foreign Agent', '+254733000002') a;
SELECT pg_temp.t('desk: Uganda agent with the same last 9 digits is new', (public.sa_create_agent('Ug Agent', '0733000002') ->> 'ok')::boolean);
SELECT pg_temp.t('sign-in: foreign number saved', public.save_my_phone('+254733000003') ->> 'phone' = '254733000003');
RESET ROLE; SELECT set_config('request.jwt.claims', '', true); SET LOCAL ROLE anon;
SELECT pg_temp.t('agent link: foreign number saved', public.register_lead('L', 'l9@example.com', '+254722000901'));
SELECT pg_temp.t('outreach form: foreign with + taken, without refused', NOT pg_temp.refused($q$SELECT public.submit_outreach_registration('{"id":"00000000-0000-0000-0000-00000000f009","title":"t","duration":"d","sections":{"outreach_record":{"full_name":"O","phone":"+254722000902"}}}')$q$) AND pg_temp.refused($q$SELECT public.submit_outreach_registration('{"id":"00000000-0000-0000-0000-00000000f008","sections":{"outreach_record":{"full_name":"O","phone":"254722000902"}}}')$q$));
RESET ROLE;
SELECT pg_temp.t('outreach form: stored without +', sections::jsonb #>> '{outreach_record,phone}' = '254722000902') FROM public.courses WHERE id::text = '00000000-0000-0000-0000-00000000f009';
SELECT pg_temp.t('no stored number has a +', NOT EXISTS (SELECT 1 FROM public.staff_registrations WHERE phone LIKE '+%') AND NOT EXISTS (SELECT 1 FROM public.leads WHERE phone LIKE '+%') AND NOT EXISTS (SELECT 1 FROM public.outreach_people WHERE phone LIKE '+%'));
SELECT pg_temp.t('dates: still none moved', NOT EXISTS (SELECT 1 FROM before b JOIN public.staff_registrations r USING (id) WHERE r.created_at <> b.created_at));

SELECT CASE WHEN ok THEN 'PASS  ' ELSE 'FAIL  ' END || what FROM res ORDER BY n;
SELECT count(*) FILTER (WHERE ok) || ' passed, ' || count(*) FILTER (WHERE NOT ok) || ' failed' FROM res;
ROLLBACK;
