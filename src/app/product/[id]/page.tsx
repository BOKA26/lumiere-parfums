import { supabase } from '@/lib/supabase'
import ProductClient from '@/components/ProductClient'
import { notFound } from 'next/navigation'

const DEMO_PRODUCTS: Record<string, any> = {
  '1': { id: '1', name: 'Nuit Dorée', description: 'Un sillage envoûtant de rose et de oud, signature de nos maîtres parfumeurs. Cette fragrance orientale d\'exception capture l\'essence même du luxe, avec une ouverture fraîche de bergamote qui laisse place à un cœur de rose et d\'oud d\'une profondeur envoûtante.', price: 8900, image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80', category: 'Oriental', stock: 15, notes_top: 'Bergamote, Rose', notes_heart: 'Oud, Ambre', notes_base: 'Musc blanc, Vanille', volume_ml: 100, created_at: '' },
  '2': { id: '2', name: 'Lumière de Soie', description: 'Fraîcheur lumineuse et délicate, pour une femme qui ose être remarquée. Un bouquet floral sophistiqué qui évoque les jardins de Grasse au petit matin.', price: 7500, image_url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80', category: 'Floral', stock: 22, notes_top: 'Jasmin, Ylang-ylang', notes_heart: 'Pivoine, Iris', notes_base: 'Cèdre, Musc', volume_ml: 75, created_at: '' },
  '3': { id: '3', name: 'Forêt Secrète', description: 'La profondeur mystérieuse des bois anciens, une ode à la nature sauvage. Un voyage olfactif au cœur des forêts centenaires.', price: 9500, image_url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80', category: 'Boisé', stock: 8, notes_top: 'Vétiver, Pin', notes_heart: 'Cèdre, Patchouli', notes_base: 'Cuir, Encens', volume_ml: 100, created_at: '' },
  '4': { id: '4', name: 'Désert d\'Or', description: 'Chaleur sensuelle du sable chaud, une invitation au voyage vers les contrées dorées d\'Orient.', price: 11200, image_url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80', category: 'Oriental', stock: 5, notes_top: 'Safran, Cardamome', notes_heart: 'Rose, Oud', notes_base: 'Ambre, Benjoin', volume_ml: 50, created_at: '' },
  '5': { id: '5', name: 'Aurore Marine', description: 'L\'air iodé du matin sur la Méditerranée, pure et vivifiante. Une fraîcheur aquatique absolument unique.', price: 6800, image_url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80', category: 'Aquatique', stock: 18, notes_top: 'Citron, Menthe marine', notes_heart: 'Ambergris, Algue', notes_base: 'Musc, Sel', volume_ml: 75, created_at: '' },
  '6': { id: '6', name: 'Velours Noir', description: 'L\'élégance absolue du soir, mystérieux et inoubliable. Pour ceux qui laissent une empreinte indélébile.', price: 13500, image_url: 'https://images.unsplash.com/photo-1566977776052-6e61e35bf9be?w=800&q=80', category: 'Chypré', stock: 3, notes_top: 'Bergamote noire, Poivre', notes_heart: 'Rose noire, Cuir', notes_base: 'Vétiver, Fève tonka', volume_ml: 100, created_at: '' },
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { data } = await supabase.from('products').select('*').eq('id', id).single()
  const product = data || DEMO_PRODUCTS[id]
  if (!product) notFound()
  return <ProductClient product={product} />
}
