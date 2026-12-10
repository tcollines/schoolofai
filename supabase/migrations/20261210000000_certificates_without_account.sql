-- Certificates for people who completed a course in person (no online account).
-- Online learners still get theirs through issue_certificate(); this only relaxes the table so an admin can
-- record one for a person with no login. verify_certificate() already works on the certificate id alone.
ALTER TABLE public.learn_certificates ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE public.learn_certificates ADD COLUMN IF NOT EXISTS recipient_email TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS learn_certificates_email_course_uniq
    ON public.learn_certificates (lower(recipient_email), course_slug) WHERE recipient_email IS NOT NULL;
