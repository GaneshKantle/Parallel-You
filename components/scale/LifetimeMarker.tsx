"use client";

import { lifetimeSegmentLength } from "@/lib/timeScale";

export function LifetimeMarker({
  orientation,
  barX,
  barY,
  barLength,
  lifetimeYears,
  visibleYears,
  birthYear,
  currentYear,
  showLifeMeta,
}: {
  orientation: "horizontal" | "vertical";
  barX: number;
  barY: number;
  barLength: number;
  lifetimeYears: number;
  visibleYears: number;
  birthYear: number;
  currentYear: number;
  showLifeMeta: boolean;
}) {
  const segment = lifetimeSegmentLength(
    lifetimeYears,
    visibleYears,
    barLength,
    2,
  );
  const ratio = Math.min(1, lifetimeYears / Math.max(visibleYears, Number.EPSILON));
  const isPoint = ratio < 0.012;
  const labelOpacity = showLifeMeta || isPoint ? 1 : Math.max(0.35, 1 - ratio * 0.4);

  if (orientation === "vertical") {
    const yEnd = barY + barLength;
    const yStart = yEnd - segment;
    return (
      <g>
        <line
          x1={barX}
          y1={yStart}
          x2={barX}
          y2={yEnd}
          stroke="#d8c7a3"
          strokeWidth={isPoint ? 5 : 5}
          strokeLinecap="round"
        />
        {isPoint ? (
          <circle cx={barX} cy={yEnd} r={4} fill="#d8c7a3" />
        ) : null}
        <text
          x={barX - 16}
          y={yEnd - (isPoint ? 10 : segment / 2)}
          fill="#d8c7a3"
          fontSize="12"
          letterSpacing="0.22em"
          textAnchor="end"
          opacity={labelOpacity}
          style={{ textTransform: "uppercase" }}
        >
          YOU
        </text>
        {showLifeMeta ? (
          <>
            <text
              x={barX + 18}
              y={yStart + 4}
              fill="rgba(242, 239, 233, 0.55)"
              fontSize="11"
              letterSpacing="0.12em"
            >
              {birthYear}
            </text>
            <text
              x={barX + 18}
              y={yEnd}
              fill="rgba(242, 239, 233, 0.55)"
              fontSize="11"
              letterSpacing="0.12em"
            >
              {currentYear}
            </text>
          </>
        ) : null}
      </g>
    );
  }

  const xEnd = barX + barLength;
  const xStart = xEnd - segment;

  return (
    <g>
      <line
        x1={xStart}
        y1={barY}
        x2={xEnd}
        y2={barY}
        stroke="#d8c7a3"
        strokeWidth={isPoint ? 5 : 5}
        strokeLinecap="round"
      />
      {isPoint ? (
        <circle cx={xEnd} cy={barY} r={4} fill="#d8c7a3" />
      ) : null}
      <text
        x={xEnd}
        y={barY + 28}
        fill="#d8c7a3"
        fontSize="12"
        letterSpacing="0.22em"
        textAnchor="end"
        opacity={labelOpacity}
        style={{ textTransform: "uppercase" }}
      >
        YOU
      </text>
      {showLifeMeta ? (
        <>
          <text
            x={xStart}
            y={barY + 28}
            fill="rgba(242, 239, 233, 0.55)"
            fontSize="11"
            letterSpacing="0.12em"
          >
            {birthYear}
          </text>
          <text
            x={(xStart + xEnd) / 2}
            y={barY - 22}
            fill="rgba(242, 239, 233, 0.55)"
            fontSize="11"
            letterSpacing="0.16em"
            textAnchor="middle"
          >
            YOUR LIFE
          </text>
        </>
      ) : null}
    </g>
  );
}
