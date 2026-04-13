import React from 'react';

export default function Footer() {
	return (
		<footer className="bg-primary text-white pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem] mt-12 relative overflow-hidden shadow-[0_-20px_50px_rgba(139,30,15,0.2)]">
			{/* Subtle Noise Overlay */}
			<div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }}></div>

			{/* Darker blend layer for the red background */}
			<div className="absolute inset-0 bg-black/20 z-0"></div>

			<div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-b border-white/10 pb-12 mb-12">
				<div className="max-w-md">
					<div className="flex items-center space-x-3 mb-4">
						<h2 className="font-drama italic text-4xl md:text-5xl text-accent font-semibold tracking-tighter">TABAQ.</h2>
						<span className="font-urdu text-4xl text-accent opacity-90 translate-y-2">طبق</span>
					</div>
					<p className="font-sans text-white/70 text-sm leading-relaxed max-w-xs font-medium mb-4">
						A culinary atelier where authentic Pakistani heritage meets modern perfection. Reserved for those who appreciate the poetry of spices.
					</p>
					<div className="flex flex-col gap-1 text-white/80 text-sm font-sans font-medium">
						<span>📍 1625 Oak Tree Rd, Edison, NJ 08820</span>
						<span>📞 (732) 243-9829</span>
					</div>
				</div>

				<div className="flex gap-16 md:gap-32">
					<div className="flex flex-col gap-4">
						<h4 className="font-mono text-[10px] md:text-xs text-white/40 tracking-widest uppercase mb-2">Explore</h4>
						<a href="#features" className="text-sm font-sans text-white/80 hover:text-accent transition-colors hover:translate-x-1 inline-block transform duration-300">The Experience</a>
						<a href="#philosophy" className="text-sm font-sans text-white/80 hover:text-accent transition-colors hover:translate-x-1 inline-block transform duration-300">Our Philosophy</a>
						<a href="#protocol" className="text-sm font-sans text-white/80 hover:text-accent transition-colors hover:translate-x-1 inline-block transform duration-300">Curations</a>
					</div>
					<div className="flex flex-col gap-4">
						<h4 className="font-mono text-[10px] md:text-xs text-white/40 tracking-widest uppercase mb-2">Legal</h4>
						<a href="#" className="text-sm font-sans text-white/80 hover:text-accent transition-colors">Privacy Policy</a>
						<a href="#" className="text-sm font-sans text-white/80 hover:text-accent transition-colors">Terms of Service</a>
					</div>
				</div>
			</div>

			<div className="relative z-10 max-w-6xl mx-auto flex flex-col-reverse md:flex-row justify-between items-center gap-6">
				<p className="font-sans text-xs text-white/40 tracking-wide">© {new Date().getFullYear()} TABAQ. ALL RIGHTS RESERVED.</p>

				<div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-inner">
					<div className="relative flex h-2 w-2">
						<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
						<span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
					</div>
					<span className="font-mono text-[9px] md:text-[10px] text-white/70 tracking-widest uppercase">Kitchen Operational</span>
				</div>
			</div>
		</footer>
	);
}
