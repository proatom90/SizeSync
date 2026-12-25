export type FitPreference = "slim" | "regular" | "relaxed" | "oversized";
export type MeasurementType = "body_range" | "garment";

export interface BodyMeasurements {
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  shoulderCm?: number;
}

export interface SizeOption {
  label: string;
  measurementType: MeasurementType;
  chestMinCm?: number;
  chestMaxCm?: number;
  waistMinCm?: number;
  waistMaxCm?: number;
  hipsMinCm?: number;
  hipsMaxCm?: number;
  shoulderMinCm?: number;
  shoulderMaxCm?: number;
  garmentChestCm?: number;
  garmentWaistCm?: number;
  garmentHipsCm?: number;
  garmentShoulderCm?: number;
  dataVerified: boolean;
}

export interface SizeRecommendation {
  recommendedSize: string | null;
  alternativeSize: string | null;
  confidence: "low" | "medium" | "high";
  score: number | null;
  reasons: string[];
  warnings: string[];
}
