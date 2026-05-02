"use client";

import Image from "next/image";

export function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <Image
                src="/hero-bg.png"
                alt="The Blue Ribbon Café interior"
                fill
                className="object-cover"
                priority
                quality={85}
            />

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
                {/* Overline */}
                <p className="animate-fade-up text-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-6 flex items-center justify-center gap-3">
                    <span className="w-8 h-px bg-gold/50" />
                    Bakery & Cafe · Shillong
                    <span className="w-8 h-px bg-gold/50" />
                </p>

                {/* Main Title */}
                <h1 className="animate-fade-up animate-fade-up-delay-1 font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight">
                    The Blue
                    <br />
                    <span className="italic font-normal text-gold">Ribbon</span>
                </h1>

                {/* Tagline */}
                <p className="animate-fade-up animate-fade-up-delay-2 mt-6 md:mt-8 text-white/80 text-base md:text-lg lg:text-xl font-light max-w-md mx-auto leading-relaxed">
                    One of Shillong&apos;s favorite cafés for coffee, bakes &amp; vibes
                </p>

                {/* CTA Buttons */}
                <div className="animate-fade-up animate-fade-up-delay-3 mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="#menu"
                        className="pulse-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gold text-espresso text-base font-bold hover:bg-gold-dark transition-all duration-300 shadow-lg"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" /></svg>
                        View Menu
                    </a>
                    <a
                        href="https://maps.google.com/?q=The+Blue+Ribbon+Bakery+Polo+Hills+Shillong"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white/40 text-white text-base font-semibold hover:bg-white/15 transition-all duration-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" /></svg>
                        Get Directions
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-up animate-fade-up-delay-4">
                <div className="flex flex-col items-center gap-2 text-white/40">
                    <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
                    <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path d="M19 14l-7 7m0 0l-7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
