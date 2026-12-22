import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectFilter } from "@/components/project-filter";
import { projects, toProjectListItem } from "@/data/projects";

const projectItems = projects.map(toProjectListItem);

describe("项目筛选", () => {
  it("可以按关键词筛选项目", () => {
    render(<ProjectFilter projects={projectItems} />);

    fireEvent.change(screen.getByLabelText("搜索项目"), {
      target: { value: "FastAPI" },
    });

    expect(
      screen.getByRole("heading", { name: "Embodied Training Platform" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "SIGNAL-HUNT" }),
    ).not.toBeInTheDocument();
    expect(new URLSearchParams(window.location.search).get("q")).toBe(
      "FastAPI",
    );
  });

  it("可以按分类筛选项目", () => {
    render(<ProjectFilter projects={projectItems} />);

    fireEvent.click(screen.getByRole("button", { name: "AIoT 与自动化" }));

    expect(
      screen.getByRole("heading", {
        name: "AIoT 智慧温室种植系统原型",
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Finding Jobs" }),
    ).not.toBeInTheDocument();
    expect(new URLSearchParams(window.location.search).get("category")).toBe(
      "AIoT 与自动化",
    );
  });

  it("从 URL 恢复筛选状态", () => {
    window.history.replaceState(
      null,
      "",
      "/projects?q=FastAPI&category=具身智能与机器人",
    );

    render(<ProjectFilter projects={projectItems} />);

    expect(screen.getByLabelText("搜索项目")).toHaveValue("FastAPI");
    expect(
      screen.getByRole("button", { name: "具身智能与机器人" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { name: "Embodied Training Platform" }),
    ).toBeInTheDocument();
  });

  it("不渲染没有任何项目的空分类按钮", () => {
    render(<ProjectFilter projects={projectItems} />);

    expect(
      screen.queryByRole("button", { name: "交互与视觉设计" }),
    ).not.toBeInTheDocument();
  });
});
