export type TimeScaleId =
  | "civilization"
  | "humanity"
  | "earth"
  | "universe";

export type TimeScale = {
  id: TimeScaleId;
  name: string;
  durationYears: number;
  description: string;
  source?: string;
  approximate: true;
  uncertainty?: string;
  referenceRange?: string;
};

/**
 * Curated reference timescales. Lifetime duration is computed separately —
 * never hardcode a user's age here.
 */
export const TIME_SCALES: TimeScale[] = [
  {
    id: "civilization",
    name: "Human civilization",
    durationYears: 10_000,
    description:
      "A reference span for early Holocene agricultural and settled communities. There is no single agreed start date for “civilization”; definitions vary by region and criteria.",
    source:
      "Common pedagogical reference for the Neolithic / early Holocene transition (~10,000 years).",
    approximate: true,
    uncertainty:
      "Order-of-magnitude reference only. Not a claim of a universal origin of civilization.",
    referenceRange: "Early Holocene agricultural transition",
  },
  {
    id: "humanity",
    name: "Homo sapiens",
    durationYears: 300_000,
    description:
      "Approximate span of anatomically modern Homo sapiens, based on current paleoanthropological estimates.",
    source:
      "Jebel Irhoud and related fossil evidence; commonly cited ~300,000 years for Homo sapiens.",
    approximate: true,
    uncertainty:
      "Estimates continue to be revised. Treat as a scientific approximation, not an exact date.",
    referenceRange: "~300,000 years before present",
  },
  {
    id: "earth",
    name: "Earth",
    durationYears: 4.54e9,
    description: "Approximate age of the Earth from radiometric dating of rocks and meteorites.",
    source: "Geological consensus age of the Earth (~4.54 billion years).",
    approximate: true,
    uncertainty: "Quoted as approximately 4.54 billion years.",
    referenceRange: "~4.54 billion years",
  },
  {
    id: "universe",
    name: "The universe",
    durationYears: 13.8e9,
    description: "Approximate age of the universe from cosmological measurements.",
    source: "Planck / Lambda-CDM cosmology (~13.8 billion years).",
    approximate: true,
    uncertainty: "Quoted as approximately 13.8 billion years.",
    referenceRange: "~13.8 billion years",
  },
];

export function getTimeScale(id: TimeScaleId): TimeScale {
  const found = TIME_SCALES.find((scale) => scale.id === id);
  if (!found) {
    throw new Error(`Unknown time scale: ${id}`);
  }
  return found;
}
