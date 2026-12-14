"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "./data";

export function Reviews() {
  const [active, setActive] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorSide, setCursorSide] = useState<"left" | "right">("right");

  const prevIndex = (active - 1 + testimonials.length) % testimonials.length;
  const nextIndex = (active + 1) % testimonials.length;
  const visibleIndices = [prevIndex, active, nextIndex];

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPos({ x, y });
    setCursorSide(x < rect.width / 2 ? "left" : "right");
  }

  function handleSectionClick() {
    setActive(cursorSide === "left" ? prevIndex : nextIndex);
  }

  return (
    <section
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
      onClick={handleSectionClick}
      className="relative overflow-hidden bg-[#162920] py-28 text-white lg:cursor-none lg:py-36"
    >
      <div
        style={{ fontFamily: '"Forum", Georgia, serif' }}
        className="absolute -right-20 -top-20 font-display text-[400px] leading-none text-white/[0.025]"
      >
        “
      </div>

      <motion.div
        initial={{ opacity: 0.01, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-[1450px] px-6 text-center sm:px-10 lg:px-16"
      >
        <div className="mx-auto mb-16 max-w-2xl text-center [&_p]:mx-auto">
          <SectionHeading
            eyebrow="Guest stories"
            title="Words from our guests."
            description="Reflections from travellers who slowed down and made Charlson Resort their home in the hills."
            light
          />
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
          {visibleIndices.map((idx, pos) => {
            const item = testimonials[idx];
            const isCenter = pos === 1;
            return (
              <div
                key={`${idx}-${pos}`}
                className={`flex flex-col justify-between px-4 py-4 transition-opacity duration-300 md:px-10 ${
                  isCenter
                    ? "opacity-100"
                    : "hidden opacity-35 md:flex"
                }`}
              >
                <div className="mb-5 flex justify-center gap-1 text-white">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} fill="currentColor" />
                  ))}
                </div>
                <Quote className="mx-auto mb-5 text-white/80" size={26} />
                <h2
                  style={{ fontFamily: '"Forum", Georgia, serif' }}
                  className="font-display text-2xl leading-snug sm:text-3xl"
                >
                  “{item.quote}”
                </h2>
                <div className="mt-8">
                  <p className="text-sm font-bold text-white">
                    {item.name}
                  </p>
                  <p className="mt-1.5 text-sm text-white/50">
                    {item.location}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex items-center justify-center gap-5 lg:hidden">
          <Button
            aria-label="Previous review"
            variant="secondary"
            tone="light"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setActive(prevIndex);
            }}
            className="h-11 w-11 px-0 py-0"
          >
            <ArrowLeft size={17} />
          </Button>
          <span className="text-sm text-white/60">
            0{active + 1} / 0{testimonials.length}
          </span>
          <Button
            aria-label="Next review"
            variant="secondary"
            tone="light"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setActive(nextIndex);
            }}
            className="h-11 w-11 px-0 py-0"
          >
            <ArrowRight size={17} />
          </Button>
        </div>
      </motion.div>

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
    </section>
  );
}
