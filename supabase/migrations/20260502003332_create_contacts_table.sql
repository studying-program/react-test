/*
  # Create contacts table

  1. New Tables
    - `contacts`
      - `id` (uuid, primary key)
      - `email` (text, not null) - メールアドレス
      - `company` (text, not null) - 会社名
      - `phone` (text, not null) - 連絡先
      - `message` (text) - メッセージ（任意）
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `contacts` table
    - Allow anyone to insert (public contact form)
    - Only authenticated users can read contacts
*/

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  company text NOT NULL,
  phone text NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contacts FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read contacts"
  ON contacts FOR SELECT
  TO authenticated
  USING (true);
