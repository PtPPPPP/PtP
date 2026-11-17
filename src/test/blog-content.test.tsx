import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getAllBlogPosts } from "@/lib/content";

const files = vi.hoisted(() => ({
  existsSync: vi.fn<() => boolean>(),
  readdirSync: vi.fn<() => string[]>(),
  readFileSync: vi.fn<() => string>(),
}));
vi.mock("node:fs", () => ({ default: files }));

function source(body: string, date = "2026-01-01", updated = date) {
  return `---\ntitle: "测试"\ndescription: "测试"\ndate: "${date}"\nupdated: "${updated}"\ntags: [测试]\ncategory: 测试\ndraft: false\nsample: false\npublished: true\n---\n${body}`;
}

beforeEach(() => {
  vi.stubEnv("NODE_ENV", "development");
  files.existsSync.mockReturnValue(true);
  files.readdirSync.mockReturnValue(["test.md"]);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("Markdown 解析边界", () => {
  it.each([
    "## [安装](https://example.com)",
    "# 重复\n\n## 重复\n\n### 重复",
    "## 标题 ##\n\n## **粗体**与 `code` &amp; 文本",
    "Setext 标题\n---\n\n> ## 引用标题",
    "````md\n```js\n## 代码内标题\n```\n````\n\n## 真标题",
  ])("目录与实际渲染标题一致：%s", (markdown) => {
    files.readFileSync.mockReturnValue(source(markdown));
    const headings = getAllBlogPosts()[0].headings;
    const { container } = render(
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
        {markdown}
      </ReactMarkdown>,
    );
    expect(headings).toEqual(
      Array.from(container.querySelectorAll("h2,h3"), (heading) => ({
        id: heading.id,
        text: heading.textContent,
        level: Number(heading.tagName[1]),
      })),
    );
  });

  it.each(["2026-99-99", "2026-02-29", "2026-04-31"])(
    "拒绝不存在的日期 %s",
    (date) => {
      files.readFileSync.mockReturnValue(source("## 标题", date));
      expect(() => getAllBlogPosts()).toThrow("有效的 YYYY-MM-DD 日期");
    },
  );
  it("接受闰年日期，拒绝更新日期早于发布日期", () => {
    files.readFileSync.mockReturnValue(source("## 标题", "2024-02-29"));
    expect(getAllBlogPosts()[0].date).toBe("2024-02-29");
    files.readFileSync.mockReturnValue(
      source("## 标题", "2026-01-02", "2026-01-01"),
    );
    expect(() => getAllBlogPosts()).toThrow("updated 不能早于 date");
  });
  it("开发时重新读取修改、新增和删除的文章", () => {
    files.readFileSync.mockReturnValue(source("## 初稿"));
    expect(getAllBlogPosts()[0].headings[0].text).toBe("初稿");
    files.readFileSync.mockReturnValue(source("## 修订"));
    files.readdirSync.mockReturnValue(["test.md", "new.md"]);
    expect(getAllBlogPosts()).toHaveLength(2);
    expect(getAllBlogPosts()[0].headings[0].text).toBe("修订");
    files.readdirSync.mockReturnValue([]);
    expect(getAllBlogPosts()).toEqual([]);
  });
});
