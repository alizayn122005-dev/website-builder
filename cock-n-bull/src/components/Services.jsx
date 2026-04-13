import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { UtensilsCrossed, ShoppingBag, Truck } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    Icon: UtensilsCrossed,
    label: 'Protocol 01',
    title: 'Dine In',
    desc: 'Pull up a chair. Our space in Lahore is built for good food and great company — family meals, dates, or just a late-night bite.',
    img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=1920&q=80&fit=crop',
    color: '#0D0D12'
  },
  {
    Icon: ShoppingBag,
    label: 'Protocol 02',
    title: 'Take Away',
    desc: 'Order ahead. We pack it hot, fresh, and ready the moment you walk in. No wait, full flavour.',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1920&q=80&fit=crop',
    color: '#14141A'
  },
  {
    Icon: Truck,
    label: 'Protocol 03',
    title: 'Free Delivery',
    desc: 'The best in Lahore comes to your door — at zero extra cost. Call us or order online.',
    img: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=1920&q=80&fit=crop',
    color: '#1A1A22'
  },
]

export default function Services() {
  const containerRef = useRef(null)
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.svc-header > *', {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.svc-header', start: 'top 80%' },
      })

      // Cards use CSS sticky — just animate overlays and scale as they overlap
      const cards = gsap.utils.toArray('.svc-stack-card')
      
      cards.forEach((card, i) => {
        const isLast = i === cards.length - 1
        
        if (!isLast) {
          // Darken the card as the next one scrolls over it
          gsap.to(card.querySelector('.svc-card-overlay'), {
            opacity: 0.6,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          })
          
          // Scale down the image slightly
          gsap.to(card.querySelector('.svc-card-img'), {
            scale: 0.95,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          })
        }
      })
    }, containerRef)
    
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} id="services" className="svc-container relative bg-[#0A0A0A] pt-16 md:pt-32 pb-10">
      <div className="svc-header relative z-10 mb-10 md:mb-20 text-center px-6">
        <p className="text-orange-500 text-xs font-bold tracking-[0.28em] uppercase mb-4">How We Serve</p>
        <h2 className="text-white text-3xl md:text-6xl lg:text-7xl font-extrabold font-['Inter']">
          Your Way,{' '}
          <em className="text-orange-500 not-italic font-['Playfair_Display'] font-normal italic pr-2">Every Time.</em>
        </h2>
      </div>

      <div className="relative">
        {SERVICES.map((svc, i) => (
          <div
            key={svc.title}
            className="svc-stack-card h-[100dvh] w-full sticky top-0 flex flex-col justify-center overflow-hidden"
            style={{ zIndex: i + 10, backgroundColor: svc.color }}
          >
            {/* Dark overlay that deepens when the next card scrolls over */}
            <div className="svc-card-overlay absolute inset-0 bg-black opacity-0 z-20 pointer-events-none" />
            
            <div className="absolute inset-0 z-0">
               <img 
                  src={svc.img} 
                  alt={svc.title} className="svc-card-img w-full h-full object-cover opacity-30 mix-blend-screen"
                  style={{ transformOrigin: 'center center' }} 
                />
               <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-transparent" />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-20 grid md:grid-cols-2 gap-10">
              <div className="flex flex-col justify-center">
                <div className="w-12 h-1 bg-orange-500 mb-8" />
                <p className="text-orange-500/60 text-[11px] font-['JetBrains_Mono'] tracking-[0.4em] uppercase mb-4">
                  {svc.label}
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <svc.Icon className="text-orange-500 shrink-0" size={32} />
                  <h3 className="text-white font-extrabold text-3xl md:text-6xl tracking-tight">{svc.title}</h3>
                </div>
                <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-md mt-6">
                  {svc.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
