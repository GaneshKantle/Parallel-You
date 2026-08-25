"use client";

import { motion } from "framer-motion";
import { LifeTimeline } from "@/components/life-history/LifeTimeline";
import type { LifeTimelineBeat } from "@/lib/lifeTimeline";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LifeAlongsideHistory({ beats }: { beats: LifeTimelineBeat[] }) {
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
            YOUR LIFE ALONGSIDE HISTORY
          </p>
          <h2 className="mt-8 font-display text-[clamp(2.6rem,8vw,6.25rem)] leading-[0.92]">
            Your life
            <br />
            alongside history
          </h2>
          <p className="mt-8 max-w-md font-display text-xl italic text-muted sm:text-2xl">
            While you were growing up, the world was changing too.
          </p>
        </motion.div>
      </div>

      <div className="px-6 pb-32 sm:px-12 lg:px-20">
        <LifeTimeline beats={beats} />
      </div>
    </section>
  );
}
