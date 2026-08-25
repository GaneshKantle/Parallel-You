import { DateTime } from "luxon";
import {
  WORLD_SNAPSHOT_BY_YEAR,
  type CultureItem,
  type EventItem,
  type MovieItem,
  type MusicItem,
  type TechItem,
  type YearSnapshotRecord,
} from "@/data/worldSnapshot";

export type TimelineBeat = {
  label: string;
  kind: "year" | "month" | "day" | "arrival" | "continues";
  emphasis: boolean;
};

export type WorldSnapshot = {
  birthYear: number;
  birthDisplayDate: string;
  timeline: TimelineBeat[];
  world: EventItem[];
  news: EventItem[];
  music: MusicItem[];
  movies: MovieItem[];
  technology: TechItem[];
  culture: CultureItem[];
  usedNearbyYear: number | null;
};

const PER_CATEGORY_CAP = 3;

function emptyRecord(year: number): YearSnapshotRecord {
  return {
    year,
    world: [],
    news: [],
    music: [],
    movies: [],
    technology: [],
    culture: [],
  };
}

function findRecord(year: number): {
  record: YearSnapshotRecord;
  usedNearbyYear: number | null;
} {
  const exact = WORLD_SNAPSHOT_BY_YEAR.find((row) => row.year === year);
  if (exact) {
    return { record: exact, usedNearbyYear: null };
  }

  const nearby = WORLD_SNAPSHOT_BY_YEAR.filter(
    (row) => Math.abs(row.year - year) <= 1,
  ).sort((a, b) => Math.abs(a.year - year) - Math.abs(b.year - year));

  if (nearby.length === 0) {
    return { record: emptyRecord(year), usedNearbyYear: null };
  }

  const chosen = nearby[0];
  return { record: chosen, usedNearbyYear: chosen.year };
}

function cap<T>(items: T[]): T[] {
  return items.slice(0, PER_CATEGORY_CAP);
}

function buildTimeline(isoDate: string, birthDisplayDate: string): TimelineBeat[] {
  const dt = DateTime.fromISO(isoDate, { zone: "utc" });
  const birthYear = dt.isValid ? dt.year : Number(isoDate.slice(0, 4));
  const monthLabel = dt.isValid
    ? dt.toFormat("LLLL").toUpperCase()
    : "THAT MONTH";

  return [
    { label: String(birthYear), kind: "year", emphasis: false },
    { label: monthLabel, kind: "month", emphasis: false },
    { label: birthDisplayDate, kind: "day", emphasis: true },
    { label: "YOUR ARRIVAL", kind: "arrival", emphasis: true },
    { label: "THE WORLD CONTINUES", kind: "continues", emphasis: false },
  ];
}

/**
 * Select a curated historical snapshot for a birth year.
 * Prefer exact year; fall back to ±1 year when the archive is thin.
 * Empty categories stay empty — never invent filler.
 */
export function getWorldSnapshot(
  isoDate: string,
  birthDisplayDate: string,
): WorldSnapshot {
  const birthYear = Number(isoDate.slice(0, 4));
  const { record, usedNearbyYear } = findRecord(birthYear);

  return {
    birthYear,
    birthDisplayDate,
    timeline: buildTimeline(isoDate, birthDisplayDate),
    world: cap(record.world),
    news: cap(record.news),
    music: cap(record.music),
    movies: cap(record.movies),
    technology: cap(record.technology),
    culture: cap(record.culture),
    usedNearbyYear,
  };
}
