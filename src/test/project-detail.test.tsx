import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ProjectDetailPage from "@/app/projects/[slug]/page";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

describe("求职项目详情", () => {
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
    expect(screen.getByText(/不支持实盘交易/)).toBeInTheDocument();
    expect(screen.queryByText(/个人工作边界待补充/)).not.toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "上一个与下一个项目" }),
    ).toBeInTheDocument();
  });

  it("Finding Job 展示可查的产品选择与投递边界，省略空章节和维护提示", async () => {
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

  it("SNN 直接进入 AI 页面，明确网页贡献和截图实际状态", async () => {
    render(
      await ProjectDetailPage({
        params: Promise.resolve({ slug: "snn-community-website" }),
      }),
    );
    expect(screen.getByRole("link", { name: /在线演示/ })).toHaveAttribute(
      "href",
      "https://snnai.cn/ai",
    );
    expect(screen.getByText(/个人贡献范围为网页搭建/)).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /模型服务未连接/ }),
    ).toBeInTheDocument();
  });
});
