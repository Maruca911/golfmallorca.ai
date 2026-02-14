/*
  # Create leads and newsletter_subscribers tables

  1. New Tables
    - `leads`
      - `id` (uuid, primary key, auto-generated)
      - `name` (text, required)
      - `email` (text, required)
      - `phone` (text, optional)
      - `preferred_contact` (text, default 'email' — email or whatsapp)
      - `interest_type` (text, required — courses, lessons, holidays, tournaments, events)
      - `handicap_level` (text — beginner, intermediate, advanced, pro)
      - `budget_range` (text, optional)
      - `location_preference` (text, optional)
      - `group_size` (text, optional)
      - `preferred_dates` (text, optional)
      - `language` (text, default 'en')
      - `additional_notes` (text, optional)
      - `status` (text, default 'new' — new, contacted, matched, converted)
      - `created_at` (timestamptz, auto-generated)
      - `updated_at` (timestamptz, auto-generated)
    - `newsletter_subscribers`
      - `id` (uuid, primary key, auto-generated)
      - `email` (text, unique, required)
      - `language` (text, default 'en')
      - `active` (boolean, default true)
      - `subscribed_at` (timestamptz, auto-generated)

  2. Security
    - Enable RLS on both tables
    - Add insert-only policy for anonymous users on leads
    - Add insert-only policy for anonymous users on newsletter_subscribers
    - No select/update/delete for anonymous users (admin access only via service role)
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  preferred_contact text NOT NULL DEFAULT 'email',
  interest_type text NOT NULL,
  handicap_level text DEFAULT 'beginner',
  budget_range text DEFAULT '',
  location_preference text DEFAULT '',
  group_size text DEFAULT '',
  preferred_dates text DEFAULT '',
  language text NOT NULL DEFAULT 'en',
  additional_notes text DEFAULT '',
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  language text NOT NULL DEFAULT 'en',
  active boolean NOT NULL DEFAULT true,
  subscribed_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  TO anon
  WITH CHECK (true);
