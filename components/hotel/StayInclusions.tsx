import { Car, Clock, Coffee, Mountain, Trees, Wifi } from "lucide-react";

const stayInclusions = [
  {
    icon: Coffee,
    title: "Complimentary Breakfast",
    description:
      "Start each morning with freshly brewed Munnar estate teas and warm Kerala favourites.",
  },
  {
    icon: Mountain,
    title: "Private Balcony Views",
    description:
      "Every room opens onto mist-covered hills, tea gardens, or lush valley ridges.",
  },
  {
    icon: Wifi,
    title: "High-Speed Wi-Fi",
    description:
      "Stay effortlessly connected across all rooms, suites, and common lounges.",
  },
  {
    icon: Clock,
    title: "24/7 Room Service",
    description:
      "Round-the-clock hot water, attentive housekeeping, and in-room dining.",
  },
  {
    icon: Trees,
    title: "Guided Tea-Trail Walk",
    description:
      "Enjoy a complimentary morning walk through the surrounding green trails.",
  },
  {
    icon: Car,
    title: "Free Valet Parking",
    description:
      "Convenient, secure on-site parking for all guests arriving by car.",
  },
];

export function StayInclusions() {
  return (
    <section className="bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <h2
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="text-center font-display text-4xl font-medium text-charcoal sm:text-5xl"
        >
          Included with every stay
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-muted sm:text-base">
          Thoughtful comforts and mountain hospitality built into every booking
          at Charlson Resort.
        </p>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stayInclusions.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-5">
                <Icon size={26} className="mt-1 shrink-0 text-charcoal" />
                <div>
                  <h3
                    style={{ fontFamily: '"Forum", Georgia, serif' }}
                    className="font-display text-2xl text-charcoal"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
