import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ChevronDown } from 'lucide-react'
import Logo from './Logo'
import MagneticButton from '../utils/MagneticButton'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })
      tl.from('.hero-logo',   { scale: 0.6, opacity: 0, duration: 1,    ease: 'back.out(1.4)'  })
        .from('.hero-brand',  { y: 30,      opacity: 0, duration: 0.8,  ease: 'power3.out'     }, '-=0.4')
        .from('.hero-tag',    { y: 20,      opacity: 0, duration: 0.7,  ease: 'power3.out'     }, '-=0.4')
        .from('.hero-sub',    { y: 20,      opacity: 0, duration: 0.7,  ease: 'power3.out'     }, '-=0.4')
        .from('.hero-ctas > *',{ y: 20,     opacity: 0, duration: 0.6,  stagger: 0.1, ease: 'power3.out' }, '-=0.3')
        .from('.hero-scroll', { opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2')
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative h-[100dvh] flex flex-col items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-[#0A0A0A]">
        {/* Minimalist abstract dark gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1A1A1A] via-[#0A0A0A] to-[#050505]" />
        
        {/* Subtle grid pattern for texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f10_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f10_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        {/* Warm orange glow bloom */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[40rem] bg-orange-500/8 blur-[200px] rounded-full pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-5 max-w-3xl">

        {/* Logo — the centrepiece */}
        <div className="hero-logo w-[130px] md:w-[200px] mx-auto">
          <Logo size={200} className="!w-full !h-auto drop-shadow-2xl" />
        </div>

        {/* Brand name */}
        <div className="hero-brand">
          <h1 className="text-white font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-[0.06em] uppercase font-['Inter'] leading-none">
            Cock <span className="text-orange-500">'N'</span> Bull
          </h1>
          <p className="text-orange-400 italic text-2xl md:text-3xl font-['Playfair_Display'] mt-2 tracking-wide">
            The Bull One in Town
          </p>
        </div>

        {/* Service badge */}
        <div className="hero-tag inline-flex items-center gap-2.5 bg-orange-500/12 border border-orange-500/30 rounded-full px-5 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
          <span className="text-orange-300 text-xs font-bold tracking-[0.2em] uppercase">
            Dine In · Takeaway · Free Delivery
          </span>
        </div>

        {/* Cuisine tags */}
        <p className="hero-sub text-gray-400 text-sm md:text-base font-light tracking-widest uppercase">
          Pizza &nbsp;·&nbsp; Shawarma &nbsp;·&nbsp; Burgers &nbsp;·&nbsp; Chinese &nbsp;·&nbsp; Steaks
        </p>

        {/* CTAs */}
        <div className="hero-ctas flex flex-wrap gap-4 justify-center mt-2 z-20">
          <MagneticButton pullRate={0.4}>
            <a
              href="#menu"
              className="relative overflow-hidden inline-flex bg-orange-500 text-white font-extrabold px-9 py-4 rounded-full group text-sm tracking-widest uppercase"
            >
              <span className="absolute inset-0 bg-amber-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 rounded-full" />
              <span className="relative">Order Now</span>
            </a>
          </MagneticButton>
          <MagneticButton pullRate={0.4}>
            <a
              href="#menu"
              className="inline-flex border border-white/20 text-white/80 font-semibold px-9 py-4 rounded-full text-sm tracking-widest uppercase hover:border-orange-500/50 hover:text-orange-400 transition-colors duration-400"
            >
              View Menu
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#menu"
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase font-mono">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  )
}
