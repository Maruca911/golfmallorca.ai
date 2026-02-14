/*
  # Fix Overly Permissive RLS Policies

  1. Security Fixes
    - Replace `WITH CHECK (true)` policies on `leads` and `newsletter_subscribers`
    - New policies validate that required fields are provided with proper formats
    - `leads`: Requires non-empty name, valid email format, valid interest_type, and status must be 'new'
    - `newsletter_subscribers`: Requires valid email format and active must be true
    - Prevents abuse by ensuring only legitimate form submissions are accepted

  2. Tables Modified
    - `leads` - Replaced INSERT policy with field validation
    - `newsletter_subscribers` - Replaced INSERT policy with email validation
*/

-- Drop the overly permissive policies
DROP POLICY IF EXISTS "Anyone can submit a lead" ON leads;
DROP POLICY IF EXISTS "Anyone can subscribe to newsletter" ON newsletter_subscribers;

-- Create a restrictive insert policy for leads that validates required fields
CREATE POLICY "Anon can submit lead with valid data"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (
    length(trim(name)) > 0
    AND length(trim(email)) > 2
    AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND interest_type IN ('courses', 'lessons', 'holidays', 'tournaments', 'events')
    AND status = 'new'
  );

-- Create a restrictive insert policy for newsletter that validates email
CREATE POLICY "Anon can subscribe with valid email"
  ON newsletter_subscribers FOR INSERT
  TO anon
  WITH CHECK (
    length(trim(email)) > 2
    AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND active = true
  );
