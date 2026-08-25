import type { ReactNode } from "react";
import { AstronomyDisplay } from "@/components/explore/AstronomyDisplay";
import { MomentStat } from "@/components/explore/MomentStat";
import { SourceCaption } from "@/components/experience/SourceCaption";
import { formatCoordinates, formatUtcInstant } from "@/lib/format";
import type { ExactMomentData } from "@/lib/moment/astronomy";
import type { BirthMoment } from "@/lib/moment/resolve-moment";
import type { Sourced } from "@/lib/sourced";
import type { WeatherSnapshot } from "@/lib/moment/weather";

export function ExactMoment({
  moment,
  sky,
  weather,
}: {
  moment: BirthMoment;
  sky: ExactMomentData;
  weather: Sourced<WeatherSnapshot | null>;
}) {
  const utcDisplay = moment.utcDateTime
    ? formatUtcInstant(moment.utcDateTime)
    : null;

  const sunRows = [
    { label: "Sunrise", field: sky.sunrise },
    { label: "Sunset", field: sky.sunset },
    { label: "Day length", field: sky.dayLength },
    { label: "Solar noon", field: sky.solarNoon },
  ].filter((row) => row.field.value !== null);

  const timeRows = [
    moment.displayTime
      ? { label: "Local time", value: moment.displayTime }
      : null,
    utcDisplay ? { label: "UTC", value: utcDisplay } : null,
    moment.timezone
      ? { label: "Timezone", value: moment.timezone }
      : null,
    moment.dayOfWeek
      ? { label: "Day", value: moment.dayOfWeek }
      : null,
    sky.season.value
      ? { label: "Season", value: sky.season.value }
      : null,
  ].filter((row): row is { label: string; value: string } => row !== null);

  const locationRows = [
    { label: "City", value: moment.city },
    moment.country ? { label: "Country", value: moment.country } : null,
    moment.latitude !== null && moment.longitude !== null
      ? {
          label: "Coordinates",
          value: formatCoordinates(moment.latitude, moment.longitude),
        }
      : null,
  ].filter((row): row is { label: string; value: string } => row !== null);

  return (
    <section className="px-6 py-32 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">THE EXACT MOMENT</p>
      <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,5.4vw,3.9rem)] leading-[1.05]">
        What did Earth look like when you entered it?
      </h2>

      <div className="mt-24 space-y-28">
        {sky.moonPhase.value ? (
          <Band title="Moon" source={sky.moonPhase.source} note={sky.moonPhase.note}>
            <AstronomyDisplay
              phase={sky.moonPhase.value}
              illumination={sky.moonIllumination.value}
              ageDays={sky.moonAge.value}
            />
          </Band>
        ) : null}

        {sunRows.length > 0 ? (
          <Band title="Sun" source={sky.sunrise.source} note={sky.sunrise.note}>
            <dl className="divide-y divide-line border-t border-line">
              {sunRows.map((row) => (
                <MomentStat
                  key={row.label}
                  label={row.label}
                  value={row.field.value ?? ""}
                />
              ))}
            </dl>
          </Band>
        ) : null}

        {timeRows.length > 0 ? (
          <Band title="Time" source="calculated">
            <dl className="divide-y divide-line border-t border-line">
              {timeRows.map((row) => (
                <MomentStat key={row.label} label={row.label} value={row.value} />
              ))}
            </dl>
          </Band>
        ) : null}

        {locationRows.length > 0 ? (
          <Band title="Location" source={moment.latitude !== null ? "api" : "unavailable"}>
            <dl className="divide-y divide-line border-t border-line">
              {locationRows.map((row) => (
                <MomentStat key={row.label} label={row.label} value={row.value} />
              ))}
            </dl>
          </Band>
        ) : null}

        <Band title="Weather" source={weather.source} note={weather.note}>
          {weather.value ? (
            <dl className="divide-y divide-line border-t border-line">
              <MomentStat
                label="Temperature"
                value={`${weather.value.temperatureC}°C`}
              />
              <MomentStat label="Condition" value={weather.value.condition} />
              <MomentStat label="Humidity" value={`${weather.value.humidity}%`} />
              <MomentStat label="Wind" value={`${weather.value.windKph} km/h`} />
            </dl>
          ) : (
            <p className="max-w-md border-t border-line pt-8 text-sm leading-7 text-muted">
              Historical weather for this hour is not in this version.
            </p>
          )}
        </Band>
      </div>
    </section>
  );
}

function Band({
  title,
  source,
  note,
  children,
}: {
  title: string;
  source: Sourced<unknown>["source"];
  note?: string;
  children: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] tracking-[0.34em] text-starlight">{title}</p>
      <div className="mt-8">{children}</div>
      <SourceCaption source={source} note={note} />
    </div>
  );
}
