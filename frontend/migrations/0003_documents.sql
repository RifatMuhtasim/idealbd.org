-- Optional supporting documents uploaded on the admission form (private R2 keys, or NULL).
-- documents/{id}-{kind}.{jpg|png|webp|pdf}; staff open them from the R2 bucket, never a public URL.
ALTER TABLE applications ADD COLUMN doc_nid_key TEXT;                  -- father's or mother's NID card
ALTER TABLE applications ADD COLUMN doc_birth_certificate_key TEXT;    -- student's birth certificate
ALTER TABLE applications ADD COLUMN doc_transfer_certificate_key TEXT; -- transfer certificate from another school
ALTER TABLE applications ADD COLUMN doc_uploads INTEGER NOT NULL DEFAULT 0;
