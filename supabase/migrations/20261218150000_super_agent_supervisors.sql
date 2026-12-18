-- Super agent: agent supervisors (staff_members.can_supervise_agents) may also register for any agent, from the
-- Agent Supervision dashboard. Supervisors are not assigned particular agents, so, like the Marketing desk, they choose
-- from all active agents. Only _sa_can changes.
CREATE OR REPLACE FUNCTION public._sa_can() RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(public.my_workspace() = 'marketing', false) OR public.is_agent_supervisor()
$$;
REVOKE ALL ON FUNCTION public._sa_can() FROM PUBLIC, anon;
NOTIFY pgrst, 'reload schema';
