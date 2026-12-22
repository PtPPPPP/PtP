"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogPost } from "@/types/content";

export function TableOfContents({
  headings,
}: {
  headings: BlogPost["headings"];
}) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const compact = window.matchMedia("(max-width: 768px)");
    const syncLayout = () => {
      if (details.current) details.current.open = !compact.matches;
    };
    syncLayout();
    compact.addEventListener("change", syncLayout);
    return () => compact.removeEventListener("change", syncLayout);
  }, []);

  if (!headings.length) return null;

  return (
    <nav className="toc" aria-label="文章目录">
      <details ref={details}>
        <summary>
          本页目录 <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <ol>
          {headings.map((heading) => (
            <li
              className={heading.level === 3 ? "toc__nested" : ""}
              key={`${heading.id}-${heading.text}`}
            >
              <a href={`#${heading.id}`}>{heading.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
