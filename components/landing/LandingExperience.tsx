"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  encodeMomentParam,
  persistBirthMoment,
  type BirthMomentInput,
} from "@/lib/birth-moment";
import { BirthMomentForm } from "@/components/landing/BirthMomentForm";
import { HeroCopy } from "@/components/landing/HeroCopy";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LandingExperience() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState<BirthMomentInput | null>(null);

  const handleSubmit = useCallback((input: BirthMomentInput) => {
    persistBirthMoment(input);
    setSubmitted(input);
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (!submitted) {
          return;
        }
        router.replace(`/explore?m=${encodeMomentParam(submitted)}`);
      }}
    >
      {submitted ? null : (
        <motion.div
          key="idle"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative z-10 flex min-h-dvh flex-col justify-end px-6 pb-16 pt-28 sm:justify-center sm:px-10 sm:pb-24 lg:px-20"
        >
          <HeroCopy />
          <BirthMomentForm onSubmit={handleSubmit} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
