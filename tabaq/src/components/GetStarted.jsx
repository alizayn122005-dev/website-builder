import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tiers = [
	{
		name: "Intimate Dining",
		desc: "For couples and small groups seeking a quiet, immersive culinary experience.",
		price: "A la Carte",
		features: ["Reserved secluded seating", "Personalized recommendations", "Access to signature menu", "Sommelier selection"],
		featured: false
	},
	{
		name: "Family Feast",
		desc: "A curated multi-course journey designed for sharing and celebration.",
		price: "Tasting Menu",
		features: ["Central table reservation", "Chef's curated courses", "Complimentary appetizers", "Priority booking"],
		featured: true
	},
	{
		name: "Private Event",
		desc: "Exclusive access to our private atelier for bespoke gatherings.",
		price: "Bespoke",
		features: ["Dedicated staff", "Customized menu planning", "Private dining hall", "Event coordination"],
		featured: false
	}
];

export default function GetStarted() {
	const sectionRef = useRef(null);

	useEffect(() => {
		let ctx = gsap.context(() => {
			gsap.from('.tier-card', {
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 75%'
				},
				y: 60,
				opacity: 0,
				duration: 0.8,
				stagger: 0.15,
				ease: 'power3.out'
			});
		}, sectionRef);
		return () => ctx.revert();
	}, []);

	return (
		<section id="reserve" ref={sectionRef} className="py-32 px-6 md:px-16 bg-background">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="font-drama italic text-5xl md:text-6xl text-primary font-semibold tracking-tighter mb-4">Select Your Experience</h2>
					<p className="font-sans text-primary/60 max-w-lg mx-auto mb-8">Reserve your table and embark on a culinary journey through the authentic flavors of Pakistan.</p>

					<a href="tel:732-243-9829" className="inline-flex items-center gap-3 bg-primary text-[#FCE4B6] px-8 py-4 rounded-full font-sans font-bold uppercase tracking-widest text-sm hover:bg-accent hover:text-white transition-colors shadow-xl group">
						<svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
						</svg>
						Call (732) 243-9829
					</a>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
					{tiers.map((tier, i) => (
						<div
							key={i}
							className={`tier-card relative rounded-[2.5rem] p-8 md:p-10 transition-all duration-500 hover:-translate-y-2
                ${tier.featured
									? 'bg-primary text-white shadow-2xl scale-100 lg:scale-105 border border-accent/20 z-10'
									: 'bg-white shadow-xl text-textDark border border-primary/10'}`}
						>
							{tier.featured && (
								<div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-primary text-[10px] sm:text-xs font-mono font-bold tracking-widest px-4 py-1.5 rounded-full uppercase shadow-[0_4px_10px_rgba(242,169,0,0.3)]">
									Most Popular
								</div>
							)}

							<h3 className="font-sans font-extrabold text-2xl mb-2">{tier.name}</h3>
							<p className={`text-sm mb-8 line-clamp-2 h-10 ${tier.featured ? 'text-white/80' : 'text-textDark/60'}`}>{tier.desc}</p>

							<div className={`font-mono text-xl font-bold tracking-widest uppercase mb-8 pb-8 border-b ${tier.featured ? 'border-white/20 text-accent' : 'border-primary/20 text-primary'}`}>
								{tier.price}
							</div>

							<ul className="space-y-4 mb-10">
								{tier.features.map((f, idx) => (
									<li key={idx} className="flex items-center text-sm font-sans font-medium">
										<svg className={`shrink-0 w-4 h-4 mr-3 ${tier.featured ? 'text-accent' : 'text-primary/60'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
										</svg>
										<span className={tier.featured ? 'text-white' : 'text-textDark/80'}>{f}</span>
									</li>
								))}
							</ul>

							<button
								className={`w-full py-4 rounded-full font-bold text-sm transition-all duration-300 transform hover:scale-[1.03]
                  ${tier.featured
										? 'bg-accent text-primary shadow-[0_4px_14px_rgba(242,169,0,0.3)] hover:bg-white hover:text-primary'
										: 'bg-background text-primary border border-primary/20 hover:bg-primary hover:text-white'}`}
							>
								Reserve Now
							</button>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
