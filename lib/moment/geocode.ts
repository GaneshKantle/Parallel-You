import { sourced, type Sourced } from "@/lib/sourced";

export type GeoPlace = {
  name: string;
  country: string | null;
  latitude: number;
  longitude: number;
  timezone: string | null;
  label: string;
};

type OpenMeteoResult = {
  name?: string;
  country?: string;
  admin1?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
};

type OpenMeteoResponse = {
  results?: OpenMeteoResult[];
};

function parseQuery(location: string): { name: string; countryHint: string | null } {
  const trimmed = location.trim();
  const comma = trimmed.indexOf(",");
  if (comma === -1) {
    return { name: trimmed, countryHint: null };
  }
  return {
    name: trimmed.slice(0, comma).trim(),
    countryHint: trimmed.slice(comma + 1).trim() || null,
  };
}

function labelFor(result: OpenMeteoResult): string {
  const parts = [result.name, result.admin1, result.country].filter(
    (part): part is string => Boolean(part && part.length > 0),
  );
  const unique = [...new Set(parts)];
  return unique.join(", ");
}

function scoreResult(result: OpenMeteoResult, countryHint: string | null): number {
  if (!countryHint || !result.country) {
    return 0;
  }
  const hint = countryHint.toLowerCase();
  const country = result.country.toLowerCase();
  if (country === hint) {
    return 3;
  }
  if (country.includes(hint) || hint.includes(country)) {
    return 2;
  }
  return 0;
}

export async function geocodeLocation(
  location: string,
): Promise<Sourced<GeoPlace | null>> {
  const { name, countryHint } = parseQuery(location);
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", name);
  url.searchParams.set("count", "10");
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 },
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      return sourced(null, "api", "The location lookup could not be completed.");
    }
    const body = (await response.json()) as OpenMeteoResponse;
    const results = body.results ?? [];
    if (results.length === 0) {
      return sourced(null, "api", "No matching place was found.");
    }

    const ranked = [...results].sort(
      (a, b) => scoreResult(b, countryHint) - scoreResult(a, countryHint),
    );
    const best = ranked[0];
    if (
      typeof best.latitude !== "number" ||
      typeof best.longitude !== "number" ||
      !best.name
    ) {
      return sourced(null, "api", "No matching place was found.");
    }

    return sourced(
      {
        name: best.name,
        country: best.country ?? null,
        latitude: best.latitude,
        longitude: best.longitude,
        timezone: best.timezone ?? null,
        label: labelFor(best),
      },
      "api",
      "Place and timezone from Open-Meteo geocoding.",
    );
  } catch {
    return sourced(null, "api", "The location lookup could not be completed.");
  }
}
