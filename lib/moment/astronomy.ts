import * as SunCalc from "suncalc";
import { DateTime } from "luxon";
import { sourced, type Sourced } from "@/lib/sourced";

const SYNODIC_MONTH_DAYS = 29.53059;

export type ExactMomentData = {
  moonPhase: Sourced<string | null>;
  moonIllumination: Sourced<number | null>;
  moonAge: Sourced<number | null>;
  sunrise: Sourced<string | null>;
  sunset: Sourced<string | null>;
  dayLength: Sourced<string | null>;
  solarNoon: Sourced<string | null>;
  season: Sourced<string | null>;
};

function moonPhaseName(phase: number): string {
  if (phase < 0.0625 || phase >= 0.9375) return "New Moon";
  if (phase < 0.1875) return "Waxing Crescent";
  if (phase < 0.3125) return "First Quarter";
  if (phase < 0.4375) return "Waxing Gibbous";
  if (phase < 0.5625) return "Full Moon";
  if (phase < 0.6875) return "Waning Gibbous";
  if (phase < 0.8125) return "Last Quarter";
  return "Waning Crescent";
}

function formatLocalTime(date: Date, zone: string): string | null {
  const dt = DateTime.fromJSDate(date, { zone });
  if (!dt.isValid) {
    return null;
  }
  return dt.toFormat("hh:mm a").toUpperCase();
}

function meteorologicalSeason(month: number, latitude: number): string {
  const south = latitude < 0;
  if (month >= 3 && month <= 5) return south ? "Autumn" : "Spring";
  if (month >= 6 && month <= 8) return south ? "Winter" : "Summer";
  if (month >= 9 && month <= 11) return south ? "Spring" : "Autumn";
  return south ? "Summer" : "Winter";
}

function formatDayLength(sunrise: Date, sunset: Date): string | null {
  const ms = sunset.getTime() - sunrise.getTime();
  if (!Number.isFinite(ms) || ms <= 0) {
    return null;
  }
  const totalMinutes = Math.round(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours} hours ${minutes} minutes`;
}

function validDate(value: Date | null | undefined): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

export function calculateExactMoment(args: {
  instant: Date;
  latitude: number | null;
  longitude: number | null;
  zone: string;
}): ExactMomentData {
  const { instant, latitude, longitude, zone } = args;
  const unavailable = sourced(
    null,
    "unavailable",
    "Needs a resolved birthplace.",
  );

  if (latitude === null || longitude === null) {
    return {
      moonPhase: unavailable,
      moonIllumination: unavailable,
      moonAge: unavailable,
      sunrise: unavailable,
      sunset: unavailable,
      dayLength: unavailable,
      solarNoon: unavailable,
      season: unavailable,
    };
  }

  const illumination = SunCalc.getMoonIllumination(instant);
  const times = SunCalc.getTimes(instant, latitude, longitude);
  const sunrise = validDate(times.sunrise)
    ? formatLocalTime(times.sunrise, zone)
    : null;
  const sunset = validDate(times.sunset)
    ? formatLocalTime(times.sunset, zone)
    : null;
  const solarNoon = validDate(times.solarNoon)
    ? formatLocalTime(times.solarNoon, zone)
    : null;
  const dayLength =
    validDate(times.sunrise) && validDate(times.sunset)
      ? formatDayLength(times.sunrise, times.sunset)
      : null;

  const local = DateTime.fromJSDate(instant, { zone });
  const month = local.isValid ? local.month : instant.getUTCMonth() + 1;
  const moonAgeDays =
    Math.round(illumination.phase * SYNODIC_MONTH_DAYS * 10) / 10;

  return {
    moonPhase: sourced(
      moonPhaseName(illumination.phase),
      "calculated",
      "Moon phase from solar geometry at this instant (suncalc).",
    ),
    moonIllumination: sourced(
      Math.round(illumination.fraction * 1000) / 10,
      "calculated",
      "Illuminated fraction of the moon’s disk.",
    ),
    moonAge: sourced(
      moonAgeDays,
      "calculated",
      "Approximate age in the synodic month (phase × 29.53 days).",
    ),
    sunrise: sourced(
      sunrise,
      sunrise ? "calculated" : "unavailable",
      sunrise
        ? "Local sunrise at the birthplace on that date."
        : "Sunrise is not defined at this latitude on that date.",
    ),
    sunset: sourced(
      sunset,
      sunset ? "calculated" : "unavailable",
      sunset
        ? "Local sunset at the birthplace on that date."
        : "Sunset is not defined at this latitude on that date.",
    ),
    dayLength: sourced(
      dayLength,
      dayLength ? "calculated" : "unavailable",
      dayLength ? "Sunset minus sunrise." : "Day length could not be calculated.",
    ),
    solarNoon: sourced(
      solarNoon,
      solarNoon ? "calculated" : "unavailable",
      solarNoon
        ? "Local solar noon at the birthplace on that date."
        : "Solar noon could not be calculated.",
    ),
    season: sourced(
      meteorologicalSeason(month, latitude),
      "calculated",
      "Meteorological season for this hemisphere.",
    ),
  };
}
