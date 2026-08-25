import { DateTime } from "luxon";
import {
  TIMELINE_EVENTS,
  type TimelineCategory,
  type TimelineEvent,
} from "@/data/timelineEvents";
import { calculateAge } from "@/lib/moment/life-numbers";
import type { DataSource } from "@/lib/sourced";

export type LifeBeatKind = "born" | "history" | "now";

export type LifeTimelineBeat = {
  kind: LifeBeatKind;
  year: number;
  age: number;
  title: string;
  description: string;
  category: TimelineCategory | "LIFE";
  sourceNote: string;
  dataSource: DataSource;
  eventId?: string;
};

const HISTORICAL_CAP = 8;

export function currentAge(birthUtc: Date, now = new Date()): number {
  return calculateAge(birthUtc, now);
}

function milestoneAges(age: number): number[] {
  const ages: number[] = [];
  const last = Math.floor(age / 5) * 5;
  for (let a = 0; a <= last; a += 5) {
    ages.push(a);
  }
  return ages;
}

function pickEvent(
  targetYear: number,
  usedIds: Set<string>,
  recentCategories: TimelineCategory[],
): TimelineEvent | null {
  const window = TIMELINE_EVENTS.filter(
    (event) =>
      event.year >= targetYear - 1 &&
      event.year <= targetYear + 1 &&
      !usedIds.has(event.id),
  );
  if (window.length === 0) {
    return null;
  }

  const high = window.filter((event) => event.importance === "high");
  const pool = high.length > 0 ? high : window;
  const mixed = pool.filter(
    (event) => !recentCategories.includes(event.category),
  );
  return mixed[0] ?? pool[0] ?? null;
}

/**
 * Build a curated lifetime timeline from birth instant to now.
 * Age 0 is always the birth beat. Historical picks sit on 5-year marks.
 * NOW is always last and never invents a news item.
 */
export function buildLifeTimeline(
  birthUtc: Date,
  now = new Date(),
): LifeTimelineBeat[] {
  const birth = DateTime.fromJSDate(birthUtc, { zone: "utc" });
  const present = DateTime.fromJSDate(now, { zone: "utc" });
  const birthYear = birth.isValid ? birth.year : birthUtc.getUTCFullYear();
  const age = currentAge(birthUtc, now);
  const nowYear = present.isValid ? present.year : now.getUTCFullYear();

  const beats: LifeTimelineBeat[] = [
    {
      kind: "born",
      year: birthYear,
      age: 0,
      title: "You entered the world.",
      description: "A life began. History was already underway.",
      category: "LIFE",
      sourceNote: "Calculated from the submitted birth date.",
      dataSource: "calculated",
    },
  ];

  const usedIds = new Set<string>();
  const recentCategories: TimelineCategory[] = [];
  let historicalCount = 0;

  for (const milestoneAge of milestoneAges(age)) {
    if (milestoneAge === 0) {
      continue;
    }
    if (historicalCount >= HISTORICAL_CAP) {
      break;
    }
    const targetYear = birthYear + milestoneAge;
    const event = pickEvent(targetYear, usedIds, recentCategories);
    if (!event) {
      continue;
    }
    usedIds.add(event.id);
    recentCategories.push(event.category);
    if (recentCategories.length > 2) {
      recentCategories.shift();
    }
    historicalCount += 1;
    beats.push({
      kind: "history",
      year: event.year,
      age: milestoneAge,
      title: event.title,
      description: event.description,
      category: event.category,
      sourceNote: event.source,
      dataSource: "historical",
      eventId: event.id,
    });
  }

  beats.push({
    kind: "now",
    year: nowYear,
    age,
    title: "You are here.",
    description: "The timeline is still being written.",
    category: "LIFE",
    sourceNote: "Present moment, calculated from today.",
    dataSource: "calculated",
  });

  return beats;
}
