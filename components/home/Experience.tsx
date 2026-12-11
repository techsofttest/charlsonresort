"use client";

import { useRef } from "react";
import { Coffee, Mountain, Trees } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "./data";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(22% 32% 22% 32% round 0px)", "inset(0% 0% 0% 0% round 0px)"]
  );

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className="relative overflow-hidden bg-white"
    >
      <motion.div
        style={{ clipPath }}
        className="relative flex min-h-[620px] flex-col justify-between bg-charcoal py-16 text-white lg:min-h-[680px] lg:py-24"
      >
      <div className="absolute inset-0">
        <img
          src="/banner/b2.jpg"
          alt="Munnar mountain landscape"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/40" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1450px] flex-1 flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center [&_p]:mx-auto"
        >
          <SectionHeading
            eyebrow="Beyond the ordinary"
            title="A world waiting outside."
            description="Let the mountains set the rhythm of your days. Discover a destination rich in nature, fresh air and experiences worth remembering."
            light
          />
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
          {[
            {
              icon: Mountain,
              title: "Mountain explorations",
              text: "Discover the landscapes and scenic viewpoints of Munnar.",
            },
            {
              icon: Trees,
              title: "Nature experiences",
              text: "Reconnect with the greenery and beautiful surroundings.",
            },
            {
              icon: Coffee,
              title: "Tea country mornings",
              text: "Experience the charm of Munnar's iconic tea gardens.",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.01, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center gap-4 text-center"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/30 text-white rounded-md">
                  <Icon size={22} />
                </div>
                <div>
                  <h3
                    style={{ fontFamily: '"Forum", Georgia, serif' }}
                    className="font-display text-2xl"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/75">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      </motion.div>
    </section>
  );
}
