import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CartProvider } from './context/CartContext'
import Navbar      from './components/Navbar'
import Cart        from './components/Cart'
import Hero        from './components/Hero'
import MenuSection from './components/MenuSection'
import Services    from './components/Services'
import Footer      from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

/* ── PHILOSOPHY MANIFESTO ───────────────────────────── */
import { SplitText } from './utils/SplitText'

function Philosophy() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro text fade up
      gsap.from('.phil-intro', {
        y: 30, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })

      // Staggered word/char reveal for the massive drama text
      gsap.from('.phil-drama .split-target', {
        y: '120%', opacity: 0, duration: 1, stagger: 0.02, 
        ease: 'power4.out', rotationZ: 2,
        scrollTrigger: { trigger: '.phil-drama', start: 'top 80%' },
      })

      // Stats/badges reveal
      gsap.from('.phil-stat', {
        y: 20, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.phil-stats', start: 'top 85%' },
      })
      
      // Background parallax
      gsap.to('.phil-bg', {
        y: '15%', ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true }
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="about" className="relative pt-20 pb-16 md:pt-40 md:pb-32 px-6 md:px-20 bg-[#0A0A0A] overflow-hidden">
      {/* Textured Parallax Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[#0A0A0A] z-10 opacity-60 mix-blend-multiply" />
        <img
          src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1920&q=80&fit=crop"
          alt=""
          className="phil-bg w-full h-[120%] object-cover opacity-15"
          style={{ transform: 'translateY(-10%)' }}
        />
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Intro */}
        <div className="phil-intro mb-10 flex flex-col items-center">
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-orange-500/50 mb-6" />
          <p className="text-orange-500 text-[10px] font-['JetBrains_Mono'] tracking-[0.3em] uppercase mb-4">
            Identity · 01
          </p>
          <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide max-w-xl">
            Most places give you fast food. Formulated in a lab, wrapped in plastic, stripped of soul.
          </p>
        </div>

        {/* Drama Statement */}
        <h2 className="phil-drama text-white text-[11vw] md:text-7xl lg:text-8xl font-extrabold font-['Inter'] leading-[0.95] tracking-tight uppercase max-w-5xl">
          <SplitText text="We focus on" staggerKey="word" className="block mb-2 whitespace-nowrap" />
          <span className="text-orange-500 font-['Playfair_Display'] font-normal italic normal-case tracking-normal pr-4">
            <SplitText text="Bold Flavours" staggerKey="char" />
          </span>
        </h2>

        {/* Detail */}
        <p className="phil-intro text-gray-400/80 text-sm md:text-base mt-12 max-w-2xl leading-relaxed">
          Born in Lahore. Built on authentic traditions, raw ingredients, and the belief that great comfort food should feel like a premium experience.
        </p>

        {/* Cinematic Data Indicators */}
        <div className="phil-stats flex flex-wrap gap-x-12 gap-y-6 justify-center mt-16 pt-10 border-t border-white/5 w-full max-w-3xl">
          {[
            { label: 'Origin', val: 'Lahore, PK' },
            { label: 'Delivery', val: 'Target <40m' },
            { label: 'Quality', val: '100% Fresh' },
          ].map((stat) => (
            <div key={stat.label} className="phil-stat flex flex-col items-center gap-1.5">
              <span className="text-gray-600 text-[9px] font-['JetBrains_Mono'] tracking-widest uppercase">{stat.label}</span>
              <span className="text-white font-extrabold tracking-widest uppercase text-sm">{stat.val}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── HUD ─────────────────────────────────────────── */
function HUD() {
  const [time, setTime] = useState('')
  
  useEffect(() => {
    const update = () => {
      const d = new Date()
      setTime(`${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')} PKT`)
    }
    update()
    const int = setInterval(update, 1000)
    return () => clearInterval(int)
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none flex flex-col items-end gap-1 opacity-60 mix-blend-screen hidden md:flex">
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse box-shadow-[0_0_8px_#F97316]" />
        <span className="text-orange-500 text-[9px] font-['JetBrains_Mono'] tracking-widest uppercase">
          SYS.OP.
        </span>
      </div>
      <span className="text-gray-500 text-[8px] font-['JetBrains_Mono'] tracking-[0.2em]">{time}</span>
    </div>
  )
}

/* ── ROOT ────────────────────────────────────────── */
function Inner() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <div className="bg-[#111111] text-[#F5F0E8] overflow-x-hidden">
      <HUD />
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <Cart   open={cartOpen} onClose={() => setCartOpen(false)} />
      <Hero />
      <MenuSection />
      <Philosophy />
      <Services />
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Inner />
    </CartProvider>
  )
}
