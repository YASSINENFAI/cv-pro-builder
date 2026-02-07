import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    if (typeof window !== 'undefined') {
        console.warn('Supabase credentials missing.');
    }
}

export const supabase = createClient(supabaseUrl || 'https://vyhctjmnuvcfdzvtsiyt.supabase.co', supabaseAnonKey || 'sb_publishable_CPfDtTTvYJN9YRAgXYI0EQ_RqyEQ6uN')
