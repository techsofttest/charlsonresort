import { PageBanner } from "@/components/ui/PageBanner";
import { CTASection } from "@/components/ui/CTASection";
import { FacilitiesGrid } from "@/components/facilities/FacilitiesGrid";
import { Experience } from "@/components/home/Experience";
import { images } from "@/components/home/data";

export default function FacilitiesPage() {
  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <PageBanner
        eyebrow="Resort Amenities"
        title="Facilities & Experiences"
        description="Everything you need for a restorative mountain stay—thoughtful dining, open-air decks, guided nature walks, and attentive care."
        image="/hero-banner/b2.jpg"
      />
      <FacilitiesGrid />
      <Experience />
      <CTASection />
    </main>
  );
}
