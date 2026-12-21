import { ShoppingBag, Menu, X, Leaf } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export function Header({ onCart }: { onCart: () => void }) {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="sticky top-0 z-40 border-b border-black/5 bg-cream/90 backdrop-blur-xl">
    <div className="container-shell flex h-[76px] items-center justify-between">
      <a href="#" className="flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-ink"><span className="grid h-9 w-9 place-items-center rounded-xl bg-moss text-white"><Leaf size={19}/></span> Mayur Tex</a>
      <nav className={`${menuOpen ? 'absolute left-0 right-0 top-[76px] flex border-b bg-cream p-5' : 'hidden'} flex-col gap-5 text-sm font-medium text-ink/70 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}>
        <a href="#shop" onClick={() => setMenuOpen(false)} className="hover:text-moss">Shop</a><a href="#story" onClick={() => setMenuOpen(false)} className="hover:text-moss">Our story</a><a href="#footer" onClick={() => setMenuOpen(false)} className="hover:text-moss">Contact</a>
      </nav>
      <div className="flex items-center gap-2">
        <button onClick={onCart} className="relative flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-moss"><ShoppingBag size={17}/><span className="hidden sm:inline">Cart</span>{count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-bold text-ink">{count}</span>}</button>
        <button aria-label="Toggle menu" className="rounded-full p-2 md:hidden" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>
}