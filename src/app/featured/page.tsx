import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import VideoFrame from "@/components/video-frame";
import { featuredVideo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Film",
  description:
    "A full walkthrough of the Adhis Beauty Inn website and appointment experience, recorded end to end.",
  alternates: { canonical: "/featured" },
};

const notes = [
  {
    label: "The subject",
    value:
      "Adhis Beauty Inn — a brand-led salon experience for hair, braids and care.",
  },
  {
    label: "The format",
    value:
      "Editorial imagery, short copy and a clear route from first impression to a real appointment.",
  },
  {
    label: "The recording",
    value:
      "Screen-recorded on the finished product, so the owner can show the experience without a mockup.",
  },
];

export default function FilmPage() {
  return (
    <>
      <header className="film-hero">
        <div className="shell">
          <div className="case-top">
            <Link className="case-back" href="/#film">
              <ArrowLeft size={14} aria-hidden="true" /> Back to the index
            </Link>
            <span className="status-pill">Film · 01</span>
          </div>
          <p className="case-category">
            <i />
            In motion
          </p>
          <h1>
            Adhis Beauty Inn <em>walkthrough.</em>
          </h1>
          <p>
            A closer look at the finished experience — the pacing, the imagery
            and the route from first impression to a confirmed appointment.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="shell film-grid">
          <div className="film-copy">
            <p className="section-kicker">The walkthrough</p>
            <h2>
              A salon,
              <br />
              in <em>motion.</em>
            </h2>
            <p className="lead">
              Recorded in portrait on the live experience. Watch the hero
              settle, the services unfold and the appointment flow carry a
              visitor from interest to a real request.
            </p>
            <div className="film-actions">
              <Link className="btn btn--ink" href="/projects/adhis-beauty-inn">
                Read the case study
                <span className="btn__arrow">
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link className="btn btn--outline" href="/#work">
                Browse the index
              </Link>
            </div>
          </div>

          <VideoFrame
            src={featuredVideo.src}
            poster={featuredVideo.poster}
            label={`${featuredVideo.project} · walkthrough`}
            meta="02:39"
            caption="Adhis Beauty Inn — recorded on the finished product."
            aspect="352 / 650"
            portrait
            silent
          />
        </div>

        <div className="shell case-article">
          <section className="case-section" data-reveal>
            <p className="case-section-label">About the film</p>
            <div className="case-section-body">
              <h2>What you are watching.</h2>
              <div className="case-highlights">
                {notes.map((note, index) => (
                  <div className="highlight-card" key={note.label}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{note.label}</h3>
                    <p>{note.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
