'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/store/cart'
import { ShoppingBag, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const itemCount = useCart(s => s.itemCount())

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        <Link href="/" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', color: '#c9a96e', letterSpacing: '0.35em', textDecoration: 'none', fontWeight: 400 }}>
          LUMIÈRE
        </Link>
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="hidden-mobile">
          <Link href="/" style={{ color: '#999', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s' }}>Accueil</Link>
          <Link href="/collection" style={{ color: '#999', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s' }}>Collection</Link>
          <Link href="/cart" style={{ position: 'relative', color: '#f5f0e8', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <ShoppingBag size={20} strokeWidth={1.5} />
            {itemCount > 0 && (
              <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#c9a96e', color: '#0a0a0a', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700 }}>{itemCount}</span>
            )}
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', color: '#f5f0e8', cursor: 'pointer', display: 'none' }} className="show-mobile">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', padding: '1.5rem' }}>
          <Link href="/" onClick={() => setOpen(false)} style={{ display: 'block', color: '#999', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', padding: '0.75rem 0', borderBottom: '1px solid #1a1a1a' }}>Accueil</Link>
          <Link href="/collection" onClick={() => setOpen(false)} style={{ display: 'block', color: '#999', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', padding: '0.75rem 0', borderBottom: '1px solid #1a1a1a' }}>Collection</Link>
          <Link href="/cart" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f5f0e8', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', padding: '0.75rem 0' }}>
            <ShoppingBag size={16} /> Panier {itemCount > 0 && `(${itemCount})`}
          </Link>
        </div>
      )}
      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
