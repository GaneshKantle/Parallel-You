import { LifeTimelineBeat } from "@/components/life-history/LifeTimelineBeat";
import type { LifeTimelineBeat as Beat } from "@/lib/lifeTimeline";

export function LifeTimeline({ beats }: { beats: Beat[] }) {
  return (
    <ol className="relative max-w-2xl border-l border-line pl-8 sm:pl-12 lg:pl-16">
      {beats.map((beat) => (
        <LifeTimelineBeat
          key={`${beat.kind}-${beat.year}-${beat.age}`}
          beat={beat}
        />
      ))}
    </ol>
  );
}
