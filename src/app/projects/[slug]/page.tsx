import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FeaturedVideoShowcase from "@/components/featured-video-showcase";
import Navbar from "@/components/navbar";
import SiteFooter from "@/components/site-footer";
import { featuredVideo, projects, siteConfig } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: `${project.title} | Edwin Odhiambo`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const mailSubject = encodeURIComponent(`I'd like to know more about ${project.title}`);
  const videoSrc =
    project.video ??
    (project.title === featuredVideo.project ? featuredVideo.src : undefined);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="section-pad" tabIndex={-1}>
        <article className="section-wrap project-detail">
          <header className="project-detail-header">
            <p className="hero-eyebrow">{project.category}</p>
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-description">{project.description}</p>
            <div className="project-detail-meta">
              <span className={`status-tag${project.status === "Concept" ? " status-concept" : ""}`}>
                {project.status}
              </span>
              <span className="project-number">Project {project.number}</span>
            </div>
          </header>

          {project.image && (
            <div className="project-detail-image">
              <Image
                src={project.image}
                alt={project.imageAlt ?? `${project.title} project preview`}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                priority
              />
            </div>
          )}
          {videoSrc && (
            <FeaturedVideoShowcase
              project={project.title}
              src={videoSrc}
              projectNumber={project.number}
              label={project.video ? "Project video" : "Featured project"}
            />
          )}

          <div className="project-detail-tech" aria-label="Technologies used">
            {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
          </div>

          <div className="project-detail-actions">
            <a
              className="button button-dark"
              href={`mailto:${siteConfig.email}?subject=${mailSubject}`}
            >
              Ask about this project
            </a>
            <Link className="button button-outline" href="/#work">
              Back to all projects
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
