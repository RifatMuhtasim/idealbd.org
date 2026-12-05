-- The date of birth is now typed as text (e.g. "15/03/2020" or "15 March 2020").
-- date_of_birth keeps the parsed date (YYYY-MM-DD); this column keeps exactly what the parent typed.
ALTER TABLE applications ADD COLUMN date_of_birth_text TEXT;
