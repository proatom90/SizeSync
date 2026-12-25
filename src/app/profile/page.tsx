 "use client";

import { useState } from "react";
import Link from "next/link";

const fields = [
  ["heightCm", "Height", "cm", "e.g. 175"],
  ["chestCm", "Chest", "cm", "e.g. 96"],
  ["waistCm", "Waist", "cm", "e.g. 82"],
  ["hipsCm", "Hips", "cm", "e.g. 98"],
  ["shoulderCm", "Shoulder width", "cm", "e.g. 45"],
  ["inseamCm", "Inseam", "cm", "e.g. 80"]
] as const;

export default function ProfilePage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [fit, setFit] = useState("regular");
  const [message, setMessage] = useState("");

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing = fields.filter(([key]) => !values[key] || Number(values[key]) <= 0);
    if (missing.length) {
      setMessage("Add valid measurements to all fields to create your profile.");
      return;
    }
    localStorage.setItem("sizesync-profile", JSON.stringify({ ...values, fitPreference: fit, unit: "cm" }));
    setMessage("Profile saved on this device. Account sync will be added with authentication.");
  }

  return <main className="profile-page"><nav className="nav shell"><Link className="wordmark" href="/">sizesync<span>®</span></Link><Link className="text-link" href="/">← Back home</Link></nav>
    <section className="profile-shell">
      <p className="eyebrow">YOUR STARTING POINT · 01</p><h1>Let’s get to<br /><em>know your fit.</em></h1>
      <p className="profile-intro">Enter your measurements in centimetres. You can edit them anytime. We’ll use these to compare you with each product’s sizing information.</p>
      <form onSubmit={save}>
        <div className="form-grid">{fields.map(([key, label, unit, placeholder]) => <label className="field" key={key}><span>{label} <small>{unit}</small></span><input inputMode="decimal" placeholder={placeholder} value={values[key] ?? ""} onChange={e => setValues(v => ({ ...v, [key]: e.target.value }))} /></label>)}</div>
        <fieldset className="fit-field"><legend>How do you like your clothes to fit?</legend><div className="fit-options">{["slim", "regular", "relaxed", "oversized"].map(option => <button type="button" key={option} className={fit === option ? "fit-option selected" : "fit-option"} onClick={() => setFit(option)}>{option}</button>)}</div></fieldset>
        <button className="button button-dark submit-button" type="submit">Save my measurements <span>↗</span></button>
        {message && <p role="status" className="form-message">{message}</p>}
      </form>
      <p className="privacy-note">Your measurements are personal. This prototype stores them locally in your browser only. Secure account storage will be introduced with the backend.</p>
    </section>
  </main>;
}
