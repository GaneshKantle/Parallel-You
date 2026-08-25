"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ScaleTimeline } from "@/components/scale/ScaleTimeline";
import { ScaleTransition } from "@/components/scale/ScaleTransition";
import {
  buildHumanScale,
  displayNameForStage,
  formatScaleYears,
  stageAtIndex,
  stageIdForProgress,
  stageIndexForProgress,
  visibleYearsForProgress,
  ZOOM_END,
} from "@/lib/timeScale";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HumanScale({ birthUtcIso }: { birthUtcIso: string }) {
  const reduceMotion = useReducedMotion();
  const model = useMemo(() => buildHumanScale(birthUtcIso), [birthUtcIso]);

  if (reduceMotion) {
    return <HumanScaleStatic model={model} />;
  }

  return <HumanScaleScroll model={model} />;
}

function HumanScaleScroll({
  model,
}: {
  model: ReturnType<typeof buildHumanScale>;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    "horizontal",
  );
  const [stageIndex, setStageIndex] = useState(0);
  const [visibleYears, setVisibleYears] = useState(model.durationYears);
  const [showLifeMeta, setShowLifeMeta] = useState(true);
  const [inReturn, setInReturn] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () =>
      setOrientation(mq.matches ? "vertical" : "horizontal");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useMotionValueEvent(smoothProgress, "change", (value) => {
    setVisibleYears(visibleYearsForProgress(value, model.durationYears));
    setStageIndex(stageIndexForProgress(value));
    const id = stageIdForProgress(value);
    setShowLifeMeta(id === "life" && value <= ZOOM_END * 0.12);
    setInReturn(value > ZOOM_END);
  });

  const activeStage = inReturn
    ? model.stages[0]!
    : stageAtIndex(model.stages, stageIndex);

  const opacityReturn = useTransform(
    smoothProgress,
    [ZOOM_END, 0.92, 1],
    [0, 0, 1],
  );
  const opacityStage = useTransform(
    smoothProgress,
    [ZOOM_END - 0.04, ZOOM_END, 0.9],
    [1, 0.35, 0],
  );

  return (
    <section aria-labelledby="human-scale-heading">
      <Opening />

      <div ref={trackRef} className="relative h-[520vh]">
        <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden border-t border-line bg-void">
          <div className="px-6 sm:px-12 lg:px-20">
            <motion.div style={{ opacity: opacityStage }}>
              <ScaleTransition stage={activeStage} ageYears={model.ageYears} />
            </motion.div>

            <div
              className={
                orientation === "vertical"
                  ? "mt-6 flex h-[min(42vh,340px)] justify-center sm:mt-8 sm:h-[min(70vh,520px)]"
                  : "mt-10 w-full"
              }
            >
              <ScaleTimeline
                orientation={orientation}
                lifetimeYears={model.durationYears}
                visibleYears={visibleYears}
                birthYear={model.birthYear}
                currentYear={model.currentYear}
                showLifeMeta={showLifeMeta || inReturn}
              />
            </div>

            <p className="mt-6 text-[11px] tracking-[0.28em] text-faint">
              {model.birthYear} — {model.currentYear}
              <span className="mx-3 text-line">·</span>
              AGE {model.ageYears}
            </p>
          </div>

          <motion.div
            style={{ opacity: opacityReturn }}
            className="pointer-events-none absolute inset-x-0 bottom-[12%] px-6 text-center sm:px-12 lg:px-20"
            aria-hidden={true}
          >
            <p className="text-[11px] tracking-[0.42em] text-faint">AND YET...</p>
          </motion.div>
        </div>
      </div>

      <Closing />

      <TextEquivalent model={model} />
    </section>
  );
}

function HumanScaleStatic({
  model,
}: {
  model: ReturnType<typeof buildHumanScale>;
}) {
  return (
    <section aria-labelledby="human-scale-heading">
      <Opening />

      {model.stages.map((stage) => (
        <div
          key={stage.id}
          className="flex min-h-[70vh] flex-col justify-center border-t border-line px-6 py-20 sm:px-12 lg:px-20"
        >
          <ScaleTransition stage={stage} ageYears={model.ageYears} />
          <div className="mt-10 w-full max-w-4xl">
            <ScaleTimeline
              orientation="horizontal"
              lifetimeYears={model.durationYears}
              visibleYears={stage.durationYears}
              birthYear={model.birthYear}
              currentYear={model.currentYear}
              showLifeMeta={stage.id === "life"}
            />
          </div>
          <p className="mt-6 text-[11px] tracking-[0.28em] text-faint">
            {model.birthYear} — {model.currentYear}
            <span className="mx-3 text-line">·</span>
            AGE {model.ageYears}
          </p>
          <p className="sr-only">
            On the scale of {displayNameForStage(stage.id)}, lasting about{" "}
            {formatScaleYears(stage.durationYears)}, a human lifetime of about{" "}
            {formatScaleYears(model.durationYears)} is a tiny fraction.
          </p>
        </div>
      ))}

      <Closing />
      <TextEquivalent model={model} />
    </section>
  );
}

function Opening() {
  return (
    <div className="flex min-h-dvh flex-col justify-center px-6 py-28 sm:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <p className="text-[11px] tracking-[0.42em] text-faint">HUMAN SCALE</p>
        <h2
          id="human-scale-heading"
          className="mt-8 font-display text-[clamp(2.2rem,6.5vw,5rem)] leading-[0.95] tracking-[0.04em]"
        >
          PUT YOUR LIFE IN PERSPECTIVE
        </h2>
        <p className="mt-8 max-w-md font-display text-xl italic text-muted sm:text-2xl">
          You have lived through only a tiny fraction of time.
        </p>
      </motion.div>
    </div>
  );
}

function Closing() {
  return (
    <div className="flex min-h-[80vh] flex-col justify-center px-6 py-28 sm:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <p className="text-[11px] tracking-[0.42em] text-faint">AND YET...</p>
        <p className="mt-8 max-w-2xl font-display text-[clamp(1.75rem,5vw,3.5rem)] leading-[1.05] tracking-[0.02em] text-parchment">
          THIS ONE LIFE IS THE ONLY ONE YOU GET TO EXPERIENCE.
        </p>
      </motion.div>
    </div>
  );
}

function TextEquivalent({
  model,
}: {
  model: ReturnType<typeof buildHumanScale>;
}) {
  return (
    <div className="sr-only">
      <h3>Time scales in this section</h3>
      <ul>
        {model.stages.map((stage) => (
          <li key={stage.id}>
            {displayNameForStage(stage.id)}: approximately{" "}
            {formatScaleYears(stage.durationYears)}.
            {stage.approximate ? " This value is approximate." : ""}{" "}
            Your lifetime of about {formatScaleYears(model.durationYears)} is a
            tiny fraction of this span.
          </li>
        ))}
      </ul>
    </div>
  );
}
