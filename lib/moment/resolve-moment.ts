import { DateTime } from "luxon";
import type { BirthMomentInput } from "@/lib/birth-moment";
import { formatDisplayDate, formatDisplayTime, formatUtcOffset } from "@/lib/format";
import { geocodeLocation } from "@/lib/moment/geocode";

export type BirthMoment = {
  date: string;
  time: string;
  city: string;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
  timezone: string | null;
  utcOffset: string | null;
  localDateTime: string | null;
  utcDateTime: string | null;
  dayOfWeek: string | null;
  displayDate: string;
  displayTime: string;
  locationLabel: string;
};

function splitTypedLocation(location: string): {
  city: string;
  country: string | null;
} {
  const trimmed = location.trim();
  const comma = trimmed.indexOf(",");
  if (comma === -1) {
    return { city: trimmed, country: null };
  }
  const city = trimmed.slice(0, comma).trim();
  const country = trimmed.slice(comma + 1).trim();
  return { city, country: country.length > 0 ? country : null };
}

function locationLabel(city: string, country: string | null): string {
  const parts = [city, country].filter((part): part is string => Boolean(part));
  return parts.join(", ").toUpperCase();
}

export async function resolveBirthMoment(
  input: BirthMomentInput,
): Promise<BirthMoment> {
  const place = await geocodeLocation(input.location);
  const typed = splitTypedLocation(input.location);
  const city = place.value?.name ?? typed.city;
  const country = place.value?.country ?? typed.country;
  const timezone = place.value?.timezone ?? null;
  const zone = timezone ?? "utc";

  const [year, month, day] = input.date.split("-").map(Number);
  const [hour, minute] = input.time.split(":").map(Number);

  const local = DateTime.fromObject(
    { year, month, day, hour, minute },
    { zone },
  );
  const zoneResolved = Boolean(timezone) && local.isValid;

  return {
    date: input.date,
    time: input.time,
    city,
    country,
    latitude: place.value?.latitude ?? null,
    longitude: place.value?.longitude ?? null,
    timezone,
    utcOffset: zoneResolved ? formatUtcOffset(local.toFormat("ZZ")) : null,
    localDateTime: zoneResolved ? local.toISO() : null,
    utcDateTime: zoneResolved ? local.toUTC().toISO() : null,
    dayOfWeek: local.isValid && zoneResolved ? local.toFormat("cccc") : null,
    displayDate: formatDisplayDate(input.date),
    displayTime: formatDisplayTime(input.time),
    locationLabel: locationLabel(city, country),
  };
}
