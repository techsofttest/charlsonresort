import { PageBanner } from "@/components/ui/PageBanner";
import { CTASection } from "@/components/ui/CTASection";
import { AttractionsGrid } from "@/components/attractions/AttractionsGrid";
import { TravelTips } from "@/components/attractions/TravelTips";
import { images } from "@/components/home/data";

export default function AttractionsPage() {
  return (
    <main className="min-h-screen bg-white text-charcoal">
      <PageBanner
        eyebrow="Explore Munnar"
        title="Nearby Attractions"
        description="Discover rolling tea plantations, misty viewpoints, waterfalls, and wildlife sanctuaries just a short drive from Charlson Resort."
        image="/hero-banner/b4.jpg"
      />
      <AttractionsGrid />
      <TravelTips />
      <CTASection
        title="Let us plan your Munnar itinerary"
        description="Ask our front desk for curated half-day and full-day sightseeing routes from the resort."
        primaryLabel="Talk to concierge"
        primaryHref="/contact"
        secondaryLabel="View rooms"
        secondaryHref="/hotel"
      />
    </main>
  );
}
