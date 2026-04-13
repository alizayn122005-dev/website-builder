import { MapPin, Phone, Clock, Facebook } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0A0A0A] border-t border-white/5 rounded-t-[3rem] pt-16 pb-8 px-6 md:px-20">
      {/* Main grid */}
      <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-16">
        {/* Brand */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-5">
            <Logo size={70} />
            <div>
              <p className="font-extrabold text-white text-xl tracking-widest uppercase">
                Cock <span className="text-orange-500">'N'</span> Bull
              </p>
              <p className="text-orange-500/60 text-[10px] font-['JetBrains_Mono'] tracking-widest uppercase mt-0.5">
                The Bull One in Town
              </p>
            </div>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Pizza · Shawarma · Burgers · Chinese · Steaks. Lahore's favourite for dine in,
            takeaway, and free home delivery.
          </p>
          <div className="flex items-center gap-2.5 mt-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-xs font-['JetBrains_Mono'] tracking-[0.15em] uppercase">
              Kitchen Operational
            </span>
          </div>
        </div>

        {/* Nav */}
        <div className="md:col-span-2">
          <p className="text-white font-extrabold text-xs tracking-[0.22em] uppercase mb-6">Explore</p>
          <ul className="space-y-4 text-gray-500 text-sm">
            {[
              { label: 'Our Menu',       href: '#menu'     },
              { label: 'About Us',       href: '#about'    },
              { label: 'Services',       href: '#services' },
              { label: 'Contact Us',     href: '#contact'  },
            ].map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="hover:text-orange-400 transition-colors duration-200">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Massive Contact Block */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <p className="text-white font-extrabold text-xs tracking-[0.22em] uppercase mb-6">Hit Us Up</p>
          
          <a href="tel:+92425290491" className="inline-block group mb-8 w-fit">
            <p className="text-gray-500 text-sm font-semibold mb-1 group-hover:text-orange-500 transition-colors">Call in your order</p>
            <p className="text-3xl md:text-5xl font-extrabold text-white tracking-tight group-hover:text-orange-400 transition-colors">
              042-5290491
            </p>
          </a>

          <div className="group w-fit mb-6">
            <p className="text-gray-500 text-sm font-semibold mb-1">Visit us at</p>
            <p className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-start gap-2">
              <MapPin className="text-orange-500 shrink-0 mt-1" size={24} />
              <span>Main Boulevard, Block L,<br />Johar Town, Lahore</span>
            </p>
          </div>

          <div className="flex items-center gap-4 text-gray-500 text-sm">
            <Clock className="text-orange-500" size={16} />
            <span>Daily · 12:00 PM – 1:30 AM</span>
          </div>

          <a 
            href="https://www.facebook.com/CockNBullOfficial" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 mt-4 text-gray-500 hover:text-orange-400 transition-colors text-sm w-fit"
          >
            <Facebook size={16} />
            <span>CockNBullOfficial</span>
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-600 text-xs">
        <p>© 2025 Cock 'N' Bull. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}
