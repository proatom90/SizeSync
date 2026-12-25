import { describe, expect, it, vi } from "vitest";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { createProfileStore } from "./store";
import type { ProfileValues } from "./model";

const session = { user: { id: "example-user" } } as Session;
const values: ProfileValues = { height_cm: 175, chest_cm: 96, waist_cm: 82, hips_cm: 98, shoulder_cm: 45, inseam_cm: 80, fit_preference: "regular" };

function fixture() {
  const maybeSingle = vi.fn().mockResolvedValue({ data: values, error: null });
  const eq = vi.fn(() => ({ maybeSingle }));
  const select = vi.fn(() => ({ eq }));
  const upsert = vi.fn().mockResolvedValue({ error: null });
  const from = vi.fn(() => ({ select, upsert }));
  return { store: createProfileStore({ from } as unknown as SupabaseClient, session), from, eq, upsert, maybeSingle };
}

describe("profile store", () => {
  it("loads a profile or returns an empty result", async () => {
    const f = fixture();
    expect(await f.store.load()).toEqual(values);
    expect(f.from).toHaveBeenCalledWith("body_profiles");
    expect(f.eq).toHaveBeenCalledWith("user_id", "example-user");
    f.maybeSingle.mockResolvedValue({ data: null, error: null });
    expect(await f.store.load()).toBeNull();
  });
  it("upserts measurements for the session user", async () => {
    const f = fixture();
    await f.store.save(values);
    expect(f.upsert).toHaveBeenCalledWith(expect.objectContaining({ ...values, user_id: "example-user" }), { onConflict: "user_id" });
  });
  it("reports storage failures", async () => {
    const f = fixture();
    f.maybeSingle.mockResolvedValue({ data: null, error: { message: "failure" } });
    f.upsert.mockResolvedValue({ error: { message: "failure" } });
    await expect(f.store.load()).rejects.toThrow("load");
    await expect(f.store.save(values)).rejects.toThrow("save");
  });
});
