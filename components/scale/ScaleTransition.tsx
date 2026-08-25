"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SourceCaption } from "@/components/experience/SourceCaption";
import {
  displayNameForStage,
  formatScaleYears,
  type HumanScaleStage,
  type HumanScaleStageId,
} from "@/lib/timeScale";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScaleTransition({
  stage,
  ageYears,
}: {
  stage: HumanScaleStage;
  ageYears: number;
}) {
  const id = stage.id as HumanScaleStageId;
  const title = displayNameForStage(id);
  const yearsLabel =
    id === "life"
      ? formatScaleYears(
          ageYears >= 1 ? ageYears : stage.durationYears,
        )
      : formatScaleYears(stage.durationYears);

  const subtitle =
    id === "life"
      ? "Your life"
      : id === "civilization"
        ? "Human civilization reference"
        : id === "humanity"
          ? "Homo sapiens"
          : id === "earth"
            ? "Earth"
            : "Universe";

  return (
    <div className="relative min-h-[5.5rem] sm:min-h-[7.5rem]">
      <AnimatePresence mode="wait">
        <motion.div
          key={id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: EASE }}
          aria-live="polite"
        >
          <p className="text-[11px] tracking-[0.42em] text-faint">{title}</p>
          <p className="mt-4 font-display text-[clamp(2.2rem,7vw,4.75rem)] leading-[0.95] text-parchment">
            {yearsLabel}
          </p>
          <p className="mt-3 text-sm tracking-[0.08em] text-muted">{subtitle}</p>
          {stage.approximate ? (
            <SourceCaption
              source="estimate"
              note={stage.uncertainty ?? stage.description}
            />
          ) : stage.description ? (
            <SourceCaption source="calculated" note={stage.description} />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
