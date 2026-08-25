import { WorldEvent } from "@/components/world/WorldEvent";
import type { EventItem } from "@/data/worldSnapshot";

export function NewsSnapshot({
  title = "News",
  events,
}: {
  title?: string;
  events: EventItem[];
}) {
  if (events.length === 0) {
    return null;
  }

  return (
    <div className="max-w-2xl">
      <p className="text-[11px] tracking-[0.34em] text-starlight">{title}</p>
      <div className="mt-4">
        {events.map((item) => (
          <WorldEvent key={`${item.year}-${item.title}`} event={item} />
        ))}
      </div>
    </div>
  );
}
