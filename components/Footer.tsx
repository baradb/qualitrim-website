import Link from "next/link";
import { site } from "@/lib/site";
import CopyEmail from "@/components/CopyEmail";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="name">Qualitrim Carpentry</p>
          <p className="tag">
            Trim &amp; finish carpentry for Toronto &amp; the GTA. Measured, cut, and finished to the room.
          </p>
          <Link href="/quote" className="btn btn-dark" style={{ marginTop: "1.5rem" }}>
            Get a quote
          </Link>
        </div>

        <div className="footer-col">
          <p className="dim">Explore</p>
          <ul>
            <li><Link className="link-underline" href="/projects">Projects</Link></li>
            <li><Link className="link-underline" href="/services">Services</Link></li>
            <li><Link className="link-underline" href="/quote">Request a quote</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="dim">Contact</p>
          <ul>
            <li><a className="link-underline" href={site.phoneHref}>{site.phone}</a></li>
            <li><CopyEmail className="link-underline" /></li>
            <li><a className="link-underline" href={site.instagram} target="_blank" rel="noopener">{site.instagramHandle}</a></li>
            <li style={{ paddingTop: "0.25rem" }}>{site.serviceArea}</li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <div className="footer-bottom sheet-rule">
          <p>&copy; {YEAR} {site.legalName}. All rights reserved.</p>
          <p className="dim">Drawn &amp; built in the GTA</p>
        </div>
      </div>
    </footer>
  );
}
