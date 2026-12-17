import { Suspense } from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { CTASection } from "@/components/ui/CTASection";
import {
  HotelRoomsGrid,
  HotelRoomsSkeleton,
} from "@/components/hotel/HotelRoomsGrid";
import { StayInclusions } from "@/components/hotel/StayInclusions";
import { images } from "@/components/home/data";

export default function HotelPage() {
  return (
    <main className="min-h-screen bg-white text-charcoal">
      <PageBanner
        eyebrow="Accommodation"
        title="Rooms & Villas"
        description="Thoughtfully crafted spaces with warm interiors, private balconies, and uninterrupted views of Munnar's misty hills."
        image="/hero-banner/b2.jpg"
      />
      <Suspense fallback={<HotelRoomsSkeleton />}>
        <HotelRoomsGrid />
      </Suspense>
      <StayInclusions />
      <CTASection
        title="Need help choosing the right room?"
        description="Reach out to our reservations desk for family villa packages, honeymoon setups, and seasonal offers."
        primaryLabel="Contact reservations"
        primaryHref="/contact"
        secondaryLabel="View gallery"
        secondaryHref="/gallery"
      />
    </main>
  );
}
