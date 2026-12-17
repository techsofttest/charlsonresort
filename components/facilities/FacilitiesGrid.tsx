import { allFacilities } from "./data";

export function FacilitiesGrid() {
  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="font-display text-4xl font-medium text-charcoal sm:text-5xl"
          >
            All resort facilities
          </h2>
          <p className="max-w-md text-sm leading-7 text-muted sm:text-base md:text-right">
            Designed for unhurried comfort, whether you are here for a quiet
            weekend or a family holiday.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {allFacilities.map((facility) => (
            <article key={facility.title} className="group">
              <div className="image-reveal relative h-[200px] overflow-hidden rounded-xl sm:h-[220px]">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-5 pt-20 text-white">
                  <h3
                    style={{ fontFamily: '"Forum", Georgia, serif' }}
                    className="font-display text-2xl"
                  >
                    {facility.title}
                  </h3>
                </div>
              </div>
              <p className="py-4 text-sm leading-6 text-muted">
                {facility.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
