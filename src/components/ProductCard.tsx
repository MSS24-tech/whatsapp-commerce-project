import { Plus, ArrowUpRight } from 'lucide-react'
import type { Product } from '../types'
import { useCart } from '../context/CartContext'

const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return <article className="group">
    <div className="relative overflow-hidden rounded-[22px] bg-[#e9e8e1]">
      <img src={product.image} alt={product.name} loading="lazy" className="aspect-[4/4.5] w-full object-contain p-4 transition duration-700 group-hover:scale-105"/>
      {product.tag && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-ink">{product.tag}</span>}
      <button onClick={() => add(product)} aria-label={`Add ${product.name} to order`} className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-soft transition hover:bg-moss hover:text-white"><Plus size={20}/></button>
    </div>
    <div className="flex items-start justify-between gap-3 pt-4">
      <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-moss">{product.category}</p><h3 className="mt-1 font-display text-lg font-semibold">{product.name}</h3><p className="mt-1 max-w-[260px] text-sm leading-6 text-ink/55">{product.description}</p></div>
      <span className="pt-5 text-sm font-semibold">{product.price === null ? 'Price on request' : `${product.priceIsSample ? 'Sample price · ' : ''}${money(product.price)}`}</span>
    </div>
  </article>
}