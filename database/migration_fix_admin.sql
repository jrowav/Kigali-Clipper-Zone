-- Migration: Fix admin credentials
-- Run this if you already imported the schema with old credentials
-- New: username=KCZ, password=wamunigga1

USE kigali_clipper_zone;

-- Update existing admin or insert if missing
REPLACE INTO admin_users (id, username, email, password_hash, role, is_active)
VALUES (1, 'KCZ', 'admin@kigaliclipperzone.com', '$2b$12$SWPsLZg4Uq7gtQOOyZbQU.LdImmuveLIG26sBlo9Jsh4rAllxcZem', 'superadmin', 1);