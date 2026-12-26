import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const STATUTS = ['pending', 'shipped', 'delivered', 'cancelled']
const PAIEMENTS = ['pending', 'paid']
const erreur = (message: string, status: number) => NextResponse.json({ error: message }, { status })
const texte = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// Seule une personne connectée à l'administration peut lire ou modifier les commandes.
// ADMIN_EMAILS (facultatif, adresses séparées par des virgules) limite l'accès à ces comptes.
async function estAdmin(req: NextRequest) {
  const jeton = req.headers.get('authorization')?.replace(/^Bearer /i, '')
  if (!jeton) return false
  const { data, error } = await supabase.auth.getUser(jeton)
  if (error || !data.user) return false
  const permis = (process.env.ADMIN_EMAILS || '').toLowerCase().split(',').map(e => e.trim()).filter(Boolean)
  return permis.length === 0 || permis.includes((data.user.email || '').toLowerCase())
}

export async function POST(req: NextRequest) {
  let body: any
  try { body = await req.json() } catch { return erreur('Commande illisible', 400) }

  const client = {
    customer_name: texte(body?.customer_name, 120),
    customer_phone: texte(body?.customer_phone, 30),
    customer_address: texte(body?.customer_address, 300),
    customer_city: texte(body?.customer_city, 120),
    customer_notes: texte(body?.customer_notes, 1000),
  }
  if (!client.customer_name || !client.customer_phone || !client.customer_address || !client.customer_city) {
    return erreur('Nom, téléphone, adresse et ville sont obligatoires', 400)
  }
  const lignes: { id: string; quantite: number }[] = Array.isArray(body?.items)
    ? body.items.slice(0, 50).map((i: any) => ({ id: String(i?.product_id ?? ''), quantite: Number(i?.quantity) }))
    : []
  if (lignes.length === 0 || lignes.some(l => !l.id || !Number.isInteger(l.quantite) || l.quantite < 1 || l.quantite > 99)) {
    return erreur('Panier invalide', 400)
  }

  // Le prix est toujours relu dans la base, jamais pris dans le navigateur.
  const { data: produits, error: lecture } = await supabase.from('products').select('*')
  if (lecture) {
    console.error('Lecture des produits :', lecture.message)
    return erreur('Commande non enregistrée. Merci de réessayer.', 503)
  }
  // Catalogue vide : le site est en démonstration, on le dit clairement au visiteur.
  if (!produits?.length) return NextResponse.json({ success: true, demo: true })

  const items = []
  for (const l of lignes) {
    const p = produits.find(x => String(x.id) === l.id)
    if (!p) return erreur('Un parfum de votre panier n’est plus disponible', 409)
    if (p.stock < l.quantite) return erreur(`Stock insuffisant pour ${p.name}`, 409)
    items.push({ product_id: p.id, product_name: p.name, quantity: l.quantite, price: p.price })
  }
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0)

  const { data, error } = await supabase
    .from('orders')
    .insert([{ ...client, items, total, status: 'pending', payment_status: 'pending' }])
    .select('id')
    .single()
  if (error) {
    console.error('Enregistrement de la commande :', error.message)
    return erreur('Commande non enregistrée. Merci de réessayer.', 503)
  }
  return NextResponse.json({ success: true, id: data.id })
}

export async function GET(req: NextRequest) {
  if (!(await estAdmin(req))) return erreur('Connexion requise', 401)
  const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
  if (error) return erreur('Lecture impossible', 503)
  return NextResponse.json(data || [])
}

export async function PATCH(req: NextRequest) {
  if (!(await estAdmin(req))) return erreur('Connexion requise', 401)
  const body = await req.json().catch(() => null)
  const modif: Record<string, string> = {}
  if (STATUTS.includes(body?.status)) modif.status = body.status
  if (PAIEMENTS.includes(body?.payment_status)) modif.payment_status = body.payment_status
  if (!body?.id || Object.keys(modif).length === 0) return erreur('Modification invalide', 400)
  const { error } = await supabase.from('orders').update(modif).eq('id', body.id)
  if (error) return erreur('Modification non enregistrée', 503)
  return NextResponse.json({ success: true })
}
