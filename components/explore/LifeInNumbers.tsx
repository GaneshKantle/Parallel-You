"use client";

import { useEffect, useState } from "react";
import { SourceCaption } from "@/components/experience/SourceCaption";
import { AnimatedNumber } from "@/components/explore/AnimatedNumber";
import {
  calculateSecondsAlive,
  type LifeNumbersData,
} from "@/lib/moment/life-numbers";

export function LifeInNumbers({
  numbers,
  birthUtcIso,
}: {
  numbers: LifeNumbersData;
  birthUtcIso: string | null;
}) {
  const [seconds, setSeconds] = useState(numbers.seconds.value);

  useEffect(() => {
    if (!birthUtcIso) {
      return;
    }
    const instant = new Date(birthUtcIso);
    if (Number.isNaN(instant.getTime())) {
      return;
    }
    setSeconds(calculateSecondsAlive(instant));
  }, [birthUtcIso]);

  return (
    <section>
      <div className="flex min-h-dvh flex-col justify-center px-6 sm:px-12 lg:px-20">
        <p className="text-[11px] tracking-[0.42em] text-faint">
          YOUR LIFE IN NUMBERS
        </p>
        <h2 className="mt-8 font-display text-[clamp(2.4rem,8vw,6rem)] leading-[0.95]">
          You are
        </h2>
      </div>

      <NumberBeat
        value={numbers.days.value}
        label="Days"
        source={numbers.days.source}
        note={numbers.days.note}
      />
      <NumberBeat
        value={numbers.hours.value}
        label="Hours"
        source={numbers.hours.source}
      />
      <NumberBeat
        value={numbers.minutes.value}
        label="Minutes"
        source={numbers.minutes.source}
      />
      <NumberBeat
        value={seconds}
        label="Seconds"
        source={numbers.seconds.source}
        note={numbers.seconds.note}
      />
      <NumberBeat
        value={numbers.sunrises.value}
        label="Sunrises"
        source={numbers.sunrises.source}
        note={numbers.sunrises.note}
        prefix="~"
        estimated
      />
      <NumberBeat
        value={numbers.orbits.value}
        label="Trips around the Sun"
        source={numbers.orbits.source}
        note={numbers.orbits.note}
        prefix="~"
        decimals={3}
        estimated
      />
      <NumberBeat
        value={numbers.heartbeats.value}
        label="Heartbeats"
        source={numbers.heartbeats.source}
        note={numbers.heartbeats.note}
        prefix="~"
        estimated
      />
      <NumberBeat
        value={numbers.breaths.value}
        label="Breaths"
        source={numbers.breaths.source}
        note={numbers.breaths.note}
        prefix="~"
        estimated
      />
      <NumberBeat
        value={numbers.sleepHours.value}
        label="Hours of sleep"
        source={numbers.sleepHours.source}
        note={numbers.sleepHours.note}
        prefix="~"
        estimated
      />
    </section>
  );
}

function NumberBeat({
  value,
  label,
  source,
  note,
  prefix = "",
  decimals = 0,
  estimated = false,
}: {
  value: number;
  label: string;
  source: LifeNumbersData["days"]["source"];
  note?: string;
  prefix?: string;
  decimals?: number;
  estimated?: boolean;
}) {
  return (
    <div className="flex min-h-dvh flex-col justify-center px-6 sm:px-12 lg:px-20">
      <AnimatedNumber value={value} decimals={decimals} prefix={prefix} />
      <p className="mt-8 text-[12px] tracking-[0.34em] text-muted">
        {estimated ? "Estimated " : ""}
        {label}
      </p>
      <SourceCaption source={source} note={note} />
    </div>
  );
}
