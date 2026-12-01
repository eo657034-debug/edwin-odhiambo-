"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/data/portfolio";

type Props = {
  projects: Project[];
};

export default function WorkIndex({ projects }: Props) {
  const indexRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = indexRef.current?.getBoundingClientRect();
    if (!rect) return;

    const previewWidth = 330;
    const previewHeight = 212;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    const x =
      localX + 40 + previewWidth > rect.width
        ? localX - previewWidth - 40
        : localX + 40;
    const y = Math.min(
      Math.max(localY - previewHeight / 2, 0),
      Math.max(rect.height - previewHeight, 0),
    );

    setPos({ x, y });
  };

  const activeProject = active !== null ? projects[active] : null;

  return (
    <div
      className="work-index"
      ref={indexRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setActive(null)}
    >
      {projects.map((project, index) => (
        <Link
          key={project.id}
          className="work-row"
          href={`/projects/${project.slug}`}
          onMouseEnter={() => setActive(index)}
          onFocus={() => setActive(index)}
          onBlur={() => setActive(null)}
          data-reveal
          style={{ "--delay": `${index * 60}ms` } as React.CSSProperties}
        >
          <span className="work-num">{project.number}</span>
          <span className="work-name">
            <span className="work-thumb">
              {project.image ? (
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="64px"
                  style={{ objectFit: "cover" }}
                />
              ) : null}
            </span>
            <h3>{project.indexTitle}</h3>
          </span>
          <span className="work-discipline">{project.discipline}</span>
          <span className="work-status">
            {project.status ? (
              <span
                className={`status-dot${project.status === "Concept" ? " status-dot--concept" : ""}`}
              >
                {project.status}
              </span>
            ) : null}
          </span>
          <span className="work-arrow" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </Link>
      ))}

      <div
        className={`work-preview${activeProject ? " is-active" : ""}`}
        style={
          {
            "--x": `${pos.x}px`,
            "--y": `${pos.y}px`,
          } as React.CSSProperties
        }
        aria-hidden="true"
      >
        {activeProject?.image ? (
          <Image
            src={activeProject.image}
            alt=""
            fill
            sizes="330px"
            style={{ objectFit: "cover" }}
          />
        ) : null}
        {activeProject ? (
          <span>
            {activeProject.number} · {activeProject.category}
          </span>
        ) : null}
      </div>
    </div>
  );
}
