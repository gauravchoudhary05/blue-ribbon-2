import { StickyHeader } from "@/components/StickyHeader";
import { Hero } from "@/components/Hero";
import { QuickInfo } from "@/components/QuickInfo";
import { Menu } from "@/components/Menu";
import { WhyVisit } from "@/components/WhyVisit";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SocialProof } from "@/components/SocialProof";
import { LocationMap } from "@/components/LocationMap";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
    return (
        <>
            <StickyHeader />
            <main>
                <Hero />
                <QuickInfo />
                <Menu />
                <WhyVisit />
                <PhotoGallery />
                <SocialProof />
                <LocationMap />
                <ContactCTA />
            </main>
            <Footer />
        </>
    );
}