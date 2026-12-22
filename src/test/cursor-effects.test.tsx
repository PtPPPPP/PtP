import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CursorEffects } from "@/components/cursor-effects";
import { SignalTrace, buildSignalPath } from "@/components/signal-trace";

function stubMediaQueries(matchesByQuery: Record<string, boolean>) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: Boolean(matchesByQuery[query]),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function dispatchPointerMove(
  target: Element,
  clientX: number,
  clientY: number,
) {
  const event = new MouseEvent("pointermove", {
    bubbles: true,
    clientX,
    clientY,
  });
  Object.defineProperty(event, "pointerType", { value: "mouse" });
  target.dispatchEvent(event);
}

describe("光标跟随动效与交互波形", () => {
  it("精细指针且未启用减少动态效果时渲染环境光斑与画布层", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    stubMediaQueries({
      "(pointer: fine) and (hover: hover)": true,
      "(prefers-reduced-motion: reduce)": false,
    });

    const { container } = render(<CursorEffects />);
    const spotlight = container.querySelector(".cursor-spotlight");
    const canvas = container.querySelector(".cursor-canvas");

    expect(spotlight).toBeInTheDocument();
    expect(spotlight).toHaveAttribute("aria-hidden", "true");
    expect(spotlight).toHaveAttribute("data-active", "false");
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute("aria-hidden", "true");
  });

  it("启用减少动态效果或非精细指针时不渲染光标动效层", () => {
    stubMediaQueries({
      "(pointer: fine) and (hover: hover)": true,
      "(prefers-reduced-motion: reduce)": true,
    });

    const reduced = render(<CursorEffects />);
    expect(reduced.container.querySelector(".cursor-spotlight")).toBeNull();
    expect(reduced.container.querySelector(".cursor-canvas")).toBeNull();
    reduced.unmount();

    stubMediaQueries({
      "(pointer: fine) and (hover: hover)": false,
      "(prefers-reduced-motion: reduce)": false,
    });

    const coarse = render(<CursorEffects />);
    expect(coarse.container.querySelector(".cursor-spotlight")).toBeNull();
    expect(coarse.container.querySelector(".cursor-canvas")).toBeNull();
  });

  it("指针经过主推项目卡片时更新局部聚光位置并在离开时清除状态", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    stubMediaQueries({
      "(pointer: fine) and (hover: hover)": true,
      "(prefers-reduced-motion: reduce)": false,
    });

    const { container } = render(
      <div>
        <CursorEffects />
        <article className="project-card project-card--lead">
          <button type="button" className="button button--primary">
            查看作品
          </button>
        </article>
      </div>,
    );

    const card = container.querySelector<HTMLElement>(".project-card--lead")!;
    const button = container.querySelector<HTMLElement>(".button--primary")!;
    vi.spyOn(card, "getBoundingClientRect").mockReturnValue({
      x: 100,
      y: 200,
      left: 100,
      top: 200,
      right: 500,
      bottom: 400,
      width: 400,
      height: 200,
      toJSON: () => ({}),
    });
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue({
      x: 120,
      y: 260,
      left: 120,
      top: 260,
      right: 220,
      bottom: 300,
      width: 100,
      height: 40,
      toJSON: () => ({}),
    });

    dispatchPointerMove(button, 190, 290);
    expect(card).toHaveAttribute("data-spot-active", "true");
    expect(card.style.getPropertyValue("--spot-x")).toBe("90px");
    expect(card.style.getPropertyValue("--spot-y")).toBe("90px");
    expect(button.style.getPropertyValue("--mag-x")).toBe("3.60px");
    expect(button.style.getPropertyValue("--mag-y")).toBe("1.80px");

    dispatchPointerMove(document.body, 20, 20);
    expect(card).not.toHaveAttribute("data-spot-active");
    expect(button.style.getPropertyValue("--mag-x")).toBe("0px");
    expect(button.style.getPropertyValue("--mag-y")).toBe("0px");
  });

  it("SignalTrace 渲染 36 条波形路径且光标影响会改变路径坐标", () => {
    stubMediaQueries({
      "(pointer: fine) and (hover: hover)": true,
      "(prefers-reduced-motion: reduce)": false,
    });

    const { container } = render(<SignalTrace />);
    const svg = container.querySelector("svg.signal-trace");
    const paths = container.querySelectorAll("svg.signal-trace path");

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(paths).toHaveLength(36);
    for (const path of paths) {
      expect(path.getAttribute("d")).toMatch(/^M0 140 C/);
    }

    const restPath = buildSignalPath(10, 0, 240, 140, 0);
    const activePath = buildSignalPath(10, 0.8, 220, 110, 0.9);
    expect(activePath).not.toBe(restPath);
    expect(activePath).toMatch(/^M0 140 C/);
  });
});
