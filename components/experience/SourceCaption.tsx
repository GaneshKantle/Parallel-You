import type { DataSource } from "@/lib/sourced";

export function SourceCaption({
  source,
  note,
}: {
  source: DataSource;
  note?: string;
}) {
  if (source === "placeholder") {
    return null;
  }
  const label =
    source === "estimate"
      ? "Estimate"
      : source === "historical"
        ? "Historical record"
        : source === "api"
          ? "Retrieved"
          : source === "unavailable"
            ? "Unavailable"
            : "Calculated";

  return (
    <p className="mt-3 max-w-sm text-[11px] leading-relaxed text-faint">
      <span className="tracking-[0.16em] uppercase">{label}</span>
      {note ? (
        <span className="mt-1 block normal-case tracking-normal">{note}</span>
      ) : null}
    </p>
  );
}
