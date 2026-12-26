import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import MouldingProfile from "@/components/MouldingProfile";
import Reveal from "@/components/Reveal";
import { services, projects } from "@/lib/site";

const steps = [
  { t: "Walk the space", d: "We measure the room and talk through what you want the finished trim to do." },
  { t: "Draw & quote", d: "You get a clear scope and a written quote. Profiles, materials, and timeline." },
  { t: "Cut & finish", d: "We install clean, tight work and leave the site the way we found it." },
];

const stats = [
  { k: "GTA", v: "Toronto & area" },
  { k: "Trim & finish", v: "Our only trade" },
  { k: "Clean joints", v: "Coped, not caulked" },
  { k: "Free", v: "Written quotes" },
];

const scope = ["Paneling & wainscoting", "Door & window trim", "Doors", "Crown & base", "Built-ins", "Closets & shelving"];

const Arrow = () => (
  <svg className="btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const featured = projects.slice(0, 4);
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="drafting-grid" />
        <div className="wrap hero-grid">
          <div>
            <p className="dim" style={{ marginBottom: "1.5rem" }}>Toronto &amp; the Greater Toronto Area</p>
            <h1 className="display">
              Finish carpentry,<br />
              <span style={{ color: "var(--brick)" }}>cut to the room.</span>
            </h1>
            <p>
              Wall paneling, wainscoting, trim, and custom millwork for homes across Toronto and the GTA.
              Measured, mitred, and finished so the joints disappear.
            </p>
            <div className="hero-actions">
              <Link href="/quote" className="btn btn-primary btn-lg">Get a quote<Arrow /></Link>
              <Link href="/projects" className="link-underline" style={{ fontWeight: 500 }}>See past projects</Link>
            </div>
          </div>
          <div className="relative" style={{ display: "flex", alignItems: "center" }}>
            <Placeholder label="Featured project" ratio="4 / 3" style={{ width: "100%", boxShadow: "0 18px 40px -24px rgba(16,32,47,0.5)" }} />
          </div>
        </div>
      </section>

      {/* SCOPE STRIP */}
      <section className="scope-strip">
        <div className="wrap">
          {scope.map((s) => (
            <span key={s}><span className="dot" />{s}</span>
          ))}
        </div>
      </section>

      {/* INTRO + STATS */}
      <section className="wrap section">
        <div className="intro-grid">
          <Reveal>
            <h2 className="h2 h2-marked">The details make the room.</h2>
            <p>
              Trim is the last thing installed and the first thing people notice. Qualitrim does the finish
              work: the panelling, casings, and mouldings that make a room feel built rather than furnished.
            </p>
          </Reveal>
          <Reveal>
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.k}><dt className="display">{s.k}</dt><dd className="dim">{s.v}</dd></div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="band">
        <div className="wrap section">
          <div className="section-head">
            <h2 className="h2 h2-marked">What we <span className="accent">build</span></h2>
            <Link href="/services" className="link-underline muted" style={{ fontSize: "0.875rem", fontWeight: 500 }}>All services</Link>
          </div>
          <div className="svc-grid">
            {services.slice(0, 6).map((s) => (
              <article key={s.slug}>
                <MouldingProfile variant={s.profile} className="profile" />
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="wrap section">
        <div className="section-head">
          <h2 className="h2 h2-marked">Recent <span className="accent">work</span></h2>
          <Link href="/projects" className="link-underline muted" style={{ fontSize: "0.875rem", fontWeight: 500 }}>View the gallery</Link>
        </div>
        <div className="work-grid featured">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Placeholder label={p.title} ratio="4 / 3" />
              <h3>{p.title}</h3>
              <p className="dim">{p.location}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="process">
        <div className="wrap section">
          <h2 className="h2 h2-marked" style={{ color: "var(--paper)" }}>
            How a job <span className="accent" style={{ color: "var(--gold)" }}>runs</span>
          </h2>
          <div className="steps">
            {steps.map((s) => (
              <Reveal key={s.t}>
                <div className="draw-rule in" />
                <h3 className="display">{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="wrap section">
        <div className="cta-panel">
          <div className="drafting-grid" style={{ opacity: 0.4 }} />
          <div className="on-top">
            <h2 className="display">Have a room that needs finishing?</h2>
            <p>Send a few photos and the rough dimensions. We&apos;ll come back with a scope and a written quote.</p>
            <Link href="/quote" className="btn btn-primary btn-lg">Request a quote<Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
