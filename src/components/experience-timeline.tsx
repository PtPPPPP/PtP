import type { ExperienceItem } from "@/types/content";
import Link from "next/link";
import { isPendingValue } from "@/lib/pending";

export function ExperienceTimeline({
  items,
  compact = false,
}: {
  items: ExperienceItem[];
  compact?: boolean;
}) {
  return (
    <ol className={`timeline ${compact ? "timeline--compact" : ""}`}>
      {items.map((item) => (
        <li
          key={item.id}
          className={
            item.href
              ? "timeline__item timeline__item--clickable"
              : "timeline__item"
          }
        >
          <div className="timeline__period">
            <span>{item.type}</span>
            {!isPendingValue(item.period) ? <p>{item.period}</p> : null}
          </div>
          <div className="timeline__content">
            <p className="timeline__organization">{item.organization}</p>
            <h3>
              {item.href ? (
                <Link className="timeline__primary-link" href={item.href}>
                  {item.title}
                  <span className="project-card__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ) : (
                item.title
              )}
            </h3>
            <p>{item.description}</p>
            {item.pending ? (
              <span className="pending-label status-badge status-badge--warning">
                部分信息待补充
              </span>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
