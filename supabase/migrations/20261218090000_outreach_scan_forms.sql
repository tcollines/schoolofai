-- Paper-form scanning for the agent Report tab (additive: one new table, one new function).
-- The outreach-scan-forms edge function calls op_scan_quota with the agent's own sign-in before it reads any photo,
-- so only agents can use it and each agent has a daily limit on photos read (the reading costs money).
CREATE TABLE IF NOT EXISTS public.outreach_scan_log (
    id BIGSERIAL PRIMARY KEY,
    staff_id UUID NOT NULL REFERENCES public.staff_members(id) ON DELETE CASCADE,
    images INT NOT NULL CHECK (images BETWEEN 1 AND 20),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS outreach_scan_log_staff_day ON public.outreach_scan_log (staff_id, created_at);
ALTER TABLE public.outreach_scan_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.outreach_scan_log FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.outreach_scan_log_id_seq FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.op_scan_quota(p_images INT)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
    v_staff UUID := public.current_staff_id();
    v_used INT;
    v_limit CONSTANT INT := 150;  -- photos a day for one agent
BEGIN
    IF v_staff IS NULL THEN RETURN jsonb_build_object('ok', false, 'message', 'Only agents can scan forms.'); END IF;
    IF p_images IS NULL OR p_images < 1 OR p_images > 20 THEN RETURN jsonb_build_object('ok', false, 'message', 'Send 1 to 20 photos at a time.'); END IF;
    SELECT coalesce(sum(images), 0) INTO v_used FROM public.outreach_scan_log
     WHERE staff_id = v_staff AND created_at >= date_trunc('day', now() AT TIME ZONE 'Africa/Kampala') AT TIME ZONE 'Africa/Kampala';
    IF v_used + p_images > v_limit THEN
        RETURN jsonb_build_object('ok', false, 'message', format('You have scanned %s photos today. The limit is %s a day.', v_used, v_limit));
    END IF;
    INSERT INTO public.outreach_scan_log (staff_id, images) VALUES (v_staff, p_images);
    RETURN jsonb_build_object('ok', true, 'used', v_used + p_images, 'limit', v_limit);
END $$;
REVOKE ALL ON FUNCTION public.op_scan_quota(INT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.op_scan_quota(INT) TO authenticated;
