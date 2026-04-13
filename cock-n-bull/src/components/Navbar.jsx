import { useState, useEffect } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../context/CartContext'
import MagneticButton from '../utils/MagneticButton'

export default function Navbar({ onCartOpen }) {
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count } = useCart()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Menu',     href: '#menu'     },
    { label: 'About',    href: '#about'    },
    { label: 'Services', href: '#services' },
    { label: 'Contact',  href: '#contact'  },
  ]

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-full px-5 py-2.5 flex items-center gap-6 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0A0A]/92 backdrop-blur-xl border border-orange-500/20 shadow-xl shadow-black/50'
            : 'bg-[#0A0A0A]/40 backdrop-blur-md border border-white/5'
        }`}
      >
        {/* Logo mark + wordmark */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <Logo size={44} />
          <div className="leading-none">
            <span className="block font-extrabold text-white text-xs tracking-[0.22em] uppercase">
              Cock <span className="text-orange-500">'N'</span> Bull
            </span>
            <span className="block text-orange-500/70 text-[9px] tracking-[0.15em] font-['JetBrains_Mono'] uppercase mt-0.5">
              The Bull One in Town
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-5 text-sm text-gray-400 font-medium">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="hover:text-white hover:-translate-y-px transition-all duration-200"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <button
            onClick={onCartOpen}
            className="relative p-2 text-gray-400 hover:text-orange-500 transition-colors"
            aria-label="Open cart"
          >
            <ShoppingCart size={18} />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </button>

          {/* Order CTA */}
          <MagneticButton className="hidden md:flex">
            <a
              href="#menu"
              className="relative overflow-hidden items-center bg-orange-500 text-white text-xs font-extrabold px-6 py-2.5 rounded-full group"
            >
              <span className="absolute inset-0 bg-amber-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 rounded-full" />
              <span className="relative tracking-wide">Order Now</span>
            </a>
          </MagneticButton>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#0A0A0A]/97 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Logo size={110} />
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={() => setMobileOpen(false)}
            className="text-white text-3xl font-extrabold hover:text-orange-500 transition-colors tracking-wide"
          >
            {label}
          </a>
        ))}
        <a
          href="#menu"
          onClick={() => setMobileOpen(false)}
          className="mt-2 bg-orange-500 text-white font-extrabold px-10 py-4 rounded-full text-base tracking-widest uppercase"
        >
          Order Now
        </a>
      </div>
    </>
  )
}
