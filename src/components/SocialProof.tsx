export function SocialProof() {
    const reviews = [
        {
            name: "Varsha S.",
            stars: 5,
            text: "Warm and cozy, the staff is excellent and well mannered, and so is the food. This little cafe gets almost everything right when it comes to what you would imagine a cafe to be.",
            time: "3 years ago",
        },
        {
            name: "MotoHolic Sergey",
            stars: 4,
            text: "Very cool atmosphere with tasty food. The service was rather slow, but we were not in a hurry so we enjoyed our time. Would definitely recommend!",
            time: "3 years ago",
        },
        {
            name: "J Shah",
            stars: 5,
            text: "This is a fantastic little cafe. Their chicken sandwich is superb. I'm a tourist in India and it always feels good to visit a well run hygienic eatery with delicious food and friendly staff.",
            time: "3 years ago",
        },
    ];

    return (
        <section id="reviews" className="section-padding bg-cream">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bark tracking-[0.25em] uppercase text-xs font-semibold">
                        Reviews
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-coffee mt-3">
                        Loved by{" "}
                        <span className="italic font-normal text-bark">Visitors.</span>
                    </h2>
                    <div className="flex items-center justify-center gap-3 mt-5">
                        <div className="flex gap-0.5 text-gold text-xl">
                            {"★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                            <span className="opacity-50">★</span>
                        </div>
                        <span className="text-coffee font-bold text-lg">3.9</span>
                        <span className="text-bark/50 text-sm">· 200+ Google Reviews</span>
                    </div>
                </div>

                {/* Review Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {reviews.map((review) => (
                        <div
                            key={review.name}
                            className="bg-warm-white rounded-2xl border border-latte/40 p-6 md:p-7 flex flex-col hover:shadow-md transition-shadow duration-300"
                        >
                            {/* Stars */}
                            <div className="flex gap-0.5 text-gold text-base mb-4">
                                {Array.from({ length: review.stars }).map((_, i) => (
                                    <span key={i}>★</span>
                                ))}
                                {Array.from({ length: 5 - review.stars }).map((_, i) => (
                                    <span key={i} className="opacity-20">★</span>
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-coffee-light/80 text-sm leading-relaxed flex-1 mb-5">
                                &ldquo;{review.text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-4 border-t border-latte/30">
                                <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center text-bark font-bold text-sm">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-coffee text-sm font-semibold">{review.name}</p>
                                    <p className="text-bark/40 text-xs">{review.time}</p>
                                </div>
                                <svg className="w-4 h-4 ml-auto text-bark/30" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
