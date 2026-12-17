import { Compass, Mountain, Sun } from "lucide-react";

const travelTips = [
  {
    icon: Sun,
    title: "Best Time to Visit",
    description:
      "September to March offers crisp, cool mornings and clear valley views, while June to August brings lush monsoon greenery.",
  },
  {
    icon: Compass,
    title: "Guided Sightseeing",
    description:
      "Our concierge can arrange private cabs and local guides for Eravikulam, Top Station, and hidden tea-estate viewpoints.",
  },
  {
    icon: Mountain,
    title: "Morning Nature Walks",
    description:
      "Start early around 6:30 AM to catch the mist lifting over the Western Ghats and spot endemic highland birds.",
  },
];

export function TravelTips() {
  return (
    <section className="bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <h2
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="font-display text-4xl font-medium text-charcoal sm:text-5xl"
        >
          Plan your Munnar day trips
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {travelTips.map((tip) => {
            const Icon = tip.icon;
            return (
              <div key={tip.title}>
                <Icon size={28} className="text-charcoal" />
                <h3
                  style={{ fontFamily: '"Forum", Georgia, serif' }}
                  className="mt-4 font-display text-3xl text-charcoal"
                >
                  {tip.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-muted">
                  {tip.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
