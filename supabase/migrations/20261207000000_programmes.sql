-- =============================================================================
-- Free programmes: one catalogue for every free course or short programme (Beyond Class is the first).
-- Reuses what already exists, so nothing here is special to one programme:
--   leads             : anyone who registers (with or without an account) shows in People, tagged with the programme
--   learn_enrollments : a signed-in person who enrols (course_slug = the programme's slug)
--   live_sessions     : the schedule and the recordings (course_slug = the programme's slug); already readable by everyone
-- Additive only. Adding the next programme is one row in public.programmes.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.programmes (
    slug TEXT PRIMARY KEY CHECK (slug ~ '^[a-z0-9-]{3,60}$'),
    title TEXT NOT NULL,
    short_title TEXT NOT NULL,
    tagline TEXT,
    summary TEXT,
    organiser TEXT,
    partners JSONB NOT NULL DEFAULT '[]'::jsonb,       -- list of names
    starts_on DATE,
    ends_on DATE,
    outcomes JSONB NOT NULL DEFAULT '[]'::jsonb,       -- [{ "title": "...", "text": "..." }]
    perks JSONB NOT NULL DEFAULT '[]'::jsonb,          -- list of short lines
    poster_url TEXT,
    contact_phones JSONB NOT NULL DEFAULT '[]'::jsonb, -- list of numbers
    contact_email TEXT,
    whatsapp_url TEXT,                                 -- group link shown after registering
    partner_form_url TEXT,                             -- the organiser's own form, shown as an alternative
    hashtags TEXT,
    registration_open BOOLEAN NOT NULL DEFAULT true,
    replays BOOLEAN NOT NULL DEFAULT true,             -- recordings are added after the sessions
    featured BOOLEAN NOT NULL DEFAULT false,
    is_published BOOLEAN NOT NULL DEFAULT true,
    sort_order INT NOT NULL DEFAULT 100,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.programmes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS programmes_read ON public.programmes;
CREATE POLICY programmes_read ON public.programmes FOR SELECT USING (is_published OR public.is_admin());
DROP POLICY IF EXISTS programmes_admin ON public.programmes;
CREATE POLICY programmes_admin ON public.programmes FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
GRANT SELECT ON public.programmes TO anon, authenticated;

-- Where a registration came from inside a programme (their school, university or organisation)
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS organisation TEXT;

-- Register for a programme. Open to everyone; counts as a registration straight away, with or without an account.
-- When the person is signed in they are also enrolled, so it appears under their courses.
CREATE OR REPLACE FUNCTION public.programme_register(
    p_slug TEXT, p_name TEXT, p_email TEXT, p_phone TEXT DEFAULT NULL, p_location TEXT DEFAULT NULL,
    p_organisation TEXT DEFAULT NULL, p_ref TEXT DEFAULT NULL, p_consent BOOLEAN DEFAULT true
) RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    pr public.programmes%ROWTYPE;
    v_email TEXT := lower(trim(coalesce(p_email, '')));
    v_ok BOOLEAN;
    v_uid UUID := auth.uid();
BEGIN
    SELECT * INTO pr FROM public.programmes WHERE slug = p_slug AND is_published;
    IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'error', 'We could not find that programme.'); END IF;
    IF NOT pr.registration_open THEN RETURN jsonb_build_object('ok', false, 'error', 'Registration for this programme is closed.'); END IF;
    IF length(trim(coalesce(p_name, ''))) < 2 THEN RETURN jsonb_build_object('ok', false, 'error', 'Please enter your full name.'); END IF;
    IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(v_email) > 254 THEN RETURN jsonb_build_object('ok', false, 'error', 'Please enter a valid email address.'); END IF;
    IF length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g')) < 9 THEN RETURN jsonb_build_object('ok', false, 'error', 'Please enter your phone number, so we can reach you on WhatsApp.'); END IF;

    v_ok := public.register_lead(p_name, v_email, p_phone, p_location, pr.slug, pr.short_title, 'programme', p_ref, coalesce(p_consent, true), true);
    IF NOT v_ok THEN RETURN jsonb_build_object('ok', false, 'error', 'Something went wrong. Please try again.'); END IF;
    UPDATE public.leads SET organisation = left(nullif(trim(coalesce(p_organisation, '')), ''), 120)
        WHERE email = v_email AND course_title = pr.short_title AND organisation IS NULL;

    IF v_uid IS NOT NULL THEN
        INSERT INTO public.learn_enrollments (user_id, course_slug, source) VALUES (v_uid, pr.slug, 'programme') ON CONFLICT DO NOTHING;
    END IF;
    RETURN jsonb_build_object('ok', true, 'enrolled', v_uid IS NOT NULL);
END $$;
GRANT EXECUTE ON FUNCTION public.programme_register(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, BOOLEAN) TO anon, authenticated;

-- One tap for someone who is already signed in: enrol and be counted, using the details already on their account.
CREATE OR REPLACE FUNCTION public.programme_enrol(p_slug TEXT) RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pr public.programmes%ROWTYPE; v_uid UUID := auth.uid(); p RECORD;
BEGIN
    IF v_uid IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'Please sign in first.'); END IF;
    SELECT * INTO pr FROM public.programmes WHERE slug = p_slug AND is_published;
    IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'error', 'We could not find that programme.'); END IF;
    IF NOT pr.registration_open AND NOT EXISTS (SELECT 1 FROM public.learn_enrollments WHERE user_id = v_uid AND course_slug = pr.slug) THEN
        RETURN jsonb_build_object('ok', false, 'error', 'Registration for this programme is closed.');
    END IF;
    INSERT INTO public.learn_enrollments (user_id, course_slug, source) VALUES (v_uid, pr.slug, 'programme') ON CONFLICT DO NOTHING;
    SELECT full_name, email, phone, location INTO p FROM public.profiles WHERE id = v_uid;
    IF p.email IS NOT NULL THEN
        PERFORM public.register_lead(p.full_name, p.email, p.phone, p.location, pr.slug, pr.short_title, 'programme', NULL, true, true);
    END IF;
    RETURN jsonb_build_object('ok', true, 'enrolled', true);
