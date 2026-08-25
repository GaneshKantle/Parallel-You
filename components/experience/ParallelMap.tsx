"use client";

import dynamic from "next/dynamic";

const Globe = dynamic(
  () => import("@/components/experience/ParallelGlobe").then((mod) => mod.ParallelGlobe),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-sm tracking-[0.2em] text-faint">
        THE EARTH IS GATHERING
      </div>
    ),
  },
);

export function ParallelMap({
  birth,
}: {
  birth: { lat: number; lng: number } | null;
}) {
  return (
    <section className="px-6 py-24 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">PARALLEL MAP</p>
      <h2 className="mt-6 max-w-xl font-display text-[clamp(2.1rem,6vw,4.25rem)] leading-[1.05]">
        A point among many lives
      </h2>
      <p className="mt-6 max-w-lg text-sm leading-7 text-muted">
        The bright mark is the birthplace we could resolve. The fainter marks
        are aggregated, statistical birth activity by country — not people, not
        exact locations, and not a claim that anyone particular was born with
        you.
      </p>
      <div className="mt-12 h-[min(72vh,640px)] w-full">
        <Globe birth={birth} />
      </div>
    </section>
  );
}
