import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CartItem, Product } from '../types'
import { products } from '../data/products'

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number | null
  add: (product: Product) => void
  update: (id: string, quantity: number) => void
  remove: (id: string) => void
  clear: () => void
}
const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'northstar-cart-v1'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw
        ? (JSON.parse(raw) as CartItem[]).map(item => {
          const currentProduct = products.find(product => product.id === item.product.id)
          return currentProduct ? { ...item, product: currentProduct } : item
        })
        : []
    } catch { return [] }
  })
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) }, [items])
  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.some(item => item.product.price === null)
      ? null
      : items.reduce((sum, item) => sum + (item.product.price ?? 0) * item.quantity, 0),
    add: (product) => setItems(current => {
      const found = current.find(item => item.product.id === product.id)
      return found
        ? current.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1 }]
    }),
    update: (id, quantity) => setItems(current => quantity <= 0 ? current.filter(i => i.product.id !== id) : current.map(i => i.product.id === id ? { ...i, quantity: Math.min(quantity, 99) } : i)),
    remove: (id) => setItems(current => current.filter(i => i.product.id !== id)),
    clear: () => setItems([])
  }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}