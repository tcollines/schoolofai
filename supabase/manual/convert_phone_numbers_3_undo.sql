-- Puts back the numbers as they were before convert_phone_numbers_2_run.sql, except where somebody has changed the number since.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL session_replication_role = replica;   -- the old way of writing is not accepted by the phone rule, so pause the triggers for this run only
DO $$
DECLARE t TEXT[]; r RECORD; v_n INT;
BEGIN
    FOREACH t SLICE 1 IN ARRAY ARRAY[['staff_registrations', 'phone'], ['outreach_people', 'phone'], ['outreach_requests', 'phone'], ['outreach_requests', 'landlord_phone'],
                                     ['staff_members', 'phone'], ['leads', 'phone'], ['profiles', 'phone'], ['hq_enquiries', 'phone']] LOOP
        EXECUTE format('UPDATE public.%I x SET %I = b.old_phone FROM public.backup_phone_conversion b
                        WHERE b.table_name = %L AND b.column_name = %L AND b.row_id = x.id AND x.%I = b.new_phone', t[1], t[2], t[1], t[2], t[2]);
        GET DIAGNOSTICS v_n = ROW_COUNT;
        RAISE NOTICE '% %: % put back', t[1], t[2], v_n;
    END LOOP;
    FOR r IN SELECT old_phone, new_phone FROM public.backup_phone_conversion WHERE table_name = 'staff_registrations' LOOP
        PERFORM public._phone_rekey(r.new_phone, r.old_phone);
    END LOOP;
END $$;
COMMIT;
