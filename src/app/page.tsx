import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { Container } from "@/components/container";
import { HomeIntro } from "@/components/home-intro";
import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/data/profile";
import {
  getFeaturedProjects,
  projects,
  toProjectListItem,
} from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  description: profile.introduction,
  pathname: "/",
});

export default function HomePage() {
  const featuredProjects = getFeaturedProjects().map(toProjectListItem);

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
        </div>
        <div className="home-work__content">
          <ProjectGrid projects={featuredProjects} variant="featured" />
          <div className="section-action">
            <Link className="text-link" href="/projects">
              查看全部 {projects.length} 个项目{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <div className="home-support">
        <section className="home-direction" aria-labelledby="direction-heading">
          <h2 id="direction-heading">学习与方向</h2>
          <div className="home-section__content">
            <p>{profile.goal}</p>
            <div className="section-action">
              <Link className="text-link" href="/about">
                关于我 <span aria-hidden="true">→</span>
              </Link>
              <Link className="text-link" href="/experience">
                学习与经历 <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <section className="home-contact" aria-labelledby="contact-heading">
        <SectionHeading
          id="contact-heading"

          title="联系我"
        />
        <ContactLinks />
      </section>
    </Container>
  );
}
