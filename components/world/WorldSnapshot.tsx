"use client";

import { motion } from "framer-motion";
import { CultureSnapshot } from "@/components/world/CultureSnapshot";
import { MovieSnapshot } from "@/components/world/MovieSnapshot";
import { MusicSnapshot } from "@/components/world/MusicSnapshot";
import { NewsSnapshot } from "@/components/world/NewsSnapshot";
import { TechnologySnapshot } from "@/components/world/TechnologySnapshot";
import { WorldTimeline } from "@/components/world/WorldTimeline";
import type { WorldSnapshot as WorldSnapshotData } from "@/lib/worldSnapshot";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function WorldSnapshot({ snapshot }: { snapshot: WorldSnapshotData }) {
  const hasAny =
    snapshot.world.length > 0 ||
    snapshot.news.length > 0 ||
    snapshot.music.length > 0 ||
    snapshot.movies.length > 0 ||
    snapshot.technology.length > 0 ||
    snapshot.culture.length > 0;

  return (
    <section>
      <div className="flex min-h-[80vh] flex-col justify-center px-6 py-28 sm:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="text-[11px] tracking-[0.42em] text-faint">
            THE WORLD WHEN YOU ARRIVED
          </p>
          <h2 className="mt-8 font-display text-[clamp(2.6rem,8vw,6.25rem)] leading-[0.92]">
            The world
            <br />
            when you arrived
          </h2>
          <p className="mt-8 max-w-md font-display text-xl italic text-muted sm:text-2xl">
            The world was already moving. You simply joined it.
          </p>
        </motion.div>
      </div>

      <div className="px-6 pb-24 sm:px-12 lg:px-20">
        <WorldTimeline
          beats={snapshot.timeline}
          birthDisplayDate={snapshot.birthDisplayDate}
        />
      </div>

      <div className="space-y-28 px-6 pb-32 sm:px-12 lg:px-20">
        {snapshot.usedNearbyYear ? (
          <p className="max-w-md text-sm leading-7 text-muted">
            The archive for {snapshot.birthYear} is thin. Showing curated notes
            from nearby {snapshot.usedNearbyYear}.
          </p>
        ) : null}

        {!hasAny ? (
          <p className="max-w-md text-muted">
            The archive for this year is still thin. We would rather leave it
            empty than invent a scene.
          </p>
        ) : (
          <>
            <NewsSnapshot title="World" events={snapshot.world} />
            <NewsSnapshot title="News" events={snapshot.news} />
            <MusicSnapshot items={snapshot.music} />
            <MovieSnapshot items={snapshot.movies} />
            <TechnologySnapshot items={snapshot.technology} />
            <CultureSnapshot items={snapshot.culture} />
          </>
        )}
      </div>
    </section>
  );
}
