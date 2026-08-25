"use client";

import { motion } from "framer-motion";
import type { BirthMomentInput } from "@/lib/birth-moment";
import { formatDisplayDate, formatDisplayTime } from "@/lib/format";

type MomentLockProps = {
  input: BirthMomentInput;
  onContinue: () => void;
};

export function MomentLock({ input, onContinue }: MomentLockProps) {
  return (
    <div className="flex min-h-dvh flex-col justify-center px-6 py-24 sm:px-10">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-[11px] tracking-[0.42em] text-faint"
      >
        YOUR MOMENT
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 font-display text-[clamp(2.4rem,8vw,6.25rem)] leading-[0.95] tracking-[-0.03em]"
      >
        {formatDisplayDate(input.date)}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 font-display text-[clamp(1.5rem,4vw,2.75rem)] tracking-[0.08em] text-muted"
      >
        {formatDisplayTime(input.time)}
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 max-w-md text-sm uppercase tracking-[0.28em] text-faint"
      >
        {input.location}
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 font-display text-xl italic text-muted sm:text-2xl"
      >
        While you were entering the world…
      </motion.p>
      <motion.button
        type="button"
        onClick={onContinue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 w-fit text-[12px] tracking-[0.34em] text-starlight"
      >
        CONTINUE
      </motion.button>
    </div>
  );
}
