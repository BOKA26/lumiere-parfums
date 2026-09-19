'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Product } from '@/types'
import { useCart } from '@/store/cart'
import { ArrowLeft, ShoppingBag, Minus, Plus } from 'lucide-react'

export default function ProductClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const handleAdd = () => {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <Link href="/collection" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#666', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', marginBottom: '3rem' }}>
          <ArrowLeft size={14} /> Retour à la collection
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }} className="product-detail-grid">
          <div style={{ position: 'sticky', top: '90px' }}>
            <div style={{ position: 'relative', paddingBottom: '130%', overflow: 'hidden', background: '#111' }}>
              <img src={product.image_url} alt={product.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', background: 'rgba(201,169,110,0.2)', border: '1px solid rgba(201,169,110,0.4)', padding: '0.3rem 0.9rem' }}>
                <span style={{ color: '#c9a96e', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{product.category}</span>
              </div>
            </div>
          </div>

          <div>
            <p style={{ color: '#c9a96e', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1rem' }}>Lumière Parfums</p>
            <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300, lineHeight: 1.1, marginBottom: '1rem' }}>{product.name}</h1>
            <p style={{ color: '#666', fontSize: '0.8rem', marginBottom: '2rem' }}>{product.volume_ml}ml · Eau de Parfum</p>

            <div style={{ height: '1px', background: 'linear-gradient(90deg, #c9a96e, transparent)', marginBottom: '2rem' }} />

            <p style={{ color: '#aaa', fontSize: '0.9rem', lineHeight: 1.9, marginBottom: '2.5rem' }}>{product.description}</p>

            <div style={{ background: '#0d0d0d', border: '1px solid #1e1e1e', padding: '1.5rem', marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#666', marginBottom: '1.25rem' }}>Pyramide Olfactive</h3>
              {[
                { label: 'Notes de Tête', value: product.notes_top, icon: '◎' },
                { label: 'Notes de Cœur', value: product.notes_heart, icon: '◉' },
                { label: 'Notes de Fond', value: product.notes_base, icon: '●' },
              ].map(n => (
                <div key={n.label} style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', alignItems: 'baseline' }}>
                  <span style={{ color: '#c9a96e', fontSize: '0.7rem', minWidth: '120px', letterSpacing: '0.1em' }}>{n.icon} {n.label}</span>
                  <span style={{ color: '#aaa', fontSize: '0.85rem' }}>{n.value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', color: '#c9a96e' }}>{(product.price / 100).toLocaleString('fr-DZ')} DA</span>
              <span style={{ fontSize: '0.75rem', color: product.stock > 5 ? '#5a9a6a' : product.stock > 0 ? '#c9a96e' : '#e74c3c' }}>
                {product.stock > 5 ? '✓ En stock' : product.stock > 0 ? `⚠ ${product.stock} restants` : '✗ Épuisé'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #2a2a2a' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: 'none', border: 'none', color: '#f5f0e8', padding: '0.75rem 1rem', cursor: 'pointer' }}><Minus size={14} /></button>
                <span style={{ padding: '0 1.25rem', fontSize: '0.95rem', minWidth: '50px', textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} style={{ background: 'none', border: 'none', color: '#f5f0e8', padding: '0.75rem 1rem', cursor: 'pointer' }}><Plus size={14} /></button>
              </div>
              <button onClick={handleAdd} disabled={product.stock === 0} className="btn-gold" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <ShoppingBag size={16} />
                {added ? 'Ajouté ✓' : 'Ajouter au Panier'}
              </button>
            </div>

            <Link href="/cart" className="btn-outline" style={{ width: '100%', display: 'block', textAlign: 'center' }}>
              Commander Maintenant →
            </Link>

            <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(201,169,110,0.05)', border: '1px solid rgba(201,169,110,0.1)', fontSize: '0.75rem', color: '#888', lineHeight: 1.8 }}>
              💰 Paiement à la livraison · 🚚 Livraison dans toute l&apos;Algérie · 📦 Emballage premium
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .product-detail-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </div>
  )
}
