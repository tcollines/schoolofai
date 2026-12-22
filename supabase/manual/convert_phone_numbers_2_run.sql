-- Converts old numbers that are right but written another way (0772..., 772..., +256...) to 256 and 9 digits.
-- Wrong and foreign numbers are not touched, and no date changes. Every old value is copied to backup_phone_conversion first.
-- All or nothing: any problem undoes the whole run. Undo later with convert_phone_numbers_3_undo.sql. Run the dry run first.
BEGIN;
SET LOCAL lock_timeout = '5s';
CREATE TABLE IF NOT EXISTS public.backup_phone_conversion (
    table_name text NOT NULL, column_name text NOT NULL, row_id uuid NOT NULL, old_phone text NOT NULL, new_phone text NOT NULL, at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (table_name, column_name, row_id)
);
ALTER TABLE public.backup_phone_conversion ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.backup_phone_conversion FROM PUBLIC, anon, authenticated;

DO $$
DECLARE t TEXT[]; r RECORD; v_n INT; v_skip TEXT;
BEGIN
    FOREACH t SLICE 1 IN ARRAY ARRAY[['staff_registrations', 'phone'], ['outreach_people', 'phone'], ['outreach_requests', 'phone'], ['outreach_requests', 'landlord_phone'],
                                     ['staff_members', 'phone'], ['leads', 'phone'], ['profiles', 'phone'], ['hq_enquiries', 'phone']] LOOP
        -- one phone, one registration: when the converted number is already used, leave that row alone
        v_skip := CASE WHEN t[1] = 'staff_registrations' THEN 'AND NOT EXISTS (SELECT 1 FROM public.staff_registrations o WHERE o.id <> x.id AND public._ug_phone(o.phone) = public._ug_phone(x.phone))' ELSE '' END;
        EXECUTE format('INSERT INTO public.backup_phone_conversion (table_name, column_name, row_id, old_phone, new_phone)
                        SELECT %L, %L, x.id, x.%I, public._ug_phone(x.%I) FROM public.%I x WHERE x.%I <> public._ug_phone(x.%I) %s
                        ON CONFLICT (table_name, column_name, row_id) DO UPDATE SET old_phone = EXCLUDED.old_phone, new_phone = EXCLUDED.new_phone, at = now()', t[1], t[2], t[2], t[2], t[1], t[2], t[2], v_skip);
        EXECUTE format('UPDATE public.%I x SET %I = b.new_phone FROM public.backup_phone_conversion b
                        WHERE b.table_name = %L AND b.column_name = %L AND b.row_id = x.id AND x.%I = b.old_phone', t[1], t[2], t[1], t[2], t[2]);
        GET DIAGNOSTICS v_n = ROW_COUNT;
        RAISE NOTICE '% %: % converted', t[1], t[2], v_n;
        IF t[1] = 'staff_registrations' THEN
            FOR r IN SELECT old_phone, new_phone FROM public.backup_phone_conversion WHERE table_name = 'staff_registrations' LOOP
                PERFORM public._phone_rekey(r.old_phone, r.new_phone);
            END LOOP;
        END IF;
    END LOOP;
END $$;
COMMIT;
SELECT table_name, column_name, count(*) AS converted FROM public.backup_phone_conversion GROUP BY 1, 2 ORDER BY 1, 2;
