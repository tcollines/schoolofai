-- Staff desks (CEO, COO, Marketing, Finance) and the requisition workflow.
-- ADDITIVE: new tables, functions and one private storage bucket. Nothing existing is changed except one extra field
-- ('workspace_role') in the my_portal_roles() answer. Which person holds which desk is set directly in the database.
-- Both tables are closed to direct access; the app reads and writes only through the functions below.

CREATE TABLE IF NOT EXISTS public.workspace_roles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('ceo', 'coo', 'marketing', 'finance')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.workspace_roles ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.workspace_roles FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS public.requisitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seq BIGINT GENERATED ALWAYS AS IDENTITY,
    requester_id UUID NOT NULL REFERENCES auth.users(id),
    requester_name TEXT,
    what TEXT NOT NULL,
    amount_ugx BIGINT NOT NULL CHECK (amount_ugx > 0),
    why TEXT NOT NULL,
    attachment_path TEXT,
    attachment_name TEXT,
    status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','awaiting_ceo','approved','paid','declined_review','declined_ceo','cancelled')),
    review_note TEXT, reviewer_name TEXT, reviewed_at TIMESTAMPTZ,
    approval_note TEXT, approver_name TEXT, approved_at TIMESTAMPTZ,
    payment_note TEXT, payment_reference TEXT, payer_name TEXT, paid_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS requisitions_status_idx ON public.requisitions (status, created_at DESC);
CREATE INDEX IF NOT EXISTS requisitions_requester_idx ON public.requisitions (requester_id, created_at DESC);
ALTER TABLE public.requisitions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.requisitions FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS public.requisition_events (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    requisition_id UUID NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
    at TIMESTAMPTZ NOT NULL DEFAULT now(),
    actor_id UUID,
    actor_name TEXT,
    action TEXT NOT NULL,
    note TEXT
);
CREATE INDEX IF NOT EXISTS requisition_events_req_idx ON public.requisition_events (requisition_id, at);
ALTER TABLE public.requisition_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.requisition_events FROM PUBLIC, anon, authenticated;

-- helpers -------------------------------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.my_workspace() RETURNS TEXT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT w.role FROM public.workspace_roles w WHERE w.user_id = auth.uid();
$$;
REVOKE ALL ON FUNCTION public.my_workspace() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_workspace() TO authenticated;

CREATE OR REPLACE FUNCTION public._req_name(p_uid UUID) RETURNS TEXT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(nullif(trim((SELECT p.full_name FROM public.profiles p WHERE p.id = p_uid)), ''),
                    split_part((SELECT u.email FROM auth.users u WHERE u.id = p_uid), '@', 1), 'Staff');
$$;
REVOKE ALL ON FUNCTION public._req_name(UUID) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._req_json(r public.requisitions) RETURNS JSONB
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT jsonb_build_object(
        'id', r.id, 'number', 'REQ-' || lpad(r.seq::text, 4, '0'), 'what', r.what, 'amount_ugx', r.amount_ugx, 'why', r.why,
        'attachment_path', r.attachment_path, 'attachment_name', r.attachment_name, 'status', r.status,
        'requester_id', r.requester_id, 'requester_name', r.requester_name, 'created_at', r.created_at, 'updated_at', r.updated_at,
        'review_note', r.review_note, 'reviewer_name', r.reviewer_name, 'reviewed_at', r.reviewed_at,
        'approval_note', r.approval_note, 'approver_name', r.approver_name, 'approved_at', r.approved_at,
        'payment_note', r.payment_note, 'payment_reference', r.payment_reference, 'payer_name', r.payer_name, 'paid_at', r.paid_at,
        'events', coalesce((SELECT jsonb_agg(jsonb_build_object('at', e.at, 'actor_name', e.actor_name, 'action', e.action, 'note', e.note) ORDER BY e.at, e.id)
                            FROM public.requisition_events e WHERE e.requisition_id = r.id), '[]'::jsonb));
