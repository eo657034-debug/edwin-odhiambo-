import { featuredVideo } from "@/data/portfolio";

export default function FeaturedVideoShowcase({
  project = featuredVideo.project,
  src = featuredVideo.src,
}: {
  project?: string;
  src?: string;
}) {
  return (
    <figure className="hero-mockup hero-video">
      <div className="showcase-heading">
        <div>
          <span className="showcase-kicker">Featured project · 01</span>
          <h2>{project}</h2>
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
          src={src}
          aria-label={`${project} website walkthrough`}
          autoPlay
          controls
          loop
          muted
          playsInline
          preload="metadata"
        />
      </div>
      <figcaption>
        <span>A closer look at the website I built for {project}.</span>
        <span className="showcase-audio-note">Preview starts muted</span>
      </figcaption>
    </figure>
  );
}
