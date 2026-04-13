import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Menu() {
	const sectionRef = useRef(null);

	const menuCategories = [
		{
			category: "Breakfast & Tandoori",
			desc: "Morning traditions and charcoal-grilled classics.",
			image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=1200&auto=format&fit=crop", // Halwa Puri / Bread aesthetic
			items: [
				{ name: "Lahori Halwa Puri", price: "$12.99" },
				{ name: "Plain Paratha", price: "$3.99" },
				{ name: "Aloo Paratha", price: "$4.99" },
				{ name: "Goat Paya", price: "$14.99" },
				{ name: "Chicken Tikka (bone/boneless)", price: "$13.99" },
				{ name: "Chicken Chapli Kabab", price: "$13.99" },
				{ name: "Chicken Sajji (Full)", price: "$19.99" },
				{ name: "Chicken Lahori Charga (Fry)", price: "$19.99" },
				{ name: "Beef Chapli Kabab", price: "$15.99" },
				{ name: "Beef Behari", price: "$15.99" },
				{ name: "Mix Grill", price: "$24.99" },
				{ name: "Lamb Chops", price: "$19.99" }
			]
		},
		{
			category: "Meat Korma & Curries",
			desc: "Slow-cooked meats in rich, aromatic broths and wok-fried specialties.",
			image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1200&auto=format&fit=crop", // Rich curry aesthetic
			items: [
				{ name: "Chicken Karahi Special", price: "$13.99" },
				{ name: "Chicken Tikka Masala", price: "$13.99" },
				{ name: "Chicken Butter", price: "$13.99" },
				{ name: "Goat Karahi Special", price: "$17.99" },
				{ name: "Goat Korma", price: "$17.99" },
				{ name: "Palak Gosht (Goat)", price: "$17.99" },
				{ name: "Chicken Haleem", price: "$13.99" },
				{ name: "Beef Haleem", price: "$14.99" },
				{ name: "Beef Nehari", price: "$14.99" }
			]
		},
		{
			category: "Appetizers, Snacks & Seafood",
			desc: "Vibrant street food flavors and ocean-fresh delicacies.",
			image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop", // Samosa/Snack aesthetic
			items: [
				{ name: "Lahori Butt Samosa (Aloo)", price: "$3.99" },
				{ name: "Samosa Chaat", price: "$7.99" },
				{ name: "Papri Chaat", price: "$7.99" },
				{ name: "Golgappy", price: "$7.99" },
				{ name: "Fish Lahori-Fried", price: "$13.99" },
				{ name: "Fish Pokara", price: "$13.99" },
				{ name: "Shrimp Tandoori", price: "$15.99" }
			]
		},
		{
			category: "Vegetarian, Rice & Breads",
			desc: "Hearty vegetables, fragrant basmati, and oven-fresh breads.",
			image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1200&auto=format&fit=crop", // Biryani/Rice aesthetic
			items: [
				{ name: "Palak Paneer", price: "$8.99" },
				{ name: "Lahori Daal Mash", price: "$8.99" },
				{ name: "Lahori Chana", price: "$8.99" },
				{ name: "Chicken Biryani", price: "$11.99" },
				{ name: "Goat Biryani", price: "$14.99" },
				{ name: "Plain Naan with butter", price: "$1.99" },
				{ name: "Garlic Naan / Onion Naan", price: "$3.99" },
				{ name: "Rogni Naan", price: "$3.99" }
			]
		},
		{
			category: "Tabaq Specials",
			desc: "Exclusive signature dishes crafted with ancestral recipes.",
			image: "https://images.unsplash.com/photo-1544025162-811ccecfb721?q=80&w=1200&auto=format&fit=crop", // Special roasted chicken/meat
			items: [
				{ name: "Kunna (Matka Gosht)", price: "$16.99" },
				{ name: "Goat Chops", price: "$24.99" },
				{ name: "Sadiq Rahu Fish with Bone (Full)", price: "$29.99" },
				{ name: "Lahori Tikka (Half Chicken)", price: "$15.99" }
			]
		},
		{
			category: "Indo-Chinese",
			desc: "The beloved fusion of fiery spices and wok perfection.",
			image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200&auto=format&fit=crop", // Noodles/Wok aesthetic
			items: [
				{ name: "Gobi (Cauliflower) Manchurian", price: "$9.99" },
				{ name: "Chilli Chicken (Dry or Gravy)", price: "$11.99" },
				{ name: "Chicken Hot Garlic (Dry or Gravy)", price: "$11.99" },
				{ name: "Chicken Fried Rice", price: "$11.99" },
				{ name: "Haka Veg Noodles", price: "$8.99" },
				{ name: "Shrimp Noodles", price: "$13.99" }
			]
		}
	];

	useEffect(() => {
		let ctx = gsap.context(() => {
			gsap.utils.toArray('.menu-category').forEach((categoryBlock, i) => {
				gsap.from(categoryBlock, {
					scrollTrigger: {
						trigger: categoryBlock,
						start: 'top 75%'
					},
					y: 50,
					opacity: 0,
					duration: 0.8,
					ease: 'power3.out'
				});
			});
		}, sectionRef);
		return () => ctx.revert();
	}, []);

	return (
		<section id="menu" ref={sectionRef} className="py-24 px-6 md:px-16 bg-background">
			<div className="max-w-5xl mx-auto">

				<div className="mb-20 text-center">
					<h3 className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4 font-bold">Culinary Canvas</h3>
					<h2 className="font-drama text-5xl md:text-7xl italic text-textDark tracking-tight">
						The Full <span className="text-primary underline decoration-2 underline-offset-8">Menu.</span>
					</h2>
				</div>

				<div className="flex flex-col gap-24">
					{menuCategories.map((category, idx) => (
						<div key={idx} className="menu-category flex flex-col md:flex-row gap-8 lg:gap-16 items-start">
							{/* Cinematic Food Image */}
							<div className="w-full md:w-5/12 h-64 md:h-[450px] rounded-[2rem] overflow-hidden relative shadow-xl group sticky top-24">
								<img
									src={category.image}
									alt={category.category}
									className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 mix-blend-multiply"></div>
								<div className="absolute bottom-6 left-6 right-6">
									<h3 className="font-sans font-bold text-2xl lg:text-3xl text-white mb-2 leading-tight drop-shadow-lg">{category.category}</h3>
									<p className="font-sans text-sm text-white/80 font-medium">{category.desc}</p>
								</div>
							</div>

							{/* Items */}
							<div className="w-full md:w-7/12 flex flex-col gap-6 md:pt-4">
								{category.items.map((item, i) => (
									<div key={i} className="group relative">
										<div className="flex justify-between items-end mb-1">
											<h4 className="font-sans font-bold text-lg md:text-xl text-textDark group-hover:text-accent transition-colors">{item.name}</h4>
											<div className="flex-grow border-b-2 border-primary/20 mx-4 mb-2 border-dotted"></div>
											<span className="font-mono font-bold text-primary text-base md:text-lg">{item.price}</span>
										</div>
									</div>
								))}
							</div>
						</div>
					))}
				</div>

			</div>
		</section>
	);
}
