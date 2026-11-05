import Link from "next/link";
import { siteConfig } from "@/data/portfolio";
import NairobiClock from "@/components/nairobi-clock";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Link className="footer-brand" href="/#home">
              <span className="brand-mark">e.</span> Edwin Odhiambo
            </Link>
            <p className="footer-brand-note">
              Design engineering for businesses that take their craft
              seriously. Built in Nairobi, shipped worldwide.
            </p>
          </div>

          <div className="footer-col">
            <h4>Index</h4>
            <ul>
              <li>
                <Link href="/#work">Selected work</Link>
              </li>
              <li>
                <Link href="/#studio">Studio</Link>
              </li>
              <li>
                <Link href="/featured">Film</Link>
              </li>
              <li>
                <Link href="/#capabilities">Capabilities</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Elsewhere</h4>
            <ul>
              <li>
                <a href={siteConfig.socials.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-clock">
              Local time
              <NairobiClock />
              East Africa Time · UTC+3
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Edwin Odhiambo</span>
          <span>Nairobi, Kenya — {siteConfig.availability}</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
