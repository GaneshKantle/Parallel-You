import Image from "next/image";
import type { SnapshotItem } from "@/data/ageSnapshots";

export function SnapshotMedia({
  item,
  priority = false,
  caption,
}: {
  item: SnapshotItem;
  priority?: boolean;
  caption?: string;
}) {
  if (!item.imageSrc) {
    return null;
  }

  return (
    <figure className="relative mt-10 w-full max-w-3xl">
      <div className="relative aspect-[16/9] overflow-hidden border border-line bg-void-elevated">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt ?? item.title}
          fill
          sizes="(max-width: 768px) 100vw, 48rem"
          className="object-cover"
          loading={priority ? "eager" : "lazy"}
          priority={priority}
          unoptimized={item.imageSrc.endsWith(".svg")}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
          }}
        />
      </div>
      {caption ? (
        <figcaption className="mt-4 max-w-md font-display text-lg italic text-muted sm:text-xl">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
