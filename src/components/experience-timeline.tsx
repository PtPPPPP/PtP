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
        <li key={item.id}>
          <div className="timeline__period">
            <span>{item.type}</span>
            {!isPendingValue(item.period) ? <p>{item.period}</p> : null}
          </div>
          <div className="timeline__content">
            <p className="timeline__organization">{item.organization}</p>
            <h3>
              {item.href ? (
                <Link href={item.href}>{item.title}</Link>
              ) : (
                item.title
              )}
            </h3>
            <p>{item.description}</p>
            {item.href ? (
              <Link className="text-link" href={item.href}>
                查看项目与验证材料 <span aria-hidden="true">→</span>
              </Link>
            ) : null}
            {item.pending ? (
              <span className="pending-label">部分信息待补充</span>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
