'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Package, ShoppingBag, TrendingUp, LogOut, Plus, Edit, Trash2, Eye, ChevronDown } from 'lucide-react'

const TABS = ['Commandes', 'Produits', 'Stocks']

const DEMO_ORDERS = [
  { id: 'ORD-001', customer_name: 'Karim Benali', customer_phone: '0555123456', customer_city: 'Alger', items: [{ product_name: 'Nuit Dorée', quantity: 2 }], total: 17800, status: 'pending', payment_status: 'pending', created_at: new Date().toISOString() },
  { id: 'ORD-002', customer_name: 'Samira Hadj', customer_phone: '0661234567', customer_city: 'Oran', items: [{ product_name: 'Velours Noir', quantity: 1 }], total: 13500, status: 'shipped', payment_status: 'pending', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 'ORD-003', customer_name: 'Ahmed Brahim', customer_phone: '0770987654', customer_city: 'Constantine', items: [{ product_name: 'Lumière de Soie', quantity: 1 }], total: 7500, status: 'delivered', payment_status: 'paid', created_at: new Date(Date.now() - 172800000).toISOString() },
]

const DEMO_PRODUCTS = [
  { id: '1', name: 'Nuit Dorée', category: 'Oriental', price: 8900, stock: 15, volume_ml: 100 },
  { id: '2', name: 'Lumière de Soie', category: 'Floral', price: 7500, stock: 22, volume_ml: 75 },
  { id: '3', name: 'Forêt Secrète', category: 'Boisé', price: 9500, stock: 8, volume_ml: 100 },
  { id: '4', name: 'Désert d\'Or', category: 'Oriental', price: 11200, stock: 5, volume_ml: 50 },
  { id: '5', name: 'Aurore Marine', category: 'Aquatique', price: 6800, stock: 18, volume_ml: 75 },
  { id: '6', name: 'Velours Noir', category: 'Chypré', price: 13500, stock: 3, volume_ml: 100 },
]

const STATUS_LABELS: Record<string, string> = { pending: 'En attente', shipped: 'Expédiée', delivered: 'Livrée', cancelled: 'Annulée' }
const STATUS_COLORS: Record<string, string> = { pending: '#c9a96e', shipped: '#4a9eff', delivered: '#5a9a6a', cancelled: '#e74c3c' }
const PAY_LABELS: Record<string, string> = { pending: 'En attente', paid: 'Payé à la livraison' }

