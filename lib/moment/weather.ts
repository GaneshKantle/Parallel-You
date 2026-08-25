import { sourced, type Sourced } from "@/lib/sourced";

export type WeatherSnapshot = {
  temperatureC: number;
  condition: string;
  humidity: number;
  windKph: number;
};

export type HistoricalWeatherQuery = {
  lat: number | null;
  lng: number | null;
  utcDateTime: string | null;
};

/**
 * Historical weather adapter.
 * Replace the body with an archive API (for example Open-Meteo) later.
 * Do not invent temperatures or conditions here.
 */
export async function getHistoricalWeather(
  _query: HistoricalWeatherQuery,
): Promise<Sourced<WeatherSnapshot | null>> {
  return sourced(
    null,
    "unavailable",
    "No historical weather archive is connected yet.",
  );
}
