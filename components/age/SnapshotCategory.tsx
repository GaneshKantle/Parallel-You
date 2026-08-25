import { SourceCaption } from "@/components/experience/SourceCaption";
import { SnapshotMedia } from "@/components/age/SnapshotMedia";
import type { SnapshotItem } from "@/data/ageSnapshots";

export function SnapshotCategory({
  label,
  items,
}: {
  label: string;
  items: SnapshotItem[];
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={`snapshot-${label.toLowerCase()}`} className="max-w-2xl">
      <h3
        id={`snapshot-${label.toLowerCase()}`}
        className="text-[11px] tracking-[0.34em] text-starlight"
      >
        {label}
      </h3>
      <ul className="mt-8 divide-y divide-line border-t border-line">
        {items.map((item) => (
          <li key={`${label}-${item.title}`} className="py-8">
            <p className="font-display text-2xl leading-tight sm:text-3xl">
              {item.title}
            </p>
            {item.body ? (
              <p className="mt-4 max-w-md text-base leading-7 text-muted">
                {item.body}
              </p>
            ) : null}
            {item.imageSrc ? <SnapshotMedia item={item} /> : null}
            <SourceCaption source="historical" note={item.citation} />
          </li>
        ))}
      </ul>
    </section>
  );
}
