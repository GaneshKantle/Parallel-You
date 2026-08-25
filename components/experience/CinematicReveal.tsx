"use client";

import { motion } from "framer-motion";
import type { ExperienceData } from "@/lib/moment/resolve";

export function CinematicReveal({ data }: { data: ExperienceData }) {
  const { moment } = data;

  return (
    <section className="flex min-h-dvh flex-col justify-center px-6 py-24 sm:px-12 lg:px-20">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="text-[11px] tracking-[0.42em] text-faint"
      >
        WHILE YOU WERE ENTERING THE WORLD
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.92]"
      >
        {moment.displayDate}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 font-display text-2xl tracking-[0.12em] text-muted sm:text-4xl"
      >
        {moment.displayTime}
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 text-sm uppercase tracking-[0.28em] text-faint"
      >
        {moment.locationLabel}
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="mt-20 max-w-md text-sm leading-7 text-muted"
      >
        Scroll to reconstruct the sky, the numbers, and the world around that
        instant.
      </motion.p>
    </section>
  );
}
