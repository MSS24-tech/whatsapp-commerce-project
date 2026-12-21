export type Product = {
  id: string
  name: string
  category: string
  price: number | null
  priceIsSample?: boolean
  description: string
  image: string
  tag?: string
}
export type CartItem = { product: Product; quantity: number }
export type OrderType = 'delivery' | 'pickup'
export type PickupLocation = 'Banaswadi' | 'Hanumantha Nagar'
export type CheckoutDetails = {
  name: string
  phone: string
  orderType: OrderType
  pickupLocation: PickupLocation | null
  address: string
  notes: string
}