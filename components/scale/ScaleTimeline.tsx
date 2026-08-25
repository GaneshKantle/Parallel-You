"use client";

import { LifetimeMarker } from "@/components/scale/LifetimeMarker";

const VIEW_W = 1000;
const VIEW_H = 120;
const BAR_Y = 56;
const BAR_X = 40;
const BAR_WIDTH = 920;
const BAR_HEIGHT = 3;

const VIEW_W_V = 120;
const VIEW_H_V = 1000;
const BAR_X_V = 56;
const BAR_Y_V = 40;
const BAR_HEIGHT_V = 920;
const BAR_WIDTH_V = 3;

export function ScaleTimeline({
  orientation,
  lifetimeYears,
  visibleYears,
  birthYear,
  currentYear,
  showLifeMeta,
}: {
  orientation: "horizontal" | "vertical";
  lifetimeYears: number;
  visibleYears: number;
  birthYear: number;
  currentYear: number;
  showLifeMeta: boolean;
}) {
  if (orientation === "vertical") {
    return (
      <svg
        viewBox={`0 0 ${VIEW_W_V} ${VIEW_H_V}`}
        className="h-full w-full max-h-[min(42vh,340px)] sm:max-h-[min(70vh,520px)]"
        role="img"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <line
          x1={BAR_X_V}
          y1={BAR_Y_V}
          x2={BAR_X_V}
          y2={BAR_Y_V + BAR_HEIGHT_V}
          stroke="rgba(242, 239, 233, 0.18)"
          strokeWidth={BAR_WIDTH_V}
          strokeLinecap="round"
        />
        <text
          x={BAR_X_V + 18}
          y={BAR_Y_V + 4}
          fill="rgba(242, 239, 233, 0.28)"
          fontSize="11"
          letterSpacing="0.28em"
          style={{ textTransform: "uppercase" }}
        >
          PAST
        </text>
        <text
          x={BAR_X_V + 18}
          y={BAR_Y_V + BAR_HEIGHT_V}
          fill="rgba(242, 239, 233, 0.28)"
          fontSize="11"
          letterSpacing="0.28em"
          style={{ textTransform: "uppercase" }}
        >
          NOW
        </text>
        <LifetimeMarker
          orientation="vertical"
          barX={BAR_X_V}
          barY={BAR_Y_V}
          barLength={BAR_HEIGHT_V}
          lifetimeYears={lifetimeYears}
          visibleYears={visibleYears}
          birthYear={birthYear}
          currentYear={currentYear}
          showLifeMeta={showLifeMeta}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="h-auto w-full"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <line
        x1={BAR_X}
        y1={BAR_Y}
        x2={BAR_X + BAR_WIDTH}
        y2={BAR_Y}
        stroke="rgba(242, 239, 233, 0.18)"
        strokeWidth={BAR_HEIGHT}
        strokeLinecap="round"
      />
      <text
        x={BAR_X}
        y={BAR_Y - 22}
        fill="rgba(242, 239, 233, 0.28)"
        fontSize="11"
        letterSpacing="0.28em"
        style={{ textTransform: "uppercase" }}
      >
        PAST
      </text>
      <text
        x={BAR_X + BAR_WIDTH}
        y={BAR_Y - 22}
        fill="rgba(242, 239, 233, 0.28)"
        fontSize="11"
        letterSpacing="0.28em"
        textAnchor="end"
        style={{ textTransform: "uppercase" }}
      >
        NOW
      </text>
      <LifetimeMarker
        orientation="horizontal"
        barX={BAR_X}
        barY={BAR_Y}
        barLength={BAR_WIDTH}
        lifetimeYears={lifetimeYears}
        visibleYears={visibleYears}
        birthYear={birthYear}
        currentYear={currentYear}
        showLifeMeta={showLifeMeta}
      />
    </svg>
  );
}
