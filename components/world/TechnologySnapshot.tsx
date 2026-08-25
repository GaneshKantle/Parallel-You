import { SourceCaption } from "@/components/experience/SourceCaption";
import type { TechItem } from "@/data/worldSnapshot";

export function TechnologySnapshot({ items }: { items: TechItem[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="max-w-2xl">
      <p className="text-[11px] tracking-[0.34em] text-starlight">Technology</p>
      <ul className="mt-10 divide-y divide-line border-t border-line">
        {items.map((item) => (
          <li key={`${item.year}-${item.title}`} className="py-10">
            <p className="text-[11px] tracking-[0.22em] text-faint">{item.year}</p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl">{item.title}</h3>
            <p className="mt-4 max-w-md text-base leading-7 text-muted">
              {item.body}
            </p>
            <SourceCaption source={item.source.source} note={item.citation} />
          </li>
        ))}
      </ul>
    </div>
  );
}