END $$;
GRANT EXECUTE ON FUNCTION public.programme_enrol(TEXT) TO authenticated;

-- First programme: Beyond Class
INSERT INTO public.programmes (slug, title, short_title, tagline, summary, organiser, partners, starts_on, ends_on, outcomes, perks, poster_url,
    contact_phones, contact_email, partner_form_url, hashtags, registration_open, replays, featured, sort_order)
VALUES (
    'beyond-class',
    'Beyond Class: A One Week Holiday Online Skilling Programme',
    'Beyond Class',
    'Gain real work-ready skills in one week, 100% online.',
    'Manifest MUBS Association, in partnership with Vetella Club and Welile School of AI, presents The Beyond Class Project. A platform designed to equip you with practical AI skills, strengthen your communication abilities, and help you build a personal brand that stands out in today''s competitive world.',
    'Manifest MUBS Association',
    '["Manifest MUBS Association", "Vetella Club", "Welile School of AI"]'::jsonb,
    DATE '2026-12-14', DATE '2026-12-19',
    '[{"title":"Communicate and present yourself","text":"Speak, write and introduce yourself with confidence, in class, at work and online."},
      {"title":"Master the digital toolkit","text":"Learn the everyday digital tools that employers and teams expect you to use."},
      {"title":"Work smarter with AI","text":"Use AI as a helper for study and work, safely and honestly. Facilitated by Welile School of AI."},
      {"title":"Lead, collaborate and showcase","text":"Work with others, lead a task, and present what you have made."}]'::jsonb,
    '["100% online learning","A certificate","A LinkedIn badge","Portfolio development","Access to an alumni network","Recorded sessions to watch later"]'::jsonb,
    '/programmes/beyond-class-poster.jpg',
    '["0758516335","0786099306"]'::jsonb,
    'Mubsmanifestassociationug@gmail.com',
    'https://forms.gle/ADELrnTmBhofVh2R8',
    '#MMA #BeyondClassProject',
    true, true, true, 10
) ON CONFLICT (slug) DO NOTHING;
