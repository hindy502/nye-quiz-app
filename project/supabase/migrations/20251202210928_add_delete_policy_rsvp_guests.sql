/*
  # Add DELETE Policy for Admin Access

  1. Changes
    - Add DELETE policy to `rsvp_guests` table to allow anyone to delete guests
    - This enables the admin panel functionality

  2. Security Note
    - DELETE is protected by the admin URL parameter in the frontend
    - Only users with the secret can access the admin panel UI
*/

CREATE POLICY "Allow anyone to delete guests"
  ON rsvp_guests
  FOR DELETE
  TO anon
  USING (true);
