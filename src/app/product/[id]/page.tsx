import { supabase } from '@/lib/supabase'
import ProductClient from '@/components/ProductClient'
import { DEMO_PRODUCTS } from '@/lib/demo'
import { notFound } from 'next/navigation'


export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { data } = await supabase.from('products').select('*').eq('id', id).single()
  const product = data || DEMO_PRODUCTS.find(p => p.id === id)
  if (!product) notFound()
  return <ProductClient product={product} />
}
