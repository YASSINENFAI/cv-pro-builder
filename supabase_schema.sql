-- SQL for creating the CVS table with RLS
-- Run this in the Supabase SQL Editor

-- 1. Create the table
CREATE TABLE cvs (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  cv_data jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 2. Enable Row Level Security
ALTER TABLE cvs ENABLE ROW LEVEL SECURITY;

-- 3. Create Policies

-- Allow Users to See ONLY their own CVs
CREATE POLICY "Users can view their own CVs." 
ON cvs FOR SELECT 
USING (auth.uid() = user_id);

-- Allow Users to Create ONLY their own CVs
CREATE POLICY "Users can create their own CVs." 
ON cvs FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Allow Users to Update ONLY their own CVs
CREATE POLICY "Users can update their own CVs." 
ON cvs FOR UPDATE 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Allow Users to Delete ONLY their own CVs
CREATE POLICY "Users can delete their own CVs." 
ON cvs FOR DELETE 
USING (auth.uid() = user_id);
