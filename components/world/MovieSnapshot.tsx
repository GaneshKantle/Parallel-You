import { SourceCaption } from "@/components/experience/SourceCaption";
import type { MovieItem } from "@/data/worldSnapshot";

export function MovieSnapshot({ items }: { items: MovieItem[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="max-w-2xl">
      <p className="text-[11px] tracking-[0.34em] text-starlight">Movies</p>
      <ul className="mt-10 divide-y divide-line border-t border-line">
        {items.map((item) => (
          <li key={`${item.year}-${item.title}`} className="py-10">
            <p className="text-[11px] tracking-[0.22em] text-faint">{item.year}</p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl">{item.title}</h3>
            <p className="mt-3 text-sm text-muted">
              {[item.director, item.genre].filter(Boolean).join(" · ")}
            </p>
            <SourceCaption source={item.source.source} note={item.citation} />
          </li>
        ))}
      </ul>
    </div>
  );
}
