import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { getProjectBySlug, projects } from "@/data/projects";
import { isInternalHref } from "@/lib/link";
import { getProjectStatusLabel } from "@/lib/project-status";
import { isPendingValue } from "@/lib/pending";
import { absoluteUrl } from "@/lib/site";
import { createPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    ...createPageMetadata({
      title: project.title,
      description: project.description,
      pathname: `/projects/${project.slug}`,
      type: "article",
    }),
    title: project.title,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];
  if (!project) notFound();

  const previousProject = projects[projectIndex - 1];
  const nextProject = projects[projectIndex + 1];

  const publicTechnologies = project.technologies.filter(
    (technology) => !isPendingValue(technology),
  );

  const evidenceImages =
    project.evidenceReady && project.gallery?.length ? project.gallery : [];
  const evidenceLinks = project.evidenceLinks ?? [];
  const evidenceOffset = evidenceImages.length || evidenceLinks.length ? 1 : 0;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: absoluteUrl(`/projects/${project.slug}`),
    author: {
      "@type": "Person",
      name: "黄柏霖",
    },
    keywords: project.tags.join(", "),
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <Container className="case-study">
        <BackLink href="/projects" label="返回作品索引" />
        <header className="case-study__header">
          <div className="case-study__meta">
            <span>{project.category}</span>
            <span className="status-badge">
              {getProjectStatusLabel(project.status)}
            </span>
            {isPendingValue(project.year) ? null : <span>{project.year}</span>}
          </div>
          <h1>{project.title}</h1>
          <p>{project.subtitle}</p>
          {project.github || project.demo || project.admin ? (
            <div className="case-study__links">
              {project.github ? (
                <Button href={project.github} external variant="secondary">
                  查看源码 <span aria-hidden="true">↗</span>
                </Button>
              ) : null}
              {project.admin ? (
                <Button href={project.admin} external variant="secondary">
                  管理后台 <span aria-hidden="true">↗</span>
                </Button>
              ) : null}
              {project.demo ? (
                <Button
                  href={project.demo}
                  external={!isInternalHref(project.demo)}
                  variant="primary"
                >
                  在线演示{" "}
                  <span aria-hidden="true">
                    {isInternalHref(project.demo) ? "→" : "↗"}
                  </span>
                </Button>
              ) : null}
            </div>
          ) : null}
          <p className="case-study__technologies">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </p>
          {publicTechnologies.length ? (
            <p className="case-study__technologies">
              {publicTechnologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </p>
          ) : null}
        </header>

        <div className="case-study__body">
          <article className="case-study__content">
            <CaseSection number={1} title="项目概览">
              <p>{project.background}</p>
            </CaseSection>
            <CaseSection number={2} title="我的工作">
              <ul>
                {project.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>
            {evidenceOffset ? (
              <CaseSection number={3} title="演示与验证材料">
                {evidenceLinks.length ? (
                  <div className="evidence-links">
                    {evidenceLinks.map((evidence) => (
                      <div key={evidence.href}>
                        <h3>
                          <a
                            className="text-link"
                            href={evidence.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {evidence.title} <span aria-hidden="true">↗</span>
                          </a>
                        </h3>
                        <p>{evidence.description}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
                {evidenceImages.length ? (
                  <div className="case-gallery">
                    {evidenceImages.map((image, index) => (
                      <figure key={image}>
                        <Image
                          src={image}
                          alt={
                            project.galleryCaptions?.[index] ??
                            `${project.title} 项目截图 ${index + 1}`
                          }
                          width={1440}
                          height={900}
                          sizes="(max-width: 768px) calc(100vw - 2rem), 680px"
                        />
                        <figcaption>
                          {project.galleryCaptions?.[index] ??
                            `项目截图 ${index + 1}`}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : null}
              </CaseSection>
            ) : null}
            <CaseSection number={3 + evidenceOffset} title="要解决的问题">
              <p>{project.problem}</p>
            </CaseSection>
            <CaseSection number={4 + evidenceOffset} title="方案与实现思路">
              <div className="challenge-list">
                {project.challenges.map((challenge) => (
                  <div key={challenge.problem}>
                    <p>
                      <strong>问题</strong>
                      {challenge.problem}
                    </p>
                    <p>
                      <strong>处理</strong>
                      {challenge.solution}
                    </p>
                  </div>
                ))}
              </div>
            </CaseSection>
            <CaseSection number={5 + evidenceOffset} title="核心功能">
              <ul className="feature-list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </CaseSection>
            <CaseSection number={6 + evidenceOffset} title="系统架构与流程">
              <ol className="architecture-list">
                {project.architecture.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </CaseSection>
            <CaseSection number={7 + evidenceOffset} title="项目亮点">
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>
            <CaseSection number={8 + evidenceOffset} title="当前限制">
              <ul>
                {project.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>
            <CaseSection number={9 + evidenceOffset} title="后续计划">
              <ul>
                {project.nextSteps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>
          </article>
        </div>
        <nav className="article-pagination" aria-label="上一个与下一个项目">
          <div>
            <span>上一个项目</span>
            {previousProject ? (
              <Link href={`/projects/${previousProject.slug}`}>
                {previousProject.title}
              </Link>
            ) : (
              <p>已经是第一个项目</p>
            )}
          </div>
          <div>
            <span>下一个项目</span>
            {nextProject ? (
              <Link href={`/projects/${nextProject.slug}`}>
                {nextProject.title}
              </Link>
            ) : (
              <p>已经是最后一个项目</p>
            )}
          </div>
        </nav>
      </Container>
    </>
  );
}

function CaseSection({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="case-section">
      <div className="case-section__title">
        <span aria-hidden="true">{String(number).padStart(2, "0")}</span>
        <h2>{title}</h2>
      </div>
      <div className="case-section__content">{children}</div>
    </section>
  );
}
