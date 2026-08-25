"use client";

import { CinematicReveal } from "@/components/experience/CinematicReveal";
import { ExactMoment } from "@/components/experience/ExactMoment";
import { LifeInNumbers } from "@/components/experience/LifeInNumbers";
import { LifeTimeline } from "@/components/experience/LifeTimeline";
import { ParallelMap } from "@/components/experience/ParallelMap";
import { ShareMoment } from "@/components/experience/ShareMoment";
import { WorldSnapshot } from "@/components/experience/WorldSnapshot";
import { YourMoment } from "@/components/experience/YourMoment";
import type { ExperienceData } from "@/lib/moment/resolve";

export function ExperienceShell({ data }: { data: ExperienceData }) {
  return (
    <main>
      <CinematicReveal data={data} />
      <YourMoment moment={data.moment} />
      <ExactMoment sky={data.sky} />
      <LifeInNumbers numbers={data.numbers} />
      <WorldSnapshot year={data.birthYear} entries={data.world} />
      <ParallelMap birth={data.moment.coordinates.value} />
      <LifeTimeline beats={data.timeline} />
      <ShareMoment data={data} />
    </main>
  );
}
