import {
  ArrowRight,
  Check,
  Clock,
  Coffee,
  Mountain,
  Wifi,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export function RoomDetailsBody({
  name,
  description,
  amenities,
  guests,
  price,
}: {
  name: string;
  description: string;
  amenities: string[];
  guests: string;
  price: string;
}) {
  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <div>
        <h2
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="font-display text-3xl text-charcoal"
        >
          About this room
        </h2>
        <p className="mt-4 text-base leading-8 text-charcoal/85">
          {description} Designed for unhurried mountain mornings, this space
          blends warm timber textures, plush bedding, and sweeping views of
          Munnar&apos;s misty tea hills.
        </p>

        <h3
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="mt-10 font-display text-2xl text-charcoal"
        >
          Most popular facilities
        </h3>
        <div className="mt-4 flex flex-wrap gap-4">
          {[
            { icon: Wifi, label: "Free Wi-Fi" },
            { icon: Coffee, label: "Breakfast included" },
            { icon: Mountain, label: "Mountain view" },
            { icon: Clock, label: "24/7 Room service" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <span
                key={item.label}
                className="flex items-center gap-2 rounded-lg border border-charcoal/15 bg-cream/60 px-4 py-2.5 text-sm font-semibold text-charcoal"
              >
                <Icon size={16} className="text-charcoal" />
                {item.label}
              </span>
            );
          })}
        </div>

        <h3
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="mt-10 font-display text-2xl text-charcoal"
        >
          Room amenities
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ...amenities,
            "24-hour hot water",
            "Tea & coffee maker",
            "Daily housekeeping",
          ].map((amenity) => (
            <div
              key={amenity}
              className="flex items-center gap-2.5 text-sm font-medium text-charcoal"
            >
              <Check size={16} className="shrink-0 text-charcoal" />
              <span>{amenity}</span>
            </div>
          ))}
        </div>
      </div>

      <aside className="rounded-2xl bg-cream/70 p-6 sm:p-8 lg:sticky lg:top-44">
        <h3
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="font-display font-semibold text-2xl text-charcoal"
        >
          Stay highlights
        </h3>
        <p className="mt-2 text-sm leading-6 text-charcoal/80">
          Ideal for {guests.toLowerCase()} looking for a peaceful mountain
          retreat in Munnar.
        </p>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-charcoal/15 pt-5">
          <div>
            <span className="text-xs font-medium text-charcoal/75">
              Starting from
            </span>
            <p
              style={{ fontFamily: '"Forum", Georgia, serif' }}
              className="font-display text-3xl font-semibold text-charcoal"
            >
              {price}{" "}
              <span className="font-sans text-sm font-normal text-charcoal/75">
                / night
              </span>
            </p>
          </div>

          <Button
            href={`/checkout?room=${encodeURIComponent(name)}`}
            variant="primary"
            tone="dark"
            size="md"
          >
            Reserve now
            <ArrowRight size={17} />
          </Button>
        </div>
      </aside>
    </div>
  );
}
