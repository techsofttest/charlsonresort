import { PageBanner } from "@/components/ui/PageBanner";
import { CTASection } from "@/components/ui/CTASection";
import { Introduction } from "@/components/home/Introduction";
import { Reviews } from "@/components/home/Reviews";
import { images } from "@/components/home/data";

const pillars = [
  {
    title: "Rooted in Munnar",
    description:
      "Surrounded by misty tea estates and lush Western Ghats ridges, every corner of Charlson Resort celebrates the quiet rhythm of the hills.",
  },
  {
    title: "Warm Kerala Hospitality",
    description:
      "From personalized itineraries to home-style culinary care, our team ensures every guest feels genuinely welcomed.",
  },
  {
    title: "Designed for Stillness",
    description:
      "Spacious rooms, private balconies, and unhurried common spaces invite you to slow down and reconnect with nature.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <PageBanner
        eyebrow="Our Story"
        title="About Charlson Resort"
        description="A tranquil mountain sanctuary in Munnar where thoughtful architecture, crisp highland air, and heartfelt hospitality come together."
        image="/hero-banner/b1.jpg"
      />
      <Introduction />
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
          <h2
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="text-center font-display text-4xl font-medium text-charcoal sm:text-5xl"
          >
            What defines our stay.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-muted sm:text-base">
            Every detail at Charlson Resort is shaped by the calm of Munnar—from <br />
            thoughtful spaces and local flavours to genuine, unhurried care.
          </p>
          <div className="mt-18 grid gap-16 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className=""
              >
                <h3
                  style={{ fontFamily: '"Forum", Georgia, serif' }}
                  className="font-display text-3xl text-charcoal"
                >
                  {pillar.title}
                </h3>
                <p className="mt-3 text-lg leading-7 text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Reviews />
      <CTASection />
    </main>
  );
}
