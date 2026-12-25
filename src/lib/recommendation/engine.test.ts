import { describe, expect, it } from "vitest";
import { recommendSize } from "./engine";
import type { SizeOption } from "./types";

const sizes: SizeOption[] = [
  { label: "S", measurementType: "body_range", chestMinCm: 86, chestMaxCm: 92, waistMinCm: 70, waistMaxCm: 76, hipsMinCm: 88, hipsMaxCm: 94, dataVerified: true },
  { label: "M", measurementType: "body_range", chestMinCm: 92, chestMaxCm: 100, waistMinCm: 76, waistMaxCm: 84, hipsMinCm: 94, hipsMaxCm: 102, dataVerified: true },
  { label: "L", measurementType: "body_range", chestMinCm: 100, chestMaxCm: 108, waistMinCm: 84, waistMaxCm: 92, hipsMinCm: 102, hipsMaxCm: 110, dataVerified: true }
];

describe("recommendSize", () => {
  it("selects the size containing the supplied measurements", () => {
    const result = recommendSize({ chestCm: 96, waistCm: 80, hipsCm: 98 }, sizes);
    expect(result.recommendedSize).toBe("M");
  });
  it("returns a safe empty result when no sizes exist", () => {
    expect(recommendSize({ chestCm: 96 }, []).recommendedSize).toBeNull();
  });
  it("does not treat garment measurements as body ranges", () => {
    const garment: SizeOption[] = [{ label: "M", measurementType: "garment", garmentChestCm: 104, dataVerified: true }];
    expect(recommendSize({ chestCm: 96 }, garment).recommendedSize).toBeNull();
  });
});
