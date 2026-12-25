import { describe, expect, it } from "vitest";
import { emptyProfile, profileToForm, validateProfile } from "./model";
import type { ProfileForm } from "./model";

const valid: ProfileForm = { height: "175", chest: "96.5", waist: "82", hips: "98", shoulder: "45", inseam: "80", fit: "relaxed" };

describe("profile measurements", () => {
  it("converts valid form values to database columns", () => {
    expect(validateProfile(valid)).toEqual({ values: { height_cm: 175, chest_cm: 96.5, waist_cm: 82, hips_cm: 98, shoulder_cm: 45, inseam_cm: 80, fit_preference: "relaxed" } });
  });
  it("requires every measurement", () => {
    expect(Object.keys(validateProfile(emptyProfile()).errors ?? {})).toHaveLength(6);
  });
  it("rejects out-of-range, nonnumeric and overly precise values", () => {
    const result = validateProfile({ ...valid, height: "251", chest: "NaN", waist: "82.123", hips: "-1", shoulder: "Infinity", inseam: "0" });
    expect(Object.keys(result.errors ?? {})).toHaveLength(6);
  });
  it("accepts schema bounds", () => {
    expect(validateProfile({ height: "50", chest: "200", waist: "30", hips: "220", shoulder: "20", inseam: "130", fit: "slim" }).errors).toBeUndefined();
  });
  it("fills existing and nullable measurements for editing", () => {
    expect(profileToForm({ height_cm: 175, chest_cm: null, waist_cm: 82, hips_cm: 98, shoulder_cm: 45, inseam_cm: 80, fit_preference: "oversized" }))
      .toEqual({ height: "175", chest: "", waist: "82", hips: "98", shoulder: "45", inseam: "80", fit: "oversized" });
  });
});
