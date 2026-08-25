"use client";

import { motion } from "framer-motion";

export function HeroCopy() {
  return (
    <div className="max-w-2xl">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 text-[11px] font-medium tracking-[0.42em] text-faint"
      >
        PARALLEL YOU
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-parchment"
      >
        Parallel You
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 max-w-md font-display text-[clamp(1.15rem,2.4vw,1.65rem)] italic leading-snug text-muted"
      >
        Somewhere in the world, another life began around the same moment as
        yours.
      </motion.p>
    </div>
  );
}
