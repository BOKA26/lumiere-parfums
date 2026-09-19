import { supabase } from '@/lib/supabase'
import { Product } from '@/types'
import CollectionClient from '@/components/CollectionClient'

async function getProducts(): Promise<Product[]> {
  const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
  return data || []
}

export default async function CollectionPage() {
  const products = await getProducts()
  return <CollectionClient products={products} />
}
