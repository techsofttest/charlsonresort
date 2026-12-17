import { PageBanner } from "@/components/ui/PageBanner";
import { CTASection } from "@/components/ui/CTASection";
import { Facilities } from "@/components/home/Facilities";
import { DiningStory } from "@/components/restaurant/DiningStory";
import { DiningHighlights } from "@/components/restaurant/DiningHighlights";
import { images } from "@/components/home/data";

export default function RestaurantPage() {
  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <PageBanner
        eyebrow="Culinary Experiences"
        title="Restaurant & Dining"
        description="Savour authentic Kerala flavours, freshly brewed estate teas, and warm mountain hospitality in a relaxed setting."
        image="/hero-banner/b3.jpg"
      />
      <DiningStory />
      <DiningHighlights />
      <Facilities />
      <CTASection
        title="Reserve a table with a view"
        description="Planning a private candlelit dinner or family celebration? Let our culinary team arrange it for you."
        primaryLabel="Inquire now"
        primaryHref="/contact"
        secondaryLabel="Explore rooms"
        secondaryHref="/hotel"
      />
    </main>
  );
}
