import Link from "next/link";
import { ArrowRight, BedDouble, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function RoomDetailHeader({
  name,
  guests,
  beds,
}: {
  name: string;
  category?: string;
  guests: string;
  beds: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 pt-18 pb-6 sm:flex-row sm:items-end">
      <div>
        <nav className="pt-8 mb-2 flex items-center gap-2 text-xs text-charcoal/75">
          <Link href="/" className="hover:text-charcoal">
            Home
          </Link>
          <span>/</span>
          <Link href="/hotel" className="hover:text-charcoal">
            Hotel
          </Link>
          <span>/</span>
          <span className="font-semibold text-charcoal">{name}</span>
        </nav>

        <h1
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="font-display text-4xl font-medium text-charcoal sm:text-5xl"
        >
          {name}
        </h1>
        <p className="mt-2 flex flex-wrap items-center gap-4 text-sm font-medium text-charcoal/85">
          <span className="flex items-center gap-1.5">
            <MapPin size={15} className="text-charcoal" />
            Charlson Resort, Munnar
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={15} className="text-charcoal" />
            {guests}
          </span>
          <span className="flex items-center gap-1.5">
            <BedDouble size={15} className="text-charcoal" />
            {beds}
          </span>
        </p>
      </div>

      <Button
        href={`/checkout?room=${encodeURIComponent(name)}`}
        variant="primary"
        tone="dark"
        size="md"
      >
        Reserve
        <ArrowRight size={16} />
      </Button>
    </div>
  );
}
