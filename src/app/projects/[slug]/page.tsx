import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ArchitectureDiagram from "@/components/architecture-diagram";
import VideoFrame from "@/components/video-frame";
import { projects, siteConfig } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects.flatMap(({ slug }) => [
    { slug },
    ...(slug === "matatu-os" ? [{ slug: "matatu-monitoring" }] : []),
  ]);
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project =
    getProject(slug) ??
    (slug === "matatu-monitoring" ? getProject("matatu-os") : undefined);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project =
    getProject(slug) ??
    (slug === "matatu-monitoring" ? getProject("matatu-os") : undefined);

  if (!project) notFound();
  if (slug !== project.slug) permanentRedirect(`/projects/${project.slug}`);

  const index = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(index + 1) % projects.length];
  const imageWidth = project.imageWidth ?? 1440;
  const imageHeight = project.imageHeight ?? 1000;
  const wideMedia = Boolean(project.images?.length) || imageWidth >= imageHeight;
  const projectVideos =
    project.videos ??
    (project.video
      ? [
          {
            title: `Project video · ${project.number}`,
            meta: `EO / ${project.number}`,
            src: project.video,
            poster: project.poster,
            caption: `A screen-recorded walkthrough of ${project.title}.`,
            aspect: project.videoAspect,
            portrait: project.videoPortrait,
            silent: project.videoPortrait,
          },
        ]
      : []);

  const sectionNames = [
    project.brief ? "The brief" : null,
    project.approach ? "The approach" : null,
    project.architecture ? "System view" : null,
    project.highlights?.length ? "The details" : null,
    project.images?.length ? "The build" : null,
    projectVideos.length ? "In motion" : null,
    project.tech?.length ? "The stack" : null,
  ].filter((name): name is string => Boolean(name));

  const sectionLabel = (name: string) =>
    `${String(sectionNames.indexOf(name) + 1).padStart(2, "0")} — ${name}`;

  const primaryAction = project.liveUrl
    ? { href: project.liveUrl, label: "Visit live site", external: true }
    : project.status === "Concept"
      ? { href: "/#contact", label: "Discuss the concept", external: false }
      : projectVideos.length
        ? {
            href: "#video",
            label:
              projectVideos.length > 1
                ? "Watch the walkthroughs"
                : "Watch the walkthrough",
            external: false,
          }
        : null;

  return (
    <>
      <article>
        <header className="case-hero">
          <div className="shell">
            <div className="case-top">
              <Link className="case-back" href="/#work">
                <ArrowLeft size={14} aria-hidden="true" /> Index
              </Link>
              {project.status ? (
                <span className="status-pill">
                  {project.status} · {project.number}
                </span>
              ) : null}
            </div>

            <div className="case-hero-grid">
              <div>
                <p className="case-category">
                  <i />
                  {project.category}
                </p>
                <h1 className="case-title">{project.title}</h1>
                <p className="case-summary">{project.summary}</p>
              </div>

              <div className="case-aside">
                {primaryAction ? (
                  <a
                    className="btn btn--ember case-live-btn"
                    href={primaryAction.href}
                    {...(primaryAction.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {primaryAction.label}
                    <span className="btn__arrow">
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </a>
                ) : null}
                <Link className="btn btn--on-ink" href="/#contact">
                  Start a similar project
                </Link>
              </div>
            </div>

            {project.role ||
            project.services?.length ||
            project.tech?.length ||
            project.status ||
            project.liveUrl ? (
              <div className="case-meta">
                {project.role ? (
                  <div>
                    <span>Role</span>
                    <p>{project.role}</p>
                  </div>
                ) : null}
                {project.services?.length ? (
                  <div>
                    <span>Disciplines</span>
                    <p>{project.services.join(" · ")}</p>
                  </div>
                ) : null}
                {project.tech?.length ? (
                  <div>
                    <span>
                      {project.status === "Concept"
                        ? "Technology direction"
                        : "Stack"}
                    </span>
                    <p>{project.tech.join(", ")}</p>
                  </div>
                ) : null}
                {project.status || project.liveUrl ? (
                  <div>
                    <span>Status</span>
                    <p>
                      {project.liveUrl
                        ? "Live · in production"
                        : project.status === "Concept"
                          ? "Concept · product study"
                          : "Live · client project · no public link"}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </header>

        {project.image ? (
          <section className="case-media" aria-label="Project preview">
            <div className="shell">
              <figure
                className={`case-media-frame${wideMedia ? "" : " case-media-frame--portrait"}`}
                data-reveal
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? `${project.title} interface`}
                  width={imageWidth}
                  height={imageHeight}
                  priority
                  sizes={
                    wideMedia
                      ? "(max-width: 900px) 100vw, 1100px"
                      : "(max-width: 900px) 100vw, 620px"
                  }
                />
                <figcaption>
                  <span>
                    {project.title} · {project.category}
                  </span>
                  {project.status ? <span>{project.status}</span> : null}
                </figcaption>
              </figure>
            </div>
          </section>
        ) : null}

        <div className="case-article">
          <div className="shell">
            {project.brief ? (
              <section className="case-section" data-reveal>
                <p className="case-section-label">{sectionLabel("The brief")}</p>
                <div className="case-section-body">
                  <h2>What the business actually needed.</h2>
                  <p>{project.brief}</p>
                </div>
              </section>
            ) : null}

            {project.approach ? (
              <section className="case-section" data-reveal>
                <p className="case-section-label">
                  {sectionLabel("The approach")}
                </p>
                <div className="case-section-body">
                  <h2>Design decisions, made in the open.</h2>
                  <p>{project.approach}</p>
                  <p>{project.description}</p>
                </div>
              </section>
            ) : null}

            {project.architecture ? (
              <section className="case-section" data-reveal>
                <p className="case-section-label">
                  {sectionLabel("System view")}
                </p>
                <div className="case-section-body">
                  <h2>System structure and boundaries.</h2>
                  <ArchitectureDiagram architecture={project.architecture} />
                </div>
              </section>
            ) : null}

            {project.highlights?.length ? (
              <section className="case-section" data-reveal>
                <p className="case-section-label">
                  {sectionLabel("The details")}
                </p>
                <div className="case-section-body">
                  <h2>What carries the product.</h2>
                  <div className="case-highlights">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <div className="highlight-card" key={highlight.title}>
                        <span>
                          {String(highlightIndex + 1).padStart(2, "0")}
                        </span>
                        <h3>{highlight.title}</h3>
                        <p>{highlight.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {project.images?.length ? (
              <section className="case-section" data-reveal>
                <p className="case-section-label">
                  {sectionLabel("The build")}
                </p>
                <div className="case-section-body">
                  <h2>Inside the finished product.</h2>
                  <div className="case-gallery">
                    {project.images.map((image) => (
                      <figure
                        className={image.wide ? "wide" : undefined}
                        key={image.src}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={image.width ?? 1440}
                          height={image.height ?? 1000}
                          sizes={
                            image.wide
                              ? "(max-width: 900px) 100vw, 1100px"
                              : "(max-width: 900px) 100vw, 550px"
                          }
                        />
                        {image.caption ? (
                          <figcaption>{image.caption}</figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {projectVideos.length ? (
              <section className="case-section" id="video" data-reveal>
                <p className="case-section-label">
                  {sectionLabel("In motion")}
                </p>
                <div className="case-section-body">
                  <h2>The project in motion.</h2>
                  <p>
                    A screen recording of the project experience, rather than a
                    static mockup.
                  </p>
                  <div className="case-video-list">
                    {projectVideos.map((video) => (
                      <VideoFrame
                        key={video.src}
                        src={video.src}
                        poster={video.poster}
                        label={video.title}
                        meta={video.meta}
                        caption={video.caption}
                        aspect={video.aspect}
                        portrait={video.portrait}
                        silent={video.silent}
                      />
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            <section className="case-section" data-reveal>
              <p className="case-section-label">
                {project.tech?.length
                  ? sectionLabel("The stack")
                  : "Next steps"}
              </p>
              <div className="case-section-body">
                <h2>
                  {project.tech?.length
                    ? project.status === "Concept"
                      ? "Proposed technology direction."
                      : "What it is built with."
                    : "Want to know more about this project?"}
                </h2>
                {project.tech?.length ? (
                  <ul className="case-stack">
                    {project.tech.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                ) : null}
                {project.services?.length || project.role ? (
                  <p>
                    {project.services?.length
                      ? `Engagement: ${project.services.join(", ")}. `
                      : ""}
                    {project.role ?? ""}
                  </p>
                ) : null}
                <div className="case-cta">
                  <a
                    className="btn btn--ink"
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      `I'd like to know more about ${project.title}`,
                    )}`}
                  >
                    Ask about this project
                    <span className="btn__arrow">
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </a>
                  <Link className="btn btn--outline" href="/#work">
                    Back to the index
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </article>

      <Link className="next-project" href={`/projects/${nextProject.slug}`}>
        <div className="shell next-project-inner">
          <div>
            <span className="mono">Next project · {nextProject.number}</span>
            <h2>{nextProject.title}</h2>
          </div>
          <span className="next-project-arrow">
            <ArrowUpRight size={26} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </>
  );
}
