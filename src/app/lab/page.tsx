import type { Metadata } from "next";
import { Container } from "@/components/container";
import { LabCard } from "@/components/lab-card";
import { PageIntro } from "@/components/page-intro";
import { labProjects } from "@/data/lab";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "实验室",
  description:
    "黄柏霖的网页实验室：田径与 F1 人格测试、钻石联赛数据图鉴与自托管旅行规划等独立项目。",
  pathname: "/lab",
});

export default function LabPage() {
  return (
    <Container className="page-shell">
      <PageIntro
        title="实验室"
        englishTitle="Lab"
        description="主业之外制作或自托管部署的一些独立网页项目：涵盖田径与 F1 数据交互、旅行协作工具等。每个项目都部署在独立站点，点击后在新标签页打开。"
      />
      <section className="lab-index" aria-label="网页项目">
        {labProjects.map((project, index) => (
          <LabCard key={project.slug} project={project} index={index + 1} />
        ))}
      </section>
    </Container>
  );
}
