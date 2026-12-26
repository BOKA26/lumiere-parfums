import { Product } from '@/types'

// Catalogue de démonstration, affiché tant que la table « products » est vide.
// Les prix sont en centimes, comme dans la base.
export const DEMO_PRODUCTS: Product[] = [
  { id: '1', name: 'Nuit Dorée', description: 'Un sillage envoûtant de rose et de oud, signature de nos maîtres parfumeurs. Cette fragrance orientale d\'exception capture l\'essence même du luxe, avec une ouverture fraîche de bergamote qui laisse place à un cœur de rose et d\'oud d\'une profondeur envoûtante.', price: 890000, image_url: '/parfums/1.jpg', category: 'Oriental', stock: 15, notes_top: 'Bergamote, Rose', notes_heart: 'Oud, Ambre', notes_base: 'Musc blanc, Vanille', volume_ml: 100, created_at: '' },
  { id: '2', name: 'Lumière de Soie', description: 'Fraîcheur lumineuse et délicate, pour une femme qui ose être remarquée. Un bouquet floral sophistiqué qui évoque les jardins de Grasse au petit matin.', price: 750000, image_url: '/parfums/2.jpg', category: 'Floral', stock: 22, notes_top: 'Jasmin, Ylang-ylang', notes_heart: 'Pivoine, Iris', notes_base: 'Cèdre, Musc', volume_ml: 75, created_at: '' },
  { id: '3', name: 'Forêt Secrète', description: 'La profondeur mystérieuse des bois anciens, une ode à la nature sauvage. Un voyage olfactif au cœur des forêts centenaires.', price: 950000, image_url: '/parfums/3.jpg', category: 'Boisé', stock: 8, notes_top: 'Vétiver, Pin', notes_heart: 'Cèdre, Patchouli', notes_base: 'Cuir, Encens', volume_ml: 100, created_at: '' },
  { id: '4', name: 'Désert d\'Or', description: 'Chaleur sensuelle du sable chaud, une invitation au voyage vers les contrées dorées d\'Orient.', price: 1120000, image_url: '/parfums/4.jpg', category: 'Oriental', stock: 5, notes_top: 'Safran, Cardamome', notes_heart: 'Rose, Oud', notes_base: 'Ambre, Benjoin', volume_ml: 50, created_at: '' },
  { id: '5', name: 'Aurore Marine', description: 'L\'air iodé du matin sur la Méditerranée, pure et vivifiante. Une fraîcheur aquatique absolument unique.', price: 680000, image_url: '/parfums/5.jpg', category: 'Aquatique', stock: 18, notes_top: 'Citron, Menthe marine', notes_heart: 'Ambergris, Algue', notes_base: 'Musc, Sel', volume_ml: 75, created_at: '' },
  { id: '6', name: 'Velours Noir', description: 'L\'élégance absolue du soir, mystérieux et inoubliable. Pour ceux qui laissent une empreinte indélébile.', price: 1350000, image_url: '/parfums/6.jpg', category: 'Chypré', stock: 3, notes_top: 'Bergamote noire, Poivre', notes_heart: 'Rose noire, Cuir', notes_base: 'Vétiver, Fève tonka', volume_ml: 100, created_at: '' },
]

export const IMAGE_SECOURS = DEMO_PRODUCTS[0].image_url
