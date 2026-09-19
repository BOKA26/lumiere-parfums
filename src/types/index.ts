export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
  stock: number
  notes_top: string
  notes_heart: string
  notes_base: string
  volume_ml: number
  created_at: string
}

export interface Order {
  id: string
  customer_name: string
  customer_phone: string
  customer_address: string
  customer_city: string
  items: OrderItem[]
  total: number
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled'
  payment_status: 'pending' | 'paid'
  created_at: string
}

export interface OrderItem {
  product_id: string
  product_name: string
  quantity: number
  price: number
}

export interface CartItem {
  product: Product
  quantity: number
}
