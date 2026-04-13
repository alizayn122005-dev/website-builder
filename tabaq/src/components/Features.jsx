import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FeatureCard = ({ title, desc, icon }) => (
	<div className="feature-card relative bg-[#2C1206] rounded-[2rem] p-10 flex flex-col justify-between shadow-xl border border-primary/20 overflow-hidden group">
		<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596633605700-1efc9b49e277?q=80&w=800&auto=format&fit=crop')] opacity-[0.05] mix-blend-luminosity bg-cover object-cover transition-opacity duration-500 group-hover:opacity-[0.08]"></div>

		<div className="mb-8 text-accent">
			{icon}
		</div>

		<div className="relative z-10">
			<h3 className="font-sans font-bold text-white text-2xl mb-4">{title}</h3>
			<p className="font-sans text-white/70 text-sm leading-relaxed">{desc}</p>
		</div>
		<div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/30 rounded-full blur-3xl translate-x-12 translate-y-12 z-0"></div>
	</div>
);

export default function Features() {
	const sectionRef = useRef(null);

	useEffect(() => {
		let ctx = gsap.context(() => {
			gsap.from('.feature-card', {
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 80%'
				},
				y: 50,
				opacity: 0,
				duration: 0.8,
				stagger: 0.15,
				ease: 'power3.out'
			});
		}, sectionRef);
		return () => ctx.revert();
	}, []);

	return (
		<section id="features" ref={sectionRef} className="py-24 px-6 md:px-16 bg-background">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-16">
					<h3 className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4 font-bold">The Experience</h3>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					<FeatureCard
						title="Spices of Lahore"
						desc="Bold, aromatic, and deeply layered flavor profiles that bring the essence of traditional Pakistani street food directly to your table."
						icon={
							<svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
							</svg>
						}
					/>
					<FeatureCard
						title="Fresh Ingredients"
						desc="We source nothing but premium local cuts and unadulterated spices, continually refreshing our ingredients to ensure the finest dining experience."
						icon={
							<svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
							</svg>
						}
					/>
					<FeatureCard
						title="Culinary Journeys"
						desc="Whether it's an intimate dinner or a grand celebration, our curated menus guide you through a genuine cultural voyage with every bite."
						icon={
							<svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
							</svg>
						}
					/>
				</div>
			</div>
		</section>
	);
}
