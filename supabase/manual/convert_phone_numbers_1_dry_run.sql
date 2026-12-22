-- DRY RUN: changes nothing. Shows, per table, how many old numbers are right but written another way (0772..., 772..., +256...)
-- and would become 256 and 9 digits. Counts only, no names or numbers. Needs the migration 20261222120000 first.
WITH n(t, id, phone) AS (
    SELECT 'staff_registrations', id, phone FROM public.staff_registrations
    UNION ALL SELECT 'outreach_people', id, phone FROM public.outreach_people
    UNION ALL SELECT 'outreach_requests', id, phone FROM public.outreach_requests
    UNION ALL SELECT 'outreach_requests.landlord', id, landlord_phone FROM public.outreach_requests
    UNION ALL SELECT 'staff_members', id, phone FROM public.staff_members
    UNION ALL SELECT 'leads', id, phone FROM public.leads
    UNION ALL SELECT 'profiles', id, phone FROM public.profiles
    UNION ALL SELECT 'hq_enquiries', id, phone FROM public.hq_enquiries
)
SELECT t AS table_name, count(*) AS rows_in_table,
       count(*) FILTER (WHERE phone = public._ug_phone(phone)) AS already_right,
       count(*) FILTER (WHERE phone <> public._ug_phone(phone)) AS will_be_converted,
       count(*) FILTER (WHERE t = 'staff_registrations' AND phone <> public._ug_phone(phone)
                          AND EXISTS (SELECT 1 FROM public.staff_registrations o WHERE o.phone = public._ug_phone(n.phone) AND o.id <> n.id)) AS left_alone_number_already_used,
       count(*) FILTER (WHERE public._wrong_phone(phone)) AS wrong_not_touched,
       count(*) FILTER (WHERE public._ug_phone(phone) IS NULL AND public._foreign_phone(phone)) AS foreign_not_touched,
       count(*) FILTER (WHERE trim(coalesce(phone, '')) = '') AS no_number
FROM n GROUP BY t ORDER BY t;
