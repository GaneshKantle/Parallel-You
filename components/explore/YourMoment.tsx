import { formatCoordinates } from "@/lib/format";
import type { BirthMoment } from "@/lib/moment/resolve-moment";

export function YourMoment({ moment }: { moment: BirthMoment }) {
  const meta = [moment.dayOfWeek?.toUpperCase(), moment.utcOffset]
    .filter((part): part is string => Boolean(part))
    .join(" · ");

  return (
    <section className="flex min-h-dvh flex-col justify-center px-6 py-28 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">YOUR MOMENT</p>
      <h1 className="mt-10 font-display text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.03em]">
        {moment.displayDate}
      </h1>
      <p className="mt-6 font-display text-[clamp(1.6rem,4.2vw,3rem)] tracking-[0.1em] text-muted">
        {moment.displayTime}
      </p>
      <p className="mt-10 text-sm uppercase tracking-[0.28em] text-parchment">
        {moment.locationLabel}
      </p>
      {meta ? (
        <p className="mt-6 text-[12px] tracking-[0.28em] text-faint">{meta}</p>
      ) : null}
      {moment.latitude !== null && moment.longitude !== null ? (
        <p className="mt-16 text-[11px] tracking-[0.22em] text-faint">
          {formatCoordinates(moment.latitude, moment.longitude)}
        </p>
      ) : null}
    </section>
  );
}
