'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Product } from '@/types'
import { useCart } from '@/store/cart'

const PERFUME_IMAGES = [
  'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80',
  'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
  'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
  'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80',
  'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80',
  'https://images.unsplash.com/photo-1566977776052-6e61e35bf9be?w=600&q=80',
]

const DEMO_PRODUCTS: Product[] = [
  { id: '1', name: 'Nuit Dorée', description: 'Un sillage envoûtant de rose et de oud, signature de nos maîtres parfumeurs.', price: 8900, image_url: PERFUME_IMAGES[0], category: 'Oriental', stock: 15, notes_top: 'Bergamote, Rose', notes_heart: 'Oud, Ambre', notes_base: 'Musc blanc, Vanille', volume_ml: 100, created_at: '' },
  { id: '2', name: 'Lumière de Soie', description: 'Fraîcheur lumineuse et délicate, pour une femme qui ose être remarquée.', price: 7500, image_url: PERFUME_IMAGES[1], category: 'Floral', stock: 22, notes_top: 'Jasmin, Ylang-ylang', notes_heart: 'Pivoine, Iris', notes_base: 'Cèdre, Musc', volume_ml: 75, created_at: '' },
  { id: '3', name: 'Forêt Secrète', description: 'La profondeur mystérieuse des bois anciens, une ode à la nature sauvage.', price: 9500, image_url: PERFUME_IMAGES[2], category: 'Boisé', stock: 8, notes_top: 'Vétiver, Pin', notes_heart: 'Cèdre, Patchouli', notes_base: 'Cuir, Encens', volume_ml: 100, created_at: '' },
  { id: '4', name: 'Désert d\'Or', description: 'Chaleur sensuelle du sable chaud, une invitation au voyage.', price: 11200, image_url: PERFUME_IMAGES[3], category: 'Oriental', stock: 5, notes_top: 'Safran, Cardamome', notes_heart: 'Rose, Oud', notes_base: 'Ambre, Benjoin', volume_ml: 50, created_at: '' },
  { id: '5', name: 'Aurore Marine', description: 'L\'air iodé du matin sur la Méditerranée, pure et vivifiante.', price: 6800, image_url: PERFUME_IMAGES[4], category: 'Aquatique', stock: 18, notes_top: 'Citron, Menthe marine', notes_heart: 'Ambergris, Algue', notes_base: 'Musc, Sel', volume_ml: 75, created_at: '' },
  { id: '6', name: 'Velours Noir', description: 'L\'élégance absolue du soir, mystérieux et inoubliable.', price: 13500, image_url: PERFUME_IMAGES[5], category: 'Chypré', stock: 3, notes_top: 'Bergamote noire, Poivre', notes_heart: 'Rose noire, Cuir', notes_base: 'Vétiver, Fève tonka', volume_ml: 100, created_at: '' },
]

const CATEGORIES = ['Tous', 'Oriental', 'Floral', 'Boisé', 'Aquatique', 'Chypré']

export default function CollectionClient({ products }: { products: Product[] }) {
  const displayProducts = products.length > 0 ? products : DEMO_PRODUCTS
  const [cat, setCat] = useState('Tous')
  const [sort, setSort] = useState('default')
  const { addItem } = useCart()

  let filtered = cat === 'Tous' ? displayProducts : displayProducts.filter(p => p.category === cat)
  if (sort === 'asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'desc') filtered = [...filtered].sort((a, b) => b.price - a.price)

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh' }}>
      <div style={{ background: 'linear-gradient(180deg, #141414 0%, #0a0a0a 100%)', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <p style={{ color: '#c9a96e', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1rem' }}>Lumière Parfums</p>
        <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300 }}>Notre Collection</h1>
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #c9a96e, transparent)', maxWidth: '200px', margin: '1.5rem auto' }} />
        <p style={{ color: '#666', fontSize: '0.85rem' }}>{filtered.length} fragrance{filtered.length > 1 ? 's' : ''}</p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{ padding: '0.5rem 1.25rem', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s', background: cat === c ? '#c9a96e' : 'transparent', color: cat === c ? '#0a0a0a' : '#666', border: `1px solid ${cat === c ? '#c9a96e' : '#2a2a2a'}` }}>
                {c}
              </button>
            ))}
          </div>
          <select onChange={e => setSort(e.target.value)} style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
            <option value="default">Trier par défaut</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {filtered.map(p => (
            <div key={p.id} className="product-card" style={{ background: '#111', border: '1px solid #1e1e1e', overflow: 'hidden' }}>
              <Link href={`/product/${p.id}`} style={{ textDecoration: 'none' }}>
                <div style={{ position: 'relative', paddingBottom: '110%', overflow: 'hidden' }}>
                  <img src={p.image_url || PERFUME_IMAGES[0]} alt={p.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(201,169,110,0.15)', border: '1px solid rgba(201,169,110,0.3)', padding: '0.2rem 0.6rem' }}>
                    <span style={{ color: '#c9a96e', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{p.category}</span>
                  </div>
                  {p.stock === 0 && <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: '#fff', fontSize: '0.8rem', letterSpacing: '0.2em' }}>ÉPUISÉ</span></div>}
                </div>
              </Link>
              <div style={{ padding: '1.25rem' }}>
                <Link href={`/product/${p.id}`} style={{ textDecoration: 'none' }}>
                  <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem', fontWeight: 400, color: '#f5f0e8', marginBottom: '0.4rem' }}>{p.name}</h3>
                </Link>
                <p style={{ color: '#555', fontSize: '0.75rem', marginBottom: '0.5rem' }}>{p.volume_ml}ml</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem' }}>
                  <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.4rem', color: '#c9a96e' }}>{(p.price / 100).toLocaleString('fr-DZ')} DA</span>
                  <button onClick={() => addItem(p)} disabled={p.stock === 0} className="btn-gold" style={{ padding: '0.5rem 1rem', fontSize: '0.6rem', opacity: p.stock === 0 ? 0.4 : 1 }}>
                    {p.stock === 0 ? 'Épuisé' : 'Ajouter'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
