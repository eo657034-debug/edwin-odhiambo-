import { Github, Linkedin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/portfolio";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <Link className="footer-brand" href="/#home">
          <span className="brand-mark">e.</span> Edwin Odhiambo
        </Link>
        <p className="footer-copy">Independent by choice. Intentional by design.</p>
        <div className="footer-socials">
          <a href={siteConfig.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
