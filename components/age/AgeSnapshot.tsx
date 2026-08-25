import { SnapshotCategory } from "@/components/age/SnapshotCategory";
import { SnapshotMedia } from "@/components/age/SnapshotMedia";
import type { AgeSnapshot } from "@/data/ageSnapshots";
import {
  leadVisualForSnapshot,
  snapshotHasContent,
} from "@/lib/ageSnapshots";

export function AgeSnapshotView({
  snapshot,
  priorityMedia = false,
}: {
  snapshot: AgeSnapshot;
  priorityMedia?: boolean;
}) {
  const hasContent = snapshotHasContent(snapshot);
  const lead = leadVisualForSnapshot(snapshot);

  return (
    <div className="mt-12 space-y-20 lg:mt-0">
      <div>
        <SnapshotMedia
          item={lead}
          priority={priorityMedia}
          caption={lead.title || undefined}
        />
        {lead.body ? (
          <p className="mt-6 max-w-md text-base leading-7 text-muted">
            {lead.body}
          </p>
        ) : null}
      </div>

      {!hasContent ? (
        <p className="max-w-md text-sm leading-7 text-muted">
          The capsule for {snapshot.year} is still thin. We would rather leave
          it empty than invent a scene.
        </p>
      ) : (
        <div className="space-y-20">
          <SnapshotCategory label="Technology" items={snapshot.technology ?? []} />
          <SnapshotCategory label="Internet" items={snapshot.internet ?? []} />
          <SnapshotCategory label="Music" items={snapshot.music ?? []} />
          <SnapshotCategory label="Movies" items={snapshot.movies ?? []} />
          <SnapshotCategory label="Games" items={snapshot.games ?? []} />
          <SnapshotCategory label="Culture" items={snapshot.culture ?? []} />
          <SnapshotCategory label="World" items={snapshot.world ?? []} />
        </div>
      )}
    </div>
  );
}
