import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-display",
    display: "swap",
    weight: ["400", "500", "600", "700", "800"],
    style: ["normal", "italic"],
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-body",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "The Blue Ribbon — Bakery & Cafe | Shillong",
    description:
        "One of Shillong's favorite cafés. Artisanal bakes, great coffee, all-day breakfast, and warm vibes at Polo Hills, Shillong. Open daily 10 AM – 8 PM.",
    keywords: [
        "Blue Ribbon Shillong",
        "café Shillong",
        "bakery Shillong",
        "coffee Shillong",
        "Polo Hills café",
        "Shillong restaurant",
        "best café Shillong",
        "cheesecake Shillong",
    ],
    openGraph: {
        title: "The Blue Ribbon — Bakery & Cafe | Shillong",
        description:
            "Artisanal bakes, great coffee & warm vibes. Polo Hills, Shillong.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
            <body>{children}</body>
        </html>
    );
}
