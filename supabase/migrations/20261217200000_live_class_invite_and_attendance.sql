-- Live class invite + attendee follow-up (additive, secret-gated like the other email senders).
--   live_invite_due     : AI Fundamentals learners who have not gone past Module 1 (still opted in to email)
--   live_attendees_due  : learners recorded as joining one live session while it was on (tracked join link, Join button, or "I attended")
-- Both skip anyone already logged in announcement_log under the same key, so each person gets each email once.
-- Results are recorded with the existing announcement_mark(p_secret, p_key, p_rows).

create or replace function public.live_invite_due(p_secret text, p_key text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public._reminder_secret_ok(p_secret) then raise exception 'not authorized'; end if;
    return coalesce((
        select jsonb_agg(jsonb_build_object('user_id', e.user_id, 'email', coalesce(nullif(pr.email, ''), nullif(p.email, ''), u.email::text), 'name', coalesce(p.full_name, '')) order by e.enrolled_at)
        from public.learn_enrollments e
        join auth.users u on u.id = e.user_id
        left join public.profiles p on p.id = e.user_id
        left join public.live_reminder_prefs pr on pr.user_id = e.user_id
        where e.course_slug = 'ai-fundamentals'
          and coalesce(pr.email_opt_in, true)
          and coalesce(nullif(pr.email, ''), nullif(p.email, ''), u.email::text) is not null
          -- never gone past Module 1: no progress in Modules 2 to 6, no quiz beyond Module 1, no certificate
          and not exists (select 1 from public.learn_progress lp where lp.user_id = e.user_id and lp.course_slug = 'ai-fundamentals' and lp.module_id not in ('m0', 'm1'))
          and not exists (select 1 from public.learn_quiz_attempts q where q.user_id = e.user_id and q.course_slug = 'ai-fundamentals' and q.quiz_id <> 'm1-quiz')
          and not exists (select 1 from public.learn_certificates c where c.user_id = e.user_id and c.course_slug = 'ai-fundamentals')
          and not exists (select 1 from public.announcement_log l where l.key = p_key and l.user_id = e.user_id and (l.status = 'sent' or l.attempts >= 3))
    ), '[]'::jsonb);
end $$;

create or replace function public.live_attendees_due(p_secret text, p_key text, p_session uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public._reminder_secret_ok(p_secret) then raise exception 'not authorized'; end if;
    return coalesce((
        with s as (select starts_at, coalesce(ends_at, starts_at + interval '90 minutes') as ends_at from public.live_sessions where id = p_session)
        select jsonb_agg(jsonb_build_object('user_id', a.user_id, 'email', a.email, 'name', a.name) order by a.first_seen)
        from (
            select ev.user_id,
                   coalesce(nullif(pr.email, ''), nullif(p.email, ''), u.email::text) as email,
                   coalesce(p.full_name, '') as name,
                   min(ev.created_at) as first_seen
            from (
                -- Join clicks made while the class was on (30 minutes either side). A click the night before does not count.
                select se.user_id, se.created_at
                from public.site_events se, s
                where se.event_type = 'live_join_click' and se.user_id is not null
                  and se.meta->>'session_id' = p_session::text
                  and se.created_at between s.starts_at - interval '30 minutes' and s.ends_at + interval '30 minutes'
                union all
                -- Join button in the course, or "I attended" on the Live page, up to 3 hours after the class.
                select ev.user_id, ev.created_at
                from public.learn_events ev, s
                where ev.event_type = 'live_joined' and ev.item_id = p_session::text
                  and ev.created_at between s.starts_at - interval '30 minutes' and s.ends_at + interval '3 hours'
            ) ev
            join auth.users u on u.id = ev.user_id
            left join public.profiles p on p.id = ev.user_id
            left join public.live_reminder_prefs pr on pr.user_id = ev.user_id
            where coalesce(pr.email_opt_in, true)
            group by ev.user_id, pr.email, p.email, u.email, p.full_name
        ) a
        where a.email is not null
          and not exists (select 1 from public.announcement_log l where l.key = p_key and l.user_id = a.user_id and (l.status = 'sent' or l.attempts >= 3))
    ), '[]'::jsonb);
end $$;

revoke all on function public.live_invite_due(text, text) from public, anon, authenticated;
revoke all on function public.live_attendees_due(text, text, uuid) from public, anon, authenticated;
grant execute on function public.live_invite_due(text, text) to anon, authenticated;
grant execute on function public.live_attendees_due(text, text, uuid) to anon, authenticated;
notify pgrst, 'reload schema';
select 'ok' as result;
