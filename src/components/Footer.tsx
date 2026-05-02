export function Footer() {
    return (
        <footer className="bg-smoke text-cream/60">
            <div className="max-w-6xl mx-auto px-5 py-10 md:py-14">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {/* Brand */}
                    <div>
                        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-cream mb-3">
                            The Blue Ribbon
                        </h3>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Bakery & Cafe · Shillong&apos;s favorite spot for artisanal bakes, great coffee, and warm vibes since day one.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-cream text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h4>
                        <nav className="flex flex-col gap-2.5">
                            <a href="#menu" className="text-sm hover:text-gold transition-colors">Menu</a>
                            <a href="#gallery" className="text-sm hover:text-gold transition-colors">Gallery</a>
                            <a href="#reviews" className="text-sm hover:text-gold transition-colors">Reviews</a>
                            <a href="#location" className="text-sm hover:text-gold transition-colors">Location</a>
                        </nav>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-cream text-sm font-semibold uppercase tracking-wider mb-4">Contact</h4>
                        <div className="flex flex-col gap-2.5 text-sm">
                            <p>Polo Hills, opposite Stadium parking lot,<br />Golf Links, Shillong 793001</p>
                            <a href="tel:06909675920" className="hover:text-gold transition-colors">069096 75920</a>
                            <p>Open Daily · 10 AM – 8 PM</p>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/30">
                    <p>© {new Date().getFullYear()} The Blue Ribbon. All rights reserved.</p>
                    <p>Dine-in · Takeaway · Delivery</p>
                </div>
            </div>
        </footer>
    );
}
