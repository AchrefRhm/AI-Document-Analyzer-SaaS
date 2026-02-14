/*
  # Create Search History Table
  
  1. New Tables
    - `search_history`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `document_id` (uuid, references documents)
      - `search_query` (text)
      - `results_count` (integer)
      - `created_at` (timestamp)
  
  2. Security
    - Enable RLS on `search_history` table
    - Users can only view their own search history
*/

CREATE TABLE IF NOT EXISTS search_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  search_query text NOT NULL,
  results_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_search_history_user_id ON search_history(user_id);
CREATE INDEX idx_search_history_document_id ON search_history(document_id);

ALTER TABLE search_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own search history"
  ON search_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create search history"
  ON search_history FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
