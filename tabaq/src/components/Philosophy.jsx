import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
	const sectionRef = useRef(null);

	useEffect(() => {
		let ctx = gsap.context(() => {
			// Parallax background
			gsap.to('.parallax-bg', {
				yPercent: 30,
				ease: 'none',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			});

			// Text reveal
			gsap.from('.phil-text', {
				y: 60,
				opacity: 0,
				duration: 1.2,
				stagger: 0.2,
				ease: 'power3.out',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 65%'
				}
			});
		}, sectionRef);
		return () => ctx.revert();
	}, []);

	return (
		<section id="philosophy" ref={sectionRef} className="relative w-full py-56 overflow-hidden bg-primary flex items-center justify-center rounded-[3rem] mx-4 md:mx-10 w-[calc(100%-2rem)] md:w-[calc(100%-5rem)] shadow-2xl">
			<div className="parallax-bg absolute inset-0 -top-[30%] h-[160%] z-0 rounded-[3rem]">
				{/* Vibrant spices and textures instead of dark marble */}
				<img
					src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2600&auto=format&fit=crop"
					alt="Warm red and gold spices texture"
					className="w-full h-full object-cover opacity-30 mix-blend-color-burn"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
			</div>

			<div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center text-white">
				<div className="phil-text mb-12">
					<p className="font-sans text-xl md:text-2xl text-accent/80 tracking-tight font-medium uppercase font-bold tracking-widest">
						The Philosophy of Flavor
					</p>
				</div>
				<div className="phil-text">
					<p className="font-sans text-2xl md:text-4xl text-white mb-6 font-bold tracking-tight">Food isn't just sustenance.</p>
					<h2 className="font-drama italic text-[4xl] md:text-[6rem] leading-[1.1] text-accent font-semibold inline-block tracking-tighter drop-shadow-xl">
						It is a love letter to<br />Our Ancestors.
					</h2>
				</div>

				<div className="phil-text mt-16 font-urdu text-[5rem] text-white/10 opacity-50 block w-full text-center">
					محبت
				</div>
			</div>
		</section>
	);
}
