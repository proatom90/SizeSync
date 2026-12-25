import { z } from "zod";

export const measurementFields = [
  { key: "height", column: "height_cm", label: "Height", min: 50, max: 250, example: "175" },
  { key: "chest", column: "chest_cm", label: "Chest", min: 30, max: 200, example: "96" },
  { key: "waist", column: "waist_cm", label: "Waist", min: 30, max: 200, example: "82" },
  { key: "hips", column: "hips_cm", label: "Hips", min: 30, max: 220, example: "98" },
  { key: "shoulder", column: "shoulder_cm", label: "Shoulder width", min: 20, max: 90, example: "45" },
  { key: "inseam", column: "inseam_cm", label: "Inseam", min: 20, max: 130, example: "80" }
] as const;

export const fitOptions = ["slim", "regular", "relaxed", "oversized"] as const;
export const fitSchema = z.enum(fitOptions);
export type FitPreference = z.infer<typeof fitSchema>;
export type MeasurementKey = typeof measurementFields[number]["key"];
export type ProfileForm = Record<MeasurementKey, string> & { fit: FitPreference };
export type ProfileValues = Record<typeof measurementFields[number]["column"], number> & { fit_preference: FitPreference };
export type ProfileRow = Omit<ProfileValues, typeof measurementFields[number]["column"]> & Record<typeof measurementFields[number]["column"], number | null>;

export function emptyProfile(): ProfileForm {
  return { height: "", chest: "", waist: "", hips: "", shoulder: "", inseam: "", fit: "regular" };
}

export function validateProfile(form: ProfileForm): { values: ProfileValues; errors?: never } | { errors: Partial<Record<MeasurementKey | "fit", string>>; values?: never } {
  const errors: Partial<Record<MeasurementKey | "fit", string>> = {};
  const values = {} as ProfileValues;
  for (const field of measurementFields) {
    const raw = form[field.key].trim();
    const value = Number(raw);
    if (!/^\d+(\.\d{1,2})?$/.test(raw) || !Number.isFinite(value) || value < field.min || value > field.max) {
      errors[field.key] = `Enter ${field.min}–${field.max} cm, with up to two decimal places.`;
    } else {
      values[field.column] = value;
    }
  }
  const fit = fitSchema.safeParse(form.fit);
  if (!fit.success) errors.fit = "Choose a valid fit preference.";
  else values.fit_preference = fit.data;
  return Object.keys(errors).length ? { errors } : { values };
}

export function profileToForm(row: ProfileRow): ProfileForm {
  const form = emptyProfile();
  for (const field of measurementFields) form[field.key] = row[field.column] == null ? "" : String(row[field.column]);
  form.fit = row.fit_preference;
  return form;
}
