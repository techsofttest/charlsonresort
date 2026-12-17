import { Clock, Coffee, Utensils } from "lucide-react";

const diningHighlights = [
  {
    icon: Coffee,
    title: "Estate Breakfast",
    time: "7:30 AM – 10:30 AM",
    description:
      "Freshly brewed Munnar teas, traditional Kerala appam & stew, tropical fruits, and continental favourites.",
  },
  {
    icon: Utensils,
    title: "All-Day Dining",
    time: "12:30 PM – 10:00 PM",
    description:
      "Locally sourced Malabar & continental dishes prepared to order with garden-fresh spices.",
  },
  {
    icon: Clock,
    title: "Evening Tea & Terrace",
    time: "4:30 PM – 6:30 PM",
    description:
      "Warm snacks and single-origin cardamom tea served overlooking the misty valley.",
  },
];

export function DiningHighlights() {
  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <h2
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="font-display text-4xl font-medium text-charcoal sm:text-5xl"
        >
          Dining hours &amp; highlights
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {diningHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title}>
                <Icon size={26} className="text-charcoal" />
                <h3
                  style={{ fontFamily: '"Forum", Georgia, serif' }}
                  className="mt-4 font-display text-3xl text-charcoal"
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm font-bold uppercase tracking-wider text-muted">
                  {item.time}
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
