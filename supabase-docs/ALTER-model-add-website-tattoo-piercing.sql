-- Model profile: website link, tattoo and piercing (yes / no / not specified).
-- Run before deploying the code that saves these fields. Safe to re-run.

ALTER TABLE model_contact_details
  ADD COLUMN IF NOT EXISTS website TEXT;

ALTER TABLE model_details
  ADD COLUMN IF NOT EXISTS has_tattoo BOOLEAN,
  ADD COLUMN IF NOT EXISTS has_piercing BOOLEAN;

NOTIFY pgrst, 'reload schema';
