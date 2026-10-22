import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import ContactForm from "@/components/contact-form";
import Navbar from "@/components/navbar";
import ProjectCard from "@/components/project-card";
import { featuredVideo, projects, siteConfig, skills } from "@/data/portfolio";

export default function Home() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}`;
  const contactQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=192x192&margin=2&data=${encodeURIComponent(whatsappUrl)}`;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <section className="hero section-pad" id="home">
          <div className="section-wrap">
            <div className="hero-inner">
              <div>
                <p className="hero-eyebrow">
                  Web developer &amp; product builder · Kenya
                </p>
                <h1 className="hero-title">
                  Good ideas deserve
                  <br />
                  <span className="serif-italic">great digital experiences.</span>
                </h1>
                <p className="hero-subtitle">
                  I&apos;m Edwin, a web developer turning everyday business
                  challenges into useful websites and digital systems.
                </p>
                <div className="hero-actions">
                  <a className="button button-dark" href="#work">
                    Explore my work <ArrowDownRight size={17} />
                  </a>
                  <a className="button button-outline" href="#contact">
                    Let&apos;s talk
                  </a>
                </div>
                <div className="hero-footnote">
                  <span>Based in Kenya</span>
                  <span className="footnote-rule" />
                  <span>Building for the real world</span>
                </div>
              </div>
              <figure className="hero-mockup hero-video">
                <div className="showcase-heading">
                  <div>
                    <span className="showcase-kicker">Featured project · 01</span>
                    <h2>{featuredVideo.project}</h2>
                  </div>
                  <span className="showcase-type">Frontend walkthrough</span>
                </div>
                <div className="showcase-frame">
                  <div className="showcase-topbar" aria-hidden="true">
                    <span className="showcase-window-dots"><i /><i /><i /></span>
                    <span>PROJECT PREVIEW</span>
                    <span className="showcase-topbar-index">EO / 01</span>
                  </div>
                  <video
                    className="showcase-video"
                    src={featuredVideo.src}
                    aria-label={`${featuredVideo.project} website walkthrough`}
                    autoPlay
                    controls
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />
                </div>
                <figcaption>
                  <span>A closer look at the website I built for {featuredVideo.project}.</span>
                  <span className="showcase-audio-note">Preview starts muted</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section-pad" id="work">
          <div className="section-wrap">
            <div style={{ maxWidth: "600px", marginBottom: "var(--space-12)" }}>
              <p className="hero-eyebrow">Selected work</p>
              <h2 style={{ fontSize: "clamp(var(--text-4xl), 6vw, var(--text-6xl))", fontWeight: "var(--weight-bold)", lineHeight: "var(--leading-tight)", letterSpacing: "-0.02em", color: "var(--color-ink)", margin: "0 0 var(--space-6) 0" }}>
                Projects I&apos;ve built
              </h2>
              <p style={{ fontSize: "var(--text-lg)", lineHeight: "var(--leading-relaxed)", color: "var(--color-muted)", margin: 0 }}>
                Each project below is real work I&apos;ve shipped or explored.
                Concepts are clearly marked.
              </p>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" id="about">
          <div className="section-wrap">
            <div className="about-inner">
              <div>
                <p className="hero-eyebrow">About</p>
                <h2 className="about-heading" style={{ fontSize: "clamp(var(--text-4xl), 6vw, var(--text-6xl))", fontWeight: "var(--weight-bold)", lineHeight: "var(--leading-tight)", letterSpacing: "-0.02em", color: "var(--color-ink)", margin: "0 0 var(--space-6) 0" }}>
                  Building useful things for real-world problems.
                </h2>
                <p style={{ fontSize: "var(--text-lg)", lineHeight: "var(--leading-relaxed)", color: "var(--color-muted)", marginBottom: "var(--space-10)" }}>
                  I&apos;m Edwin, an independent web developer based in Kenya. I
                  build practical websites and digital systems that help
                  businesses and organizations work more effectively.
                </p>
                <div className="process-list">
                  <div className="process-item">
                    <span className="process-number">01</span>
                    <div className="process-content">
                      <h3>Understand the problem</h3>
                      <p>Listen first. Understand the people, the process, and the constraints before choosing any technology.</p>
                    </div>
                  </div>
                  <div className="process-item">
                    <span className="process-number">02</span>
                    <div className="process-content">
                      <h3>Plan the experience</h3>
                      <p>Design interfaces and systems that feel simple, dependable, and intentional.</p>
                    </div>
                  </div>
                  <div className="process-item">
                    <span className="process-number">03</span>
                    <div className="process-content">
                      <h3>Build the solution</h3>
                      <p>Write clean, maintainable code with TypeScript, Next.js, and PostgreSQL.</p>
                    </div>
                  </div>
                  <div className="process-item">
                    <span className="process-number">04</span>
                    <div className="process-content">
                      <h3>Test and refine</h3>
                      <p>Validate with real users, fix edge cases, and polish the details.</p>
                    </div>
                  </div>
                  <div className="process-item">
                    <span className="process-number">05</span>
                    <div className="process-content">
                      <h3>Deploy and improve</h3>
                      <p>Ship to production, monitor performance, and keep improving.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad" id="skills">
          <div className="section-wrap">
            <div style={{ maxWidth: "600px", marginBottom: "var(--space-12)" }}>
              <p className="hero-eyebrow">Skills</p>
              <h2 style={{ fontSize: "clamp(var(--text-4xl), 6vw, var(--text-6xl))", fontWeight: "var(--weight-bold)", lineHeight: "var(--leading-tight)", letterSpacing: "-0.02em", color: "var(--color-ink)", margin: "0 0 var(--space-6) 0" }}>
                Technologies I use
              </h2>
              <p style={{ fontSize: "var(--text-lg)", lineHeight: "var(--leading-relaxed)", color: "var(--color-muted)", margin: 0 }}>
                Only tools I actually work with. No padding, no exaggeration.
              </p>
            </div>
            <div className="skills-grid">
              {skills.map((skill) => (
                <div key={skill} className="skill-item">
                  <span className="skill-category">Skill</span>
                  <span className="skill-label">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" id="contact">
          <div className="section-wrap">
            <div className="contact-inner">
              <div>
                <p className="hero-eyebrow">Get in touch</p>
                <h2 className="contact-heading" style={{ fontSize: "clamp(var(--text-4xl), 6vw, var(--text-6xl))", fontWeight: "var(--weight-bold)", lineHeight: "var(--leading-tight)", letterSpacing: "-0.02em", color: "var(--color-ink)", margin: "0 0 var(--space-6) 0" }}>
                  Have a project in mind?
                </h2>
                <p style={{ fontSize: "var(--text-lg)", lineHeight: "var(--leading-relaxed)", color: "var(--color-muted)", marginBottom: "var(--space-10)" }}>
                  Let&apos;s discuss the problem you&apos;re trying to solve and
                  explore how I can help.
                </p>
                <div className="contact-links-list">
                  <div className="contact-link-item">
                    <Mail size={16} />
                    <span>{siteConfig.email}</span>
                  </div>
                  <div className="contact-link-item">
                    <Phone size={16} />
                    <span>{siteConfig.phone}</span>
                  </div>
                  <div className="contact-link-item">
                    <MessageCircle size={16} />
                    <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
                      Message me on WhatsApp
                    </a>
                  </div>
                  <div className="contact-link-item">
                    <MapPin size={16} />
                    <span>{siteConfig.location}</span>
                  </div>
                </div>
                <aside className="contact-qr-card" aria-labelledby="contact-qr-heading">
                  <img
                    className="contact-qr-image"
                    src={contactQrUrl}
                    width="144"
                    height="144"
                    alt="QR code that opens a WhatsApp chat with Edwin"
                    loading="lazy"
                  />
                  <div className="contact-qr-copy">
                    <h3 id="contact-qr-heading">Prefer your phone?</h3>
                    <p>Scan to start a WhatsApp chat with me.</p>
                    <a href={contactQrUrl} target="_blank" rel="noreferrer">
                      Open QR image
                    </a>
                  </div>
                </aside>
              </div>
              <div className="contact-form-wrap">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="footer-brand" href="#home"><span className="brand-mark">e.</span> Edwin Odhiambo</a>
          <p className="footer-copy">Independent by choice. Intentional by design.</p>
          <div className="footer-socials">
            <a href={siteConfig.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={17} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
