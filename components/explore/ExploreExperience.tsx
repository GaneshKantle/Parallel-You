"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CinematicReveal } from "@/components/explore/CinematicReveal";
import { ExactMoment } from "@/components/explore/ExactMoment";
import { LifeInNumbers } from "@/components/explore/LifeInNumbers";
import { YourMoment } from "@/components/explore/YourMoment";
import { WorldSnapshot } from "@/components/world/WorldSnapshot";
import { ParallelMap } from "@/components/experience/ParallelMap";
import { LifeAlongsideHistory } from "@/components/life-history/LifeAlongsideHistory";
import { AtYourAge } from "@/components/age/AtYourAge";
import { HumanScale } from "@/components/scale/HumanScale";
import { ShareMoment } from "@/components/explore/ShareMoment";
import type { ExactMomentData } from "@/lib/moment/astronomy";
import type { LifeNumbersData } from "@/lib/moment/life-numbers";
import type { BirthMoment } from "@/lib/moment/resolve-moment";
import type { Sourced } from "@/lib/sourced";
import type { WeatherSnapshot } from "@/lib/moment/weather";
import type { WorldSnapshot as WorldSnapshotData } from "@/lib/worldSnapshot";
import type { LifeTimelineBeat } from "@/lib/lifeTimeline";
import type { SharePosterFacts } from "@/lib/shareMoment";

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
  lifeHistory,
  birthUtcIso,
  share,
}: {
  moment: BirthMoment;
  encoded: string;
  sky: ExactMomentData;
  weather: Sourced<WeatherSnapshot | null>;
  numbers: LifeNumbersData;
  world: WorldSnapshotData;
  lifeHistory: LifeTimelineBeat[];
  birthUtcIso: string;
  share: SharePosterFacts;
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
      <ParallelMap
        birth={
          moment.latitude != null && moment.longitude != null
            ? { lat: moment.latitude, lng: moment.longitude }
            : null
        }
      />
      <LifeAlongsideHistory beats={lifeHistory} />
      <AtYourAge birthUtcIso={birthUtcIso} />
      <HumanScale birthUtcIso={birthUtcIso} />
      <ShareMoment facts={share} sharePath={`/explore?m=${encoded}`} />
    </main>
  );
}
