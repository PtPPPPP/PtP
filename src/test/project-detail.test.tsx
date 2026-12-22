import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ProjectDetailPage from "@/app/projects/[slug]/page";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

describe("求职项目详情", () => {
  it("Focussend 提供源码和本地验证材料，标明替换与发送边界", async () => {
    render(
      await ProjectDetailPage({
        params: Promise.resolve({ slug: "focussend-assistant" }),
      }),
    );
    expect(screen.getByRole("link", { name: /查看源码/ })).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/focussend-assistant",
    );
    expect(
      screen.getByRole("link", { name: /多编辑器放置测试/ }),
    ).toHaveAttribute(
      "href",
      expect.stringMatching(/focussendInteractiveWorkflow\.test\.ts$/),
    );
    expect(
      screen.queryByRole("link", { name: /在线演示/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/替换目标文字区的全部内容/)).toBeInTheDocument();
    expect(screen.getByText(/不会自动保存草稿或发送邮件/)).toBeInTheDocument();
  });

  it("云寻详情链接到番茄地演示，并说明数据边界", async () => {
    render(
      await ProjectDetailPage({ params: Promise.resolve({ slug: "yunxun" }) }),
    );
    expect(screen.getByRole("link", { name: /在线演示/ })).toHaveAttribute(
      "href",
      "/demo/yunxun",
    );
    expect(screen.getByText(/刷新后恢复初始数据/)).toBeInTheDocument();
  });

  it("贡献和验证材料先于技术细节，并保留模拟盘边界", async () => {
    render(
      await ProjectDetailPage({ params: Promise.resolve({ slug: "okx" }) }),
    );
    expect(
      screen
        .getAllByRole("heading", { level: 2 })
        .slice(0, 3)
        .map((item) => item.textContent),
    ).toEqual(["项目概览", "我的工作", "演示与验证材料"]);
    expect(screen.getByText(/独立负责项目整体设计/)).toBeInTheDocument();
    const review = screen.getByRole("link", {
      name: "模拟盘订单超时后，如何避免重复提交",
    });
    expect(review).toHaveAttribute("href", "/blog/okx-unknown-order-freeze");
    expect(review).not.toHaveAttribute("target");
    expect(
      screen.getByRole("link", { name: /模拟盘对账与恢复/ }),
    ).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/OKX/blob/main/docs/reconciliation.md",
    );
    expect(
      screen.getByRole("link", { name: /订单状态机与幂等/ }),
    ).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/OKX/blob/main/docs/order-state-machine.md",
    );
    expect(
      screen.getByText(/默认关闭的实盘执行模块.*不提供交易入口/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /因子研究与时序测试/ }),
    ).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/OKX/blob/main/tests/test_mine_spot_factors.py",
    );
    expect(screen.queryByText(/个人工作边界待补充/)).not.toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "上一个与下一个项目" }),
    ).toBeInTheDocument();
  });

  it("Finding Jobs 展示可查的产品选择与投递边界，省略空章节和维护提示", async () => {
    render(
      await ProjectDetailPage({
        params: Promise.resolve({ slug: "finding-job" }),
      }),
    );
    expect(
      screen.getByRole("link", { name: /查看选岗流程与信息核验的设计取舍/ }),
    ).toHaveAttribute("href", expect.stringMatching(/\/docs\/case-study\.md$/));
    expect(
      screen.getByText(/具体职位、地点和招聘批次以公司官方页面为准/),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "后续计划" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/尚未提供|待补充|npm run build/),
    ).not.toBeInTheDocument();
  });

  it("SNN 从学习中心进入，明确网页贡献并展示课程和实验截图", async () => {
    render(
      await ProjectDetailPage({
        params: Promise.resolve({ slug: "snn-community-website" }),
      }),
    );
    expect(screen.getByRole("link", { name: /在线演示/ })).toHaveAttribute(
      "href",
      "https://snnai.cn/learn",
    );
    expect(screen.getByText(/个人贡献范围为网页搭建/)).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /神经网络笔记第一课/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /火箭回收挑战/ }),
    ).toBeInTheDocument();
  });

  it("zfc-prism 展示时间线、源码入口与路线图/符号表验证材料", async () => {
    render(
      await ProjectDetailPage({
        params: Promise.resolve({ slug: "zfc-prism" }),
      }),
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "zfc-prism" }),
    ).toBeInTheDocument();
    expect(screen.getByText("2026.12")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /查看源码/ })).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/zfc-prism",
    );
    expect(
      screen.getByRole("link", { name: /开发路线图与三层验证闭环/ }),
    ).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/zfc-prism/blob/main/docs/ROADMAP.md",
    );
    expect(
      screen.getByRole("link", { name: /Z fc C 1.81 符号与地址表/ }),
    ).toHaveAttribute(
      "href",
      "https://github.com/PtPPPPP/zfc-prism/blob/main/docs/ZFC-C181-ADDRESS-MAP.md",
    );
  });
});
