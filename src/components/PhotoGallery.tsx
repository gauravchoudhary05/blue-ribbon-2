import Image from "next/image";

export function PhotoGallery() {
    const photos = [
        { src: "/gallery-food.png", alt: "Artisanal bakes and coffee at The Blue Ribbon", span: "col-span-2 row-span-2" },
        { src: "/gallery-latte.png", alt: "Latte art being poured", span: "col-span-1 row-span-1" },
        { src: "/gallery-ambience.png", alt: "Cozy café interior with warm lighting", span: "col-span-1 row-span-1" },
    ];

    return (
        <section id="gallery" className="section-padding bg-warm-white">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bark tracking-[0.25em] uppercase text-xs font-semibold">
                        Gallery
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-coffee mt-3">
                        A Glimpse{" "}
                        <span className="italic font-normal text-bark">Inside.</span>
                    </h2>
                </div>

                {/* Photo Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {photos.map((photo, i) => (
                        <div
                            key={i}
                            className={`${i === 0 ? "col-span-2 row-span-2" : "col-span-1"} relative rounded-2xl overflow-hidden group aspect-square`}
                        >
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                sizes={i === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
