import { DateTime } from "luxon";

export function formatDisplayDate(isoDate: string): string {
  const dt = DateTime.fromISO(isoDate, { zone: "utc" });
  if (!dt.isValid) {
    return isoDate;
  }
  return dt.toFormat("d LLLL yyyy").toUpperCase();
}

export function formatDisplayTime(hhmm: string): string {
  const dt = DateTime.fromFormat(hhmm, "HH:mm", { zone: "utc" });
  if (!dt.isValid) {
    return hhmm;
  }
  return dt.toFormat("hh:mm a").toUpperCase();
}

export function formatUtcOffset(offset: string): string {
  return `UTC ${offset}`;
}

export function formatCoordinates(lat: number, lng: number): string {
  const latHem = lat >= 0 ? "N" : "S";
  const lngHem = lng >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(2)}° ${latHem}  ${Math.abs(lng).toFixed(2)}° ${lngHem}`;
}

export function formatInteger(value: number): string {
  return Math.round(value).toLocaleString("en-US");
}

export function formatUtcInstant(iso: string): string | null {
  const dt = DateTime.fromISO(iso, { setZone: true }).toUTC();
  if (!dt.isValid) {
    return null;
  }
  return `${dt.toFormat("d LLLL yyyy, HH:mm")} UTC`.toUpperCase();
}

export function formatHoursMinutes(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (h <= 0) {
    return `${m} minutes`;
  }
  return `${h} hours ${m} minutes`;
}
