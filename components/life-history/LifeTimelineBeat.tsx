"use client";

import { motion } from "framer-motion";
import { SourceCaption } from "@/components/experience/SourceCaption";
import type { LifeTimelineBeat } from "@/lib/lifeTimeline";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LifeTimelineBeat({ beat }: { beat: LifeTimelineBeat }) {
  const ageLabel =
    beat.kind === "born"
      ? "BORN"
      : beat.kind === "now"
        ? "NOW"
        : `AGE ${beat.age}`;
  const emphasized = beat.kind === "born" || beat.kind === "now";

  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.5, ease: EASE }}
      className="relative pb-20 last:pb-0"
    >
      <span
        aria-hidden="true"
        className={`absolute -left-[calc(2rem+6px)] top-2 rounded-full sm:-left-[calc(3rem+6px)] ${
          emphasized ? "h-3.5 w-3.5 bg-starlight" : "h-2.5 w-2.5 bg-faint"
        }`}
      />
      <p className="font-display text-[clamp(2.4rem,8vw,5.5rem)] leading-none tracking-[-0.04em]">
        {beat.year}
      </p>
      <p
        className={`mt-4 text-[11px] tracking-[0.34em] ${
          emphasized ? "text-starlight" : "text-faint"
        }`}
      >
        {ageLabel}
        {beat.kind === "now" ? " · YOU ARE HERE" : ""}
      </p>
      {beat.category !== "LIFE" ? (
        <p className="mt-6 text-[11px] tracking-[0.34em] text-starlight">
          {beat.category}
        </p>
      ) : null}
      <h3 className="mt-4 font-display text-2xl leading-tight sm:text-3xl">
        {beat.title}
      </h3>
      <p className="mt-4 max-w-md text-base leading-7 text-muted">
        {beat.description}
      </p>
      <SourceCaption source={beat.dataSource} note={beat.sourceNote} />
    </motion.li>
  );
}
