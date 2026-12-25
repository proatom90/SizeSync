import type { BodyMeasurements, FitPreference, SizeOption, SizeRecommendation } from "./types";

type Dimension = "chest" | "waist" | "hips" | "shoulder";
const WEIGHTS: Record<Dimension, number> = { chest: 0.4, waist: 0.25, hips: 0.2, shoulder: 0.15 };

function distanceToRange(value: number, min?: number, max?: number): number {
  if (min === undefined || max === undefined) return 12; // missing data is penalized, never silently treated as a match
  if (value < min) return min - value;
  if (value > max) return value - max;
  return 0;
}

export function recommendSize(
  body: BodyMeasurements,
  options: SizeOption[],
  _fitPreference: FitPreference = "regular"
): SizeRecommendation {
  if (!options.length) return {
    recommendedSize: null, alternativeSize: null, confidence: "low", score: null,
    reasons: [], warnings: ["No size options are available for this product."]
  };

  const scored = options.map(option => {
    if (option.measurementType !== "body_range") {
      return { option, score: Number.POSITIVE_INFINITY, matched: 0 };
    }
    let total = 0;
    let activeWeight = 0;
    let matched = 0;
    const dimensions: [Dimension, number | undefined, number | undefined, number | undefined][] = [
      ["chest", body.chestCm, option.chestMinCm, option.chestMaxCm],
      ["waist", body.waistCm, option.waistMinCm, option.waistMaxCm],
      ["hips", body.hipsCm, option.hipsMinCm, option.hipsMaxCm],
      ["shoulder", body.shoulderCm, option.shoulderMinCm, option.shoulderMaxCm]
    ];
    for (const [dimension, value, min, max] of dimensions) {
      if (value === undefined) continue;
      const weight = WEIGHTS[dimension];
      total += distanceToRange(value, min, max) * weight;
      activeWeight += weight;
      if (min !== undefined && max !== undefined && value >= min && value <= max) matched++;
    }
    return { option, score: activeWeight ? total / activeWeight : Number.POSITIVE_INFINITY, matched };
  }).filter(item => Number.isFinite(item.score)).sort((a, b) => a.score - b.score);

  if (!scored.length) return {
    recommendedSize: null, alternativeSize: null, confidence: "low", score: null,
    reasons: [], warnings: ["Only garment measurements or incomplete sizing data are available. A validated garment-ease model is required before recommending a size."]
  };

  const best = scored[0];
  const second = scored[1];
  const suppliedDimensions = [body.chestCm, body.waistCm, body.hipsCm, body.shoulderCm].filter(v => v !== undefined).length;
  const completeChart = [best.option.chestMinCm, best.option.chestMaxCm, best.option.waistMinCm, best.option.waistMaxCm].every(v => v !== undefined);
  const confidence = best.option.dataVerified && suppliedDimensions >= 3 && completeChart && best.score <= 1
    ? "high" : suppliedDimensions >= 2 && best.score <= 3 ? "medium" : "low";

  const reasons = best.matched
    ? [`${best.matched} supplied measurement(s) fall within this size's published body ranges.`]
    : ["This is the closest available size based on the measurements and data supplied."];
  const warnings: string[] = [];
  if (!best.option.dataVerified) warnings.push("Sizing data has not been independently verified.");
  if (!completeChart) warnings.push("The size chart is incomplete; treat this recommendation as provisional.");
  if (best.option.measurementType !== "body_range") warnings.push("Garment dimensions require an ease calculation before direct comparison.");

  return {
    recommendedSize: best.option.label,
    alternativeSize: second?.option.label ?? null,
    confidence,
    score: Number(best.score.toFixed(2)),
    reasons,
    warnings
  };
}
