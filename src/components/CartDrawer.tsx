import { X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'

const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
export function CartDrawer({ open, onClose, onCheckout }: { open: boolean; onClose: () => void; onCheckout: () => void }) {
  const { items, subtotal, update, remove } = useCart()
  const hasSamplePrices = items.some(({ product }) => product.priceIsSample)
  if (!open) return null
  return <div className="fixed inset-0 z-50">
    <button aria-label="Close cart overlay" onClick={onClose} className="absolute inset-0 bg-ink/40 backdrop-blur-sm"/>
    <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b p-6"><div><p className="text-xs font-bold uppercase tracking-widest text-moss">Your selection</p><h2 className="font-display text-2xl font-semibold">Your order</h2></div><button onClick={onClose} aria-label="Close cart" className="rounded-full p-2 hover:bg-gray-100"><X/></button></div>
      <div className="flex-1 overflow-y-auto p-6">
        {items.length === 0 ? <div className="grid h-full place-items-center text-center"><div><p className="font-display text-xl">Your order is empty.</p><p className="mt-2 text-sm text-gray-500">Add products to place an order.</p></div></div> : <div className="space-y-5">{items.map(({ product, quantity }) => <div key={product.id} className="flex gap-4"><img src={product.image} alt="" className="h-24 w-20 rounded-xl bg-[#e9e8e1] object-contain p-1"/><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><h3 className="font-semibold">{product.name}</h3><button onClick={() => remove(product.id)} aria-label={`Remove ${product.name}`} className="text-gray-400 hover:text-red-600"><Trash2 size={16}/></button></div><p className="mt-1 text-sm text-gray-500">{product.price === null ? 'Price on request' : `${product.priceIsSample ? 'Sample price · ' : ''}${money(product.price)}`}</p><div className="mt-3 flex items-center gap-3"><button onClick={() => update(product.id, quantity - 1)} aria-label="Decrease quantity" className="grid h-7 w-7 place-items-center rounded-full border"><Minus size={13}/></button><span className="text-sm font-semibold">{quantity}</span><button onClick={() => update(product.id, quantity + 1)} aria-label="Increase quantity" className="grid h-7 w-7 place-items-center rounded-full border"><Plus size={13}/></button></div></div></div>)}</div>}
      </div>
      <div className="border-t p-6"><div className="mb-4 flex justify-between text-sm"><span className="text-gray-500">{hasSamplePrices ? 'Sample subtotal' : 'Subtotal'}</span><strong className="text-lg">{subtotal === null ? 'Price on request' : `${hasSamplePrices ? 'Sample · ' : ''}${money(subtotal)}`}</strong></div><p className="mb-4 text-xs leading-5 text-gray-500">{hasSamplePrices ? 'Sample amounts only. Confirm current prices with the store before ordering.' : 'Review your delivery or pickup details before payment.'}</p><button disabled={!items.length} onClick={onCheckout} className="flex w-full items-center justify-center gap-2 rounded-full bg-moss px-5 py-4 text-sm font-bold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-40">Place order <ArrowRight size={17}/></button></div>
    </aside>
  </div>
}