import { PageBanner } from "@/components/ui/PageBanner";
import { CTASection } from "@/components/ui/CTASection";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { images } from "@/components/home/data";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <PageBanner
        title="Resort Gallery"
        description="Explore every corner of Charlson Resort—from mist-covered mornings and private suites to dining terraces and Munnar's tea trails."
        image="/hero-banner/b1.jpg"
      />
      <GalleryGrid />
      <CTASection />
    </main>
  );
}
