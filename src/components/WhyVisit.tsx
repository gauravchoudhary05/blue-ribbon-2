export function WhyVisit() {
    const reasons = [
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M20.42 4.58a5 5 0 0 0-7.07 0l-.35.36-.36-.36a5 5 0 0 0-7.07 7.07l.35.36L12 18.07l6.07-6.06.35-.36a5 5 0 0 0 0-7.07z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "Cozy Ambience",
            description: "Warm interiors, soft lighting, and soothing music create the perfect escape.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M17 8h1a4 4 0 1 1 0 8h-1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="6" x2="6" y1="2" y2="4" /><line x1="10" x2="10" y1="2" y2="4" /><line x1="14" x2="14" y1="2" y2="4" />
                </svg>
            ),
            title: "Great Coffee & Bakes",
            description: "Freshly ground 7000Steps beans and legendary blueberry cheesecake.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "All-Day Menu",
            description: "Breakfast at 3 PM? No problem. English breakfast, pasta, pizza — anytime.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
            title: "Tourist-Friendly",
            description: "Steps from Polo Hills & JN Stadium. Easy to find, loved by travellers.",
        },
    ];

    return (
        <section className="section-padding bg-cream">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bark tracking-[0.25em] uppercase text-xs font-semibold">
                        Why Visit
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-coffee mt-3">
                        More Than a{" "}
                        <span className="italic font-normal text-bark">Café.</span>
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {reasons.map((r) => (
                        <div
                            key={r.title}
                            className="bg-warm-white rounded-2xl border border-latte/40 p-6 md:p-7 hover:shadow-lg hover:border-gold/30 transition-all duration-400 group"
                        >
                            <div className="text-bark group-hover:text-gold transition-colors duration-300 mb-4">
                                {r.icon}
                            </div>
                            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-coffee mb-2">
                                {r.title}
                            </h3>
                            <p className="text-coffee-light/70 text-sm leading-relaxed">
                                {r.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
