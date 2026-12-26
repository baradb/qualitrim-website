import type { Metadata } from "next";
import Link from "next/link";
import ProjectGallery from "@/components/ProjectGallery";

export const metadata: Metadata = {
  title: "Projects | Qualitrim Carpentry",
  description: "A sample of paneling, wainscoting, trim, and built-in carpentry projects across Toronto & the GTA.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-head">
        <div className="drafting-grid" style={{ opacity: 0.4 }} />
        <div className="wrap inner">
          <h1 className="display" style={{ fontSize: "clamp(2.4rem,6vw,4.25rem)", fontWeight: 800, maxWidth: "48rem" }}>
            Finished rooms across the <span style={{ color: "var(--brick)" }}>GTA.</span>
          </h1>
          <p className="muted" style={{ marginTop: "1.25rem", maxWidth: "32rem" }}>
            A sample of paneling, wainscoting, trim, and built-ins. Photos below are placeholders. Real
            project photography drops straight in.
          </p>
          <div className="sheet-dim"><span className="tick" /><span className="line" /><span>Selected work &middot; Toronto &amp; GTA</span></div>
        </div>
      </section>

      <section className="wrap section-tight">
        <ProjectGallery />
      </section>

      <section className="wrap" style={{ paddingBottom: "6rem" }}>
        <div className="sheet-rule" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.25rem", paddingTop: "2.5rem" }}>
          <p className="display" style={{ fontSize: "1.5rem", fontWeight: 700, maxWidth: "28rem", color: "var(--ink)" }}>
            Want something like this in your home?
          </p>
          <Link href="/quote" className="btn btn-primary">Get a quote</Link>
        </div>
      </section>
    </>
  );
}
