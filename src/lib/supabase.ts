import { createClient } from '@supabase/supabase-js'

// Adresse et clé publiques : la sécurité vient des règles de la base (supabase/base-complete.sql)
export const SUPABASE_URL = 'https://wdupejwfurezdmtrjnft.supabase.co'
export const SUPABASE_CLE = 'sb_publishable_GqhFSIjggMPP_4ZZD-RLPA_E4d3wPyY'
export const OPTIONS = { db: { schema: 'lumiere' as const } }

export const supabase = createClient(SUPABASE_URL, SUPABASE_CLE, OPTIONS)
