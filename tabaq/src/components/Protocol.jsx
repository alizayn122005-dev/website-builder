import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const storyItems = [
	{
		title: 'The Sourcing',
		desc: 'We hand-pick our spices directly from the bustling local markets of Lahore. This dedicated approach ensures that every dish we serve carries the authentic, deeply layered flavors of our cultural roots.',
		image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop'
	},
	{
		title: 'The Preparation',
		desc: 'Authenticity takes time. Our signature dishes, from haleem to paya, are slow-cooked for over 12 hours. This meticulous process extracts peerless depth from the meats and spices, retaining our rich culinary heritage.',
		image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1200&auto=format&fit=crop'
	},
	{
		title: 'The Presentation',
		desc: 'We believe that traditional, hearty food deserves to be celebrated. Our plating is unpretentious yet elegant, honoring maximum flavor. It is where fine dining meets the warmth of traditional Lahori hospitality.',
		image: 'https://images.unsplash.com/photo-1544025162-811ccecfb721?q=80&w=1200&auto=format&fit=crop'
	}
];

export default function Protocol() {
	const sectionRef = useRef(null);

	useEffect(() => {
		let ctx = gsap.context(() => {
			gsap.utils.toArray('.story-card').forEach((card, i) => {
				gsap.from(card, {
					scrollTrigger: {
						trigger: card,
						start: 'top 80%',
					},
					y: 50,
					opacity: 0,
					duration: 1,
					ease: 'power3.out'
				});
			});
		}, sectionRef);
		return () => ctx.revert();
	}, []);

	return (
		<section id="story" ref={sectionRef} className="py-24 px-6 md:px-16 bg-background">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-20">
					<h3 className="font-mono text-xs tracking-[0.3em] uppercase text-accent mb-4 font-bold">Our Tradition</h3>
					<h2 className="font-drama text-4xl md:text-6xl text-primary font-semibold tracking-tight">The Heritage of <br /><span className="italic text-accent underline decoration-2 underline-offset-8">Tabaq.</span></h2>
				</div>

				<div className="flex flex-col gap-24">
					{storyItems.map((item, i) => (
						<div key={i} className={`story-card flex flex-col md:flex-row items-center gap-12 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
							<div className="w-full md:w-1/2 overflow-hidden rounded-[2rem] shadow-xl relative group">
								<img
									src={item.image}
									alt={item.title}
									className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
								/>
								<div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
							</div>
							<div className="w-full md:w-1/2 flex flex-col justify-center">
								<h3 className="font-sans font-bold text-3xl md:text-4xl text-textDark mb-6">{item.title}</h3>
								<p className="font-sans text-textDark/80 text-lg leading-relaxed max-w-lg">{item.desc}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
