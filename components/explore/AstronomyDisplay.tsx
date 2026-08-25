import { MomentStat } from "@/components/explore/MomentStat";

export function AstronomyDisplay({
  phase,
  illumination,
  ageDays,
}: {
  phase: string;
  illumination: number | null;
  ageDays: number | null;
}) {
  const lit = illumination !== null ? Math.min(100, Math.max(0, illumination)) : 50;

  return (
    <div>
      <div className="flex items-end gap-10">
        <div
          aria-hidden="true"
          className="relative h-20 w-20 shrink-0 rounded-full border border-line"
          style={{
            background: `linear-gradient(90deg, #050506 ${100 - lit}%, #d8c7a3 ${100 - lit}%)`,
            boxShadow: "inset 0 0 24px rgba(216, 199, 163, 0.18)",
          }}
        />
        <p className="font-display text-[clamp(2rem,5vw,3.4rem)] leading-[1.05]">
          {phase}
        </p>
      </div>
      <dl className="mt-10 divide-y divide-line border-t border-line">
        {illumination !== null ? (
          <MomentStat label="Illumination" value={`${illumination}%`} />
        ) : null}
        {ageDays !== null ? (
          <MomentStat label="Moon age" value={`${ageDays} days`} />
        ) : null}
      </dl>
    </div>
  );
}
