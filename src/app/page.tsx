import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import WorkIndex from "@/components/work-index";
import VideoFrame from "@/components/video-frame";
import WhatsAppContact from "@/components/whatsapp-contact";
import {
  capabilities,
  featuredVideo,
  marqueeItems,
  processSteps,
  projects,
  siteConfig,
} from "@/data/portfolio";

const flevies = projects.find((project) => project.featured)!;

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <div className="shell">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow">
                <span className="line" />
                Design engineer · Nairobi, Kenya
              </p>
              <h1 className="hero-title">
                Websites and systems that
                <em>earn their keep.</em>
              </h1>
              <p className="hero-lead">
                I&rsquo;m Edwin Odhiambo. I design and build considered digital
                products for real businesses — editorial brand sites, booking
                platforms and internal tools that hold up under daily use.
              </p>
              <div className="hero-actions">
                <Link className="btn btn--ember" href="#work">
                  Selected work
                  <span className="btn__arrow">
                    <ArrowDownRight size={14} aria-hidden="true" />
                  </span>
                </Link>
                <Link className="btn btn--on-ink" href="#contact">
                  Start a project
                  <span className="btn__arrow">
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </div>
              <p className="hero-note">
                <i />
                {siteConfig.availability} · {siteConfig.location}
              </p>
            </div>

            <figure className="hero-visual" data-reveal style={delay(180)}>
              <div className="hero-shot">
                <div className="shot-chrome">
                  <span className="shot-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>flevies-beauty.onrender.com</span>
                </div>
                <Image
                  src="/images/flevies/flevies-live-desktop.png"
                  alt="The live Flevie's Beauty website: an editorial headline over a warm arch-cropped portrait."
                  width={1440}
                  height={1000}
                  priority
                  sizes="(max-width: 900px) 100vw, 620px"
                />
              </div>
              <figcaption className="hero-caption">
                <b>Live</b> Flevie&rsquo;s Beauty — booking platform
              </figcaption>
            </figure>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>07</strong>
              <span>
                Selected
                <br />
                projects
              </span>
            </div>
            <div className="hero-stat">
              <strong>05</strong>
              <span>
                Industries
                <br />
                in the index
              </span>
            </div>
            <div className="hero-stat">
              <strong>01</strong>
              <span>
                Hand on the
                <br />
                entire build
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div className="ticker-group" key={group}>
              {marqueeItems.map((item) => (
                <span className="ticker-item" key={item}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section" id="studio">
        <div className="shell">
          <div className="manifesto-grid">
            <div className="manifesto-label">
              <p className="section-kicker">The studio</p>
              <p>
                Independent by choice. One design engineer, start to finish.
              </p>
            </div>

            <div>
              <p className="manifesto-statement" data-reveal>
                Most digital work is decoration. I build the other kind — the
                kind a business relies on, then{" "}
                <em>grows into.</em>
              </p>

              <div className="manifesto-body">
                <p data-reveal style={delay(80)}>
                  A website is not a mood board. It is the first conversation a
                  client has with the work, and often the last one before they
                  decide. That is why I design in the browser, with real
                  content, real constraints and real people in view.
                </p>
                <p data-reveal style={delay(160)}>
                  I work across the whole build — the type, the flow, the
                  database, the deployment. One hand, from the first sketch to
                  the last edge case. Fewer meetings, fewer translations, fewer
                  things lost along the way.
                </p>
              </div>
            </div>
          </div>

          <div className="stat-row">
            <div className="stat" data-reveal>
              <strong>07</strong>
              <span>Selected projects in the index</span>
            </div>
            <div className="stat" data-reveal style={delay(80)}>
              <strong>05</strong>
              <span>
                Industries — beauty, education, mobility, business, painting
              </span>
            </div>
            <div className="stat" data-reveal style={delay(160)}>
              <strong>01</strong>
              <span>Hand on design, engineering and delivery</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="shell">
          <div className="work-head">
            <div>
              <p className="section-kicker">Selected work</p>
              <h2 className="work-title">
                Work that has to <em>work.</em>
              </h2>
            </div>
            <p className="work-count">
              07 projects
              <br />
              Live products and considered concepts
            </p>
          </div>

          <WorkIndex projects={projects} />
        </div>
      </section>

      <section className="feature on-ink" aria-labelledby="feature-title">
        <div className="section shell">
          <div className="feature-grid">
            <div className="feature-copy">
              <p className="section-kicker">Featured case study</p>
              <h2 className="feature-title" id="feature-title">
                Flevie&rsquo;s <em>Beauty</em>
              </h2>
              <p className="lead">{flevies.summary}</p>

              <div className="feature-metrics">
                {flevies.metrics?.map((metric) => (
                  <div className="metric" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="feature-actions">
                <a
                  className="btn btn--ember"
                  href={flevies.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live site
                  <span className="btn__arrow">
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
                <Link
                  className="btn btn--on-ink"
                  href={`/projects/${flevies.slug}`}
                >
                  Read the case study
                </Link>
              </div>
            </div>

            <figure className="feature-media" data-reveal style={delay(120)}>
              <div className="feature-shot">
                <div className="shot-chrome">
                  <span className="shot-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>Owner-built · Next.js · PostgreSQL</span>
                </div>
                <Image
                  src={flevies.image!}
                  alt={flevies.imageAlt ?? ""}
                  width={1440}
                  height={1000}
                  sizes="(max-width: 900px) 100vw, 640px"
                />
              </div>
              <span className="feature-live">● Live</span>
            </figure>
          </div>

          <div className="feature-strip">
            {flevies.images?.slice(0, 3).map((image, index) => (
              <figure
                className="strip-item"
                key={image.src}
                data-reveal
                style={delay(index * 90)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1440}
                  height={1000}
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="film">
        <div className="shell">
          <div className="film-grid">
            <div className="film-copy">
              <p className="section-kicker">In motion</p>
              <h2>
                Adhis Beauty Inn
                <em>walkthrough.</em>
              </h2>
              <p className="lead">
                A brand-led salon experience, recorded end to end — the hero,
                the services and a real appointment journey. The finished
                product, not a mockup.
              </p>
              <Link className="link-underline" href="/featured">
                Open the film
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <VideoFrame
              src={featuredVideo.src}
              poster={featuredVideo.poster}
              label={`${featuredVideo.project} · walkthrough`}
              meta="02:39"
              caption="Recorded on the finished Adhis Beauty Inn experience."
              aspect="352 / 650"
              portrait
              silent
            />
          </div>
        </div>
      </section>

      <section className="section" id="capabilities">
        <div className="shell">
          <div className="cap-head">
            <div>
              <p className="section-kicker">Capabilities</p>
              <h2>
                Four ways of <em>working.</em>
              </h2>
            </div>
            <p className="lead">
              One practice, four disciplines. Every engagement is shaped around
              the problem rather than a fixed package.
            </p>
          </div>

          <div className="cap-grid">
            {capabilities.map((capability, index) => (
              <article
                className="cap-card"
                key={capability.number}
                data-reveal
                style={delay(index * 70)}
              >
                <div className="cap-top">
                  <span className="cap-number">{capability.number}</span>
                  <span className="cap-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <div>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <ul className="cap-list">
                    {capability.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process on-ink" id="process">
        <div className="section shell">
          <div className="process-grid">
            <div className="process-intro">
              <p className="section-kicker">How it goes</p>
              <h2>
                A short,
                <br />
                honest <em>process.</em>
              </h2>
              <p>
                No theatre, no fifty-slide decks. A clear sequence that keeps
                the work moving and the decisions visible.
              </p>
            </div>

            <div className="process-list">
              {processSteps.map((step, index) => (
                <div
                  className="process-row"
                  key={step.number}
                  data-reveal
                  style={delay(index * 70)}
                >
                  <span className="process-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="shell">
          <div className="contact-grid">
            <div>
              <p className="section-kicker">Contact</p>
              <h2 className="contact-title">
                Let&rsquo;s make something <em>worth keeping.</em>
              </h2>
              <p className="contact-lead">
                If you are building something that deserves more than a
                template — a brand, a platform, a system your team will live in
                — I would like to hear about it.
              </p>

              <a className="contact-email" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
                <Mail size={22} aria-hidden="true" />
              </a>

              <div className="contact-details">
                <div className="contact-detail">
                  <span>Direct line</span>
                  <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>
                </div>
                <div className="contact-detail">
                  <span>Studio</span>
                  <p>{siteConfig.location} · EAT</p>
                </div>
                <div className="contact-detail">
                  <span>Availability</span>
                  <p>{siteConfig.availability}</p>
                </div>
                <div className="contact-detail">
                  <span>Response</span>
                  <p>Usually within a day</p>
                </div>
              </div>
            </div>

            <div className="contact-card" data-reveal style={delay(120)}>
              <div className="contact-card-head">
                <span className="mono">WhatsApp · direct</span>
                <span className="status-pill status-pill--light">
                  Usually within a day
                </span>
              </div>
              <WhatsAppContact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
