"use client";

import { useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { emptyProfile, fitOptions, measurementFields, profileToForm, validateProfile } from "@/lib/profile/model";
import type { MeasurementKey, ProfileForm } from "@/lib/profile/model";
import { createProfileClient, createProfileStore } from "@/lib/profile/store";

// Integration point for the application’s future session provider.
export function ProfileEditor({ session }: { session?: Session | null }) {
  if (!session) return <p className="profile-notice" role="status">Account access is not connected yet. Your measurements cannot be saved until the account integration is available.</p>;
  return <SessionProfileEditor key={session.user.id} session={session} />;
}

function SessionProfileEditor({ session }: { session: Session }) {
  const connection = useMemo(() => {
    try { return { store: createProfileStore(createProfileClient(), session) }; }
    catch { return { error: "Profile storage is not configured yet." }; }
  }, [session]);
  const [form, setForm] = useState<ProfileForm>(emptyProfile);
  const [errors, setErrors] = useState<Partial<Record<MeasurementKey | "fit", string>>>({});
  const [status, setStatus] = useState<"loading" | "ready" | "saving" | "error">("loading");
  const [message, setMessage] = useState("");
  const [saveFailed, setSaveFailed] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    if (!connection.store) return;
    connection.store.load().then(row => {
      if (!active) return;
      setForm(row ? profileToForm(row) : emptyProfile());
      setIsNew(!row);
      setStatus("ready");
    }).catch(() => {
      if (active) { setMessage("We couldn’t load your profile. Please try again."); setStatus("error"); }
    });
    return () => { active = false; };
  }, [connection, attempt]);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!connection.store || status !== "ready") return;
    const result = validateProfile(form);
    if (result.errors) { setErrors(result.errors); setMessage(""); return; }
    setErrors({});
    setMessage("");
    setSaveFailed(false);
    setStatus("saving");
    try {
      await connection.store.save(result.values);
      setIsNew(false);
      setMessage("Your measurements have been saved.");
    } catch {
      setSaveFailed(true);
      setMessage("We couldn’t save your profile. Please try again.");
    } finally { setStatus("ready"); }
  }

  if (connection.error) return <p className="profile-notice" role="alert">{connection.error}</p>;
  if (status === "loading") return <p role="status">Loading your profile…</p>;
  if (status === "error") return <div><p role="alert">{message}</p><button className="fit-option" onClick={() => { setStatus("loading"); setMessage(""); setAttempt(n => n + 1); }}>Try again</button></div>;
  return <form onSubmit={save} noValidate>
    {isNew && <p className="profile-notice">No measurements saved yet. Add yours to create your profile.</p>}
    <div className="form-grid">{measurementFields.map(field => <label className="field" key={field.key}>
      <span>{field.label} <small>cm</small></span>
      <input inputMode="decimal" placeholder={`e.g. ${field.example}`} value={form[field.key]} disabled={status === "saving"}
        aria-invalid={!!errors[field.key]} aria-describedby={errors[field.key] ? `error-${field.key}` : undefined}
        onChange={e => { setForm(v => ({ ...v, [field.key]: e.target.value })); setMessage(""); }} />
      {errors[field.key] && <small id={`error-${field.key}`} className="field-error">{errors[field.key]}</small>}
    </label>)}</div>
    <fieldset className="fit-field" disabled={status === "saving"}><legend>How do you like your clothes to fit?</legend>
      <div className="fit-options">{fitOptions.map(option => <button type="button" key={option} aria-pressed={form.fit === option}
        className={form.fit === option ? "fit-option selected" : "fit-option"} onClick={() => { setForm(v => ({ ...v, fit: option })); setMessage(""); }}>{option}</button>)}</div>
      {errors.fit && <p className="field-error" role="alert">{errors.fit}</p>}
    </fieldset>
    <button className="button button-dark submit-button" type="submit" disabled={status === "saving"}>{status === "saving" ? "Saving…" : "Save my measurements"} <span>↗</span></button>
    {Object.keys(errors).length > 0 && <p role="alert" className="field-error">Please correct the highlighted measurements.</p>}
    {message && <p role={saveFailed ? "alert" : "status"} className={saveFailed ? "field-error" : "form-message"}>{message}</p>}
  </form>;
}
