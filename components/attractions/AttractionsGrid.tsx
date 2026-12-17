import { ArrowUpRight, MapPin } from "lucide-react";
import { attractions } from "@/components/home/data";

export function AttractionsGrid() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1450px] pt-8 px-6 sm:px-10 lg:px-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {attractions.map((place) => (
            <article key={place.name} className="group">
              <div className="image-reveal relative h-[260px] overflow-hidden rounded-xl sm:h-[300px]">
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20">
                  <h3
                    style={{ fontFamily: '"Forum", Georgia, serif' }}
                    className="font-display text-3xl text-white"
                  >
                    {place.name}
                  </h3>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 py-4">
                <p className="text-sm font-semibold text-charcoal">
                  <MapPin size={15} className="mr-2 inline text-charcoal" />
                  {place.distance}
                </p>
                <ArrowUpRight
                  size={19}
                  className="shrink-0 text-charcoal transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
