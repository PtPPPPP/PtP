import fs from "node:fs";
import path from "node:path";
import { navigation } from "@/data/navigation";
import { projects } from "@/data/projects";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateProjectData(): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const publicDir = path.join(process.cwd(), "public");

  for (const project of projects) {
    if (slugs.has(project.slug)) {
      errors.push(`重复项目 slug：${project.slug}`);
    }
    slugs.add(project.slug);

    if (!slugPattern.test(project.slug)) {
      errors.push(`项目 slug 格式无效：${project.slug}`);
    }

    const requiredValues = [
      project.title,
      project.subtitle,
      project.description,
      project.category,
      project.status,
      project.year,
      project.background,
      project.problem,
    ];
    if (requiredValues.some((value) => value.trim() === "")) {
      errors.push(`项目 ${project.slug} 存在空的必填字段`);
    }
    if (project.tags.length === 0 || project.technologies.length === 0) {
      errors.push(`项目 ${project.slug} 的标签或技术栈为空`);
    }
    if (
      project.responsibilities.length === 0 ||
      project.features.length === 0 ||
      project.architecture.length === 0
    ) {
      errors.push(`项目 ${project.slug} 的职责、功能或架构列表为空`);
    }

    if (project.gallery?.length) {
      if (
        project.galleryCaptions &&
        project.galleryCaptions.length !== project.gallery.length
      ) {
        errors.push(`项目 ${project.slug} 的 gallery 与 galleryCaptions 数量不一致`);
      }
      for (const imagePath of project.gallery) {
        const diskPath = path.join(publicDir, imagePath.replace(/^\//, ""));
        if (!fs.existsSync(diskPath)) {
          errors.push(`项目 ${project.slug} 的截图文件不存在：${imagePath}`);
        }
      }
    }
  }

  for (const item of navigation) {
    if (!item.href.startsWith("/")) {
      errors.push(`导航链接不是站内绝对路径：${item.href}`);
    }
  }

  return errors;
}
