export const BIRTH_MOMENT_STORAGE_KEY = "parallel-you:birth-moment";

export type BirthMomentInput = {
  date: string;
  time: string;
  location: string;
};

export function isBirthMomentInput(
  value: unknown,
): value is BirthMomentInput {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.date === "string" &&
    typeof record.time === "string" &&
    typeof record.location === "string"
  );
}

export function toSearchParams(input: BirthMomentInput): string {
  const params = new URLSearchParams();
  params.set("d", input.date);
  params.set("t", input.time);
  params.set("loc", input.location);
  return params.toString();
}

export function fromSearchParams(
  params: URLSearchParams,
): BirthMomentInput | null {
  const date = params.get("d");
  const time = params.get("t");
  const location = params.get("loc");
  if (!date || !time || !location) {
    return null;
  }
  return { date, time, location: location.trim() };
}

export function encodeMomentParam(input: BirthMomentInput): string {
  const json = JSON.stringify({
    date: input.date,
    time: input.time,
    location: input.location,
  });
  return bytesToBase64Url(new TextEncoder().encode(json));
}

export function decodeMomentParam(value: string): BirthMomentInput | null {
  try {
    const json = new TextDecoder().decode(base64UrlToBytes(value));
    const parsed: unknown = JSON.parse(json);
    if (!isBirthMomentInput(parsed)) {
      return null;
    }
    return {
      date: parsed.date,
      time: parsed.time,
      location: parsed.location.trim(),
    };
  } catch {
    return null;
  }
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  const base64 =
    typeof btoa === "function"
      ? btoa(binary)
      : Buffer.from(bytes).toString("base64");
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
  const base64 = `${padded}${pad}`;
  const binary =
    typeof atob === "function"
      ? atob(base64)
      : Buffer.from(base64, "base64").toString("binary");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function persistBirthMoment(input: BirthMomentInput): void {
  sessionStorage.setItem(BIRTH_MOMENT_STORAGE_KEY, JSON.stringify(input));
}

export function readBirthMoment(): BirthMomentInput | null {
  const raw = sessionStorage.getItem(BIRTH_MOMENT_STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return isBirthMomentInput(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