$$;
REVOKE ALL ON FUNCTION public._req_json(public.requisitions) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._req_event(p_id UUID, p_action TEXT, p_note TEXT) RETURNS VOID
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
    INSERT INTO public.requisition_events (requisition_id, actor_id, actor_name, action, note)
    VALUES (p_id, auth.uid(), public._req_name(auth.uid()), p_action, nullif(trim(coalesce(p_note, '')), ''));
$$;
REVOKE ALL ON FUNCTION public._req_event(UUID, TEXT, TEXT) FROM PUBLIC, anon, authenticated;

-- submit --------------------------------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.req_submit(p_what TEXT, p_amount BIGINT, p_why TEXT, p_attachment TEXT DEFAULT NULL, p_attachment_name TEXT DEFAULT NULL)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_uid UUID := auth.uid(); r public.requisitions; v_status TEXT;
BEGIN
    IF v_uid IS NULL OR (public.my_workspace() IS NULL AND NOT public.is_admin()) THEN RAISE EXCEPTION 'Only staff can make requests'; END IF;
    IF nullif(trim(coalesce(p_what, '')), '') IS NULL THEN RAISE EXCEPTION 'Say what you need'; END IF;
    IF p_amount IS NULL OR p_amount <= 0 THEN RAISE EXCEPTION 'Enter the amount'; END IF;
    IF nullif(trim(coalesce(p_why, '')), '') IS NULL THEN RAISE EXCEPTION 'Say why you need it'; END IF;
    IF p_attachment IS NOT NULL AND split_part(p_attachment, '/', 1) <> v_uid::text THEN RAISE EXCEPTION 'Invalid attachment'; END IF;
    -- Finance is the reviewer, so her own requests go straight to the CEO.
    v_status := CASE WHEN public.my_workspace() = 'finance' THEN 'awaiting_ceo' ELSE 'submitted' END;
    INSERT INTO public.requisitions (requester_id, requester_name, what, amount_ugx, why, attachment_path, attachment_name, status)
    VALUES (v_uid, public._req_name(v_uid), trim(p_what), p_amount, trim(p_why), nullif(p_attachment, ''), nullif(p_attachment_name, ''), v_status)
    RETURNING * INTO r;
    PERFORM public._req_event(r.id, 'Submitted', NULL);
    IF v_status = 'awaiting_ceo' THEN PERFORM public._req_event(r.id, 'Sent to the CEO (Finance request)', NULL); END IF;
    RETURN jsonb_build_object('ok', true, 'id', r.id, 'number', 'REQ-' || lpad(r.seq::text, 4, '0'), 'status', r.status);
END $$;

-- list ----------------------------------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.req_list(p_scope TEXT DEFAULT 'mine') RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_uid UUID := auth.uid(); v_role TEXT := public.my_workspace(); v_out JSONB;
BEGIN
    IF v_uid IS NULL THEN RAISE EXCEPTION 'not signed in'; END IF;
    IF p_scope = 'mine' THEN
        SELECT coalesce(jsonb_agg(public._req_json(r) ORDER BY r.created_at DESC), '[]'::jsonb) INTO v_out FROM public.requisitions r WHERE r.requester_id = v_uid;
    ELSIF p_scope = 'review' THEN
        IF v_role IS DISTINCT FROM 'finance' THEN RAISE EXCEPTION 'not allowed'; END IF;
        SELECT coalesce(jsonb_agg(public._req_json(r) ORDER BY r.created_at DESC), '[]'::jsonb) INTO v_out FROM public.requisitions r WHERE r.status = 'submitted';
    ELSIF p_scope = 'approve' THEN
        IF v_role IS DISTINCT FROM 'ceo' THEN RAISE EXCEPTION 'not allowed'; END IF;
        SELECT coalesce(jsonb_agg(public._req_json(r) ORDER BY r.created_at DESC), '[]'::jsonb) INTO v_out FROM public.requisitions r WHERE r.status = 'awaiting_ceo';
    ELSIF p_scope = 'pay' THEN
        IF v_role IS DISTINCT FROM 'finance' THEN RAISE EXCEPTION 'not allowed'; END IF;
        SELECT coalesce(jsonb_agg(public._req_json(r) ORDER BY r.created_at DESC), '[]'::jsonb) INTO v_out FROM public.requisitions r WHERE r.status = 'approved';
    ELSIF p_scope = 'all' THEN
        IF v_role NOT IN ('finance', 'ceo', 'coo') THEN RAISE EXCEPTION 'not allowed'; END IF;
        SELECT coalesce(jsonb_agg(public._req_json(r) ORDER BY r.created_at DESC), '[]'::jsonb) INTO v_out FROM (SELECT * FROM public.requisitions ORDER BY created_at DESC LIMIT 300) r;
    ELSE RAISE EXCEPTION 'unknown scope'; END IF;
    RETURN v_out;
