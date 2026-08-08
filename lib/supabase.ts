import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export type Medication = {
  id: string
  user_id: string
  name: string
  dosage: string
  frequency: string
  times: string[]
  start_date: string
  end_date?: string
  notes?: string
  created_at: string
}

export type MedicationReminder = {
  id: string
  medication_id: string
  scheduled_time: string
  status: 'pending' | 'taken' | 'missed'
  created_at: string
}
