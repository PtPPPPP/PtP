import { getStdmUrl, getTrekUrl } from "@/lib/site";

export type LabProject = {
  slug: string;
  title: string;
  kind: string;
  description: string;
  technologies: string[];
  href: string;
  detailHref?: string;
};

export const labProjects: LabProject[] = [
  {
    slug: "dlti",
    title: "DLTI 钻石联赛人格测试",
    kind: "人格测试",
    description:
      "12 道题匹配与你竞技气质最接近的田径运动员，完成后可以生成并分享结果卡片。",
    technologies: ["React", "Vite"],
    href: "https://dlti.pages.dev/",
  },
  {
    slug: "f1ti",
    title: "你是哪条 F1 赛道？",
    kind: "人格测试",
    description:
      "24 道题，用余弦相似度把你匹配到 16 条 F1 赛道人格，全部计算都在浏览器里完成。",
    technologies: ["React", "Vite"],
    href: "https://ptppppp.github.io/f1ti/",
  },
  {
    slug: "stdm",
    title: "Diamond Track Atlas",
    kind: "数据图鉴",
    description:
      "聚合运动员档案、项目科普与比赛记录的田径图鉴，每条成绩都附原始来源链接与人工核验状态。",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    href: getStdmUrl(),
    detailHref: "/projects/stdm",
  },
  {
    slug: "trek",
    title: "TREK 旅行规划",
    kind: "自托管应用",
    description:
      "基于开源项目 TREK 自托管部署的旅行协作应用，支持多人实时规划行程、地图路线、费用分摊与移动端 App 连接。",
    technologies: ["React", "NestJS", "SQLite", "WebSocket"],
    href: getTrekUrl(),
  },
];
