import fs from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import matter from "gray-matter";
import type { BlogFrontmatter, BlogListItem, BlogPost } from "@/types/content";

const blogDirectory = path.join(process.cwd(), "content", "blog");

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function isIsoDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

function validateFrontmatter(
  value: Record<string, unknown>,
  filename: string,
): BlogFrontmatter {
  const requiredStrings = [
    "title",
    "description",
    "date",
    "updated",
    "category",
  ] as const;

  for (const key of requiredStrings) {
    if (typeof value[key] !== "string" || value[key].trim() === "") {
      throw new Error(`${filename} 的 ${key} 必须是非空字符串`);
    }
  }

  if (!isStringArray(value.tags) || value.tags.length === 0) {
    throw new Error(`${filename} 的 tags 必须是非空字符串数组`);
  }

  if (
    typeof value.draft !== "boolean" ||
    typeof value.sample !== "boolean" ||
    typeof value.published !== "boolean"
  ) {
    throw new Error(`${filename} 的 draft、sample 与 published 必须是布尔值`);
  }

  for (const key of ["date", "updated"] as const) {
    if (!isIsoDateString(value[key] as string)) {
      throw new Error(`${filename} 的 ${key} 必须是有效的 YYYY-MM-DD 日期`);
    }
  }

  if ((value.updated as string) < (value.date as string)) {
    throw new Error(`${filename} 的 updated 不能早于 date`);
  }

  return {
    title: value.title as string,
    description: value.description as string,
    date: value.date as string,
    updated: value.updated as string,
    tags: value.tags,
    category: value.category as string,
    draft: value.draft,
    sample: value.sample,
    published: value.published,
    cover:
      typeof value.cover === "string" && value.cover.trim() !== ""
        ? value.cover
        : undefined,
  };
}

function getHeadings(content: string): BlogPost["headings"] {
  // 与正文使用相同的 Markdown → HAST → rehype-slug 流程。
  // 所有级别标题先参与编号，再筛选目录，避免重复标题错位。
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug);
  const tree = processor.runSync(processor.parse(content));
  const headings: BlogPost["headings"] = [];
  visit(tree, "element", (node) => {
    if (node.tagName === "h2" || node.tagName === "h3") {
      headings.push({
        level: node.tagName === "h2" ? 2 : 3,
        text: toString(node),
        id: String(node.properties.id),
      });
    }
  });
  return headings;
}

function getReadingTime(content: string): string {
  const chineseCharacters = content.match(/[\u4e00-\u9fff]/g)?.length ?? 0;
  const latinWords =
    content.replace(/[\u4e00-\u9fff]/g, " ").match(/[A-Za-z0-9]+/g)?.length ??
    0;
  const minutes = Math.max(
    1,
    Math.ceil((chineseCharacters + latinWords) / 350),
  );
  return `${minutes} 分钟`;
}

// 模块级缓存：构建期 generateStaticParams / generateMetadata / page 会重复调用，
// 避免每次调用都重读目录并重新解析所有 Markdown。
let cachedAllPosts: BlogPost[] | null = null;

function readAllBlogPosts(): BlogPost[] {
  const useCache = process.env.NODE_ENV === "production";
  if (useCache && cachedAllPosts) return cachedAllPosts;

  if (!fs.existsSync(blogDirectory)) {
    return [];
  }

  const posts = fs
    .readdirSync(blogDirectory)
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const source = fs.readFileSync(
        path.join(blogDirectory, filename),
        "utf8",
      );
      const parsed = matter(source);
      const frontmatter = validateFrontmatter(parsed.data, filename);

      return {
        slug,
        ...frontmatter,
        content: parsed.content,
        readingTime: getReadingTime(parsed.content),
        headings: getHeadings(parsed.content),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  if (useCache) cachedAllPosts = posts;
  return posts;
}

export function getAllBlogPosts(options?: {
  includeDrafts?: boolean;
  includeUnpublished?: boolean;
}): BlogPost[] {
  return readAllBlogPosts().filter((post) => {
    const includeUnpublished =
      options?.includeUnpublished ?? process.env.NODE_ENV !== "production";
    if (options?.includeDrafts) return true;
    if (post.draft) return false;
    return includeUnpublished || (post.published && !post.sample);
  });
}

export function getBlogPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean; includeUnpublished?: boolean },
): BlogPost | undefined {
  return getAllBlogPosts(options).find((post) => post.slug === slug);
}

export function toBlogListItem(post: BlogPost): BlogListItem {
  const {
    slug,
    title,
    description,
    date,
    tags,
    category,
    sample,
    cover,
    readingTime,
  } = post;
  return {
    slug,
    title,
    description,
    date,
    tags,
    category,
    sample,
    cover,
    readingTime,
  };
}
