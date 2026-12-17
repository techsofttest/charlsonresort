"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { RoomCard } from "@/components/ui/RoomCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { rooms } from "./data";

export function Rooms() {
  const searchParams = useSearchParams();
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guestsParam = Number(searchParams.get("guests") || 0);
  const hasFilter = Boolean(checkIn && checkOut);

  const displayedRooms = hasFilter
    ? rooms.filter((room) => {
        const capacity = Number(room.guests.replace(/[^0-9]/g, "")) || 2;
        return guestsParam > 0 ? capacity >= guestsParam : true;
      })
    : rooms;

  return (
    <section id="rooms" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-14 space-y-6"
        >
          <SectionHeading
            eyebrow="Stay a little longer"
            title="Rooms made for rest."
            description="Find the space that feels like yours. Thoughtful comforts, warm interiors and a connection to the landscape."
            split
          />
          {hasFilter && (
            <div className="flex flex-wrap items-center gap-3 text-sm text-charcoal">
              <span>
                Showing available rooms for <strong>{checkIn}</strong> to{" "}
                <strong>{checkOut}</strong>
                {guestsParam > 0 ? ` (${guestsParam} guests)` : ""}
              </span>
              <Link
                href="/hotel"
                className="font-semibold text-sky-600 underline underline-offset-2"
              >
                Clear filter
              </Link>
            </div>
          )}
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {displayedRooms.slice(0, 4).map((room, index) => (
            <RoomCard key={room.name} room={room} index={index} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/hotel" variant="secondary" tone="dark" size="md">
            View all rooms
            <ArrowUpRight size={17} />
          </Button>
        </div>
      </div>
    </section>
  );
}
