import { supabase } from '@/lib/supabase'
import { Product } from '@/types'
import HomeClient from '@/components/HomeClient'

async function getFeatured(): Promise<Product[]> {
  const { data } = await supabase.from('products').select('*').order('created_at',{ascending:false}).limit(6)
  return data || []
}

export default async function Home() {
  const products = await getFeatured()
  return <HomeClient products={products} />
}
