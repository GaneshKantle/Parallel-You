import { DateTime } from "luxon";
import type { BirthMomentInput } from "@/lib/birth-moment";
import { formatDisplayDate, formatDisplayTime } from "@/lib/format";
import { sourced, type Sourced } from "@/lib/sourced";
import { calculateExactMoment, type ExactMomentData } from "@/lib/moment/astronomy";
import { geocodeLocation } from "@/lib/moment/geocode";
import { calculateLifeNumbers, type LifeNumbersData } from "@/lib/moment/life-numbers";
import { snapshotForYear, type WorldEntry } from "@/lib/data/world-by-year";
import { timelineForLife, type TimelineBeat } from "@/lib/data/timeline-events";

export type ResolvedMoment = {
  input: BirthMomentInput;
  displayDate: string;
  displayTime: string;
  locationLabel: string;
  weekday: Sourced<string | null>;
  timezone: Sourced<string | null>;
  coordinates: Sourced<{ lat: number; lng: number } | null>;
  utcIso: Sourced<string | null>;
  localDescription: string;
};

export type ExperienceData = {
  moment: ResolvedMoment;
  sky: ExactMomentData;
  numbers: LifeNumbersData;
  world: WorldEntry[];
  timeline: TimelineBeat[];
  birthYear: number;
};

export async function resolveExperience(
  input: BirthMomentInput,
): Promise<ExperienceData> {
  const place = await geocodeLocation(input.location);
  const zone = place.value?.timezone ?? "utc";
  const zoneKnown = Boolean(place.value?.timezone);

  const [year, month, day] = input.date.split("-").map(Number);
  const [hour, minute] = input.time.split(":").map(Number);

  const local = DateTime.fromObject(
    { year, month, day, hour, minute },
    { zone },
  );

  const valid = local.isValid;
  const utcIso = valid ? local.toUTC().toISO() : null;
  const birthUtc = valid ? local.toUTC().toJSDate() : new Date(`${input.date}T${input.time}:00Z`);
  const birthYear = year;

  const weekday = valid
    ? sourced(local.toFormat("cccc"), "calculated")
    : sourced(null, "placeholder", "The local civil time could not be constructed.");

  const timezone: Sourced<string | null> = zoneKnown
    ? sourced(place.value?.timezone ?? null, "api", place.note)
    : sourced(
        null,
        place.value ? "placeholder" : "api",
        place.note ?? "Timezone needs a resolved place.",
      );

  const coordinates: Sourced<{ lat: number; lng: number } | null> = place.value
    ? sourced(
        { lat: place.value.latitude, lng: place.value.longitude },
        "api",
        place.note,
      )
    : sourced(null, "api", place.note);

  const locationLabel = place.value?.label ?? input.location;

  const moment: ResolvedMoment = {
    input,
    displayDate: formatDisplayDate(input.date),
    displayTime: formatDisplayTime(input.time),
    locationLabel,
    weekday,
    timezone,
    coordinates,
    utcIso: sourced(
      utcIso,
      zoneKnown && valid ? "calculated" : "placeholder",
      zoneKnown
        ? "Converted with IANA timezone rules via Luxon."
        : "UTC conversion needs a resolved timezone.",
    ),
    localDescription: zoneKnown
      ? `Local time in ${place.value?.timezone}`
      : "Local time as entered",
  };

  const sky = calculateExactMoment({
    instant: birthUtc,
    latitude: place.value?.latitude ?? null,
    longitude: place.value?.longitude ?? null,
    zone,
  });

  const numbers = calculateLifeNumbers(birthUtc);
  const world = snapshotForYear(birthYear);
  const ageYears = Math.max(
    0,
    Math.floor(DateTime.utc().diff(DateTime.fromJSDate(birthUtc, { zone: "utc" }), "years").years ?? 0),
  );
  const timeline = timelineForLife(birthYear, ageYears);

  return { moment, sky, numbers, world, timeline, birthYear };
}
