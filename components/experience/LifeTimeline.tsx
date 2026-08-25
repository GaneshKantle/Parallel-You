import type { TimelineBeat } from "@/lib/data/timeline-events";

export function LifeTimeline({ beats }: { beats: TimelineBeat[] }) {
  return (
    <section className="px-6 py-32 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">
        YOUR LIFE ALONGSIDE HISTORY
      </p>
      <h2 className="mt-6 max-w-xl font-display text-[clamp(2.1rem,6vw,4.25rem)] leading-[1.05]">
        Your life
        <br />
        alongside history
      </h2>
      <p className="mt-6 max-w-lg text-sm leading-7 text-muted">
        Public events that fall inside your lifetime. They are not about you.
        They simply happened while you were here.
      </p>

      {beats.length === 0 ? (
        <p className="mt-16 text-muted">
          No sourced timeline events fall in this span yet.
        </p>
      ) : (
        <ol className="relative mt-20 max-w-xl border-l border-line pl-8 sm:pl-12">
          {beats.map((beat) => (
            <li key={`${beat.year}-${beat.entry.title}`} className="relative pb-16 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-starlight sm:-left-[calc(3rem+5px)]"
              />
              <p className="text-[11px] tracking-[0.28em] text-faint">
                AGE {beat.age}
                <span className="mx-3 text-line">/</span>
                {beat.year}
              </p>
              <h3 className="mt-4 font-display text-2xl sm:text-3xl">
                {beat.entry.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{beat.entry.body}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
