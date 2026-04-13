import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
	const navRef = useRef(null);

	useEffect(() => {
		let ctx = gsap.context(() => {
			ScrollTrigger.create({
				start: 'top -50',
				end: 99999,
				toggleClass: { className: 'glass-nav', targets: navRef.current },
				onEnter: () => gsap.to(navRef.current, { backgroundColor: 'rgba(253, 251, 247, 0.9)', backdropFilter: 'blur(24px)', border: '1px solid rgba(139, 30, 15, 0.1)' }),
				onLeaveBack: () => gsap.to(navRef.current, { backgroundColor: 'transparent', backdropFilter: 'blur(0px)', border: '1px solid transparent' }),
			});
		}, navRef);
		return () => ctx.revert();
	}, []);

	return (
		<div className="fixed top-6 left-0 right-0 z-50 flex justify-center w-full px-4 text-white">
			<nav ref={navRef} className="flex items-center justify-between w-full max-w-5xl px-8 py-4 transition-all duration-300 rounded-full border border-transparent">
				<div className="flex items-center space-x-3 hover-lift cursor-pointer group">
					<div className="text-3xl font-urdu text-accent opacity-90 pb-1 translate-y-1 group-hover:scale-110 transition-transform">
						طبق
					</div>
				</div>
				<div className="hidden md:flex space-x-8 text-sm font-bold font-sans">
					<a href="#features" className="text-white group-[.glass-nav]:text-textDark hover-lift hover:text-accent group-[.glass-nav]:hover:text-primary spring-transition">Experience</a>
					<a href="#philosophy" className="text-white group-[.glass-nav]:text-textDark hover-lift hover:text-accent group-[.glass-nav]:hover:text-primary spring-transition">Philosophy</a>
					<a href="#curations" className="text-white group-[.glass-nav]:text-textDark hover-lift hover:text-accent group-[.glass-nav]:hover:text-primary spring-transition">Curations</a>
				</div>
				<button className="magnetic-btn group bg-accent text-primary px-7 py-3 text-sm font-bold rounded-full overflow-hidden shadow-lg shadow-accent/20">
					<span className="absolute inset-0 w-full h-full bg-primary transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></span>
					<span className="relative z-10 text-textDark group-hover:text-white transition-colors duration-300">Reserve</span>
				</button>
			</nav>
		</div>
	);
}