END $$;

CREATE OR REPLACE FUNCTION public.req_counts() RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_uid UUID := auth.uid(); v_role TEXT := public.my_workspace();
BEGIN
    IF v_uid IS NULL THEN RAISE EXCEPTION 'not signed in'; END IF;
    RETURN jsonb_build_object(
        'mine_open', (SELECT count(*) FROM public.requisitions WHERE requester_id = v_uid AND status IN ('submitted','awaiting_ceo','approved')),
        'to_review', CASE WHEN v_role = 'finance' THEN (SELECT count(*) FROM public.requisitions WHERE status = 'submitted') ELSE 0 END,
        'to_approve', CASE WHEN v_role = 'ceo' THEN (SELECT count(*) FROM public.requisitions WHERE status = 'awaiting_ceo') ELSE 0 END,
        'to_pay', CASE WHEN v_role = 'finance' THEN (SELECT count(*) FROM public.requisitions WHERE status = 'approved') ELSE 0 END,
        'total_open', CASE WHEN v_role IN ('finance','ceo','coo') THEN (SELECT count(*) FROM public.requisitions WHERE status IN ('submitted','awaiting_ceo','approved')) ELSE 0 END);
END $$;

-- decisions -----------------------------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.req_review(p_id UUID, p_accept BOOLEAN, p_note TEXT DEFAULT NULL) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.requisitions;
BEGIN
    IF public.my_workspace() IS DISTINCT FROM 'finance' THEN RAISE EXCEPTION 'Only Finance can review requests'; END IF;
    IF NOT p_accept AND nullif(trim(coalesce(p_note, '')), '') IS NULL THEN RAISE EXCEPTION 'Please give a reason for declining'; END IF;
    SELECT * INTO r FROM public.requisitions WHERE id = p_id FOR UPDATE;
    IF NOT FOUND OR r.status <> 'submitted' THEN RAISE EXCEPTION 'This request is no longer waiting for review'; END IF;
    UPDATE public.requisitions SET status = CASE WHEN p_accept THEN 'awaiting_ceo' ELSE 'declined_review' END,
        review_note = nullif(trim(coalesce(p_note, '')), ''), reviewer_name = public._req_name(auth.uid()), reviewed_at = now(), updated_at = now()
     WHERE id = p_id;
    PERFORM public._req_event(p_id, CASE WHEN p_accept THEN 'Accepted by Finance, sent to the CEO' ELSE 'Declined by Finance' END, p_note);
    RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.req_approve(p_id UUID, p_approve BOOLEAN, p_note TEXT DEFAULT NULL) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.requisitions;
BEGIN
    IF public.my_workspace() IS DISTINCT FROM 'ceo' THEN RAISE EXCEPTION 'Only the CEO can approve requests'; END IF;
    IF NOT p_approve AND nullif(trim(coalesce(p_note, '')), '') IS NULL THEN RAISE EXCEPTION 'Please give a reason for declining'; END IF;
    SELECT * INTO r FROM public.requisitions WHERE id = p_id FOR UPDATE;
    IF NOT FOUND OR r.status <> 'awaiting_ceo' THEN RAISE EXCEPTION 'This request is no longer waiting for the CEO'; END IF;
    UPDATE public.requisitions SET status = CASE WHEN p_approve THEN 'approved' ELSE 'declined_ceo' END,
        approval_note = nullif(trim(coalesce(p_note, '')), ''), approver_name = public._req_name(auth.uid()), approved_at = now(), updated_at = now()
     WHERE id = p_id;
    PERFORM public._req_event(p_id, CASE WHEN p_approve THEN 'Approved by the CEO, waiting for payment' ELSE 'Declined by the CEO' END, p_note);
    RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.req_mark_paid(p_id UUID, p_note TEXT DEFAULT NULL, p_reference TEXT DEFAULT NULL) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.requisitions;
