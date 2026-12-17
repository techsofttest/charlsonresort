"use client";

import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "./data";

const facilities = [
  {
    title: "Thoughtful Dining",
    description:
      "From slow mountain breakfasts to memorable candlelit dinners, enjoy warm hospitality and curated local flavours.",
    image: images.dining,
  },
  {
    title: "Tea Lounge & Terrace",
    description:
      "Sip freshly brewed Munnar estate teas while mist drifts across the valley.",
    image: images.tea,
  },
  {
    title: "Infinity Mountain Deck",
    description:
      "Unwind in open-air comfort with panoramic views of the Western Ghats.",
    image: images.resort,
  },
];

export function Facilities() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true },
    [
      Autoplay({
        delay: 3500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const [isHovering, setIsHovering] = useState(false);
  const [isHoveringButton, setIsHoveringButton] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorSide, setCursorSide] = useState<"left" | "right">("right");

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPos({ x, y });
    setCursorSide(x < rect.width / 2 ? "left" : "right");
  }

  function handleCarouselClick() {
    if (cursorSide === "left") {
      scrollPrev();
    } else {
      scrollNext();
    }
  }

  return (
    <section id="dining" className="bg-cream pt-28 pb-0 lg:pt-36">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <SectionHeading
            eyebrow="Resort facilities"
            title="Spaces made for living."
            description="Every corner of Charlson Resort is designed for comfort, connection and unhurried mountain living."
            split
          />
        </motion.div>
      </div>

      <div
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
        onClick={handleCarouselClick}
        className="relative w-full lg:cursor-none"
      >
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {facilities.map((facility) => (
              <div
                key={facility.title}
                className="relative min-w-0 flex-[0_0_100%]"
              >
                <div className="relative h-[460px] w-full overflow-hidden sm:h-[540px]">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1450px] px-6 pb-12 sm:px-10 lg:px-16">
                    <h3
                      style={{ fontFamily: '"Forum", Georgia, serif' }}
                      className="font-display text-4xl text-white sm:text-5xl"
                    >
                      {facility.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                      {facility.description}
                    </p>
                    <Button
                      href="/facilities"
                      variant="primary"
                      tone="light"
                      size="md"
                      onMouseEnter={() => setIsHoveringButton(true)}
                      onMouseLeave={() => setIsHoveringButton(false)}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-6"
                    >
                      Explore facility
                      <ArrowUpRight size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {isHovering && !isHoveringButton && (
          <div
            style={{ left: cursorPos.x, top: cursorPos.y }}
            className="pointer-events-none absolute z-20 hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-charcoal shadow-lg lg:flex"
          >
            {cursorSide === "left" ? (
              <ArrowLeft size={20} />
            ) : (
              <ArrowRight size={20} />
            )}
          </div>
        )}

        <Button
          aria-label="Previous facility"
          variant="primary"
          tone="light"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            scrollPrev();
          }}
          className="absolute left-4 top-1/2 z-10 h-11 w-11 -translate-y-1/2 px-0 py-0 shadow-md sm:left-8 lg:hidden"
        >
          <ArrowLeft size={17} />
        </Button>
        <Button
          aria-label="Next facility"
          variant="primary"
          tone="light"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            scrollNext();
          }}
          className="absolute right-4 top-1/2 z-10 h-11 w-11 -translate-y-1/2 px-0 py-0 shadow-md sm:right-8 lg:hidden"
        >
          <ArrowRight size={17} />
        </Button>
      </div>
    </section>
  );
}
