"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AgeSelector } from "@/components/age/AgeSelector";
import { AgeSnapshotView } from "@/components/age/AgeSnapshot";
import {
  atmosphereTint,
  buildAgeStops,
  getAgeSnapshot,
  snapshotYearForStop,
} from "@/lib/ageSnapshots";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AtYourAge({ birthUtcIso }: { birthUtcIso: string }) {
  const reduceMotion = useReducedMotion();
  const birthUtc = useMemo(() => new Date(birthUtcIso), [birthUtcIso]);
  const stops = useMemo(() => buildAgeStops(birthUtc), [birthUtc]);
  const [selectedAge, setSelectedAge] = useState(() => {
    const preferred = stops.find((item) => item.age === 10 && !item.isNow);
    const first = stops.find((item) => !item.isNow);
    return preferred?.age ?? first?.age ?? stops[0]?.age ?? 0;
  });
  const touchStartX = useRef<number | null>(null);
  const [direction, setDirection] = useState(1);

  const stop = stops.find((item) => item.age === selectedAge) ?? stops[0];
  const selectedIndex = Math.max(
    0,
    stops.findIndex((item) => item.age === (stop?.age ?? selectedAge)),
  );

  const year = stop
    ? snapshotYearForStop(birthUtc, stop)
    : snapshotYearForStop(birthUtc, { age: 0, isNow: false });
  const snapshot = getAgeSnapshot(year);
  const tint = atmosphereTint(year);

  const selectAge = (age: number) => {
    const nextIndex = stops.findIndex((item) => item.age === age);
    if (nextIndex >= 0) {
      setDirection(nextIndex >= selectedIndex ? 1 : -1);
    }
    setSelectedAge(age);
  };

  const onTouchStart = (clientX: number) => {
    touchStartX.current = clientX;
  };

  const onTouchEnd = (clientX: number) => {
    if (touchStartX.current == null) {
      return;
    }
    const delta = clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) {
      return;
    }
    const next = stops[selectedIndex + (delta < 0 ? 1 : -1)];
    if (next) {
      selectAge(next.age);
    }
  };

  return (
    <section
      className="relative overflow-hidden border-t border-line"
      style={{
        background: `linear-gradient(180deg, ${tint} 0%, transparent 42%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative px-6 py-28 sm:px-12 lg:px-20">
        <p className="text-[11px] tracking-[0.42em] text-faint">AT YOUR AGE</p>
        <h2 className="mt-8 max-w-3xl font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95]">
          What was the world like when you were this age?
        </h2>

        <div className="mt-14">
          <AgeSelector
            stops={stops}
            selectedAge={stop?.age ?? 0}
            onSelect={selectAge}
          />
        </div>

        <div
          role="tabpanel"
          id="age-snapshot-panel"
          aria-labelledby={stop ? `age-tab-${stop.age}` : undefined}
          className="mt-16 touch-pan-y"
          onTouchStart={(event) => onTouchStart(event.changedTouches[0]?.clientX ?? 0)}
          onTouchEnd={(event) => onTouchEnd(event.changedTouches[0]?.clientX ?? 0)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={stop?.isNow ? `now-${year}` : `age-${selectedAge}-${year}`}
              custom={direction}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * 36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -28 }
              }
              transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: EASE }}
              className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20"
            >
              <div className="lg:sticky lg:top-24 lg:self-start">
                {stop?.isNow ? (
                  <div>
                    <p className="text-[11px] tracking-[0.34em] text-starlight">
                      NOW
                    </p>
                    <p className="mt-6 font-display text-[clamp(2.6rem,9vw,6.5rem)] leading-[0.9]">
                      You are {stop.age}
                    </p>
                    <p
                      aria-live="polite"
                      className="mt-8 font-display text-[clamp(3rem,12vw,8rem)] leading-none tracking-[0.06em] text-muted"
                    >
                      {year}
                    </p>
                    <p className="mt-10 max-w-sm font-display text-xl italic text-muted sm:text-2xl">
                      This is the world you are living in.
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="font-display text-[clamp(2.6rem,9vw,6rem)] leading-[0.9]">
                      You were {selectedAge}
                    </p>
                    <p
                      aria-live="polite"
                      className="mt-8 font-display text-[clamp(3rem,12vw,8rem)] leading-none tracking-[0.06em] text-muted"
                    >
                      {year}
                    </p>
                    {snapshot.atmosphere ? (
                      <p className="mt-10 max-w-sm font-display text-xl italic text-muted sm:text-2xl">
                        {snapshot.atmosphere}
                      </p>
                    ) : null}
                  </div>
                )}
              </div>

              <AgeSnapshotView snapshot={snapshot} priorityMedia />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
