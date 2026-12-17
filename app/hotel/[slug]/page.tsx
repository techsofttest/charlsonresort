import { notFound } from "next/navigation";
import { CTASection } from "@/components/ui/CTASection";
import { RoomDetailHeader } from "@/components/hotel/RoomDetailHeader";
import { RoomGalleryMosaic } from "@/components/hotel/RoomGalleryMosaic";
import { RoomDetailsBody } from "@/components/hotel/RoomDetailsBody";
import { images, rooms } from "@/components/home/data";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);

  if (!room) {
    notFound();
  }

  const galleryPhotos = Array.from(
    new Set([room.image, images.room1, images.room2, images.room3])
  );

  return (
    <main className="min-h-screen bg-white text-charcoal">
      <div className="mx-auto max-w-[1450px] px-6 pt-10 pb-20 sm:px-10 lg:px-16">
        <RoomDetailHeader
          name={room.name}
          category={room.category}
          guests={room.guests}
          beds={room.beds}
        />
        <RoomGalleryMosaic photos={galleryPhotos} name={room.name} />
        <RoomDetailsBody
          name={room.name}
          description={room.description}
          amenities={room.amenities}
          guests={room.guests}
          price={room.price}
        />
      </div>

      <CTASection />
    </main>
  );
}
