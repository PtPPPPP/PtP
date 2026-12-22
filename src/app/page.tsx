import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { Container } from "@/components/container";
import { HomeIntro } from "@/components/home-intro";
import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/data/profile";
import {
  getHomeFeaturedProjects,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { getProjectStatusLabel } from "@/lib/project-status";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  description: profile.introduction,
  pathname: "/",
});

export default function HomePage() {
  const featuredProjects = getHomeFeaturedProjects();
  const spotlightProject = getProjectBySlug("zfc-prism");

  return (
    <Container className="page-shell home-page">
      <HomeIntro />
      <section
        id="selected-work"
        className="home-work"
        aria-labelledby="work-heading"
      >
        <div className="home-work__heading">
          <SectionHeading id="work-heading" title="精选项目" />
          <Link className="text-link" href="/projects">
            查看全部 {projects.length} 个项目{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ProjectGrid projects={featuredProjects} variant="featured" />
      </section>
      {spotlightProject ? (
        <div className="home-support">
          <section
            className="home-direction home-spotlight"
            aria-labelledby="spotlight-heading"
          >
            <h2 id="spotlight-heading">近期项目</h2>
            <div className="home-section__content">
              <div className="home-spotlight__header">
                <h3>
                  <Link href={`/projects/${spotlightProject.slug}`}>
                    {spotlightProject.title}
                    <span className="project-card__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </h3>
                <p className="home-spotlight__meta">
                  <span>{spotlightProject.category}</span>
                  <span>{getProjectStatusLabel(spotlightProject.status)}</span>
                  <span>{spotlightProject.year}</span>
                </p>
              </div>
              <p className="home-spotlight__summary">
                {spotlightProject.description}
              </p>
              <div className="project-card__stack">
                {spotlightProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="section-action">
                <Link
                  className="text-link"
                  href={`/projects/${spotlightProject.slug}`}
                >
                  查看项目详情 <span aria-hidden="true">→</span>
                </Link>
                {spotlightProject.github ? (
                  <a
                    className="text-link"
                    href={spotlightProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    查看源码 <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        </div>
      ) : null}
      <section className="home-contact" aria-labelledby="contact-heading">
        <SectionHeading id="contact-heading" title="联系我" />
        <ContactLinks />
      </section>
    </Container>
  );
}
