import { DateTime } from "luxon";
import { sourced, type Sourced } from "@/lib/sourced";

export const MEAN_HEART_RATE_BPM = 70;
export const MEAN_BREATHS_PER_MINUTE = 16;
export const MEAN_SLEEP_HOURS_PER_DAY = 8;
export const TROPICAL_YEAR_DAYS = 365.24219;

export type LifeNumbersData = {
  days: Sourced<number>;
  hours: Sourced<number>;
  minutes: Sourced<number>;
  seconds: Sourced<number>;
  sunrises: Sourced<number>;
  sunsets: Sourced<number>;
  orbits: Sourced<number>;
  heartbeats: Sourced<number>;
  breaths: Sourced<number>;
  sleepHours: Sourced<number>;
  ageYears: Sourced<number>;
};

function span(birthUtc: Date, now: Date) {
  const start = DateTime.fromJSDate(birthUtc, { zone: "utc" });
  const end = DateTime.fromJSDate(now, { zone: "utc" });
  return { start, end };
}

export function calculateDaysAlive(birthUtc: Date, now = new Date()): number {
  const { start, end } = span(birthUtc, now);
  return Math.max(0, Math.floor(end.diff(start, "days").days ?? 0));
}

export function calculateHoursAlive(birthUtc: Date, now = new Date()): number {
  const { start, end } = span(birthUtc, now);
  return Math.max(0, Math.floor(end.diff(start, "hours").hours ?? 0));
}

export function calculateMinutesAlive(birthUtc: Date, now = new Date()): number {
  const { start, end } = span(birthUtc, now);
  return Math.max(0, Math.floor(end.diff(start, "minutes").minutes ?? 0));
}

export function calculateSecondsAlive(birthUtc: Date, now = new Date()): number {
  const { start, end } = span(birthUtc, now);
  return Math.max(0, Math.floor(end.diff(start, "seconds").seconds ?? 0));
}

export function calculateAge(birthUtc: Date, now = new Date()): number {
  const { start, end } = span(birthUtc, now);
  return Math.max(0, Math.floor(end.diff(start, "years").years ?? 0));
}

export function estimateSunrises(daysAlive: number): number {
  return daysAlive;
}

export function estimateOrbits(birthUtc: Date, now = new Date()): number {
  const { start, end } = span(birthUtc, now);
  const daySpan = Math.max(0, end.diff(start, "days").days ?? 0);
  return Math.round((daySpan / TROPICAL_YEAR_DAYS) * 1000) / 1000;
}

export function estimateHeartbeats(minutesAlive: number): number {
  return minutesAlive * MEAN_HEART_RATE_BPM;
}

export function estimateBreaths(minutesAlive: number): number {
  return minutesAlive * MEAN_BREATHS_PER_MINUTE;
}

export function estimateSleepHours(daysAlive: number): number {
  return daysAlive * MEAN_SLEEP_HOURS_PER_DAY;
}

export function calculateLifeNumbers(
  birthUtc: Date,
  now = new Date(),
): LifeNumbersData {
  const days = calculateDaysAlive(birthUtc, now);
  const hours = calculateHoursAlive(birthUtc, now);
  const minutes = calculateMinutesAlive(birthUtc, now);
  const seconds = calculateSecondsAlive(birthUtc, now);
  const sunrises = estimateSunrises(days);

  return {
    days: sourced(
      days,
      "calculated",
      "Elapsed whole days from the birth instant to now.",
    ),
    hours: sourced(hours, "calculated"),
    minutes: sourced(minutes, "calculated"),
    seconds: sourced(seconds, "calculated"),
    sunrises: sourced(
      sunrises,
      "estimate",
      "Approximated as one sunrise per elapsed day. Polar days and travel are not modeled.",
    ),
    sunsets: sourced(
      sunrises,
      "estimate",
      "Approximated as one sunset per elapsed day. Polar days and travel are not modeled.",
    ),
    orbits: sourced(
      estimateOrbits(birthUtc, now),
      "estimate",
      "Elapsed tropical years around the Sun.",
    ),
    heartbeats: sourced(
      estimateHeartbeats(minutes),
      "estimate",
      `Using an average resting rate of ${MEAN_HEART_RATE_BPM} beats per minute. Not a medical measurement.`,
    ),
    breaths: sourced(
      estimateBreaths(minutes),
      "estimate",
      `Using an average of ${MEAN_BREATHS_PER_MINUTE} breaths per minute. Not a medical measurement.`,
    ),
    sleepHours: sourced(
      estimateSleepHours(days),
      "estimate",
      `Using an average of ${MEAN_SLEEP_HOURS_PER_DAY} hours of sleep per day. Not a measurement.`,
    ),
    ageYears: sourced(
      calculateAge(birthUtc, now),
      "calculated",
      "Completed years from the birth instant.",
    ),
  };
}

export function birthInstantFromMoment(args: {
  utcDateTime: string | null;
  date: string;
  time: string;
}): { instant: Date; usedFallbackUtc: boolean } {
  if (args.utcDateTime) {
    const parsed = new Date(args.utcDateTime);
    if (!Number.isNaN(parsed.getTime())) {
      return { instant: parsed, usedFallbackUtc: false };
    }
  }
  return {
    instant: new Date(`${args.date}T${args.time}:00Z`),
    usedFallbackUtc: true,
  };
}
