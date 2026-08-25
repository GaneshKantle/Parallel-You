"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CinematicReveal } from "@/components/explore/CinematicReveal";
import { ExactMoment } from "@/components/explore/ExactMoment";
import { LifeInNumbers } from "@/components/explore/LifeInNumbers";
import { YourMoment } from "@/components/explore/YourMoment";
import { WorldSnapshot } from "@/components/world/WorldSnapshot";
import type { ExactMomentData } from "@/lib/moment/astronomy";
import type { LifeNumbersData } from "@/lib/moment/life-numbers";
import type { BirthMoment } from "@/lib/moment/resolve-moment";
import type { Sourced } from "@/lib/sourced";
import type { WeatherSnapshot } from "@/lib/moment/weather";
import type { WorldSnapshot as WorldSnapshotData } from "@/lib/worldSnapshot";

const REVEAL_SEEN_PREFIX = "parallel-you:reveal-seen:";

function shouldPlayReveal(encoded: string): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  return sessionStorage.getItem(`${REVEAL_SEEN_PREFIX}${encoded}`) !== "1";
}

export function ExploreExperience({
  moment,
  encoded,
  sky,
  weather,
  numbers,
  world,
}: {
  moment: BirthMoment;
  encoded: string;
  sky: ExactMomentData;
  weather: Sourced<WeatherSnapshot | null>;
  numbers: LifeNumbersData;
  world: WorldSnapshotData;
}) {
  const [phase, setPhase] = useState<"pending" | "reveal" | "done">("pending");

  useEffect(() => {
    if (shouldPlayReveal(encoded)) {
      setPhase("reveal");
      return;
    }
    setPhase("done");
  }, [encoded]);

  const finishReveal = useCallback(() => {
    sessionStorage.setItem(`${REVEAL_SEEN_PREFIX}${encoded}`, "1");
    setPhase("done");
  }, [encoded]);

  return (
    <main>
      <AnimatePresence>
        {phase === "pending" ? (
          <div
            key="pending"
            className="fixed inset-0 z-30 bg-void"
            aria-hidden="true"
          />
        ) : null}
        {phase === "reveal" ? (
          <CinematicReveal
            key="reveal"
            moment={moment}
            onComplete={finishReveal}
          />
        ) : null}
      </AnimatePresence>
      <YourMoment moment={moment} />
      <ExactMoment moment={moment} sky={sky} weather={weather} />
      <LifeInNumbers numbers={numbers} birthUtcIso={moment.utcDateTime} />
      <WorldSnapshot snapshot={world} />
    </main>
  );
}
