'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/store/cart'
import Link from 'next/link'
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()
  const router = useRouter()
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', notes: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [demo, setDemo] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Nom requis'
    if (!form.phone.trim()) e.phone = 'Téléphone requis'
    else if (!/^(0|\+213)[5-7][0-9]{8}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Numéro invalide'
    if (!form.address.trim()) e.address = 'Adresse requise'
    if (!form.city.trim()) e.city = 'Ville requise'
    return e
  }

  const handleOrder = async () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setLoading(true)
    try {
      const orderData = {
        customer_name: form.name,
        customer_phone: form.phone,
        customer_address: form.address,
        customer_city: form.city,
        customer_notes: form.notes,
        items: items.map(i => ({ product_id: i.product.id, product_name: i.product.name, quantity: i.quantity, price: i.product.price })),
        total: total(),
        status: 'pending',
        payment_status: 'pending',
      }
      const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(orderData) })
      const rep = await res.json().catch(() => ({}))
      if (res.ok) { clearCart(); setDemo(!!rep.demo); setSuccess(true) }
      else setErrors({ envoi: rep.error || 'Commande non enregistrée. Merci de réessayer.' })
    } catch { setErrors({ envoi: 'Connexion impossible. Vérifiez votre réseau et réessayez.' }) } finally { setLoading(false) }
  }

  if (success) return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <div>
        <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✓</div>
        <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', color: '#c9a96e', marginBottom: '1rem' }}>{demo ? 'Site de démonstration' : 'Commande Confirmée'}</h2>
        <p style={{ color: '#999', maxWidth: '400px', margin: '0 auto 2rem', lineHeight: 1.8 }}>{demo ? 'Le parcours de commande fonctionne, mais aucune commande réelle n’est enregistrée sur ce site de démonstration.' : 'Merci pour votre commande. Notre équipe vous contactera pour confirmer la livraison. Paiement à la réception.'}</p>
        <Link href="/" className="btn-gold">Retour à l&apos;accueil</Link>
      </div>
    </div>
  )

  if (items.length === 0) return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div>
        <ShoppingBag size={48} style={{ color: '#a39c8f', margin: '0 auto 1.5rem' }} />
        <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', marginBottom: '1rem' }}>Votre panier est vide</h2>
        <p style={{ color: '#a39c8f', marginBottom: '2rem' }}>Découvrez nos fragrances d&apos;exception</p>
        <Link href="/collection" className="btn-gold">Découvrir la Collection</Link>
      </div>
    </div>
  )

  const field = (label: string, key: keyof typeof form, type = 'text', placeholder = '') => (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', marginBottom: '0.5rem' }}>{label} {['name','phone','address','city'].includes(key) && <span style={{ color: '#c9a96e' }}>*</span>}</label>
      <input type={type} value={form[key]} onChange={e => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: '' }) }} placeholder={placeholder} />
      {errors[key] && <p style={{ color: '#e74c3c', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors[key]}</p>}
    </div>
  )

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <Link href="/collection" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#a39c8f', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', marginBottom: '2rem' }}>
          <ArrowLeft size={14} /> Continuer les achats
        </Link>
        <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', fontWeight: 300, marginBottom: '3rem' }}>Votre Panier</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem' }} className="cart-grid">
          <div>
            {items.map(item => (
              <div key={item.product.id} style={{ display: 'flex', gap: 'clamp(0.9rem,3vw,1.5rem)', padding: '1.5rem 0', borderBottom: '1px solid #1a1a1a', alignItems: 'center' }}>
                <img src={item.product.image_url} alt={item.product.name} style={{ width: '90px', height: '110px', objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem', marginBottom: '0.25rem' }}>{item.product.name}</h3>
                  <p style={{ color: '#a39c8f', fontSize: '0.75rem', marginBottom: '0.75rem' }}>{item.product.volume_ml}ml · {item.product.category}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #2a2a2a' }}>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} style={{ background: 'none', border: 'none', color: '#f5f0e8', padding: '0.4rem 0.75rem', cursor: 'pointer', fontSize: '1rem' }}>−</button>
                      <span style={{ padding: '0 0.75rem', fontSize: '0.85rem' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} style={{ background: 'none', border: 'none', color: '#f5f0e8', padding: '0.4rem 0.75rem', cursor: 'pointer', fontSize: '1rem' }}>+</button>
                    </div>
                    <button onClick={() => removeItem(item.product.id)} style={{ background: 'none', border: 'none', color: '#a39c8f', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem', color: '#c9a96e' }}>{((item.product.price * item.quantity) / 100).toLocaleString('fr-DZ')} DA</span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ background: '#111', border: '1px solid #1e1e1e', padding: '2rem', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #1e1e1e' }}>Livraison &amp; Paiement</h2>
              <div style={{ background: 'rgba(201,169,110,0.08)', border: '1px solid rgba(201,169,110,0.2)', padding: '0.75rem 1rem', marginBottom: '1.5rem', fontSize: '0.75rem', color: '#c9a96e', lineHeight: 1.6 }}>
                💰 Paiement à la livraison — Payez en espèces à la réception de votre commande
              </div>
              {field('Nom complet', 'name', 'text', 'Votre nom et prénom')}
              {field('Téléphone', 'phone', 'tel', '0XXXXXXXXX')}
              {field('Adresse', 'address', 'text', 'Numéro, rue, quartier')}
              {field('Ville / Wilaya', 'city', 'text', 'Ex: Alger, Oran, Constantine...')}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', marginBottom: '0.5rem' }}>Notes (optionnel)</label>
                <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} placeholder="Instructions de livraison..." style={{ resize: 'vertical' }} />
              </div>
            </div>

            <div style={{ background: '#111', border: '1px solid #1e1e1e', padding: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.85rem', color: '#999' }}>
                <span>Sous-total</span>
                <span>{(total() / 100).toLocaleString('fr-DZ')} DA</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.85rem', color: '#999' }}>
                <span>Livraison</span>
                <span style={{ color: '#c9a96e' }}>Gratuite</span>
              </div>
              <div style={{ height: '1px', background: '#1e1e1e', margin: '1rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem' }}>
                <span style={{ fontFamily: 'var(--font-cormorant)' }}>Total</span>
                <span style={{ color: '#c9a96e', fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem' }}>{(total() / 100).toLocaleString('fr-DZ')} DA</span>
              </div>
            </div>

            {errors.envoi && <p role="alert" style={{ color: '#ff8a7a', fontSize: '0.85rem', marginBottom: '1rem' }}>{errors.envoi}</p>}
            <button onClick={handleOrder} disabled={loading} className="btn-gold" style={{ width: '100%', padding: '1.25rem', fontSize: '0.8rem' }}>
              {loading ? 'Traitement...' : 'Confirmer la Commande'}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .cart-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
