import Link from "next/link";
import type { ExperienceData } from "@/lib/moment/resolve";

export function ShareMoment({ data }: { data: ExperienceData }) {
  const moon = data.sky.moonPhase.value;
  const days = data.numbers.days.value;
  const snapshot = data.world[0];

  return (
    <section className="px-6 py-32 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">THIS WAS MY MOMENT</p>
      <article className="mx-auto mt-12 max-w-lg border border-line px-8 py-14 sm:px-12 sm:py-16">
        <p className="text-[11px] tracking-[0.42em] text-starlight">PARALLEL YOU</p>
        <h2 className="mt-8 font-display text-[clamp(2rem,6vw,3.6rem)] leading-[0.95]">
          {data.moment.displayDate}
        </h2>
        <p className="mt-4 font-display text-xl tracking-[0.12em] text-muted">
          {data.moment.displayTime}
        </p>
        <p className="mt-6 text-xs uppercase tracking-[0.28em] text-faint">
          {data.moment.locationLabel}
        </p>
        <div className="mt-12 space-y-6 border-t border-line pt-10 text-sm leading-7 text-muted">
          {moon ? <p>The moon was {moon.toLowerCase()}.</p> : null}
          <p>
            About {days.toLocaleString("en-US")} days of a life, so far.
            <span className="block text-[11px] tracking-[0.16em] text-faint uppercase mt-2">
              Calculated from the birth instant.
            </span>
          </p>
          {snapshot ? (
            <p>
              Around then: {snapshot.title}.
              <span className="block text-[11px] tracking-[0.16em] text-faint uppercase mt-2">
                Historical record — {snapshot.citation}
              </span>
            </p>
          ) : null}
        </div>
      </article>
      <p className="mx-auto mt-12 max-w-lg text-center">
        <Link
          href="/"
          className="text-[12px] tracking-[0.34em] text-starlight"
        >
          FIND YOURS →
        </Link>
      </p>
    </section>
  );
}
