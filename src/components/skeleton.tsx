import { Container } from "@/components/container";

function SkeletonBlock({ className = "" }: { className?: string }) {
  return (
    <span
      className={`skeleton-block skeleton-shimmer ${className}`.trim()}
      aria-hidden="true"
    />
  );
}

export function HomeSkeleton() {
  return (
    <Container
      className="page-shell home-page"
      role="status"
      aria-busy="true"
      aria-label="正在加载内容"
    >
      <div className="home-intro">
        <div className="home-intro__summary">
          <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-28" />
          <div className="home-intro__identity">
            <SkeletonBlock className="skeleton-title skeleton-title--hero skeleton-w-40" />
            <SkeletonBlock className="skeleton-line skeleton-line--lg skeleton-w-32" />
          </div>
          <SkeletonBlock className="skeleton-line skeleton-w-64" />
          <div className="section-action">
            <SkeletonBlock className="skeleton-pill skeleton-w-36" />
            <SkeletonBlock className="skeleton-line skeleton-w-20" />
            <SkeletonBlock className="skeleton-line skeleton-w-20" />
          </div>
        </div>
        <div className="skeleton-wave" aria-hidden="true">
          <SkeletonBlock className="skeleton-fill" />
        </div>
      </div>

      <section className="home-work" aria-hidden="true">
        <div className="home-work__heading">
          <SkeletonBlock className="skeleton-title skeleton-w-28" />
          <SkeletonBlock className="skeleton-line skeleton-w-32" />
        </div>
        <div className="project-grid">
          <div className="project-card project-card--lead skeleton-surface">
            <div className="skeleton-stack">
              <SkeletonBlock className="skeleton-title skeleton-w-56" />
              <SkeletonBlock className="skeleton-line skeleton-w-full" />
              <SkeletonBlock className="skeleton-line skeleton-w-80" />
              <div className="skeleton-row">
                <SkeletonBlock className="skeleton-line skeleton-w-36" />
                <SkeletonBlock className="skeleton-line skeleton-w-24" />
              </div>
            </div>
            <div className="media-frame project-card__preview skeleton-preview">
              <SkeletonBlock className="skeleton-fill" />
            </div>
          </div>
          {[0, 1, 2].map((item) => (
            <div className="project-card project-card--featured" key={item}>
              <div className="project-card__body">
                <div className="skeleton-stack skeleton-stack--sm">
                  <SkeletonBlock className="skeleton-title skeleton-title--sm skeleton-w-48" />
                  <SkeletonBlock className="skeleton-line skeleton-w-80" />
                </div>
                <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-28" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}

export function ProjectListSkeleton() {
  return (
    <Container
      className="page-shell"
      role="status"
      aria-busy="true"
      aria-label="正在加载内容"
    >
      <div className="page-intro" aria-hidden="true">
        <div className="page-intro__title skeleton-stack skeleton-stack--xs">
          <SkeletonBlock className="skeleton-title skeleton-title--page skeleton-w-32" />
          <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-20" />
        </div>
        <div className="page-intro__summary">
          <SkeletonBlock className="skeleton-line skeleton-w-72" />
        </div>
      </div>
      <div className="filter-panel" aria-hidden="true">
        <SkeletonBlock className="skeleton-input" />
        <div className="category-filter">
          {[0, 1, 2, 3].map((item) => (
            <SkeletonBlock
              className="skeleton-pill skeleton-pill--sm"
              key={item}
            />
          ))}
        </div>
        <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-24" />
      </div>
      <div className="project-grid" aria-hidden="true">
        {[0, 1, 2, 3].map((item) => (
          <div className="project-card project-card--full" key={item}>
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-6" />
            <div className="project-card__body">
              <div className="skeleton-stack skeleton-stack--sm">
                <SkeletonBlock className="skeleton-title skeleton-title--sm skeleton-w-48" />
                <SkeletonBlock className="skeleton-line skeleton-w-full" />
                <SkeletonBlock className="skeleton-line skeleton-w-64" />
              </div>
              <div className="project-card__meta skeleton-stack skeleton-stack--xs">
                <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-24" />
                <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <Container
      className="case-study"
      role="status"
      aria-busy="true"
      aria-label="正在加载内容"
    >
      <div aria-hidden="true">
        <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-28 skeleton-mb-7" />
        <div className="case-study__header skeleton-stack">
          <div className="skeleton-row">
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-24" />
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-16" />
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-20" />
          </div>
          <SkeletonBlock className="skeleton-title skeleton-title--page skeleton-w-64" />
          <SkeletonBlock className="skeleton-line skeleton-w-72" />
          <div className="skeleton-row">
            <SkeletonBlock className="skeleton-pill skeleton-w-28" />
            <SkeletonBlock className="skeleton-pill skeleton-w-28" />
          </div>
        </div>
        <div className="case-study__body">
          <div className="case-section">
            <div className="skeleton-stack skeleton-stack--xs">
              <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-8" />
              <SkeletonBlock className="skeleton-line skeleton-w-24" />
            </div>
            <div className="skeleton-stack skeleton-stack--sm">
              <SkeletonBlock className="skeleton-line skeleton-w-full" />
              <SkeletonBlock className="skeleton-line skeleton-w-full" />
              <SkeletonBlock className="skeleton-line skeleton-w-72" />
            </div>
          </div>
          <div className="case-section">
            <div className="skeleton-stack skeleton-stack--xs">
              <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-8" />
              <SkeletonBlock className="skeleton-line skeleton-w-28" />
            </div>
            <div className="skeleton-stack">
              <SkeletonBlock className="skeleton-line skeleton-w-64" />
              <div className="media-frame skeleton-media-16-10">
                <SkeletonBlock className="skeleton-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export function BlogListSkeleton() {
  return (
    <Container
      className="page-shell"
      role="status"
      aria-busy="true"
      aria-label="正在加载内容"
    >
      <div className="page-intro" aria-hidden="true">
        <div className="page-intro__title skeleton-stack skeleton-stack--xs">
          <SkeletonBlock className="skeleton-title skeleton-title--page skeleton-w-24" />
          <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-16" />
        </div>
        <div className="page-intro__summary">
          <SkeletonBlock className="skeleton-line skeleton-w-64" />
        </div>
      </div>
      <div className="filter-panel" aria-hidden="true">
        <SkeletonBlock className="skeleton-input" />
        <div className="category-filter">
          {[0, 1, 2].map((item) => (
            <SkeletonBlock
              className="skeleton-pill skeleton-pill--sm"
              key={item}
            />
          ))}
        </div>
        <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-24" />
      </div>
      <div className="blog-list" aria-hidden="true">
        {[0, 1, 2, 3].map((item) => (
          <div className="blog-card" key={item}>
            <div className="blog-card__meta skeleton-stack skeleton-stack--xs">
              <SkeletonBlock className="skeleton-line skeleton-w-24" />
              <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-28" />
            </div>
            <div className="blog-card__main skeleton-stack skeleton-stack--sm">
              <SkeletonBlock className="skeleton-title skeleton-title--sm skeleton-w-64" />
              <SkeletonBlock className="skeleton-line skeleton-w-full" />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

export function BlogDetailSkeleton() {
  return (
    <Container
      className="article-shell"
      role="status"
      aria-busy="true"
      aria-label="正在加载内容"
    >
      <div aria-hidden="true">
        <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-28 skeleton-mb-7" />
        <div className="article-header skeleton-stack">
          <div className="skeleton-row">
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-20" />
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-24" />
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-16" />
          </div>
          <SkeletonBlock className="skeleton-title skeleton-title--page skeleton-w-72" />
          <SkeletonBlock className="skeleton-line skeleton-w-full" />
        </div>
        <div className="article-layout">
          <div className="prose skeleton-stack">
            <SkeletonBlock className="skeleton-line skeleton-w-full" />
            <SkeletonBlock className="skeleton-line skeleton-w-full" />
            <SkeletonBlock className="skeleton-line skeleton-w-80" />
            <SkeletonBlock className="skeleton-title skeleton-title--sm skeleton-w-40 skeleton-mt-4" />
            <SkeletonBlock className="skeleton-line skeleton-w-full" />
            <SkeletonBlock className="skeleton-line skeleton-w-full" />
            <SkeletonBlock className="skeleton-line skeleton-w-64" />
          </div>
          <aside className="toc skeleton-stack skeleton-stack--sm">
            <SkeletonBlock className="skeleton-line skeleton-w-20" />
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-full" />
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-80" />
            <SkeletonBlock className="skeleton-line skeleton-line--xs skeleton-w-64" />
          </aside>
        </div>
      </div>
    </Container>
  );
}
