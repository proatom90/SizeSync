import Link from "next/link";
import { ProfileEditor } from "./profile-editor";

export default function ProfilePage() {
  // Supply the existing application session to ProfileEditor when identity integration is available.
  return <main className="profile-page">
    <nav className="nav shell"><Link className="wordmark" href="/">sizesync<span>®</span></Link><Link className="text-link" href="/">← Back home</Link></nav>
    <section className="profile-shell">
      <p className="eyebrow">YOUR STARTING POINT · 01</p>
      <h1>Let’s get to<br /><em>know your fit.</em></h1>
      <p className="profile-intro">Enter your measurements in centimetres. You can edit them anytime. We’ll use these to compare you with each product’s sizing information.</p>
      <ProfileEditor />
      <p className="privacy-note">Your measurements are personal. Profile storage requires your SizeSync account.</p>
    </section>
  </main>;
}
