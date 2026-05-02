export function QuickInfo() {
    return (
        <section className="bg-coffee text-cream">
            <div className="max-w-6xl mx-auto px-5 py-5 md:py-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-cream/15 text-center">
                    {/* Location */}
                    <div className="flex items-center justify-center gap-3 py-2 sm:py-0">
                        <svg className="w-5 h-5 text-gold shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        <div className="text-left">
                            <p className="text-xs text-cream/50 uppercase tracking-wider">Location</p>
                            <p className="text-sm font-medium">Polo Hills, Shillong</p>
                        </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-center justify-center gap-3 py-2 sm:py-0">
                        <svg className="w-5 h-5 text-gold shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="text-left">
                            <p className="text-xs text-cream/50 uppercase tracking-wider">Open Today</p>
                            <p className="text-sm font-medium">10:00 AM – 8:00 PM</p>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center justify-center gap-3 py-2 sm:py-0">
                        <svg className="w-5 h-5 text-gold shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="text-left">
                            <p className="text-xs text-cream/50 uppercase tracking-wider">Call Us</p>
                            <a href="tel:06909675920" className="text-sm font-medium hover:text-gold transition-colors">069096 75920</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
