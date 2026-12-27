"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogPost } from "@/types/content";

export function TableOfContents({
  headings,
}: {
  headings: BlogPost["headings"];
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    const compact = window.matchMedia("(max-width: 768px)");
    const syncLayout = () => {
      if (details.current) details.current.open = !compact.matches;
    };
    syncLayout();
    compact.addEventListener("change", syncLayout);
    return () => compact.removeEventListener("change", syncLayout);
  }, []);

  useEffect(() => {
    if (!headings.length || typeof IntersectionObserver !== "function") {
      return;
    }

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    if (!elements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-10% 0px -70% 0px",
        threshold: 0,
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (!headings.length) return null;

  return (
    <nav className="toc" aria-label="文章目录">
      <details ref={details}>
        <summary>
          本页目录 <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <ol>
          {headings.map((heading) => {
            const isActive = heading.id === activeId;
            return (
              <li
                className={heading.level === 3 ? "toc__nested" : ""}
                key={`${heading.id}-${heading.text}`}
              >
                <a
                  href={`#${heading.id}`}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveId(heading.id)}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ol>
      </details>
    </nav>
  );
}
