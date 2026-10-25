import { projects, siteConfig, type Project } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const previews: Record<Project["theme"], { label: string; title: string; items: string[] }> = {
  school: {
    label: "Campus / overview",
    title: "A better view of the school day.",
    items: ["Students", "Attendance", "Fee records"],
  },
  beauty: {
    label: "Wangui / booking",
    title: "A lovely visit starts here.",
    items: ["Browse services", "Choose a time", "Book on WhatsApp"],
  },
  matatu: {
    label: "Matatu OS / fleet",
    title: "Every route, in view.",
    items: ["Live vehicles", "SACCO tools", "Trip insights"],
  },
  business: {
    label: "Business Handler / home",
    title: "The whole business, together.",
    items: ["Team workspace", "Daily overview", "Useful reports"],
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  const preview = previews[project.theme];
  const mailSubject = encodeURIComponent(`I'd like to know more about ${project.title}`);
  const isConcept = project.status === "Concept";

  return (
    <article className={`project-card project-${project.theme}`}>
      <div className={`project-preview${project.video ? " project-preview-video" : ""}`}>
        {project.video ? (
          <video
            className="project-showcase-video"
            src={project.video}
            aria-label={`${project.title} project preview`}
            autoPlay
            controls
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : project.image ? (
          <Image
            className="project-preview-image"
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            fill
            sizes="(max-width: 600px) 100vw, 50vw"
          />
        ) : (
          <div className="project-preview-window" aria-hidden="true">
            <div className="project-preview-topbar">
              <span className="project-preview-dots"><i /><i /><i /></span>
              <span>{preview.label}</span>
            </div>
            <div className="project-preview-content">
              <p>{project.category}</p>
              <h4>{preview.title}</h4>
              <ul>
                {preview.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        )}
        <div className="project-meta">
          <span className="project-number">{project.number}</span>
          <span className={`status-tag${isConcept ? " status-concept" : ""}`}>{project.status}</span>
        </div>
      </div>
      <div className="project-info">
        <div className="project-title-row">
          <div>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
          </div>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tech">
          {project.tech.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <a
          className="project-link"
          href={`mailto:${siteConfig.email}?subject=${mailSubject}`}
          aria-label={`Ask Edwin about ${project.title}`}
        >
          Ask me about this
          <svg className="project-link-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 4l4 4" />
            <path d="M8 4H4v4" />
          </svg>
        </a>
        <Link className="project-details-link" href={`/projects/${project.slug}`}>
          View project details
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}
