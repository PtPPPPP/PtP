import type { Metadata } from "next";
import { Container } from "@/components/container";
import { LabCard } from "@/components/lab-card";
import { PageIntro } from "@/components/page-intro";
import { labProjects } from "@/data/lab";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "实验室",
  description:
    "黄柏霖的网页实验室：田径与 F1 人格测试、钻石联赛数据图鉴等独立小项目。",
  pathname: "/lab",
});

export default function LabPage() {
  return (
    <Container className="page-shell">
      <PageIntro
        title="实验室"
        englishTitle="Lab"
        description="主业之外做的一些小网页：把田径和 F1 的数据、性格与故事，变成可以点开玩的东西。每个项目都部署在独立站点，点击后在新标签页打开。"
      />
      <section className="lab-index" aria-label="网页项目">
        {labProjects.map((project, index) => (
          <LabCard key={project.slug} project={project} index={index + 1} />
        ))}
      </section>
    </Container>
  );
}
