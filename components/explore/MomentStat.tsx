export function MomentStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-8 py-6">
      <dt className="text-[11px] tracking-[0.28em] text-faint">{label}</dt>
      <dd className="text-right font-display text-2xl leading-tight sm:text-3xl">
        {value}
      </dd>
    </div>
  );
}
