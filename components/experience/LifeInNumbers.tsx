"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { SourceCaption } from "@/components/experience/SourceCaption";
import { formatInteger } from "@/lib/format";
import type { LifeNumbersData } from "@/lib/moment/life-numbers";
import type { Sourced } from "@/lib/sourced";

export function LifeInNumbers({ numbers }: { numbers: LifeNumbersData }) {
  const items: Array<{
    sourced: Sourced<number>;
    label: string;
    decimals?: number;
  }> = [
    { sourced: numbers.days, label: "Days alive" },
    { sourced: numbers.hours, label: "Hours" },
    { sourced: numbers.minutes, label: "Minutes" },
    { sourced: numbers.seconds, label: "Seconds" },
    { sourced: numbers.sunsets, label: "Sunsets experienced" },
    { sourced: numbers.orbits, label: "Trips around the Sun", decimals: 3 },
    { sourced: numbers.heartbeats, label: "Heartbeats" },
    { sourced: numbers.breaths, label: "Breaths" },
  ];

  return (
    <section className="px-6 py-24 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">LIFE IN NUMBERS</p>
      <div className="mt-8 space-y-28 sm:space-y-40">
        {items.map((item) => (
          <NumberBlock
            key={item.label}
            value={item.sourced.value}
            label={item.label}
            source={item.sourced.source}
            note={item.sourced.note}
            decimals={item.decimals}
          />
        ))}
      </div>
    </section>
  );
}

function NumberBlock({
  value,
  label,
  source,
  note,
  decimals = 0,
}: {
  value: number;
  label: string;
  source: Sourced<number>["source"];
  note?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const display = useCountUp(inView ? value : 0, reduced || !inView, decimals);

  return (
    <div ref={ref}>
      <p className="font-display text-[clamp(3.2rem,12vw,8.5rem)] leading-none tracking-[-0.04em]">
        {decimals > 0 ? display : formatInteger(Number(display))}
      </p>
      <p className="mt-6 text-[12px] tracking-[0.34em] text-muted">{label}</p>
      <SourceCaption source={source} note={note} />
    </div>
  );
}

function useCountUp(target: number, skip: boolean, decimals: number): string {
  const [value, setValue] = useState(skip ? target : 0);

  useEffect(() => {
    if (skip) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [target, skip]);

  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return String(Math.round(value));
}
