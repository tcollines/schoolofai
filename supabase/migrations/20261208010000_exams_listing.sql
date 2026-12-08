-- Exams can be listed on the website (home page and student dashboard). The COO switches this per exam.
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS listed BOOLEAN NOT NULL DEFAULT false;

CREATE OR REPLACE FUNCTION public.exams_open() RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(jsonb_agg(jsonb_build_object('slug', e.slug, 'title', e.title, 'subtitle', e.subtitle, 'duration_minutes', e.duration_minutes,
        'audience', e.audience, 'questions', (SELECT count(*) FROM public.exam_questions q WHERE q.exam_id = e.id)) ORDER BY e.created_at DESC), '[]'::jsonb)
    FROM public.exams e
    WHERE e.listed AND e.audience <> 'off' AND (e.audience = 'public' OR auth.uid() IS NOT NULL)
      AND EXISTS (SELECT 1 FROM public.exam_questions q WHERE q.exam_id = e.id);
$$;
GRANT EXECUTE ON FUNCTION public.exams_open() TO anon, authenticated;
UPDATE public.exams SET listed = true WHERE slug = 'p7-computers-internet-ai';
NOTIFY pgrst, 'reload schema';
