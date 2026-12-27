import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase = url && key ? createClient(url, key, { auth: { flowType: 'pkce' } }) : null
export const demo = !supabase
export const marketingUrl: string = import.meta.env.VITE_MARKETING_URL || 'https://safarive.com'
