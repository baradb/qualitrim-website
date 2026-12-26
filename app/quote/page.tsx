import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a quote | Qualitrim Carpentry",
  description: "Request a free, no-obligation quote for trim & finish carpentry across Toronto & the GTA.",
};

export default function QuotePage() {
  return (
    <>
      <section className="page-head">
        <div className="drafting-grid" style={{ opacity: 0.4 }} />
        <div className="wrap inner">
          <h1 className="display" style={{ fontSize: "clamp(2.4rem,6vw,4.25rem)", fontWeight: 800, maxWidth: "48rem" }}>
            Request a <span style={{ color: "var(--brick)" }}>quote.</span>
          </h1>
          <p className="muted" style={{ marginTop: "1.25rem", maxWidth: "32rem" }}>
            Tell us about the space. A few photos and rough dimensions are enough to get a written quote back to you.
          </p>
          <div className="sheet-dim"><span className="tick" /><span className="line" /><span>Free, no obligation &middot; reply in ~2 business days</span></div>
        </div>
      </section>

      <section className="wrap section quote-grid">
        <QuoteForm />

        <aside className="contact-aside">
          <h2>Rather talk directly?</h2>
          <dl>
            <div><dt className="dim">Phone</dt><dd><a className="link-underline" style={{ color: "var(--ink)" }} href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt className="dim">Email</dt><dd><a className="link-underline" style={{ color: "var(--ink)" }} href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt className="dim">Instagram</dt><dd><a className="link-underline" style={{ color: "var(--ink)" }} href={site.instagram} target="_blank" rel="noopener">{site.instagramHandle}</a></dd></div>
            <div><dt className="dim">Service area</dt><dd className="muted">{site.serviceArea}</dd></div>
          </dl>
          <div className="sheet-rule dim" style={{ marginTop: "1.5rem", paddingTop: "1.25rem" }}>
            Typical reply within a couple of business days.
          </div>
        </aside>
      </section>
    </>
  );
}
