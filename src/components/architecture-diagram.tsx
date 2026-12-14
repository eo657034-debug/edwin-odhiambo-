import type { ProjectArchitecture } from "@/data/portfolio";

type Props = {
  architecture: ProjectArchitecture;
};

export default function ArchitectureDiagram({ architecture }: Props) {
  return (
    <figure className="architecture-diagram">
      <figcaption className="architecture-label">{architecture.label}</figcaption>
      <ol className="architecture-layers">
        {architecture.layers.map((layer, index) => (
          <li className="architecture-layer" key={layer}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{layer}</strong>
          </li>
        ))}
      </ol>
      <p className="architecture-note">{architecture.note}</p>
    </figure>
  );
}
