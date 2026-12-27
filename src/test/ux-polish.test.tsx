import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlogCard } from "@/components/blog-card";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { projects, toProjectListItem } from "@/data/projects";
import { isAbnormalProjectStatus } from "@/lib/project-status";

function projectBySlug(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`测试项目不存在：${slug}`);
  return toProjectListItem(project);
}

describe("界面细节与状态语义", () => {
  it("仅异常或待完善状态返回 warning 语义", () => {
    expect(isAbnormalProjectStatus("pending-details")).toBe(true);
    expect(isAbnormalProjectStatus("archived")).toBe(true);
    expect(isAbnormalProjectStatus("mvp")).toBe(false);
    expect(isAbnormalProjectStatus("completed")).toBe(false);
    expect(isAbnormalProjectStatus("in-progress")).toBe(false);
  });

  it("异常项目状态与示例文章显示醒目标签，常规项目状态保持普通文字", () => {
    const pending = render(
      <ProjectCard project={projectBySlug("embodied-training-platform")} />,
    );
    expect(pending.getByText("资料整理中")).toHaveClass("status-badge--warning");
    pending.unmount();

    const normal = render(<ProjectCard project={projectBySlug("signal-hunt")} />);
    expect(normal.getByText("MVP")).not.toHaveClass("status-badge--warning");
    normal.unmount();

    const sampleBlog = render(
      <BlogCard
        post={{
          slug: "sample",
          title: "示例标题",
          description: "示例摘要",
          date: "2026-07-01",
          tags: ["测试"],
          category: "记录",
          sample: true,
          readingTime: "2 分钟",
        }}
      />,
    );
    expect(sampleBlog.getByText("示例文章")).toHaveClass(
      "status-badge--warning",
    );
  });

  it("筛选支持一键清空搜索和空结果重置筛选", () => {
    const items = projects.map(toProjectListItem);
    render(<ProjectFilter projects={items} />);

    const search = screen.getByRole("searchbox", { name: "搜索项目" });
    fireEvent.change(search, { target: { value: "根本不存在的词xyz" } });
    expect(screen.getByText("没有匹配的项目")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "清空搜索" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "重置筛选" }));
    expect(search).toHaveValue("");
    expect(
      screen.getByRole("heading", { name: "SIGNAL-HUNT" }),
    ).toBeInTheDocument();
  });
});
