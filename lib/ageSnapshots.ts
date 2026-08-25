import { DateTime } from "luxon";
import { AGE_SNAPSHOTS, type AgeSnapshot, type SnapshotItem } from "@/data/ageSnapshots";
import { calculateAge } from "@/lib/moment/life-numbers";

const CANDIDATE_AGES = [1, 5, 10, 13, 16, 18, 21] as const;

export type AgeStop = {
  age: number;
  year: number;
  isNow: boolean;
  label: string;
};

export type EraPlate = {
  src: string;
  alt: string;
};

/** Calendar year when the user turned `age` (birthday-aware via Luxon). */
export function yearAtAge(birthUtc: Date, age: number): number {
  const at = DateTime.fromJSDate(birthUtc, { zone: "utc" }).plus({ years: age });
  return at.isValid ? at.year : birthUtc.getUTCFullYear() + age;
}

/**
 * Snapshot year for a stop. Historical ages use birth + age.
 * NOW uses the present calendar year — the world currently lived in.
 */
export function snapshotYearForStop(
  birthUtc: Date,
  stop: Pick<AgeStop, "age" | "isNow">,
  now = new Date(),
): number {
  if (stop.isNow) {
    return DateTime.fromJSDate(now, { zone: "utc" }).year;
  }
  return yearAtAge(birthUtc, stop.age);
}

export function buildAgeStops(birthUtc: Date, now = new Date()): AgeStop[] {
  const ageNow = calculateAge(birthUtc, now);
  const stops: AgeStop[] = [];

  for (const age of CANDIDATE_AGES) {
    if (age >= ageNow) {
      continue;
    }
    stops.push({
      age,
      year: yearAtAge(birthUtc, age),
      isNow: false,
      label: String(age).padStart(2, "0"),
    });
  }

  stops.push({
    age: ageNow,
    year: DateTime.fromJSDate(now, { zone: "utc" }).year,
    isNow: true,
    label: "NOW",
  });

  return stops;
}

export function getAgeSnapshot(year: number): AgeSnapshot {
  return (
    AGE_SNAPSHOTS.find((row) => row.year === year) ?? {
      year,
    }
  );
}

export function eraPlateForYear(year: number): EraPlate {
  if (year < 2000) {
    return {
      src: "/age/era-1990s.svg",
      alt: "Abstract time-capsule plate for a late-twentieth-century screen era",
    };
  }
  if (year < 2010) {
    return {
      src: "/age/era-2000s.svg",
      alt: "Abstract time-capsule plate for an early-2000s desktop era",
    };
  }
  if (year < 2020) {
    return {
      src: "/age/era-2010s.svg",
      alt: "Abstract time-capsule plate for a mid-2010s phone-screen era",
    };
  }
  return {
    src: "/age/era-2020s.svg",
    alt: "Abstract time-capsule plate for a 2020s video-call era",
  };
}

export function leadVisualForSnapshot(snapshot: AgeSnapshot): SnapshotItem {
  if (snapshot.lead?.imageSrc) {
    return snapshot.lead;
  }
  const plate = eraPlateForYear(snapshot.year);
  return {
    title: snapshot.lead?.title ?? "",
    body: snapshot.lead?.body,
    citation:
      snapshot.lead?.citation ??
      "Abstract era plate — visual atmosphere, not a photograph of a specific event.",
    imageSrc: plate.src,
    imageAlt: plate.alt,
  };
}

export function snapshotHasContent(snapshot: AgeSnapshot): boolean {
  return Boolean(
    snapshot.technology?.length ||
      snapshot.internet?.length ||
      snapshot.music?.length ||
      snapshot.movies?.length ||
      snapshot.games?.length ||
      snapshot.culture?.length ||
      snapshot.world?.length,
  );
}

export function atmosphereTint(year: number): string {
  if (year < 2000) {
    return "rgba(42, 34, 24, 0.55)";
  }
  if (year < 2010) {
    return "rgba(16, 24, 32, 0.55)";
  }
  if (year < 2020) {
    return "rgba(26, 16, 24, 0.55)";
  }
  return "rgba(12, 18, 20, 0.55)";
}
