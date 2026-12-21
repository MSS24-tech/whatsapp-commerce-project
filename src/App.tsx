import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, BadgeCheck, Heart, Leaf, Menu, Sparkles } from 'lucide-react'
import { Header } from './components/Header'
import { ProductCard } from './components/ProductCard'
import { CartDrawer } from './components/CartDrawer'
import { CheckoutModal } from './components/CheckoutModal'
import { products } from './data/products'

const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]
export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const filtered = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(search.toLowerCase())), [category, search])
  return <div className="min-h-screen bg-cream text-ink">
    <div className="bg-ink px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[.2em] text-white sm:text-xs">Thoughtful finds for everyday living · Shop with intention</div>
    <Header onCart={() => setCartOpen(true)}/>
    <main>
      <section className="container-shell grid min-h-[590px] items-center gap-10 py-14 md:grid-cols-[.92fr_1.08fr] md:py-20">
        <div className="max-w-xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-moss/20 bg-white/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[.17em] text-moss"><Sparkles size={14}/> Curated with care</p>
          <h1 className="font-display text-[clamp(3.6rem,7vw,6.6rem)] font-medium leading-[.94] tracking-[-.065em]">Make room for <span className="italic text-moss">better</span> things.</h1>
          <p className="mt-7 max-w-md text-base leading-8 text-ink/60">A considered collection of everyday essentials, thoughtful details and little things that make life feel good.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4"><a href="#shop" className="inline-flex items-center gap-3 rounded-full bg-moss px-7 py-4 text-sm font-semibold text-white transition hover:bg-ink">Explore collection <ArrowRight size={17}/></a><span className="text-xs text-ink/45">Small details. Lasting joy.</span></div>
          <div className="mt-14 flex gap-8 border-t border-ink/10 pt-6"><div><p className="font-display text-2xl">Thoughtful</p><p className="mt-1 text-[10px] uppercase tracking-widest text-ink/45">Product picks</p></div><div><p className="font-display text-2xl">Personal</p><p className="mt-1 text-[10px] uppercase tracking-widest text-ink/45">Order support</p></div><div><p className="font-display text-2xl">Simple</p><p className="mt-1 text-[10px] uppercase tracking-widest text-ink/45">Checkout</p></div></div>
        </div>
        <div className="relative">
          <div className="absolute -left-5 top-12 z-10 hidden rounded-2xl bg-white p-4 shadow-soft sm:block"><Leaf className="mb-2 text-moss"/><p className="font-display text-lg">Live a little<br/>more intentionally.</p></div>
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90" alt="Warm, considered home interior" fetchPriority="high" className="aspect-[1.08/1] w-full rounded-[32px] object-cover md:aspect-[1.05/1]"/>
          <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-soft"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#eff4ef] text-moss"><Heart size={19}/></span><div><p className="text-xs font-bold">Made for everyday</p><p className="mt-1 text-[10px] text-gray-400">Find your new favourite</p></div></div>
        </div>
      </section>
      <section id="shop" className="container-shell scroll-mt-24 py-20">
        <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-7 md:flex-row md:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-moss">The collection</p><h2 className="mt-3 font-display text-5xl tracking-tight">Good things, gathered.</h2><p className="mt-3 text-sm text-ink/55">A few favourites to make your day a little better.</p></div><input aria-label="Search products" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search the collection..." className="w-full rounded-full border border-ink/15 bg-white px-5 py-3 text-sm outline-none transition focus:border-moss md:max-w-xs"/></div>
        <div className="my-8 flex flex-wrap gap-2">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${category === c ? 'bg-ink text-white' : 'border border-ink/15 bg-white text-ink/65 hover:border-moss hover:text-moss'}`}>{c}</button>)}</div>
        {filtered.length ? <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <p className="py-16 text-center text-gray-500">No products match your search.</p>}
      </section>
      <section id="story" className="bg-[#e9ede5] py-20"><div className="container-shell grid gap-10 md:grid-cols-2 md:items-center"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-moss">A little about us</p><h2 className="mt-4 max-w-lg font-display text-5xl leading-tight tracking-tight">Less noise. More things that matter.</h2></div><div><p className="text-base leading-8 text-ink/65">We believe the things around us should earn their place. That's why our collection is built around useful design, considered details and everyday quality.</p><div className="mt-7 flex flex-wrap gap-5 text-xs font-semibold"><span className="flex items-center gap-2"><BadgeCheck size={17} className="text-moss"/> Carefully selected</span><span className="flex items-center gap-2"><Heart size={17} className="text-moss"/> Customer first</span></div></div></div></section>
      <section className="container-shell py-16"><div className="rounded-[28px] bg-moss px-7 py-12 text-center text-white sm:px-12"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/65">Need a hand?</p><h2 className="mt-3 font-display text-4xl">We're just a message away.</h2><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/70">Place your order through WhatsApp and our team can help with availability, delivery and questions.</p></div></section>
    </main>
    <footer id="footer" className="border-t border-ink/10 py-8"><div className="container-shell flex flex-col justify-between gap-4 text-xs text-ink/50 sm:flex-row"><span className="font-display text-xl font-semibold text-ink">Mayur Tex</span><span>© {new Date().getFullYear()} Mayur Tex. All rights reserved.</span><span>Office furniture for work and learning.</span></div></footer>
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }}/>
    <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)}/>
  </div>
}