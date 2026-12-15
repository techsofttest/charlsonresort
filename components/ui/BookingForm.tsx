"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Minus,
  Plus,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export function BookingForm() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);
  const [occupancyOpen, setOccupancyOpen] = useState(false);
  const [today, setToday] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOccupancyOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearch() {
    if (!checkIn || !checkOut) {
      alert("Please select your check-in and check-out dates.");
      return;
    }

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: String(adults + children),
      adults: String(adults),
      children: String(children),
      rooms: String(roomsCount),
    });

    window.location.href = `/booking?${params.toString()}`;
  }

  return (
    <div className="relative z-20 mx-auto w-full max-w-4xl rounded-2xl bg-white p-0 shadow-none">
      <div className="grid lg:grid-cols-[1fr_1fr_1.5fr_auto] lg:items-stretch">
        <div className="space-y-1 p-3 sm:p-4 lg:border-r lg:border-charcoal/15">
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal">
            <CalendarDays size={14} className="text-charcoal" />
            Check in
          </label>
          <input
            type="date"
            value={checkIn}
            min={today || undefined}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full border-b border-charcoal/25 bg-transparent py-2 text-sm font-semibold text-black outline-none focus:border-gold"
          />
        </div>

        <div className="space-y-1 p-3 sm:p-4 lg:border-r lg:border-charcoal/15">
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal">
            <CalendarDays size={14} className="text-charcoal" />
            Check out
          </label>
          <input
            type="date"
            value={checkOut}
            min={checkIn || today || undefined}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full border-b border-charcoal/25 bg-transparent py-2 text-sm font-semibold text-black outline-none focus:border-gold"
          />
        </div>

        <div
          className="relative space-y-1 p-3 sm:p-4 lg:border-r lg:border-charcoal/15"
          ref={dropdownRef}
        >
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal">
            <Users size={14} className="text-charcoal" />
            Guests &amp; Rooms
          </label>
          <button
            type="button"
            onClick={() => setOccupancyOpen((prev) => !prev)}
            className="flex w-full items-center justify-between border-b border-charcoal/25 py-2 text-left text-sm font-semibold text-black outline-none focus:border-gold"
          >
            <span className="truncate">
              {adults} {adults === 1 ? "adult" : "adults"} · {children}{" "}
              {children === 1 ? "child" : "children"} · {roomsCount}{" "}
              {roomsCount === 1 ? "room" : "rooms"}
            </span>
            <ChevronDown
              size={16}
              className={`ml-2 shrink-0 text-charcoal transition-transform ${occupancyOpen ? "rotate-180" : ""
                }`}
            />
          </button>

          {occupancyOpen && (
            <div className="absolute left-0 top-full z-30 mt-2 w-full min-w-[270px] rounded-sm border border-charcoal/15 bg-white p-4 shadow-lg">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-black">
                    Adults
                  </span>
                  <div className="flex items-center border border-charcoal/25">
                    <button
                      type="button"
                      aria-label="Decrease adults"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="px-3 py-1.5 text-charcoal hover:bg-cream hover:text-gold"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold text-black">
                      {adults}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase adults"
                      onClick={() => setAdults(Math.min(12, adults + 1))}
                      className="px-3 py-1.5 text-charcoal hover:bg-cream hover:text-gold"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-black">
                    Children
                  </span>
                  <div className="flex items-center border border-charcoal/25">
                    <button
                      type="button"
                      aria-label="Decrease children"
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="px-3 py-1.5 text-charcoal hover:bg-cream hover:text-gold"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold text-black">
                      {children}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase children"
                      onClick={() => setChildren(Math.min(10, children + 1))}
                      className="px-3 py-1.5 text-charcoal hover:bg-cream hover:text-gold"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-black">
                    Rooms
                  </span>
                  <div className="flex items-center border border-charcoal/25">
                    <button
                      type="button"
                      aria-label="Decrease rooms"
                      onClick={() => setRoomsCount(Math.max(1, roomsCount - 1))}
                      className="px-3 py-1.5 text-charcoal hover:bg-cream hover:text-gold"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold text-black">
                      {roomsCount}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase rooms"
                      onClick={() => setRoomsCount(Math.min(5, roomsCount + 1))}
                      className="px-3 py-1.5 text-charcoal hover:bg-cream hover:text-gold"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <Button
                variant="secondary"
                tone="dark"
                size="sm"
                onClick={() => setOccupancyOpen(false)}
                className="mt-4 w-full"
              >
                Done
              </Button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleSearch}
          className="flex h-full min-h-11 items-center justify-center gap-2.5 rounded-b-2xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-sky-600 lg:rounded-bl-none lg:rounded-r-2xl"
        >
          Check availability
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
