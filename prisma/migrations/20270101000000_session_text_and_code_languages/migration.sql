-- The text a session is typed against, when it is not the stored passage
-- itself, and seven more code languages. Additive only.
--
-- The passages that use the new languages are in the next migration: Postgres
-- cannot use an enum value in the transaction that adds it.

ALTER TABLE "test_sessions" ADD COLUMN "promptText" TEXT;

ALTER TYPE "CodeLanguage" ADD VALUE IF NOT EXISTS 'C';
ALTER TYPE "CodeLanguage" ADD VALUE IF NOT EXISTS 'CSHARP';
ALTER TYPE "CodeLanguage" ADD VALUE IF NOT EXISTS 'GO';
ALTER TYPE "CodeLanguage" ADD VALUE IF NOT EXISTS 'RUST';
ALTER TYPE "CodeLanguage" ADD VALUE IF NOT EXISTS 'PHP';
ALTER TYPE "CodeLanguage" ADD VALUE IF NOT EXISTS 'HTML';
ALTER TYPE "CodeLanguage" ADD VALUE IF NOT EXISTS 'CSS';
