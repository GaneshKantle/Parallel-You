import { SourceCaption } from "@/components/experience/SourceCaption";
import type { MusicItem } from "@/data/worldSnapshot";

export function MusicSnapshot({ items }: { items: MusicItem[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="max-w-2xl">
      <p className="text-[11px] tracking-[0.34em] text-starlight">Music</p>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted">
        Songs released around this year — not claimed as chart rankings.
      </p>
      <ul className="mt-10 divide-y divide-line border-t border-line">
        {items.map((item) => (
          <li key={`${item.year}-${item.song}`} className="py-10">
            <p className="text-[11px] tracking-[0.22em] text-faint">
              Released around {item.year}
            </p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl">{item.song}</h3>
            <p className="mt-3 text-sm tracking-[0.08em] text-muted">
              {item.artist}
              {item.album ? ` · ${item.album}` : ""}
            </p>
            <SourceCaption source={item.source.source} note={item.citation} />
          </li>
        ))}
      </ul>
    </div>
  );
}