export default function AdminDashboard({ user }: { user: any }) {
  const [tab, setTab] = useState('Commandes')
  const [orders, setOrders] = useState(DEMO_ORDERS)
  const [products, setProducts] = useState(DEMO_PRODUCTS)
  const [showForm, setShowForm] = useState(false)
  const [editProduct, setEditProduct] = useState<any>(null)
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', category: 'Oriental', volume_ml: '100', image_url: '', notes_top: '', notes_heart: '', notes_base: '' })
  const router = useRouter()

  useEffect(() => {
    fetch('/api/orders').then(r => r.json()).then(d => { if (d?.length) setOrders(d) })
    supabase.from('products').select('*').then(({ data }) => { if (data?.length) setProducts(data) })
  }, [])

  const logout = async () => { await supabase.auth.signOut(); router.push('/admin') }

  const updateOrderStatus = async (id: string, status: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o))
    await supabase.from('orders').update({ status }).eq('id', id)
  }

  const updatePaymentStatus = async (id: string, payment_status: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, payment_status } : o))
    await supabase.from('orders').update({ payment_status }).eq('id', id)
  }

  const saveProduct = async () => {
    const p = { ...form, price: parseInt(form.price) * 100, stock: parseInt(form.stock), volume_ml: parseInt(form.volume_ml) }
    if (editProduct) {
      setProducts(products.map(pr => pr.id === editProduct.id ? { ...pr, ...p } : pr))
      await supabase.from('products').update(p).eq('id', editProduct.id)
    } else {
      const newP = { ...p, id: Date.now().toString() }
      setProducts([newP as any, ...products])
      await supabase.from('products').insert([p])
    }
    setShowForm(false); setEditProduct(null)
    setForm({ name: '', description: '', price: '', stock: '', category: 'Oriental', volume_ml: '100', image_url: '', notes_top: '', notes_heart: '', notes_base: '' })
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('Supprimer ce produit ?')) return
    setProducts(products.filter(p => p.id !== id))
    await supabase.from('products').delete().eq('id', id)
  }

  const startEdit = (p: any) => {
    setEditProduct(p)
    setForm({ name: p.name, description: p.description || '', price: String(p.price / 100), stock: String(p.stock), category: p.category, volume_ml: String(p.volume_ml), image_url: p.image_url || '', notes_top: p.notes_top || '', notes_heart: p.notes_heart || '', notes_base: p.notes_base || '' })
    setShowForm(true)
  }

  const totalRevenue = orders.filter(o => o.payment_status === 'paid').reduce((s, o) => s + o.total, 0)
  const pendingOrders = orders.filter(o => o.status === 'pending').length

  const inp = (label: string, key: string, type = 'text', placeholder = '') => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#777', marginBottom: '0.4rem' }}>{label}</label>
      {key === 'category' ? (
        <select value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}>
          {['Oriental', 'Floral', 'Boisé', 'Aquatique', 'Chypré', 'Fruité'].map(c => <option key={c}>{c}</option>)}
        </select>
      ) : key === 'description' ? (
        <textarea value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} rows={3} placeholder={placeholder} style={{ resize: 'vertical' }} />
      ) : (
        <input type={type} value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} />
      )}
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      {/* Header */}
      <div style={{ background: '#111', borderBottom: '1px solid #1e1e1e', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>
        <p style={{ fontFamily: 'var(--font-cormorant)', color: '#c9a96e', fontSize: '1.25rem', letterSpacing: '0.25em' }}>LUMIÈRE · Admin</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#666' }}>{user?.email}</span>
          <button onClick={logout} style={{ background: 'none', border: '1px solid #2a2a2a', color: '#999', padding: '0.4rem 0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
            <LogOut size={13} /> Déconnexion
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          {[
            { label: 'Commandes totales', value: orders.length, icon: ShoppingBag, color: '#c9a96e' },
            { label: 'En attente', value: pendingOrders, icon: Package, color: '#4a9eff' },
            { label: 'Produits actifs', value: products.length, icon: TrendingUp, color: '#5a9a6a' },
            { label: 'Chiffre d\'affaires', value: `${(totalRevenue / 100).toLocaleString('fr-DZ')} DA`, icon: TrendingUp, color: '#c9a96e' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#111', border: '1px solid #1e1e1e', padding: '1.5rem' }}>
              <p style={{ fontSize: '0.65rem', color: '#555', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{s.label}</p>
              <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid #1e1e1e', marginBottom: '2rem' }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ background: 'none', border: 'none', color: tab === t ? '#c9a96e' : '#555', padding: '0.75rem 1.5rem', cursor: 'pointer', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: tab === t ? '2px solid #c9a96e' : '2px solid transparent', transition: 'all 0.2s' }}>
              {t}
            </button>
          ))}
        </div>

        {/* ORDERS TAB */}
        {tab === 'Commandes' && (
          <div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #1e1e1e' }}>
                    {['ID', 'Client', 'Téléphone', 'Ville', 'Articles', 'Total', 'Statut', 'Paiement', 'Date', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', color: '#555', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} style={{ borderBottom: '1px solid #141414' }}>
                      <td style={{ padding: '1rem', color: '#666', fontSize: '0.7rem' }}>#{o.id?.toString().slice(-6)}</td>
                      <td style={{ padding: '1rem', fontWeight: 500 }}>{o.customer_name}</td>
                      <td style={{ padding: '1rem', color: '#c9a96e' }}>{o.customer_phone}</td>
                      <td style={{ padding: '1rem', color: '#aaa' }}>{o.customer_city}</td>
                      <td style={{ padding: '1rem', color: '#888', fontSize: '0.75rem' }}>{o.items?.map((i: any) => `${i.product_name} x${i.quantity}`).join(', ')}</td>
                      <td style={{ padding: '1rem', color: '#c9a96e', fontFamily: 'var(--font-cormorant)', fontSize: '1rem' }}>{(o.total / 100).toLocaleString('fr-DZ')} DA</td>
                      <td style={{ padding: '1rem' }}>
                        <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)} style={{ width: 'auto', padding: '0.3rem 0.5rem', fontSize: '0.7rem', color: STATUS_COLORS[o.status] || '#999', background: '#1a1a1a', border: `1px solid ${STATUS_COLORS[o.status] || '#2a2a2a'}` }}>
                          {Object.entries(STATUS_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                        </select>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <select value={o.payment_status} onChange={e => updatePaymentStatus(o.id, e.target.value)} style={{ width: 'auto', padding: '0.3rem 0.5rem', fontSize: '0.7rem', background: '#1a1a1a', border: '1px solid #2a2a2a', color: o.payment_status === 'paid' ? '#5a9a6a' : '#c9a96e' }}>
                          {Object.entries(PAY_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                        </select>
                      </td>
                      <td style={{ padding: '1rem', color: '#555', fontSize: '0.7rem', whiteSpace: 'nowrap' }}>{new Date(o.created_at).toLocaleDateString('fr-FR')}</td>
                      <td style={{ padding: '1rem' }}>
                        <button style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}><Eye size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === 'Produits' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
              <button onClick={() => { setShowForm(!showForm); setEditProduct(null) }} className="btn-gold" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', fontSize: '0.7rem' }}>
                <Plus size={14} /> Nouveau Produit
              </button>
            </div>

            {showForm && (
              <div style={{ background: '#111', border: '1px solid #1e1e1e', padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>{editProduct ? 'Modifier le Produit' : 'Nouveau Produit'}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  {inp('Nom', 'name', 'text', 'Nom du parfum')}
                  {inp('Catégorie', 'category')}
                  {inp('Prix (DA)', 'price', 'number', 'Ex: 8900')}
                  {inp('Stock', 'stock', 'number', 'Quantité disponible')}
                  {inp('Volume (ml)', 'volume_ml', 'number', 'Ex: 100')}
                  {inp('Image URL', 'image_url', 'url', 'https://...')}
                  {inp('Notes de tête', 'notes_top', 'text', 'Ex: Bergamote, Rose')}
                  {inp('Notes de cœur', 'notes_heart', 'text', 'Ex: Oud, Ambre')}
                  {inp('Notes de fond', 'notes_base', 'text', 'Ex: Musc, Vanille')}
                </div>
                {inp('Description', 'description', 'text', 'Description du parfum...')}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button onClick={saveProduct} className="btn-gold" style={{ padding: '0.75rem 2rem', fontSize: '0.7rem' }}>
                    {editProduct ? 'Mettre à jour' : 'Créer le Produit'}
                  </button>
                  <button onClick={() => { setShowForm(false); setEditProduct(null) }} className="btn-outline" style={{ padding: '0.75rem 1.5rem', fontSize: '0.7rem' }}>Annuler</button>
                </div>
              </div>
            )}

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #1e1e1e' }}>
                    {['Nom', 'Catégorie', 'Prix', 'Volume', 'Stock', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', color: '#555', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id} style={{ borderBottom: '1px solid #141414' }}>
                      <td style={{ padding: '1rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem' }}>{p.name}</td>
                      <td style={{ padding: '1rem' }}><span style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.2)', color: '#c9a96e', padding: '0.2rem 0.6rem', fontSize: '0.65rem', letterSpacing: '0.1em' }}>{p.category}</span></td>
                      <td style={{ padding: '1rem', color: '#c9a96e', fontFamily: 'var(--font-cormorant)', fontSize: '1rem' }}>{(p.price / 100).toLocaleString('fr-DZ')} DA</td>
                      <td style={{ padding: '1rem', color: '#888' }}>{p.volume_ml}ml</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ color: p.stock > 10 ? '#5a9a6a' : p.stock > 0 ? '#c9a96e' : '#e74c3c', fontWeight: 600 }}>{p.stock}</span>
                      </td>
                      <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => startEdit(p)} style={{ background: 'none', border: '1px solid #2a2a2a', color: '#888', padding: '0.3rem 0.6rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Edit size={13} /></button>
                        <button onClick={() => deleteProduct(p.id)} style={{ background: 'none', border: '1px solid #3a1a1a', color: '#e74c3c', padding: '0.3rem 0.6rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Trash2 size={13} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* STOCKS TAB */}
        {tab === 'Stocks' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {products.map(p => (
                <div key={p.id} style={{ background: '#111', border: `1px solid ${p.stock <= 3 ? '#3a1a1a' : p.stock <= 10 ? '#2a2a1a' : '#1e1e1e'}`, padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', marginBottom: '0.25rem' }}>{p.name}</h3>
                      <p style={{ color: '#666', fontSize: '0.75rem' }}>{p.category} · {p.volume_ml}ml</p>
                    </div>
                    <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', color: p.stock <= 3 ? '#e74c3c' : p.stock <= 10 ? '#c9a96e' : '#5a9a6a' }}>{p.stock}</span>
                  </div>
                  <div style={{ background: '#0a0a0a', height: '4px', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${Math.min(100, (p.stock / 30) * 100)}%`, background: p.stock <= 3 ? '#e74c3c' : p.stock <= 10 ? '#c9a96e' : '#5a9a6a', transition: 'width 0.5s ease' }} />
                  </div>
                  <p style={{ fontSize: '0.7rem', color: p.stock <= 3 ? '#e74c3c' : p.stock <= 10 ? '#c9a96e' : '#5a9a6a', marginTop: '0.5rem' }}>
                    {p.stock === 0 ? '⚠ Rupture de stock' : p.stock <= 3 ? '⚠ Stock critique' : p.stock <= 10 ? '⚡ Stock faible' : '✓ Stock normal'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
