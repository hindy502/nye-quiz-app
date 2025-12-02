/*
  # Create RSVP Guests Table for 2026 Rejuvenation Exam

  1. New Tables
    - `rsvp_guests`
      - `id` (uuid, primary key) - Unique identifier for each guest
      - `name` (text) - Guest's name as they want to be called
      - `energy_loadout` (text) - Their chosen 2026 energy (Q1 answer)
      - `nye_archetype` (text) - Their NYE personality type (Q2 answer)
      - `brunch_alignment` (text) - Their brunch moral alignment (Q3 answer)
      - `prophecy_2026` (text) - Their pulled prophecy card (Q4 answer)
      - `created_at` (timestamptz) - When they RSVP'd

  2. Security
    - Enable RLS on `rsvp_guests` table
    - Add policy for anyone to read the guest list (public viewing)
    - Add policy for anyone to insert their RSVP (public submissions)

  3. Important Notes
    - This table stores all guest RSVPs with their quiz answers
    - Real-time subscriptions will be enabled for live guest list updates
    - No authentication required - this is a public invitation experience
*/

CREATE TABLE IF NOT EXISTS rsvp_guests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  energy_loadout text NOT NULL,
  nye_archetype text NOT NULL,
  brunch_alignment text NOT NULL,
  prophecy_2026 text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rsvp_guests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view the guest list"
  ON rsvp_guests
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can RSVP and add themselves"
  ON rsvp_guests
  FOR INSERT
  TO anon
  WITH CHECK (true);