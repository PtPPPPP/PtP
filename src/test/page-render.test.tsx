import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import LabPage from "@/app/lab/page";
import ProjectsPage from "@/app/projects/page";
import ExperiencePage from "@/app/experience/page";
import ResumePage from "@/app/resume/page";
import { SiteNav } from "@/components/site-nav";
import { TableOfContents } from "@/components/table-of-contents";
import { labProjects } from "@/data/lab";
import { projects } from "@/data/projects";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

let desktopMedia: EventTarget;
afterEach(() => vi.unstubAllGlobals());
beforeEach(() => {
  desktopMedia = new EventTarget();
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => desktopMedia),
  );
});

describe("关键页面渲染", () => {
  it("目录在窄屏默认折叠，可手动展开，切换到宽屏后自动展开", () => {
    const compact = Object.assign(new EventTarget(), { matches: true });
    vi.stubGlobal("matchMedia", () => compact);
    render(
      <TableOfContents headings={[{ id: "intro", text: "介绍", level: 2 }]} />,
    );
    const summary = screen.getByText("本页目录");
    const link = screen.getByText("介绍");
    expect(link).not.toBeVisible();
    fireEvent.click(summary);
    expect(link).toBeVisible();
    expect(link).toHaveAttribute("href", "#intro");
    fireEvent.click(summary);
    compact.matches = false;
    compact.dispatchEvent(new Event("change"));
    expect(link).toBeVisible();
  });

  it("移动菜单进入桌面断点后关闭、恢复滚动和可见焦点", () => {
    const { unmount } = render(<SiteNav />);
    document.body.style.overflow = "auto";
    const toggle = screen.getByRole("button", { name: "打开导航菜单" });
    fireEvent.click(toggle);
    expect(document.body.style.overflow).toBe("hidden");
    within(screen.getByTestId("mobile-menu")).getAllByRole("link")[0].focus();
    act(() => {
      const event = new Event("change");
      Object.defineProperty(event, "matches", { value: true });
      desktopMedia.dispatchEvent(event);
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByTestId("mobile-menu")).toHaveAttribute("inert");
    expect(document.body.style.overflow).toBe("auto");
    expect(screen.getByRole("link", { name: "Huang Bolin" })).toHaveFocus();
    fireEvent.click(toggle);
    unmount();
    expect(document.body.style.overflow).toBe("auto");
    document.body.style.overflow = "";
  });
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
    expect(screen.queryByText("测试开发 / 产品经理")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("region", { name: "求职方向" }),
    ).not.toBeInTheDocument();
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
      "SIGNAL-HUNT 线下活动抽奖系统→",
      "OKX 量化研究与回测系统→",
      "Diamond Track Atlas→",
      "SNN 交互式 AI 学习平台→",
    ]);
    const lead = within(featured.getAllByRole("article")[0]);
    const preview = lead.getByRole<HTMLImageElement>("img", {
      name: /公开管理端截图/,
    });
    const source = new URL(preview.src);
    expect(source.searchParams.get("url") ?? source.pathname).toBe(
      "/images/projects/signal-hunt.jpg",
    );
    expect(
      lead.getByRole("link", { name: "查看项目详情" }),
    ).toHaveAttribute("href", "/projects/signal-hunt");
    expect(
      lead.getByRole("link", { name: "看抽奖中断后如何恢复" }),
    ).toHaveAttribute("href", "/blog/signal-hunt-commit-before-animation");
    expect(lead.getByRole("link", { name: "打开展示屏" })).toHaveAttribute(
      "href",
      "https://lottery.berl1n.xyz/display",
    );
    expect(lead.getAllByRole("link")).toHaveLength(4);
    expect(
      featured.getByText(/我负责网页搭建.*导航.*响应式/),
    ).toBeInTheDocument();
    expect(
      featured.getByText(/成绩同步失败.*上次记录.*核验状态/),
    ).toBeInTheDocument();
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
    const spotlight = within(screen.getByRole("region", { name: "近期项目" }));
    expect(
      spotlight.getByRole("heading", { level: 3, name: /zfc-prism/ }),
    ).toBeInTheDocument();
    expect(spotlight.getByText("2026.12")).toBeInTheDocument();
    expect(
      spotlight.getByRole("link", { name: "查看项目详情" }),
    ).toHaveAttribute("href", "/projects/zfc-prism");
    expect(spotlight.getByRole("link", { name: "查看源码" })).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/zfc-prism",
    );
  });

  it("共享导航渲染 Logo、精简后的核心链接与移动端开关", () => {
    render(<SiteNav />);

    const mainNav = within(screen.getByRole("navigation", { name: "主导航" }));
    expect(
      mainNav.getByRole("link", { name: "Huang Bolin" }),
    ).toBeInTheDocument();
    for (const label of ["作品", "实验室", "文章", "关于", "联系我"]) {
      expect(mainNav.getByRole("link", { name: label })).toBeInTheDocument();
    }
    expect(
      mainNav.queryByRole("link", { name: "首页" }),
    ).not.toBeInTheDocument();
    expect(
      mainNav.queryByRole("link", { name: "经历" }),
    ).not.toBeInTheDocument();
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

  it("实验室页列出网页项目并链接到独立站点", () => {
    render(<LabPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "实验室" }),
    ).toBeInTheDocument();
    for (const project of labProjects) {
      expect(
        screen.getByRole("heading", { level: 2, name: project.title }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", {
          name: `打开项目：${project.title}（新标签页）`,
        }),
      ).toHaveAttribute("href", project.href);
    }
    expect(
      screen
        .getAllByRole("link")
        .filter((link) => link.getAttribute("target") === "_blank"),
    ).toHaveLength(labProjects.length * 2);
  });

  it("经历页展示已确认教育信息与四个精选项目时间线", () => {
    render(<ExperiencePage />);
    expect(screen.getByText("预计 2027 年毕业")).toBeInTheDocument();
    expect(screen.getByText("2026.08 – 2026.12")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /查看项目与验证材料/ }),
    ).toHaveLength(4);
    expect(
      screen.getByRole("link", { name: "OKX 量化研究与回测系统" }),
    ).toHaveAttribute("href", "/projects/okx");
    expect(screen.queryByText(/时间待补充/)).not.toBeInTheDocument();
    expect(screen.queryByText("实习与其他实践经历")).not.toBeInTheDocument();
    expect(
      screen
        .getAllByRole("link", { name: /查看项目与验证材料/ })
        .map((link) => link.getAttribute("href")),
    ).toEqual([
      "/projects/snn-community-website",
      "/projects/signal-hunt",
      "/projects/okx",
      "/projects/stdm",
    ]);
  });

  it("简历页展示完整个人贡献（含测试开发与工作边界）及技术栈", () => {
    render(<ResumePage />);
    expect(screen.getByText("2027 届 · 全职求职")).toBeInTheDocument();
    expect(
      screen.getByText(/负责自动化测试、类型与静态检查/),
    ).toBeInTheDocument();
    expect(screen.getByText(/个人贡献范围为网页搭建/)).toBeInTheDocument();
    expect(screen.getAllByText(/技术栈：/).length).toBeGreaterThanOrEqual(4);
    expect(
      screen
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "SNN 交互式 AI 学习平台",
      "SIGNAL-HUNT",
      "OKX 量化研究与回测系统",
      "Diamond Track Atlas",
    ]);
  });
});
