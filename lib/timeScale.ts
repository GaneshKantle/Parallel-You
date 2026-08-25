import { DateTime } from "luxon";
import { TIME_SCALES, type TimeScale } from "@/data/timeScales";

export type HumanScaleStageId =
  | "life"
  | "civilization"
  | "humanity"
  | "earth"
  | "universe";

export type HumanScaleStage = {
  id: HumanScaleStageId;
  name: string;
  durationYears: number;
  description?: string;
  source?: string;
  approximate: boolean;
  uncertainty?: string;
};

export type HumanScaleModel = {
  birthYear: number;
  currentYear: number;
  ageYears: number;
  durationYears: number;
  stages: HumanScaleStage[];
  scales: TimeScale[];
};

const STAGE_ORDER: HumanScaleStageId[] = [
  "life",
  "civilization",
  "humanity",
  "earth",
  "universe",
];

/** Progress ranges for the sticky zoom track (0–1). Closing returns to life after universe. */
const ZOOM_END = 0.82;
const RETURN_END = 1;

function stageDurationYears(
  id: HumanScaleStageId,
  lifetimeYears: number,
): number {
  if (id === "life") {
    return Math.max(lifetimeYears, 1 / 365.25);
  }
  const scale = TIME_SCALES.find((item) => item.id === id);
  return scale?.durationYears ?? lifetimeYears;
}

export function buildHumanScale(
  birthUtcIso: string,
  now = new Date(),
): HumanScaleModel {
  const start = DateTime.fromISO(birthUtcIso, { zone: "utc" });
  const end = DateTime.fromJSDate(now, { zone: "utc" });

  const safeStart = start.isValid
    ? start
    : DateTime.fromJSDate(now, { zone: "utc" }).minus({ years: 1 });
  const safeEnd = end.isValid ? end : DateTime.fromJSDate(now, { zone: "utc" });

  const durationYears = Math.max(
    0,
    safeEnd.diff(safeStart, "years").years ?? 0,
  );
  const ageYears = Math.max(
    0,
    Math.floor(safeEnd.diff(safeStart, "years").years ?? 0),
  );

  const stages: HumanScaleStage[] = [
    {
      id: "life",
      name: "Your life",
      durationYears: Math.max(durationYears, 1 / 365.25),
      description: "Elapsed years from birth to now.",
      approximate: false,
    },
    ...TIME_SCALES.map((scale) => ({
      id: scale.id as HumanScaleStageId,
      name: scale.name,
      durationYears: scale.durationYears,
      description: scale.description,
      source: scale.source,
      approximate: true as const,
      uncertainty: scale.uncertainty,
    })),
  ];

  return {
    birthYear: safeStart.year,
    currentYear: safeEnd.year,
    ageYears,
    durationYears: Math.max(durationYears, 1 / 365.25),
    stages,
    scales: TIME_SCALES,
  };
}

export function lifetimeRatio(
  durationYears: number,
  scaleYears: number,
): number {
  if (scaleYears <= 0) {
    return 0;
  }
  return Math.min(1, Math.max(0, durationYears / scaleYears));
}

/**
 * Log-interpolate visible years across life → civilization → humanity → earth → universe.
 * Progress 0–ZOOM_END maps outward; ZOOM_END–1 returns toward life for the closing beat.
 */
export function visibleYearsForProgress(
  progress: number,
  durationYears: number,
): number {
  const life = Math.max(durationYears, 1 / 365.25);
  const checkpoints = STAGE_ORDER.map((id) => stageDurationYears(id, life));
  const t = clamp01(progress);

  if (t <= ZOOM_END) {
    const zoomT = t / ZOOM_END;
    return logInterpolateCheckpoints(zoomT, checkpoints);
  }

  const returnT = (t - ZOOM_END) / (RETURN_END - ZOOM_END);
  const fromUniverse = checkpoints[checkpoints.length - 1]!;
  return Math.exp(
    lerp(Math.log(fromUniverse), Math.log(life), easeInOut(returnT)),
  );
}

export function stageIndexForProgress(progress: number): number {
  const t = clamp01(progress);
  if (t > ZOOM_END) {
    return 0;
  }
  const zoomT = t / ZOOM_END;
  const segment = 1 / (STAGE_ORDER.length - 1);
  return Math.min(
    STAGE_ORDER.length - 1,
    Math.max(0, Math.round(zoomT / segment)),
  );
}

export function stageIdForProgress(progress: number): HumanScaleStageId {
  return STAGE_ORDER[stageIndexForProgress(progress)] ?? "life";
}

export function formatScaleYears(years: number): string {
  const abs = Math.abs(years);
  if (abs < 1) {
    const months = Math.max(1, Math.round(abs * 12));
    return `~${months} ${months === 1 ? "MONTH" : "MONTHS"}`;
  }
  if (abs < 1000) {
    const rounded = Math.round(abs);
    return `~${rounded.toLocaleString("en-US")} ${rounded === 1 ? "YEAR" : "YEARS"}`;
  }
  if (abs < 1_000_000) {
    return `~${Math.round(abs).toLocaleString("en-US")} YEARS`;
  }
  if (abs < 1e9) {
    const millions = abs / 1e6;
    const label =
      millions >= 10
        ? millions.toFixed(0)
        : millions.toFixed(1).replace(/\.0$/, "");
    return `~${label} MILLION YEARS`;
  }
  const billions = abs / 1e9;
  const label =
    billions >= 100
      ? billions.toFixed(0)
      : billions.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  return `~${label} BILLION YEARS`;
}

export function displayNameForStage(id: HumanScaleStageId): string {
  switch (id) {
    case "life":
      return "YOUR LIFE";
    case "civilization":
      return "HUMAN CIVILIZATION";
    case "humanity":
      return "HUMANITY";
    case "earth":
      return "EARTH";
    case "universe":
      return "THE UNIVERSE";
  }
}

/** Pixel width of the lifetime segment on a bar of `barLength` for the current visible span. */
export function lifetimeSegmentLength(
  durationYears: number,
  visibleYears: number,
  barLength: number,
  minPixels = 2,
): number {
  const ratio = lifetimeRatio(durationYears, visibleYears);
  return Math.max(minPixels, ratio * barLength);
}

export function stageAtIndex(
  stages: HumanScaleStage[],
  index: number,
): HumanScaleStage {
  return stages[Math.min(stages.length - 1, Math.max(0, index))]!;
}

function logInterpolateCheckpoints(
  t: number,
  checkpoints: number[],
): number {
  if (checkpoints.length === 0) {
    return 1;
  }
  if (checkpoints.length === 1) {
    return checkpoints[0]!;
  }
  const clamped = clamp01(t);
  const segments = checkpoints.length - 1;
  const scaled = clamped * segments;
  const i = Math.min(segments - 1, Math.floor(scaled));
  const local = scaled - i;
  const a = Math.max(checkpoints[i]!, Number.EPSILON);
  const b = Math.max(checkpoints[i + 1]!, Number.EPSILON);
  return Math.exp(lerp(Math.log(a), Math.log(b), easeInOut(local)));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export { STAGE_ORDER, ZOOM_END };
