import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PrintResumeButton } from "@/components/print-resume-button";
import { profile } from "@/data/profile";
import { contactLinks } from "@/data/contact";
import { getFeaturedProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { isPendingValue } from "@/lib/pending";
import { getProjectStatusLabel } from "@/lib/project-status";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "简历概览",
  description:
    "黄柏霖，预计 2027 年毕业。教育背景、项目贡献、技能与联系方式。",
  pathname: "/resume",
});

export default function ResumePage() {
  const resumeSubtitle = [profile.headline, profile.jobSearch]
    .filter(Boolean)
    .join(" · ");

  return (
    <Container className="page-shell resume-page">
      <header className="resume-header">
        <h1>
          {profile.name} <span>{profile.englishName}</span>
        </h1>
        {resumeSubtitle ? <p>{resumeSubtitle}</p> : null}
        <div className="resume-contacts">
          {contactLinks
            .filter((contact) => contact.href)
            .map((contact) => {
              const isExternal = contact.href?.startsWith("http");
              return (
                <a
                  key={contact.label}
                  href={contact.href ?? undefined}
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {contact.value}
                </a>
              );
            })}
        </div>
        <PrintResumeButton />
      </header>
      <section className="resume-section">
        <h2>教育背景</h2>
        <p>
          {profile.role} · {profile.graduation}
        </p>
      </section>
      <section className="resume-section">
        <h2>项目实践</h2>
        {getFeaturedProjects().map((project) => {
          const publicTechnologies = project.technologies.filter(
            (tech) => !isPendingValue(tech),
          );
          return (
            <article key={project.slug} className="resume-project">
              <div className="resume-project__header">
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <span className="resume-project__meta">
                  {[
                    project.category,
                    getProjectStatusLabel(project.status),
                    !isPendingValue(project.year) ? project.year : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </div>
              <p>{project.description}</p>
              {publicTechnologies.length ? (
                <p>
                  <strong>技术栈：</strong>
                  {publicTechnologies.join(" / ")}
                </p>
              ) : null}
              <p>
                <strong>个人贡献：</strong>
                {project.responsibilities.join("；")}。
              </p>
              <div className="resume-project__links">
                {project.github ? (
                  <a
                    className="resume-source"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    源码：{project.github}
                  </a>
                ) : null}
                {project.demo ? (
                  <a
                    className="resume-source"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    演示：{project.demo}
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </section>
      <section className="resume-section">
        <h2>技能与实践方向</h2>
        {skillGroups.map((group) => (
          <p key={group.category}>
            <strong>{group.category}：</strong>
            {group.skills.join(" · ")}
          </p>
        ))}
      </section>
    </Container>
  );
}
