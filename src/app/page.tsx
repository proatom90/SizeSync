import Link from "next/link";

const features = [
  { number: "01", title: "Your body profile", description: "Enter your measurements once. Keep them private and update them whenever you need." },
  { number: "02", title: "Brand-aware sizing", description: "Compare product-specific size information instead of trusting a generic S, M or L label." },
  { number: "03", title: "A recommendation you can understand", description: "See the suggested size, alternatives, data quality and the reasons behind the match." }
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <Link className="wordmark" href="/">sizesync<span>®</span></Link>
        <div className="nav-links"><a href="#how">How it works</a><a href="#principles">Our approach</a><Link className="nav-cta" href="/profile">Build my profile <span>↗</span></Link></div>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> THE FIT LAYER FOR ONLINE SHOPPING</div>
          <h1>Different brands.<br /><em>One you.</em></h1>
          <p className="hero-lede">Your size shouldn’t change every time you shop. SizeSync turns your measurements into clearer, product-specific size recommendations.</p>
          <div className="hero-actions"><Link className="button button-dark" href="/profile">Create your fit profile <span>↗</span></Link><a className="text-link" href="#how">See how it works ↓</a></div>
          <p className="micro-note">INDIA FIRST · BUILT FOR EVERY BODY · EARLY ACCESS</p>
        </div>
        <div className="hero-art" aria-label="Illustration of a clothing fit profile">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="fit-card">
            <div className="fit-card-top"><span>YOUR FIT PROFILE</span><span className="status-dot">● ACTIVE</span></div>
            <div className="silhouette"><div className="head" /><div className="body-shape" /><div className="leg left" /><div className="leg right" /></div>
            <div className="measure m-chest"><span>CHEST</span><b>— cm</b></div>
            <div className="measure m-waist"><span>WAIST</span><b>— cm</b></div>
            <div className="measure m-hips"><span>HIPS</span><b>— cm</b></div>
            <div className="fit-card-bottom"><span>YOUR MEASUREMENTS</span><span>01 / 04</span></div>
          </div>
          <div className="floating-tag tag-top">ONE PROFILE <b>↗</b></div>
          <div className="floating-tag tag-bottom"><span className="tag-icon">✳</span><span>MADE TO FIT<br /><b>YOUR BODY</b></span></div>
        </div>
      </section>

      <section className="ticker"><div>LESS GUESSWORK <span>✳</span> MORE CONFIDENCE <span>✳</span> YOUR FIT, EVERYWHERE <span>✳</span> LESS GUESSWORK <span>✳</span> MORE CONFIDENCE <span>✳</span></div></section>

      <section id="how" className="section shell">
        <div className="section-heading"><p className="eyebrow">THE IDEA IS SIMPLE</p><h2>Know your fit.<br /><em>Shop with confidence.</em></h2></div>
        <div className="feature-grid">{features.map((f) => <article className="feature" key={f.number}><span className="feature-number">{f.number}</span><h3>{f.title}</h3><p>{f.description}</p></article>)}</div>
      </section>

      <section id="principles" className="principles">
        <div className="shell principles-inner"><div><p className="eyebrow">BUILT ON TRANSPARENCY</p><h2>Not another<br /><em>size chart.</em></h2></div><p>We’re building a sizing intelligence layer: one profile, retailer-specific data, garment-level context and recommendations that explain themselves. No magic numbers. No pretending every brand fits the same.</p></div>
      </section>

      <footer className="footer shell"><Link className="wordmark" href="/">sizesync<span>®</span></Link><span>YOUR FIT, IN SYNC.</span><span>EARLY PRODUCT BUILD · 2026</span></footer>
    </main>
  );
}
