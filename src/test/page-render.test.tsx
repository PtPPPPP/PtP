import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import ProjectsPage from "@/app/projects/page";
import ExperiencePage from "@/app/experience/page";
import { SiteNav } from "@/components/site-nav";
import { projects } from "@/data/projects";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("关键页面渲染", () => {
  it("首页显示身份、精选项目和可到达的作品入口", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "黄柏霖" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "查看我的作品" })).toHaveAttribute(
      "href",
      "#selected-work",
    );
    expect(screen.getByRole("region", { name: "精选项目" })).toHaveAttribute(
      "id",
      "selected-work",
    );
    expect(
      screen.getByText("北京信息科技大学自动化专业学生"),
    ).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "联系我" })).toBeInTheDocument();
    expect(screen.getByText("测试开发 / 产品经理")).toBeInTheDocument();
    expect(screen.getByText("2027 届 · 全职求职")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "简历概览" })).toHaveAttribute(
      "href",
      "/resume",
    );
    const featured = within(screen.getByRole("region", { name: "精选项目" }));
    expect(
      featured
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "SNN AI 工作台与交互实验室→",
      "SIGNAL-HUNT→",
      "OKX 量化研究与回测系统→",
      "Diamond Track Atlas→",
    ]);
    expect(
      screen.queryByRole("region", { name: "最近记录" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /全部记录/ }),
    ).not.toBeInTheDocument();
    for (const slug of [
      "snn-community-website",
      "signal-hunt",
      "okx",
      "stdm",
    ]) {
      expect(
        featured
          .getAllByRole("link")
          .some((link) => link.getAttribute("href") === `/projects/${slug}`),
      ).toBe(true);
    }
  });

  it("共享导航渲染 Logo、链接与移动端开关", () => {
    render(<SiteNav />);

    expect(
      screen.getByRole("link", { name: "Huang Bolin" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "联系我" }).length,
    ).toBeGreaterThanOrEqual(1);
    const menuButton = screen.getByRole("button", { name: "打开导航菜单" });
    const mobileMenu = screen.getByTestId("mobile-menu");

    expect(menuButton).toHaveAttribute("aria-controls", "mobile-navigation");
    expect(mobileMenu).toHaveAttribute("inert");

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(mobileMenu).not.toHaveAttribute("inert");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(mobileMenu).toHaveAttribute("inert");
    expect(menuButton).toHaveFocus();
  });

  it("项目列表渲染全部项目", () => {
    render(<ProjectsPage />);

    for (const project of projects) {
      expect(
        screen.getByRole("heading", { name: project.title }),
      ).toBeInTheDocument();
    }
  });

  it("经历页展示已确认教育信息与四个精选项目，不公开未知项目日期", () => {
    render(<ExperiencePage />);
    expect(screen.getByText("预计 2027 年毕业")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /查看项目与验证材料/ }),
    ).toHaveLength(4);
    expect(
      screen.getByRole("link", { name: "OKX 量化研究与回测系统" }),
    ).toHaveAttribute("href", "/projects/okx");
    expect(screen.queryByText(/时间待补充/)).not.toBeInTheDocument();
    expect(screen.queryByText("实习与其他实践经历")).not.toBeInTheDocument();
  });
});
