import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PrintResumeButton } from "@/components/print-resume-button";
import { profile } from "@/data/profile";
import { contactLinks } from "@/data/contact";
import { getFeaturedProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "简历概览",
  description:
    "黄柏霖，预计 2027 年毕业，求职方向为测试开发与产品经理。教育背景、项目贡献与联系方式。",
  pathname: "/resume",
});

export default function ResumePage() {
  return (
    <Container className="page-shell resume-page">
      <header className="resume-header">
        <h1>
          {profile.name} <span>{profile.englishName}</span>
        </h1>
        <p>
          {profile.headline} · {profile.jobSearch}
        </p>
        <div className="resume-contacts">
          {contactLinks
            .filter((contact) => contact.href)
            .map((contact) => (
              <a key={contact.label} href={contact.href ?? undefined}>
                {contact.value}
              </a>
            ))}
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
        {getFeaturedProjects().map((project) => (
          <article key={project.slug} className="resume-project">
            <h3>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
            <p>{project.description}</p>
            <p>
              <strong>个人贡献：</strong>
              {project.responsibilities.slice(0, 2).join("；")}。
            </p>
            {project.github ? (
              <a className="resume-source" href={project.github}>
                {project.github}
              </a>
            ) : null}
          </article>
        ))}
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
