import { SourceCaption } from "@/components/experience/SourceCaption";
import type { EventItem } from "@/data/worldSnapshot";

export function WorldEvent({ event }: { event: EventItem }) {
  return (
    <article className="border-t border-line py-10">
      <p className="text-[11px] tracking-[0.28em] text-faint">{event.dateLabel}</p>
      <h3 className="mt-4 font-display text-2xl leading-tight sm:text-3xl">
        {event.title}
      </h3>
      <p className="mt-4 max-w-md text-base leading-7 text-muted">{event.body}</p>
      <SourceCaption source={event.source.source} note={event.citation} />
    </article>
  );
}
