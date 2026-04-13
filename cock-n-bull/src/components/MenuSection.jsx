import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plus, Check, Star } from 'lucide-react'
import { CATEGORIES, ITEMS } from '../data/menu'
import { useCart } from '../context/CartContext'

gsap.registerPlugin(ScrollTrigger)

function ItemCard({ item, onAdd }) {
  const [added, setAdded] = useState(false)
  const { items } = useCart()
  const inCart = items.find((i) => i.id === item.id)

  function handleAdd() {
    onAdd(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div
      className="group bg-[#1A1A1A] rounded-[1.5rem] overflow-hidden border border-white/5 hover:border-orange-500/25 transition-all duration-300 flex flex-col"
      style={{ transition: 'transform 300ms cubic-bezier(0.25,0.46,0.45,0.94), border-color 300ms' }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600"
          style={{ transition: 'transform 600ms ease' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 to-transparent" />
        {item.popular && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full tracking-widest uppercase flex items-center gap-1">
            <Star size={8} className="fill-white" /> Popular
          </span>
        )}
        {inCart && (
          <span className="absolute top-3 right-3 bg-green-500/90 text-white text-[9px] font-bold px-2.5 py-1 rounded-full">
            ×{inCart.qty} in cart
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h4 className="text-white font-semibold text-sm leading-snug flex-1">{item.name}</h4>
        <div className="flex items-center justify-between mt-3">
          <span className="text-orange-500 font-extrabold text-sm">
            PKR {item.price.toLocaleString()}
          </span>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-300 ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-orange-500/10 text-orange-500 hover:bg-orange-500 hover:text-white'
            }`}
          >
            {added ? <Check size={12} /> : <Plus size={12} />}
            {added ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function MenuSection() {
  const sectionRef  = useRef(null)
  const [activeTab, setActiveTab] = useState('CNB Specials')
  const { add } = useCart()

  const visibleItems = ITEMS.filter((i) => i.category === activeTab)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.menu-header > *', {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Animate cards on tab change
  useEffect(() => {
    gsap.fromTo(
      '.item-card',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' },
    )
  }, [activeTab])

  return (
    <section ref={sectionRef} id="menu" className="py-16 md:py-28 px-6 md:px-20 bg-[#111111] relative z-20">
      {/* Header */}
      <div className="menu-header text-center mb-10 md:mb-16 flex flex-col items-center">
        <p className="text-orange-500 text-xs font-bold tracking-[0.28em] uppercase mb-4">
          Full Menu
        </p>
        <h2 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold font-['Inter'] leading-[1.1] max-w-2xl">
          What's <em className="text-orange-500 not-italic font-['Playfair_Display'] font-normal italic">Cooking.</em>
        </h2>
        <p className="text-gray-500 text-sm md:text-base mt-6 max-w-md">
          Lahore's favourite bites — crafted fresh, delivered free.
        </p>
      </div>

      {/* Category tabs — horizontally scrollable */}
      <div className="no-scrollbar flex gap-3 mb-10 md:mb-12 overflow-x-auto pb-2 md:pb-0 flex-nowrap md:flex-wrap md:justify-center -mx-6 px-6 md:mx-0 md:px-0">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
              activeTab === cat
                ? 'bg-orange-500 text-white shadow-[0_4px_20px_rgba(249,115,22,0.3)] scale-[1.02]'
                : 'bg-[#1A1A1A] text-gray-400 border border-white/5 hover:border-orange-500/40 hover:text-orange-400 hover:bg-[#111]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {visibleItems.map((item) => (
          <div key={item.id} className="item-card">
            <ItemCard item={item} onAdd={add} />
          </div>
        ))}
      </div>

      {visibleItems.length === 0 && (
        <p className="text-center text-gray-600 py-16 text-sm">No items in this category yet.</p>
      )}
    </section>
  )
}
