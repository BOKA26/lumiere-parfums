import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { supabase, SUPABASE_URL, SUPABASE_CLE, OPTIONS } from '@/lib/supabase'

const STATUTS = ['pending', 'shipped', 'delivered', 'cancelled']
const PAIEMENTS = ['pending', 'paid']
const erreur = (message: string, status: number) => NextResponse.json({ error: message }, { status })

// Les lectures et modifications se font au nom de la personne connectée :
// la base ne montre les commandes qu'aux administrateurs.
function connexion(req: NextRequest) {
  const jeton = req.headers.get('authorization')?.replace(/^Bearer /i, '')
  if (!jeton) return null
  return createClient(SUPABASE_URL, SUPABASE_CLE, {
    ...OPTIONS,
    global: { headers: { Authorization: `Bearer ${jeton}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export async function POST(req: NextRequest) {
  let body: any
  try { body = await req.json() } catch { return erreur('Commande illisible', 400) }
  // Prix, stock et total sont vérifiés dans la base (fonction passer_commande)
  const { data, error } = await supabase.rpc('passer_commande', { client: body ?? {}, articles: body?.items ?? [] })
  if (error) {
    console.error('Enregistrement de la commande :', error.message)
    return erreur('Commande non enregistrée. Merci de réessayer.', 503)
  }
  if (data?.error) return erreur(data.error, 409)
  return NextResponse.json(data)
}

export async function GET(req: NextRequest) {
  const base = connexion(req)
  if (!base) return erreur('Connexion requise', 401)
  const { data, error } = await base.from('orders').select('*').order('created_at', { ascending: false })
  if (error) return erreur('Connexion requise', 401)
  return NextResponse.json(data)
}

export async function PATCH(req: NextRequest) {
  const base = connexion(req)
  if (!base) return erreur('Connexion requise', 401)
  const body = await req.json().catch(() => null)
  const modif: Record<string, string> = {}
  if (STATUTS.includes(body?.status)) modif.status = body.status
  if (PAIEMENTS.includes(body?.payment_status)) modif.payment_status = body.payment_status
  if (!body?.id || Object.keys(modif).length === 0) return erreur('Modification invalide', 400)
  const { data, error } = await base.from('orders').update(modif).eq('id', body.id).select('id')
  if (error) return erreur('Modification non enregistrée', 503)
  if (!data.length) return erreur('Accès réservé aux administrateurs', 403)
  return NextResponse.json({ success: true })
}
