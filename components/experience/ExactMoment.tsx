import { SourceCaption } from "@/components/experience/SourceCaption";
import type { ExactMomentData } from "@/lib/moment/astronomy";

export function ExactMoment({ sky }: { sky: ExactMomentData }) {
  const rows = [
    { label: "Moon", value: sky.moonPhase.value, meta: sky.moonPhase },
    {
      label: "Illumination",
      value:
        sky.moonIllumination.value !== null
          ? `${sky.moonIllumination.value}%`
          : null,
      meta: sky.moonIllumination,
    },
    { label: "Sunrise", value: sky.sunrise.value, meta: sky.sunrise },
    { label: "Sunset", value: sky.sunset.value, meta: sky.sunset },
    { label: "Day length", value: sky.dayLength.value, meta: sky.dayLength },
    { label: "Season", value: sky.season.value, meta: sky.season },
  ].filter((row) => row.value !== null);

  return (
    <section className="px-6 py-32 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">THE EXACT MOMENT</p>
      <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.05]">
        What the sky was doing
      </h2>
      <p className="mt-6 max-w-md text-sm leading-7 text-muted">
        These figures are calculated for the birthplace and civil time, not
        observed weather, and not a horoscope.
      </p>

      {rows.length === 0 ? (
        <p className="mt-16 max-w-md text-muted">
          The sky cannot be reconstructed until the birthplace can be placed on
          the Earth.
        </p>
      ) : (
        <ul className="mt-20 max-w-2xl space-y-0 divide-y divide-line">
          {rows.map((row) => (
            <li key={row.label} className="flex items-baseline justify-between gap-6 py-7">
              <span className="text-[11px] tracking-[0.28em] text-faint">
                {row.label}
              </span>
              <span className="text-right font-display text-2xl sm:text-3xl">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      )}

      {sky.moonPhase.note ? (
        <SourceCaption source={sky.moonPhase.source} note={sky.moonPhase.note} />
      ) : null}
    </section>
  );
}
