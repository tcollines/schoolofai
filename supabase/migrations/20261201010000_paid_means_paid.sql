-- "Paid" on the People page must mean money was actually received.
-- Until now admin_other_people() marked EVERY row in public.enrollments as paid, but that table records only that someone
-- enrolled (there is no payment amount or status in it). Plain enrolments are no longer counted as paid; the course still shows
-- on the person. Payments recorded at the Front desk (hq_enrolments.paid_ugx > 0) still count as paid, as before.
-- Applied to the live function in place: only the one flag changes. No data is changed.

DO $mig$
DECLARE d text;
BEGIN
    d := pg_get_functiondef('public.admin_other_people()'::regprocedure);
    IF position($p$coalesce(c.title, 'Paid course'), true$p$ in d) = 0 THEN RAISE NOTICE 'already applied'; RETURN; END IF;
    d := replace(d, $p$coalesce(c.title, 'Paid course'), true$p$, $n$coalesce(c.title, 'Course'), false$n$);
    EXECUTE d;
    NOTIFY pgrst, 'reload schema';
END $mig$;
