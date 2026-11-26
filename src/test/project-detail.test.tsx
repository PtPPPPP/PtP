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
