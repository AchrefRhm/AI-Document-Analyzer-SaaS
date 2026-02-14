/*
  # Create Credits Transactions Table
  
  1. New Tables
    - `credits_transactions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `amount` (integer, can be positive or negative)
      - `type` (text: 'purchase', 'usage', 'refund', 'bonus')
      - `description` (text)
      - `related_document_id` (uuid, nullable)
      - `created_at` (timestamp)
  
  2. Security
    - Enable RLS on `credits_transactions` table
    - Users can only view their own transactions
*/

CREATE TABLE IF NOT EXISTS credits_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  amount integer NOT NULL,
  type text NOT NULL CHECK (type IN ('purchase', 'usage', 'refund', 'bonus')),
  description text,
  related_document_id uuid REFERENCES documents(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_credits_transactions_user_id ON credits_transactions(user_id);
CREATE INDEX idx_credits_transactions_created_at ON credits_transactions(created_at DESC);

ALTER TABLE credits_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own transactions"
  ON credits_transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions"
  ON credits_transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
