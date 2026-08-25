import { eventsInRange, type WorldEntry } from "@/lib/data/world-by-year";

export type TimelineBeat = {
  age: number;
  year: number;
  entry: WorldEntry;
};

export function timelineForLife(birthYear: number, ageYears: number): TimelineBeat[] {
  const nowYear = birthYear + ageYears;
  const events = eventsInRange(birthYear, nowYear);
  const ages = new Set<number>();
  for (let age = 0; age <= ageYears; age += 5) {
    ages.add(age);
  }
  ages.add(Math.max(0, ageYears));

  const beats: TimelineBeat[] = [];
  const used = new Set<string>();

  for (const age of [...ages].sort((a, b) => a - b)) {
    const year = birthYear + age;
    const match =
      events.find((entry) => entry.year === year && !used.has(key(entry))) ??
      events.find(
        (entry) => Math.abs(entry.year - year) <= 2 && !used.has(key(entry)),
      );
    if (!match) {
      continue;
    }
    used.add(key(match));
    beats.push({ age: match.year - birthYear, year: match.year, entry: match });
  }

  return beats;
}

function key(entry: WorldEntry): string {
  return `${entry.year}:${entry.title}`;
}
