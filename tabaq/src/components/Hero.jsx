import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
	const container = useRef(null);

	useEffect(() => {
		let ctx = gsap.context(() => {
			gsap.from('.reveal-text', {
				y: 40,
				opacity: 0,
				duration: 1.2,
				stagger: 0.08,
				ease: 'power3.out',
				delay: 0.2
			});
			gsap.from('.hero-btn', {
				y: 40,
				opacity: 0,
				duration: 1.2,
				ease: 'power3.out',
				delay: 0.6
			});
		}, container);
		return () => ctx.revert();
	}, []);

	return (
		<section ref={container} className="relative w-full h-[100dvh] flex items-end pb-24 md:pb-32 px-6 md:px-16 overflow-hidden bg-primary">
			{/* Background Image: Sizzling Karahi / Food Photography */}
			<div className="absolute inset-0 z-0 bg-primary">
				<img
					src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2600&auto=format&fit=crop"
					alt="Vibrant traditional Pakistani cuisine spread"
					className="w-full h-full object-cover scale-105 opacity-80 mix-blend-luminosity"
				/>
				{/* Dynamic Warm Gradient overlay */}
				<div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent mix-blend-multiply"></div>
				<div className="absolute inset-0 bg-black/20"></div>
			</div>

			{/* Content */}
			<div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-12">
				<div className="w-full max-w-3xl">
					<h1 className="flex flex-col text-white">
						<span className="reveal-text font-sans font-extrabold text-xl md:text-3xl uppercase tracking-widest text-[#FCE4B6] mb-2">
							The Rich Lahori Taste
						</span>
						<span className="reveal-text font-drama italic text-7xl md:text-[9rem] leading-[0.9] text-white font-semibold tracking-tighter drop-shadow-2xl">
							<span className="text-accent underline decoration-4 underline-offset-8">Tabaq.</span>
						</span>
					</h1>

					<div className="hero-btn mt-12 md:mt-16 block">
						<button className="magnetic-btn group bg-[#FCE4B6] text-primary px-8 py-4 text-sm font-extrabold tracking-wider uppercase rounded-full overflow-hidden shadow-xl shadow-black/20">
							<span className="absolute inset-0 w-full h-full bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></span>
							<span className="relative z-10 group-hover:text-white transition-colors duration-300">View Menu</span>
						</button>
					</div>
				</div>

				{/* Decorative Urdu Element in the hero background */}
				<div className="hidden lg:block reveal-text absolute right-0 top-1/4 opacity-20 transform rotate-[-90deg] translate-x-1/4">
					<span className="font-urdu text-[15rem] leading-none text-accent">عشق</span>
				</div>
			</div>
		</section>
	);
}
