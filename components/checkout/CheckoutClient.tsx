"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CalendarDays, CheckCircle2, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { rooms } from "@/components/home/data";

function parsePrice(priceStr: string): number {
  return Number(priceStr.replace(/[^0-9]/g, "")) || 4500;
}

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const initialRoomParam = searchParams.get("room");
  const matchedRoom =
    rooms.find((r) => r.name === initialRoomParam) ?? rooms[0];

  const [selectedRoomName, setSelectedRoomName] = useState(matchedRoom.name);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [today, setToday] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  const room = rooms.find((r) => r.name === selectedRoomName) ?? rooms[0];
  const nightlyRate = parsePrice(room.price);

  let nights = 1;
  if (checkIn && checkOut) {
    const diff =
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
      (1000 * 60 * 60 * 24);
    if (diff > 0) nights = diff;
  }

  const subtotal = nightlyRate * nights * roomsCount;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  function handleConfirm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setConfirmed(true);
  }

  return (
    <section className="bg-cream pb-20 pt-12 lg:pb-24 lg:pt-8">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        {confirmed ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-8 text-center sm:p-12">
            <CheckCircle2 size={48} className="mx-auto text-emerald-600" />
            <h2
              style={{ fontFamily: '"Forum", Georgia, serif' }}
              className="mt-5 font-display text-4xl text-charcoal"
            >
              Reservation Request Received
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
              Thank you for choosing Charlson Resort. Our reservations team will
              confirm your stay for{" "}
              <span className="font-semibold text-charcoal">{room.name}</span>{" "}
              shortly.
            </p>
            <Button
              href="/hotel"
              variant="primary"
              tone="dark"
              size="md"
              className="mt-8"
            >
              Back to rooms
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleConfirm}
            className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start"
          >
            <div className="space-y-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
              <div>
                <h2
                  style={{ fontFamily: '"Forum", Georgia, serif' }}
                  className="font-display text-3xl text-charcoal"
                >
                  Stay Details
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                      Selected Room
                    </label>
                    <select
                      value={selectedRoomName}
                      onChange={(e) => setSelectedRoomName(e.target.value)}
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm font-medium text-charcoal outline-none focus:border-charcoal"
                    >
                      {rooms.map((r) => (
                        <option key={r.name} value={r.name}>
                          {r.name} — {r.price} / night
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal">
                      <CalendarDays size={14} />
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      min={today || undefined}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal">
                      <CalendarDays size={14} />
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      min={checkIn || today || undefined}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal">
                      <Users size={14} />
                      Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={guests}
                      onChange={(e) =>
                        setGuests(Math.max(1, Number(e.target.value)))
                      }
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                      Number of Rooms
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={roomsCount}
                      onChange={(e) =>
                        setRoomsCount(Math.max(1, Number(e.target.value)))
                      }
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8">
                <h2
                  style={{ fontFamily: '"Forum", Georgia, serif' }}
                  className="font-display text-3xl text-charcoal"
                >
                  Guest Information
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91"
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                      Special Requests
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Early check-in, airport transfer, or dietary preferences..."
                      className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                tone="dark"
                size="lg"
                className="w-full"
              >
                Confirm reservation
                <ArrowRight size={17} />
              </Button>
            </div>

            <aside className="rounded-2xl border border-line bg-white p-6 sm:p-8 lg:sticky lg:top-28">
              <h2
                style={{ fontFamily: '"Forum", Georgia, serif' }}
                className="font-display text-3xl text-charcoal"
              >
                Booking Summary
              </h2>

              <div className="mt-6 overflow-hidden rounded-xl">
                <img
                  src={room.image}
                  alt={room.name}
                  className="h-48 w-full object-cover"
                />
              </div>

              <h3
                style={{ fontFamily: '"Forum", Georgia, serif' }}
                className="mt-5 font-display text-2xl text-charcoal"
              >
                {room.name}
              </h3>
              <p className="mt-1 text-xs text-muted">
                {guests} {guests === 1 ? "Guest" : "Guests"} · {roomsCount}{" "}
                {roomsCount === 1 ? "Room" : "Rooms"} · {nights}{" "}
                {nights === 1 ? "Night" : "Nights"}
              </p>

              <div className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex justify-between text-muted">
                  <span>
                    {room.price} × {nights} night{nights > 1 ? "s" : ""} ×{" "}
                    {roomsCount} room{roomsCount > 1 ? "s" : ""}
                  </span>
                  <span className="font-semibold text-charcoal">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Taxes &amp; fees (12%)</span>
                  <span className="font-semibold text-charcoal">
                    ₹{taxes.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-base font-bold text-charcoal">
                  <span>Total</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