BEGIN
    IF public.my_workspace() IS DISTINCT FROM 'finance' THEN RAISE EXCEPTION 'Only Finance can record a payment'; END IF;
    SELECT * INTO r FROM public.requisitions WHERE id = p_id FOR UPDATE;
    IF NOT FOUND OR r.status <> 'approved' THEN RAISE EXCEPTION 'This request is not waiting for payment'; END IF;
    UPDATE public.requisitions SET status = 'paid', payment_note = nullif(trim(coalesce(p_note, '')), ''), payment_reference = nullif(trim(coalesce(p_reference, '')), ''),
        payer_name = public._req_name(auth.uid()), paid_at = now(), updated_at = now() WHERE id = p_id;
    PERFORM public._req_event(p_id, 'Paid', concat_ws(' | ', nullif(trim(coalesce(p_note, '')), ''), nullif('Ref: ' || trim(coalesce(p_reference, '')), 'Ref: ')));
    RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.req_cancel(p_id UUID) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.requisitions;
BEGIN
    SELECT * INTO r FROM public.requisitions WHERE id = p_id FOR UPDATE;
    IF NOT FOUND OR r.requester_id IS DISTINCT FROM auth.uid() THEN RAISE EXCEPTION 'Not your request'; END IF;
    IF r.status <> 'submitted' THEN RAISE EXCEPTION 'It can only be cancelled while it is with Finance for review'; END IF;
    UPDATE public.requisitions SET status = 'cancelled', updated_at = now() WHERE id = p_id;
    PERFORM public._req_event(p_id, 'Cancelled by the applicant', NULL);
    RETURN jsonb_build_object('ok', true);
END $$;

DO $g$
DECLARE f text;
BEGIN
    FOREACH f IN ARRAY ARRAY['req_submit(text,bigint,text,text,text)','req_list(text)','req_counts()','req_review(uuid,boolean,text)','req_approve(uuid,boolean,text)','req_mark_paid(uuid,text,text)','req_cancel(uuid)'] LOOP
        EXECUTE format('REVOKE ALL ON FUNCTION public.%s FROM PUBLIC, anon', f);
        EXECUTE format('GRANT EXECUTE ON FUNCTION public.%s TO authenticated', f);
    END LOOP;
END $g$;

-- attachments: private bucket; each person writes only inside their own folder; Finance, CEO and COO can read all ---
INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('requisitions', 'requisitions', false, 5242880)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS req_files_insert ON storage.objects;
CREATE POLICY req_files_insert ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'requisitions' AND (storage.foldername(name))[1] = auth.uid()::text);
DROP POLICY IF EXISTS req_files_read ON storage.objects;
CREATE POLICY req_files_read ON storage.objects FOR SELECT TO authenticated
    USING (bucket_id = 'requisitions' AND ((storage.foldername(name))[1] = auth.uid()::text OR public.my_workspace() IN ('finance','ceo','coo')));

-- my_portal_roles(): also report the desk (edited in place; same answer plus 'workspace_role') ----------------------
DO $mig$
DECLARE d text;
BEGIN
    d := pg_get_functiondef('public.my_portal_roles()'::regprocedure);
    IF position('workspace_role' in d) > 0 THEN RAISE NOTICE 'already applied'; RETURN; END IF;
    IF position($p$'role_count', v_role_count,$p$ in d) = 0 THEN RAISE EXCEPTION 'role_count not found'; END IF;
    d := replace(d, $p$'role_count', v_role_count,$p$, $n$'workspace_role', (SELECT w.role FROM public.workspace_roles w WHERE w.user_id = v_uid),
        'role_count', v_role_count,$n$);
    EXECUTE d;
END $mig$;

NOTIFY pgrst, 'reload schema';
