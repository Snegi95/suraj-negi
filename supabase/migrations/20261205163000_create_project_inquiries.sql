/*
# Create project_inquiries table (single-tenant, no auth)

1. New Tables
   - `project_inquiries`
     - `id` (uuid, primary key, auto-generated)
     - `name` (text, not null) - visitor's name
     - `email` (text, not null) - visitor's email address
     - `phone` (text, nullable) - visitor's phone number
     - `service` (text, not null) - which service they're interested in
     - `message` (text, not null) - their project message
     - `created_at` (timestamp, defaults to now)
2. Security
   - Enable RLS on `project_inquiries`.
   - Grant INSERT to `anon` + `authenticated` so visitors can submit the contact form.
   - Allow anon + authenticated INSERT because anyone (no login) should be able to send an inquiry.
   - No SELECT grant: visitors cannot read anyone's inquiries; only the owner (via service_role/admin tooling) can view them.
3. Notes
   - Single-tenant site with no sign-in, so policies target `anon, authenticated`.
   - Input length limits enforced in the UI before insert.
*/

CREATE TABLE IF NOT EXISTS project_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  service text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE project_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON project_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON project_inquiries;
CREATE POLICY "Anyone can submit an inquiry"
ON project_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);