import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjectStatusLabel } from "@/lib/project-status";
import { isInternalHref, isStandaloneSubsiteHref } from "@/lib/link";
import { isPendingValue } from "@/lib/pending";
import type { ProjectListItem } from "@/types/content";

export function ProjectCard({
  project,
  variant = "full",
  number,
}: {
  project: ProjectListItem;
  variant?: "featured" | "full";
  number?: number;
}) {
  const feature = variant === "featured" && project.featured;
  if (feature && feature.lead) {
    const { subtitle, article } = feature.lead;
    return (
      <article className="project-card project-card--lead">
        <div>
          <h3>
            <Link href={`/projects/${project.slug}`}>
              {project.title} <span>{subtitle}</span>
              <span className="project-card__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </h3>
          <p className="project-card__description">{feature.summary}</p>
          <div className="project-card__actions">
            <Link className="text-link" href={`/projects/${project.slug}`}>
              查看项目详情 <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              className="text-link project-card__review"
              href={article.href}
            >
              {article.title} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {project.demo ? (
              <a
                className="text-link project-card__display"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                打开展示屏 <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
        {project.gallery?.[0] && (
          <Image
            className="project-card__preview"
            src={project.gallery[0]}
            width={1440}
            height={900}
            alt={project.galleryCaptions?.[0] ?? `${project.title} 界面预览`}
          />
        )}
      </article>
    );
  }
  const publicTechnologies = project.technologies.filter(
    (technology) => !isPendingValue(technology),
  );
  const hasYear = !isPendingValue(project.year);
  const meta = [
    project.category,
    getProjectStatusLabel(project.status),
    hasYear ? project.year : null,
  ].filter(Boolean);

  return (
    <article className={`project-card project-card--${variant}`}>
      {number && !feature ? (
        <span className="project-card__number" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
      ) : null}
      <div className="project-card__body">
        <h3>
          <Link href={`/projects/${project.slug}`}>
            {project.title}
            <span className="project-card__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </h3>
        <p className="project-card__description">
          {feature ? feature.summary : project.description}
        </p>
        {!feature && (
          <p className="project-card__meta">
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        )}
        {publicTechnologies.length ? (
          <div className="project-card__stack">
            {publicTechnologies.slice(0, feature ? 3 : 6).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        ) : null}
        <div className="project-card__actions">
          <Link className="text-link" href={`/projects/${project.slug}`}>
            查看详情 <span aria-hidden="true">→</span>
          </Link>
          {!feature && project.demo ? (
            isInternalHref(project.demo) ? (
              isStandaloneSubsiteHref(project.demo) ? (
                <a className="text-link" href={project.demo}>
                  在线体验 <span aria-hidden="true">→</span>
                </a>
              ) : (
                <Link className="text-link" href={project.demo}>
                  在线体验 <span aria-hidden="true">→</span>
                </Link>
              )
            ) : (
              <a
                className="text-link"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                在线体验 <span aria-hidden="true">↗</span>
              </a>
            )
          ) : null}
          {!feature && project.github ? (
            <a
              className="text-link"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              查看源码 <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
