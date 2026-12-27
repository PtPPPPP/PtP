import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/project-card";
import { projects, toProjectListItem } from "@/data/projects";

function projectBySlug(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`测试项目不存在：${slug}`);
  return toProjectListItem(project);
}

describe("项目体验链接", () => {
  it("云寻从作品列表进入站内演示", () => {
    render(<ProjectCard project={projectBySlug("yunxun")} />);
    const demo = screen.getByRole("link", { name: /在线体验/ });
    expect(demo).toHaveAttribute("href", "/demo/yunxun");
    expect(demo).not.toHaveAttribute("target");
  });

  it("站内独立子站 Demo 在当前标签页使用原生路径打开", () => {
    render(<ProjectCard project={projectBySlug("finding-job")} />);

    const demoLink = screen.getByRole("link", { name: /在线体验/ });
    expect(demoLink).toHaveAttribute("href", "/finding-jobs/");
    expect(demoLink).not.toHaveAttribute("target");
  });

  it("外部 Demo 在新标签页安全打开", () => {
    render(<ProjectCard project={projectBySlug("signal-hunt")} />);

    const demoLink = screen.getByRole("link", { name: /在线体验/ });
    expect(demoLink).toHaveAttribute("target", "_blank");
    expect(demoLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("没有在线 Demo 的 OKX 仍提供直接源码入口", () => {
    render(<ProjectCard project={projectBySlug("okx")} />);
    expect(
      screen.getByRole("link", { name: /OKX 量化研究与回测系统/ }),
    ).toHaveAttribute("href", "/projects/okx");
    expect(
      screen.queryByRole("link", { name: /在线体验/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /查看源码/ })).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/OKX",
    );
    expect(screen.getByRole("link", { name: /查看源码/ })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
  });
});
