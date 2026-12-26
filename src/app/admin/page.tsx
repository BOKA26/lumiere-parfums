'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('Identifiants incorrects')
      setLoading(false)
    } else {
      router.push('/admin/dashboard')
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', color: '#c9a96e', letterSpacing: '0.3em' }}>LUMIÈRE</p>
          <p style={{ fontSize: '0.65rem', color: '#a39c8f', letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: '0.5rem' }}>Espace Administration</p>
        </div>

        <div style={{ background: '#111', border: '1px solid #1e1e1e', padding: '2.5rem' }}>
          <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.75rem', marginBottom: '2rem', textAlign: 'center' }}>Connexion</h1>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', marginBottom: '0.5rem' }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@parfumsluxe.com" required />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', marginBottom: '0.5rem' }}>Mot de passe</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
            </div>
            {error && <p style={{ color: '#e74c3c', fontSize: '0.8rem', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
            <button type="submit" disabled={loading} className="btn-gold" style={{ width: '100%', padding: '1rem' }}>
              {loading ? 'Connexion...' : 'Se Connecter'}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.75rem', color: '#a39c8f' }}>
          Accès réservé aux administrateurs
        </p>
      </div>
    </div>
  )
}
