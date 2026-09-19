'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'
import { useCart } from '@/store/cart'
import { ShoppingBag, ChevronRight, Star } from 'lucide-react'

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

export default function HomeClient({ products }: { products: Product[] }) {
  const displayProducts = products.length > 0 ? products : DEMO_PRODUCTS
  const { addItem } = useCart()

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'url(https://images.unsplash.com/photo-1549497538-303791108f95?w=1600&q=80) center/cover', filter: 'brightness(0.25)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 30%, #0a0a0a 100%)' }} />
        <div style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', zIndex: 10 }}>
          <p className="animate-fade-in-up" style={{ color: '#c9a96e', fontSize: '0.65rem', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '1.5rem', animationDelay: '0.1s', opacity: 0 }}>Maison de Parfums · Collection 2024</p>
          <h1 className="animate-fade-in-up" style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(3rem, 8vw, 6.5rem)', fontWeight: 300, lineHeight: 1.05, marginBottom: '2rem', animationDelay: '0.3s', opacity: 0, maxWidth: '700px' }}>
            L&apos;Art du<br />
            <span className="gold-shimmer">Parfum Rare</span>
          </h1>
          <p className="animate-fade-in-up" style={{ color: '#999', fontSize: '1rem', lineHeight: 1.8, maxWidth: '450px', marginBottom: '3rem', fontWeight: 300, animationDelay: '0.5s', opacity: 0 }}>
            Des fragrances d&apos;exception créées par nos maîtres parfumeurs. Chaque flacon, une œuvre d&apos;art.
          </p>
          <div className="animate-fade-in-up" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animationDelay: '0.7s', opacity: 0 }}>
            <Link href="/collection" className="btn-gold">Découvrir la Collection</Link>
            <Link href="/collection" className="btn-outline">Nos Bestsellers</Link>
          </div>
        </div>
      </section>

      {/* BAND */}
      <div style={{ background: '#141414', padding: '1.25rem 0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: '4rem', animation: 'shimmer 8s linear infinite', whiteSpace: 'nowrap', color: '#555', fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
          {['Livraison à Domicile', 'Paiement à la Livraison', 'Qualité Premium', 'Fragrances Exclusives', 'Service Personnalisé', 'Emballage Luxe', 'Livraison à Domicile', 'Paiement à la Livraison', 'Qualité Premium', 'Fragrances Exclusives'].map((t, i) => (
            <span key={i} style={{ marginRight: '3rem' }}>✦ {t}</span>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '6rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: '#c9a96e', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1rem' }}>Notre Sélection</p>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300 }}>Parfums d&apos;Exception</h2>
          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #c9a96e, transparent)', maxWidth: '200px', margin: '1.5rem auto' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {displayProducts.map((p) => (
            <div key={p.id} className="product-card" style={{ background: '#111', border: '1px solid #1e1e1e', overflow: 'hidden' }}>
              <Link href={`/product/${p.id}`} style={{ textDecoration: 'none' }}>
                <div style={{ position: 'relative', paddingBottom: '120%', overflow: 'hidden' }}>
                  <img src={p.image_url || PERFUME_IMAGES[0]} alt={p.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(201,169,110,0.2)', border: '1px solid rgba(201,169,110,0.4)', padding: '0.25rem 0.75rem' }}>
                    <span style={{ color: '#c9a96e', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{p.category}</span>
                  </div>
                  {p.stock <= 5 && p.stock > 0 && (
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(180,60,60,0.8)', padding: '0.25rem 0.75rem' }}>
                      <span style={{ color: '#fff', fontSize: '0.6rem', letterSpacing: '0.1em' }}>Dernières pièces</span>
                    </div>
                  )}
                </div>
              </Link>
              <div style={{ padding: '1.5rem' }}>
                <Link href={`/product/${p.id}`} style={{ textDecoration: 'none' }}>
                  <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.4rem', fontWeight: 400, color: '#f5f0e8', marginBottom: '0.5rem' }}>{p.name}</h3>
                </Link>
                <p style={{ color: '#666', fontSize: '0.8rem', lineHeight: 1.6, marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', color: '#c9a96e', fontWeight: 500 }}>{(p.price / 100).toLocaleString('fr-DZ')} DA</span>
                  <button onClick={() => addItem(p)} className="btn-gold" style={{ padding: '0.6rem 1.25rem', fontSize: '0.65rem' }}>
                    Ajouter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/collection" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            Voir toute la collection <ChevronRight size={14} />
          </Link>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ background: '#0d0d0d', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {[
              { icon: '🚚', title: 'Livraison Nationale', desc: 'Partout en Algérie, rapide et sécurisée' },
              { icon: '💰', title: 'Paiement à la Livraison', desc: 'Payez à la réception de votre commande' },
              { icon: '✨', title: 'Qualité Garantie', desc: 'Fragrances authentiques 100% originales' },
              { icon: '📦', title: 'Emballage Premium', desc: 'Coffret luxe, idéal pour offrir' },
            ].map((v, i) => (
              <div key={i} style={{ padding: '2rem', border: '1px solid #1a1a1a' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{v.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', color: '#c9a96e', marginBottom: '0.5rem' }}>{v.title}</h3>
                <p style={{ color: '#666', fontSize: '0.8rem', lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', padding: '8rem 1.5rem', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'url(https://images.unsplash.com/photo-1557053908-bb5e72b2c2cb?w=1600&q=80) center/cover', filter: 'brightness(0.15)' }} />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <p style={{ color: '#c9a96e', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Nouvelle Collection</p>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 300, maxWidth: '600px', margin: '0 auto 2rem' }}>
            Trouvez Votre Signature Olfactive
          </h2>
          <Link href="/collection" className="btn-gold">Explorer Maintenant</Link>
        </div>
      </section>
    </div>
  )
}
