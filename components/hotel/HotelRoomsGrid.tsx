"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RoomCard } from "@/components/ui/RoomCard";
import { rooms } from "@/components/home/data";

export function HotelRoomsSkeleton() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="animate-pulse">
              <div className="h-[220px] rounded-xl bg-charcoal/10 sm:h-[240px]" />
              <div className="pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="h-3.5 w-28 rounded bg-charcoal/10" />
                  <div className="h-5 w-16 rounded-full bg-charcoal/10" />
                </div>
                <div className="h-3.5 w-full rounded bg-charcoal/10" />
                <div className="mt-2 h-3.5 w-4/5 rounded bg-charcoal/10" />
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <div className="h-7 w-24 rounded bg-charcoal/10" />
                  <div className="h-9 w-24 rounded-lg bg-charcoal/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HotelRoomsGrid() {
  const searchParams = useSearchParams();
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guestsParam = Number(searchParams.get("guests") || 0);
  const hasFilter = Boolean(checkIn && checkOut);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [checkIn, checkOut, guestsParam]);

  if (isLoading) {
    return <HotelRoomsSkeleton />;
  }

  const displayedRooms = hasFilter
    ? rooms.filter((room) => {
      const capacity = Number(room.guests.replace(/[^0-9]/g, "")) || 2;
      return guestsParam > 0 ? capacity >= guestsParam : true;
    })
    : rooms;

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1450px] pt-8 px-6 sm:px-10 lg:px-16">
        {hasFilter && (
          <div className="mb-10 flex flex-wrap items-center gap-3 text-sm text-charcoal">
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

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {displayedRooms.map((room, index) => (
            <RoomCard key={room.name} room={room} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
