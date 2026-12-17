"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { rooms } from "./data";

export function Rooms() {
  return (
    <section id="rooms" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-14 space-y-6"
        >
          <SectionHeading
            eyebrow="Stay a little longer"
            title="Rooms made for rest."
            description="Find the space that feels like yours. Thoughtful comforts, warm interiors and a connection to the landscape."
            split
          />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {rooms.map((room, index) => (
            <motion.article
              key={room.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >
              <div className="image-reveal relative h-[280px] overflow-hidden rounded-xl sm:h-[320px]">
                <img
                  src={room.image}
                  alt={room.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-5 pt-20 text-white">
                  <h3 style={{ fontFamily: '"Forum", Georgia, serif' }} className="font-display text-2xl">
                    {room.name}
                  </h3>
                </div>
              </div>

              <div className="py-5">
                <p className="text-sm leading-6 text-muted">
                  {room.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-muted">Starting from</span>
                    <p style={{ fontFamily: '"Forum", Georgia, serif' }} className="font-display text-2xl font-semibold">
                      {room.price}
                      <span className="font-sans text-xs font-normal text-muted">
                        {" "}
                        / night
                      </span>
                    </p>
                  </div>
                  <Button
                    href={`/checkout?room=${encodeURIComponent(room.name)}`}
                    variant="primary"
                    tone="dark"
                    size="sm"
                  >
                    Book now
                    <ArrowUpRight size={14} />
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
