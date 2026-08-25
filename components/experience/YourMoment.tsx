import { formatCoordinates } from "@/lib/format";
import type { ResolvedMoment } from "@/lib/moment/resolve";

export function YourMoment({ moment }: { moment: ResolvedMoment }) {
  return (
    <section className="px-6 py-32 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">YOUR MOMENT</p>
      <h2 className="mt-8 font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.95]">
        {moment.displayDate}
      </h2>
      <p className="mt-5 font-display text-3xl tracking-[0.1em] text-muted sm:text-5xl">
        {moment.displayTime}
      </p>
      <p className="mt-8 text-sm uppercase tracking-[0.28em] text-parchment">
        {moment.locationLabel}
      </p>

      <dl className="mt-20 grid max-w-xl gap-10 sm:grid-cols-2">
        {moment.weekday.value ? (
          <Item term="Day" detail={moment.weekday.value} />
        ) : null}
        {moment.timezone.value ? (
          <Item term="Timezone" detail={moment.timezone.value} />
        ) : null}
        {moment.coordinates.value ? (
          <Item
            term="Coordinates"
            detail={formatCoordinates(
              moment.coordinates.value.lat,
              moment.coordinates.value.lng,
            )}
          />
        ) : null}
        <Item term="Local" detail={moment.localDescription} />
      </dl>
    </section>
  );
}

function Item({ term, detail }: { term: string; detail: string }) {
  return (
    <div>
      <dt className="text-[11px] tracking-[0.28em] text-faint">{term}</dt>
      <dd className="mt-3 text-lg text-parchment">{detail}</dd>
    </div>
  );
}
