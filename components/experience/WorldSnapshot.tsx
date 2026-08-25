import { SourceCaption } from "@/components/experience/SourceCaption";
import type { WorldEntry } from "@/lib/data/world-by-year";

export function WorldSnapshot({
  year,
  entries,
}: {
  year: number;
  entries: WorldEntry[];
}) {
  return (
    <section className="px-6 py-32 sm:px-12 lg:px-20">
      <p className="text-[11px] tracking-[0.42em] text-faint">
        THE WORLD WHEN YOU ARRIVED
      </p>
      <h2 className="mt-6 font-display text-[clamp(2.1rem,6vw,4.5rem)] leading-[1.05]">
        The world
        <br />
        when you arrived
      </h2>
      <p className="mt-6 max-w-lg text-sm leading-7 text-muted">
        A historical snapshot around {year}. Only documented public events are
        shown. Missing categories mean we do not have a sourced note for that
        year — not that nothing happened.
      </p>

      {entries.length === 0 ? (
        <p className="mt-16 max-w-md text-muted">
          The archive for this year is still thin. We would rather leave it
          empty than invent a scene.
        </p>
      ) : (
        <ol className="mt-20 max-w-2xl space-y-20">
          {entries.map((entry) => (
            <li key={`${entry.year}-${entry.title}`}>
              <p className="text-[11px] tracking-[0.34em] text-starlight">
                {entry.category}
              </p>
              {entry.year !== year ? (
                <p className="mt-3 text-[11px] tracking-[0.2em] text-faint">
                  Nearby: {entry.year}
                </p>
              ) : null}
              <h3 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
                {entry.title}
              </h3>
              <p className="mt-4 max-w-md text-base leading-7 text-muted">
                {entry.body}
              </p>
              <SourceCaption
                source={entry.source.source}
                note={entry.citation}
              />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
