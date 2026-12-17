import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection({
  title = "Ready for your Munnar escape?",
  description = "Reserve your stay directly with Charlson Resort for the best rates, flexible check-in, and personalized mountain hospitality.",
  primaryLabel = "Book your stay",
  primaryHref = "/hotel",
  secondaryLabel = "Contact us",
  secondaryHref = "/contact",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative flex min-h-[380px] items-center overflow-hidden bg-charcoal py-32 text-white lg:min-h-[560px] lg:py-44">
      <div className="absolute inset-0">
        <img
          src="/banner/b3.jpg"
          alt="Charlson Resort Munnar"
          className="h-full w-full object-cover"
        />
        {/* <div className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-cream via-cream/40 to-transparent" /> */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#3d2e1a] via-[#3d2e1a]/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1450px] flex-col items-start justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-16">
        <div className="max-w-lg">
          <h2
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="font-display text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base lg:text-lg">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button href={primaryHref} variant="primary" tone="light" size="md">
            {primaryLabel}
            <ArrowUpRight size={16} />
          </Button>
          <Button
            href={secondaryHref}
            variant="secondary"
            tone="light"
            size="md"
          >
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
