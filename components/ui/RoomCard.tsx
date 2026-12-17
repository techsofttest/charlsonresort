"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Users } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { images } from "@/components/home/data";

export type RoomItem = {
  slug: string;
  name: string;
  category: string;
  price: string;
  guests: string;
  beds: string;
  availability: string;
  image: string;
  description: string;
  amenities: string[];
};

function RoomImageCarousel({
  primaryImage,
  alt,
}: {
  primaryImage: string;
  alt: string;
}) {
  const slides = Array.from(
    new Set([primaryImage, images.room1, images.room2, images.room3])
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={slides[index]}
        src={slides[index]}
        alt={alt}
        initial={{ x: "100%" }}
        animate={{ x: "0%" }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </AnimatePresence>
  );
}

export function RoomCard({
  room,
  index = 0,
}: {
  room: RoomItem;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group"
    >
      <Link href={`/hotel/${room.slug}`} className="block">
        <div className="image-reveal relative h-[220px] overflow-hidden rounded-xl sm:h-[240px]">
          <RoomImageCarousel primaryImage={room.image} alt={room.name} />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-5 pt-20 text-white">
            <h3
              style={{ fontFamily: '"Forum", Georgia, serif' }}
              className="font-display text-2xl"
            >
              {room.name}
            </h3>
          </div>
        </div>

        <div className="pt-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-charcoal/80">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Users size={13} className="text-charcoal" />
                {room.guests}
              </span>
              <span className="flex items-center gap-1">
                <BedDouble size={13} className="text-charcoal" />
                {room.beds}
              </span>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              Available
            </span>
          </div>
          <p className="text-sm leading-6 text-muted">{room.description}</p>
        </div>
      </Link>

      <div className="pb-5">
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <div>
            <span className="text-xs text-muted">Starting from</span>
            <p
              style={{ fontFamily: '"Forum", Georgia, serif' }}
              className="font-display text-2xl font-semibold"
            >
              {room.price}
              <span className="font-sans text-xs font-normal text-muted">
                {" "}
                / night
              </span>
            </p>
          </div>
          <Button
            href={`/checkout?room=${encodeURIComponent(room.name)}`}
            variant="primary"
            tone="dark"
            size="sm"
          >
            Book now
            <ArrowUpRight size={14} />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
