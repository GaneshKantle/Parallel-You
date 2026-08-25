"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { BirthMoment } from "@/lib/moment/resolve-moment";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type CinematicRevealProps = {
  moment: BirthMoment;
  onComplete: () => void;
};

export function CinematicReveal({ moment, onComplete }: CinematicRevealProps) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 4200);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-30 flex flex-col justify-center bg-void/80 px-6 sm:px-12 lg:px-20"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-void"
        initial={{ opacity: 0.35 }}
        animate={{ opacity: 0.72 }}
        transition={{ duration: 0.6, ease: EASE }}
        aria-hidden="true"
      />
      <div className="relative">
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
          className="font-display text-[clamp(2.6rem,9vw,6.75rem)] leading-[0.92] tracking-[-0.03em]"
        >
          {moment.displayDate}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25, ease: EASE }}
          className="mt-6 font-display text-[clamp(1.5rem,4vw,2.85rem)] tracking-[0.1em] text-muted"
        >
          {moment.displayTime}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.15, ease: EASE }}
          className="mt-16 max-w-md font-display text-xl italic text-muted sm:text-2xl"
        >
          While you were entering the world…
        </motion.p>
      </div>
    </motion.div>
  );
}
