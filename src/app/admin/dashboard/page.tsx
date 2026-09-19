'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import AdminDashboard from '@/components/AdminDashboard'

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) router.push('/admin')
      else { setUser(session.user); setLoading(false) }
    })
  }, [router])

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a' }}>
      <p style={{ color: '#c9a96e', fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', letterSpacing: '0.2em' }}>Chargement...</p>
    </div>
  )

  return <AdminDashboard user={user} />
}
