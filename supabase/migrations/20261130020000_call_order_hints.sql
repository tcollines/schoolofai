-- Call order hints: people listed here are shown after everyone else on the Front desk call list.
-- Only the sort order is affected. They stay registered students in every list, count and report.
-- The table is locked to the app (no direct access); admins and supervisors read it through the function below.

CREATE TABLE IF NOT EXISTS public.call_list_last (
    person_key TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.call_list_last ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.call_list_last FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.admin_call_order_hints()
RETURNS TABLE (person_key TEXT)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public._can_manage_physical_attendance() THEN RAISE EXCEPTION 'not authorized'; END IF;
    RETURN QUERY SELECT c.person_key FROM public.call_list_last c;
END $$;
REVOKE ALL ON FUNCTION public.admin_call_order_hints() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_call_order_hints() TO authenticated;

NOTIFY pgrst, 'reload schema';
