import { useState, type FormEvent } from 'react'
import { X, Truck, Store, MessageCircle, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import type { CheckoutDetails, OrderType } from '../types'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const paymentQrImage = import.meta.env.VITE_PAYMENT_QR_IMAGE?.trim() || '/payment-qr.jpeg'
const paymentUpiId = import.meta.env.VITE_PAYMENT_UPI_ID?.trim() || '7676169998@ybl'
const pickupLocations = ['Banaswadi', 'Hanumantha Nagar'] as const
const money = (value: number) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
}).format(value)

export function CheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, subtotal, clear } = useCart()
  const hasSamplePrices = items.some(item => item.product.priceIsSample)
  const [step, setStep] = useState<'details' | 'payment'>('details')
  const [qrLoaded, setQrLoaded] = useState(false)
  const [qrLoadFailed, setQrLoadFailed] = useState(false)
  const [orderType, setOrderType] = useState<OrderType | null>(null)
  const [pickupLocation, setPickupLocation] = useState<(typeof pickupLocations)[number] | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  if (!open) return null

  function closeModal() {
    setStep('details')
    setError('')
    onClose()
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    setError('')
    if (!orderType) { setError('Please choose Home Delivery or Store Pickup.'); return }
    if (items.length === 0) { setError('Your cart is empty.'); return }
    if (orderType === 'pickup' && !pickupLocation) { setError('Please choose a pickup location.'); return }
    if (!name.trim()) { setError('Please enter your name.'); return }
    if (!/^[+]?[\d\s-]{8,15}$/.test(phone.trim())) { setError('Please enter a valid phone number.'); return }
    if (orderType === 'delivery' && address.trim().length < 8) { setError('Please enter a complete delivery address.'); return }
    if (subtotal === null) { setError('Please set a price for every selected product before payment.'); return }
    if (hasSamplePrices) { setError('Replace sample prices with confirmed prices before accepting payment.'); return }
    setStep('payment')
  }

  function sendToWhatsApp() {
    setError('')
    if (!qrLoaded && !paymentUpiId) { setError('The payment QR and UPI ID are not available. Please contact the store.'); return }
    if (!orderType) { setError('Please choose a delivery or pickup option.'); setStep('details'); return }
    if (orderType === 'pickup' && !pickupLocation) { setError('Please choose a pickup location.'); setStep('details'); return }
    if (subtotal === null || hasSamplePrices) { setError('Set confirmed product prices before accepting payment.'); setStep('details'); return }
    try {
      const details: CheckoutDetails = { name, phone, orderType, pickupLocation, address, notes }
      const url = buildWhatsAppUrl(items, details, subtotal)
      window.open(url, '_blank', 'noopener,noreferrer')
      clear()
      closeModal()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to prepare your WhatsApp order.')
    }
  }

  return <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-ink/50 p-3 backdrop-blur-sm sm:p-6">
    <div role="dialog" aria-modal="true" aria-labelledby="checkout-title" className="my-auto w-full max-w-xl rounded-[28px] bg-white p-5 shadow-2xl sm:p-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-moss">{step === 'details' ? 'Almost there' : 'Payment'}</p>
          <h2 id="checkout-title" className="mt-1 font-display text-3xl font-semibold">{step === 'details' ? 'Complete your order' : 'Pay for your order'}</h2>
          <p className="mt-2 text-sm text-gray-500">{step === 'details' ? "Choose how you'd like to receive your furniture." : 'Scan the store QR code for the amount shown below.'}</p>
        </div>
        <button onClick={closeModal} aria-label="Close checkout" className="rounded-full p-2 hover:bg-gray-100"><X/></button>
      </div>
      <form onSubmit={submit} className="mt-6 space-y-5">
        {step === 'details' ? <>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setOrderType('delivery')} className={`rounded-2xl border p-4 text-left transition ${orderType === 'delivery' ? 'border-moss bg-[#eff4ef] ring-1 ring-moss' : 'border-gray-200 hover:border-gray-400'}`}><Truck className="mb-3 text-moss"/><span className="block font-semibold">Home Delivery</span><span className="mt-1 block text-xs text-gray-500">Deliver to my address</span></button>
            <button type="button" onClick={() => setOrderType('pickup')} className={`rounded-2xl border p-4 text-left transition ${orderType === 'pickup' ? 'border-moss bg-[#eff4ef] ring-1 ring-moss' : 'border-gray-200 hover:border-gray-400'}`}><Store className="mb-3 text-moss"/><span className="block font-semibold">Store Pickup</span><span className="mt-1 block text-xs text-gray-500">I'll collect my order</span></button>
          </div>
          {orderType === 'pickup' && <fieldset className="space-y-3">
            <legend className="text-sm font-medium">Choose a pickup location</legend>
            <div className="grid grid-cols-2 gap-3">{pickupLocations.map(location => <label key={location} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-sm font-medium transition ${pickupLocation === location ? 'border-moss bg-[#eff4ef] ring-1 ring-moss' : 'border-gray-200 hover:border-gray-400'}`}><input required type="radio" name="pickup-location" value={location} checked={pickupLocation === location} onChange={() => setPickupLocation(location)} className="accent-[#49634d]"/>{location}</label>)}</div>
            <p className="text-xs leading-5 text-gray-500">The store will confirm your pickup time slot. The earliest pickup is 4 hours after placing your order.</p>
          </fieldset>}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">Full name<input required value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="Your name" className="field mt-2"/></label>
            <label className="text-sm font-medium">Mobile number<input required value={phone} onChange={e => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" className="field mt-2"/></label>
          </div>
          {orderType === 'delivery' && <label className="block text-sm font-medium">Delivery address<textarea required value={address} onChange={e => setAddress(e.target.value)} autoComplete="street-address" rows={3} placeholder="House / flat, street, area, city, PIN code" className="field mt-2 resize-none"/></label>}
          <label className="block text-sm font-medium">Order notes <span className="font-normal text-gray-400">(optional)</span><textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Any special instructions?" className="field mt-2 resize-none"/></label>
          <div className="flex items-center justify-between rounded-xl bg-cream p-4"><span className="text-sm text-gray-600">{items.reduce((sum, item) => sum + item.quantity, 0)} item(s) · Amount after discounts</span><strong className="text-lg">{subtotal === null ? 'Price on request' : money(subtotal)}</strong></div>
          {hasSamplePrices && <p className="text-center text-xs text-gray-500">These are temporary sample prices. Replace them with confirmed prices before payment.</p>}
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-moss px-5 py-4 text-sm font-bold text-white transition hover:bg-ink">Continue to payment</button>
        </> : <>
          <div className="flex items-center justify-between rounded-xl bg-cream p-4"><span className="text-sm text-gray-600">Amount to pay</span><strong className="text-xl">{subtotal === null ? 'Price on request' : money(subtotal)}</strong></div>
          {paymentQrImage ? <div className="flex justify-center rounded-2xl bg-gray-50 p-4"><img src={paymentQrImage} alt="Store payment QR code" onLoad={() => setQrLoaded(true)} onError={() => setQrLoadFailed(true)} className="max-h-72 w-full max-w-72 object-contain"/></div> : <div role="status" className="rounded-2xl border border-dashed border-gray-300 p-6 text-center"><p className="font-semibold">Payment QR not configured</p><p className="mt-2 text-sm text-gray-500">Add your QR image to the public folder and set <code>VITE_PAYMENT_QR_IMAGE</code> in <code>.env</code>.</p></div>}
          {qrLoadFailed && <p role="alert" className="text-center text-sm text-red-700">The QR image could not be loaded. Use the UPI ID below instead.</p>}
          {paymentUpiId && <p className="text-center text-sm text-gray-600">If the QR code does not work, pay using UPI ID: <strong className="select-all text-ink">{paymentUpiId}</strong></p>}
          <p className="text-center text-sm font-bold leading-6 text-ink">Important: Attach your successful payment screenshot in WhatsApp. We will process your order only after receiving it.</p>
          <p className="text-center text-xs leading-5 text-gray-500">After WhatsApp opens, attach the screenshot manually before sending. The website cannot attach files automatically.</p>
          <button type="button" onClick={sendToWhatsApp} disabled={!qrLoaded && !paymentUpiId} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1f9d58] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#167844] disabled:cursor-not-allowed disabled:opacity-40"><MessageCircle size={19}/> I've paid — continue to WhatsApp</button>
          <button type="button" onClick={() => { setError(''); setStep('details') }} className="mx-auto flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-ink"><ArrowLeft size={16}/> Back to details</button>
        </>}
        {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      </form>
    </div>
  </div>
}
