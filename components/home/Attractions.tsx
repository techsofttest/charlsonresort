"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { attractions } from "./data";

export function Attractions() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorSide, setCursorSide] = useState<"left" | "right">("right");

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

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

  const middleIndex = (selectedIndex + 1) % attractions.length;

  return (
    <section id="attractions" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <SectionHeading
            eyebrow="Discover the destination"
            title="Munnar, in every direction."
            description="A landscape of winding roads, rolling tea estates and beautiful mountain views. Make the most of every moment beyond your stay."
            split
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onMouseMove={handleMouseMove}
          onClick={handleCarouselClick}
          className="relative lg:cursor-none"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-6 flex min-h-[476px] items-end">
              {attractions.map((place, index) => {
                const isMiddle = index === middleIndex;
                return (
                  <article
                    key={place.name}
                    className="group min-w-0 flex-[0_0_85%] pl-6 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                  >
                    <div
                      className={`image-reveal relative overflow-hidden rounded-xl transition-[height] duration-500 ease-out ${
                        isMiddle ? "h-[420px]" : "h-[340px]"
                      }`}
                    >
                      <img
                        src={place.image}
                        alt={place.name}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-24">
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
                );
              })}
            </div>
          </div>

          {isHovering && (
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
            aria-label="Previous attraction"
            variant="primary"
            tone="light"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              scrollPrev();
            }}
            className="absolute left-2 top-1/2 z-10 h-11 w-11 -translate-y-1/2 px-0 py-0 shadow-md sm:-left-5 lg:hidden"
          >
            <ArrowLeft size={17} />
          </Button>
          <Button
            aria-label="Next attraction"
            variant="primary"
            tone="light"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              scrollNext();
            }}
            className="absolute right-2 top-1/2 z-10 h-11 w-11 -translate-y-1/2 px-0 py-0 shadow-md sm:-right-5 lg:hidden"
          >
            <ArrowRight size={17} />
          </Button>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Button
            href="/attractions"
            variant="secondary"
            tone="dark"
            size="md"
          >
            View all
            <ArrowUpRight size={17} />
          </Button>
        </div>
      </div>
    </section>
  );
}
