import type { CartItem, CheckoutDetails } from '../types'

const currency = (amount: number) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: import.meta.env.VITE_CURRENCY || 'INR', maximumFractionDigits: 0
}).format(amount)

export function buildWhatsAppUrl(items: CartItem[], details: CheckoutDetails, subtotal: number | null) {
  const phone = String(import.meta.env.VITE_WHATSAPP_NUMBER || '917676169998').replace(/\D/g, '')
  if (!phone || phone.includes('XXXXXXXXXX')) throw new Error('Please configure VITE_WHATSAPP_NUMBER in your .env file.')
  if (details.orderType === 'pickup' && !details.pickupLocation) throw new Error('Please choose a pickup location.')
  const store = import.meta.env.VITE_STORE_NAME || 'Mayur Tex'
  const hasSamplePrices = items.some(item => item.product.priceIsSample)
  const lines = [
    `Hello ${store}! I'd like to place an order.`,
    '',
    `*Order type:* ${details.orderType === 'delivery' ? 'Home Delivery' : 'Store Pickup'}`,
    '',
    '*Order items:*',
    ...items.map((item, index) => `${index + 1}. ${item.product.name} x ${item.quantity} — ${item.product.price === null ? 'Price on request' : `${item.product.priceIsSample ? 'Sample price: ' : ''}${currency(item.product.price * item.quantity)}`}`),
    '',
    subtotal === null ? '*Pricing:* Please confirm current prices and the total.' : `*${hasSamplePrices ? 'Sample subtotal (confirm with store)' : 'Amount to pay'}:* ${currency(subtotal)}`,
    '',
    '*Customer details:*',
    `Name: ${details.name.trim()}`,
    `Phone: ${details.phone.trim()}`,
    ...(details.orderType === 'delivery' ? [`Delivery address: ${details.address.trim()}`] : []),
    ...(details.orderType === 'pickup' && details.pickupLocation ? [
      `Pickup location: ${details.pickupLocation}`,
      'Pickup time: Store to confirm a slot at least 4 hours after the order is placed.'
    ] : []),
    ...(details.notes.trim() ? [`Notes: ${details.notes.trim()}`] : []),
    '',
    hasSamplePrices ? 'The listed amounts are temporary samples. Please confirm actual prices and availability. Thank you!' : '*Important: I will attach the successful payment screenshot in this chat. Please process my order only after receiving it.*'
  ]
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`
}