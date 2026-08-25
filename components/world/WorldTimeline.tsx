"use client";

import { motion } from "framer-motion";
import type { TimelineBeat } from "@/lib/worldSnapshot";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function WorldTimeline({
  beats,
  birthDisplayDate,
}: {
  beats: TimelineBeat[];
  birthDisplayDate: string;
}) {
  return (
    <div className="max-w-xl">
      <p className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.95]">
        {birthDisplayDate}
      </p>
      <p className="mt-6 text-[11px] tracking-[0.34em] text-starlight">
        AROUND THIS MOMENT
      </p>

      <ol className="relative mt-14 border-l border-line pl-8 sm:pl-12">
        {beats.map((beat, index) => (
          <motion.li
            key={`${beat.kind}-${beat.label}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}
            className="relative pb-12 last:pb-0"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[calc(2rem+5px)] top-1.5 rounded-full sm:-left-[calc(3rem+5px)] ${
                beat.emphasis
                  ? "h-3 w-3 bg-starlight"
                  : "h-2 w-2 bg-faint"
              }`}
            />
            <p
              className={
                beat.emphasis
                  ? "font-display text-xl tracking-[0.08em] text-parchment sm:text-2xl"
                  : "text-[12px] tracking-[0.28em] text-faint"
              }
            >
              {beat.label}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
