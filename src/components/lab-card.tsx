import Link from "next/link";
import type { LabProject } from "@/data/lab";

export function LabCard({
  project,
  index,
}: {
  project: LabProject;
  index: number;
}) {
  return (
    <article className="lab-card">
      <span className="lab-card__index" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>
      <div className="lab-card__body">
        <div className="lab-card__heading">
          <h2>
            <a href={project.href} target="_blank" rel="noopener noreferrer">
              {project.title}
              <span className="lab-card__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </h2>
          <p className="lab-card__kind">{project.kind}</p>
        </div>
        <p className="lab-card__description">{project.description}</p>
        <div className="lab-card__footer">
          <ul className="lab-card__stack" aria-label="技术栈">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <div className="lab-card__actions">
            {project.detailHref ? (
              <Link className="text-link" href={project.detailHref}>
                查看详情 <span aria-hidden="true">→</span>
              </Link>
            ) : null}
            <a
              className="text-link"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`打开项目：${project.title}（新标签页）`}
            >
              打开项目
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
