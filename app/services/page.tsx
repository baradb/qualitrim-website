import type { Metadata } from "next";
import Link from "next/link";
import MouldingProfile from "@/components/MouldingProfile";
import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services | Qualitrim Carpentry",
  description: "Trim & finish carpentry services: wall paneling, wainscoting, door & window trim, crown & baseboard, built-ins, and custom millwork.",
};

const how: [string, string][] = [
  ["Measured, not guessed", "Every profile and reveal is sized to the room, so returns and mitres actually line up."],
  ["Coped, not caulked", "Inside corners are coped and outside corners mitred. Joints that hold, not a bead of filler."],
  ["Clean site", "Dust contained, offcuts hauled out, and the room left ready for paint or move-in."],
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-head">
        <div className="drafting-grid" style={{ opacity: 0.4 }} />
        <div className="wrap inner">
          <h1 className="display" style={{ fontSize: "clamp(2.4rem,6vw,4.25rem)", fontWeight: 800, maxWidth: "48rem" }}>
            Trim &amp; finish carpentry, <span style={{ color: "var(--brick)" }}>start to finish.</span>
          </h1>
          <p className="muted" style={{ marginTop: "1.25rem", maxWidth: "32rem" }}>
            One trade, done properly. If it&apos;s the finished woodwork in a room, it&apos;s what we do all day.
          </p>
          <div className="sheet-dim"><span className="tick" /><span className="line" /><span>Finish &amp; general carpentry</span></div>
        </div>
      </section>

      <section className="wrap section">
        <div className="svc-detail">
          {services.map((s) => (
            <article key={s.slug} className="reveal in">
              <MouldingProfile variant={s.profile} className="profile" />
              <div>
                <h2>{s.title}</h2>
                <p>{s.blurb}</p>
                <p className="detail">{s.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap section">
          <div className="intro-grid how-grid">
            <Reveal>
              <Placeholder label="Workshop detail" ratio="4 / 3" />
            </Reveal>
            <Reveal>
              <h2 className="h2 h2-marked">How we <span className="accent">work</span></h2>
              <ul className="how-list">
                {how.map(([t, d]) => (
                  <li key={t}>
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <h3>{t}</h3>
                      <p>{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ textAlign: "center" }}>
        <h2 className="display" style={{ fontSize: "clamp(1.9rem,4vw,2.5rem)", fontWeight: 800, maxWidth: "36rem", marginInline: "auto", color: "var(--ink)" }}>
          Not sure which of these your project needs?
        </h2>
        <p className="muted" style={{ marginTop: "1rem", maxWidth: "28rem", marginInline: "auto" }}>
          Tell us about the space and we&apos;ll sort out the scope with you.
        </p>
        <Link href="/quote" className="btn btn-primary btn-lg" style={{ marginTop: "2rem" }}>Request a quote</Link>
      </section>
    </>
  );
}
