"use client";

import { useRef, type KeyboardEvent } from "react";
import type { AgeStop } from "@/lib/ageSnapshots";

export function AgeSelector({
  stops,
  selectedAge,
  onSelect,
}: {
  stops: AgeStop[];
  selectedAge: number;
  onSelect: (age: number) => void;
}) {
  const buttonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const focusAge = (age: number) => {
    requestAnimationFrame(() => {
      buttonRefs.current.get(age)?.focus({ preventScroll: true });
    });
  };

  const move = (delta: number) => {
    const index = stops.findIndex((stop) => stop.age === selectedAge);
    if (index < 0) {
      return;
    }
    const next = stops[Math.min(stops.length - 1, Math.max(0, index + delta))];
    onSelect(next.age);
    focusAge(next.age);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      onSelect(stops[0].age);
      focusAge(stops[0].age);
    }
    if (event.key === "End") {
      event.preventDefault();
      const last = stops[stops.length - 1];
      onSelect(last.age);
      focusAge(last.age);
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Ages in your life"
      onKeyDown={onKeyDown}
      className="flex gap-5 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-8 [&::-webkit-scrollbar]:hidden"
    >
      {stops.map((stop) => {
        const selected = stop.age === selectedAge;
        const label = stop.isNow
          ? `Now, age ${stop.age}, year ${stop.year}`
          : `Age ${stop.age}, year ${stop.year}`;
        return (
          <button
            key={`${stop.label}-${stop.age}`}
            ref={(node) => {
              if (node) {
                buttonRefs.current.set(stop.age, node);
              } else {
                buttonRefs.current.delete(stop.age);
              }
            }}
            type="button"
            role="tab"
            id={`age-tab-${stop.age}`}
            aria-controls="age-snapshot-panel"
            aria-selected={selected}
            aria-label={label}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(stop.age)}
            className={`shrink-0 border-b pb-2 transition-[color,border-color,font-size] duration-300 ${
              selected
                ? "border-starlight font-display text-2xl tracking-[0.2em] text-starlight sm:text-3xl"
                : "border-transparent text-[12px] tracking-[0.34em] text-faint hover:text-muted"
            }`}
          >
            {stop.label}
          </button>
        );
      })}
    </div>
  );
}
