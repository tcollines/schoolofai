-- Analytics: optional custom date range (start and end date, Kampala calendar days, both included).
--   admin_site_analytics(p_days, p_from, p_to). With p_from and p_to set, every number, chart and list is counted inside
--   that range; a single day shows 24 hourly bars; a longer range shows one bar per day (up to 120). Without them it behaves
--   exactly as before (24h = p_days 1, 7, 30, or NULL for all time).
-- Applied to the live function in place: this reads the current definition, changes only the period handling, and replaces it.
-- ADDITIVE in behaviour: same result shape, no data changed. The one-argument version is dropped because the new function
-- covers it (calls with only p_days keep working).

DO $mig$
DECLARE
  d text; a int; b int;
BEGIN
  d := pg_get_functiondef('public.admin_site_analytics(integer)'::regprocedure);
  IF position('p_from' in d) > 0 THEN RAISE EXCEPTION 'already applied'; END IF;

  IF position($p$admin_site_analytics(p_days integer DEFAULT 30)$p$ in d) = 0 THEN RAISE EXCEPTION 'signature not found'; END IF;
  d := replace(d, $p$admin_site_analytics(p_days integer DEFAULT 30)$p$, $n$admin_site_analytics(p_days integer DEFAULT 30, p_from date DEFAULT NULL, p_to date DEFAULT NULL)$n$);

  IF position($p$    v_since TIMESTAMPTZ := CASE WHEN p_days IS NULL THEN NULL ELSE now() - (p_days || ' days')::interval END;$p$ in d) = 0 THEN RAISE EXCEPTION 'v_since not found'; END IF;
  d := replace(d, $p$    v_since TIMESTAMPTZ := CASE WHEN p_days IS NULL THEN NULL ELSE now() - (p_days || ' days')::interval END;$p$,
$n$    v_custom BOOLEAN := (p_from IS NOT NULL AND p_to IS NOT NULL);
    v_since TIMESTAMPTZ := CASE WHEN p_from IS NOT NULL AND p_to IS NOT NULL THEN (p_from::timestamp AT TIME ZONE 'Africa/Kampala')
                                WHEN p_days IS NULL THEN NULL ELSE now() - (p_days || ' days')::interval END;
    v_until TIMESTAMPTZ := CASE WHEN p_from IS NOT NULL AND p_to IS NOT NULL THEN ((p_to + 1)::timestamp AT TIME ZONE 'Africa/Kampala') ELSE 'infinity'::timestamptz END;
    v_today TIMESTAMP := date_trunc('day', now() AT TIME ZONE 'Africa/Kampala');$n$);

  d := regexp_replace(d, 'v_hourly BOOLEAN := \(p_days = 1\);', 'v_hourly BOOLEAN := ((p_days = 1 AND NOT (p_from IS NOT NULL AND p_to IS NOT NULL)) OR (p_from IS NOT NULL AND p_to IS NOT NULL AND p_from = p_to));');
  d := regexp_replace(d, 'v_unit TEXT := CASE WHEN p_days = 1 THEN ''hour'' ELSE ''day'' END;', 'v_unit TEXT := CASE WHEN v_hourly THEN ''hour'' ELSE ''day'' END;');

  -- every "x >= v_since" filter also stops at the end date
  d := regexp_replace(d, '(\m[a-z_]+\.)?(created_at|enrolled_at|completed_at|issued_at|first_at) >= v_since', '(\1\2 >= v_since AND \1\2 < v_until)', 'g');

  a := position($p$        daily_series AS ($p$ in d); b := position($p$        page_hits AS ($p$ in d);
  IF a = 0 OR b = 0 OR b < a THEN RAISE EXCEPTION 'series not found'; END IF;
  d := substr(d, 1, a - 1) || $n$        daily_series AS (
            SELECT g.b AS b
            FROM generate_series(
                CASE WHEN v_hourly AND NOT v_custom THEN date_trunc('hour', now() AT TIME ZONE 'Africa/Kampala') - interval '23 hours'
                     WHEN v_hourly AND v_custom THEN p_from::timestamp
                     WHEN v_custom THEN greatest(p_from::timestamp, least(p_to::timestamp, v_today) - interval '119 days')
                     ELSE v_today - ((greatest(v_trend_days, 7) - 1) || ' days')::interval END,
                CASE WHEN v_hourly AND NOT v_custom THEN date_trunc('hour', now() AT TIME ZONE 'Africa/Kampala')
                     WHEN v_hourly AND v_custom THEN p_from::timestamp + interval '23 hours'
                     WHEN v_custom THEN least(p_to::timestamp, v_today)
                     ELSE v_today END,
                CASE WHEN v_hourly THEN interval '1 hour' ELSE interval '1 day' END
            ) AS g(b)
        ),
$n$ || substr(d, b);

  d := replace(d, $p$'active_7d',            (SELECT count(DISTINCT user_id) FROM le WHERE created_at > now() - interval '7 days'),$p$,
                  $n$'active_7d',            (SELECT count(DISTINCT user_id) FROM le WHERE v_custom OR created_at > now() - interval '7 days'),$n$);
  d := replace(d, $p$'active_30d',           (SELECT count(DISTINCT user_id) FROM le WHERE created_at > now() - interval '30 days'),$p$,
                  $n$'active_30d',           (SELECT count(DISTINCT user_id) FROM le WHERE v_custom OR created_at > now() - interval '30 days'),$n$);

  IF position('v_until' in d) = 0 OR position('AND created_at < v_until' in d) = 0 THEN RAISE EXCEPTION 'filters not rewritten'; END IF;
  EXECUTE d;
  DROP FUNCTION public.admin_site_analytics(integer);
  GRANT EXECUTE ON FUNCTION public.admin_site_analytics(integer, date, date) TO authenticated;
  NOTIFY pgrst, 'reload schema';
END $mig$;
