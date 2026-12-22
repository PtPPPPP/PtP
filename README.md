# 黄柏霖的个人博客与作品集

面向实习、求职、项目展示和学习记录的个人网站。使用 Next.js App Router、严格 TypeScript、本地数据文件和 Markdown 构建。

## 视觉方向

紧凑的技术个人介绍与编辑式作品目录。参考 [Paco Coursey](https://paco.me/) 的内容层级、[Emil Kowalski](https://emilkowal.ski/) 的文字密度和 [Olivier Larose](https://www.olivierlarose.com/) 的项目索引方法，不复刻它们的页面。

首页按身份与求职状态、精选项目、近期项目（`zfc-prism`）、联系方式顺序阅读，求职方向当前暂留空（填写后自动展示）。顶部导航精简为作品、实验室、文章、关于与联系我，经历与简历入口保留在页脚。预计 2027 年毕业。中文姓名旁的可跟随光标响应的交互式信号波形呼应自动化专业背景。首个精选项目使用已有图库的第一张真实截图，缺图时只显示文字。

视觉规则集中在 `src/app/globals.css`。主内容宽度上限为 960px，阅读栏为 680px，媒体为 1120px。默认字号下首页姓名为 40–60px，内页标题为 28–38px，文章正文为 16–17px。明暗配色和增强对比度跟随系统偏好，蓝色强调主要操作、链接和焦点。

768px 及以下合并项目元信息列，文章目录移至正文上方并默认折叠。600px 及以下重排个人介绍，520px 及以下重排页名、经历与案例章节。项目详情优先展示个人贡献和演示 / 验证材料，无证据链接及真实图片时省略该区并调整编号。博客保留日期、分类、阅读时长与摘要。

搜索、URL 筛选状态、移动菜单焦点管理、减少动态效果设置、内容发布边界和 SEO 数据继续保留。

## 本地运行

完整构建建议使用 Node.js 24、npm 10 或更高版本及 Git（子站 Vite 7 至少需要 Node.js 20.19 或 22.12）。首次构建需访问 GitHub 和 npm registry。

```bash
npm ci
copy .env.example .env.local
npm run dev
```

浏览器访问 `http://localhost:3000`。

生产检查与构建：

```bash
npm run typecheck
npm run lint
npm run test
npm run test:build
npm run build
```

浏览器冒烟与响应式检查（需要先启动一个服务，如 `npm run dev`，并在 `.responsive-audit/` 输出 10 档宽度 × 全部页面的截图与横向溢出报告）：

```bash
npm run visual:check  # scripts/visual-smoke.mjs，全路由状态码 + 390/768/1024/1440 截图与交互检查
npm run audit:responsive   # scripts/responsive-audit.mjs，320–1920 十档宽度截图 + 溢出检测
```

项目使用静态导出（`output: "export"`），`npm run build` 生成 `out/` 目录，直接部署静态资源即可，不需要启动 Node 服务。

完整构建会根据 `scripts/external-projects.json` 自动获取 Finding Jobs 的固定提交，安装其锁文件依赖、构建并同步到 `out/finding-jobs/`，同时生成 `/privacy`、`/terms` 的静态入口。源码缓存于 `.external/`，不再依赖相邻的 `../finding_job` 目录。缓存版本不符或有修改时直接失败，不覆盖修改；更新依赖版本需显式修改锁定 SHA 并重新验证。可单独运行 `npm run sync:finding-jobs`。`.external/` 不属于博客的 TypeScript、Lint 或单元测试扫描范围。

## 内容结构

```text
content/blog/              Markdown 文章
public/                    favicon 等静态资源（新增项目图片时创建 images/projects/）
src/app/                   页面、SEO 路由与全局样式
src/components/            可复用界面组件
src/data/                  个人、项目、经历、技能、导航与联系数据
src/lib/                   Markdown 读取、站点 URL 与数据校验
src/types/                 公共内容类型
src/test/                  单元测试与关键页面渲染测试
```

## 新增项目

首页以 SIGNAL-HUNT 的抽奖中断恢复复盘为主入口，随后展示 OKX、Diamond Track Atlas（stdm）和 SNN 的个人贡献。在 `src/data/projects.ts` 中，精选项目通过 `featured.homeOrder` 和 `featured.summary` 单独编排首页。经历页和简历页仍按项目数组顺序读取精选项目。

首页的桌面与手机截图、文章横向滚动检查、筛选刷新和 A4 打印结果见[本地验收记录](docs/portfolio-verification.md)。

精选项目依据公开仓库和项目页面核对。2026-10-26 本人确认 OKX 全部由本人负责，SNN 个人贡献为网页搭建。SNN 保留原详情路径 `/projects/snn-community-website`，演示入口指向学习中心。OKX 展示因子研究、回测与模拟盘对账，仓库另有默认关闭的实盘模块，本站不提供交易入口。未确认的项目日期不在页面中显示，经历页复用精选项目的已确认内容。

SNN 的神经网络课程、火箭回收仿真和云寻的站内示例菜地截图来自 2026-12-19 公开页面。SIGNAL-HUNT、stdm 的截图来自 2026-10-26 公开页面。截图只记录当时的界面状态。Focussend 排版助手是本地浏览器扩展，详情页提供架构和模拟编辑器测试链接，未提供在线邮件编辑入口。

1. 在 `src/data/projects.ts` 的 `projects` 数组中新增一个完整对象。
2. `slug` 使用唯一的小写英文和连字符，例如 `robot-vision-demo`。
3. `cover` 与 `gallery` 是可选字段：有真实封面或截图时放入 `public/images/projects/` 并填写路径；没有时留空，页面会自动切换为无图片的档案式布局，不要使用占位图。
   `galleryCaptions` 为每张截图提供日期与状态说明，`evidenceLinks` 指向可核查的报告或复现说明；文档声称的结果与本次实际验证需明确区分。
4. 没有 GitHub 或在线演示时，把字段保持为 `null`，页面不会生成假链接。
5. 运行 `npm run test`，数据完整性测试会检查 slug 和必填字段。

项目详情页、SEO 元数据和 sitemap 会根据数据自动生成，不需要新建页面。

## 新增实验室条目

`/lab` 集中展示独立部署的小型网页项目（人格测试、数据图鉴等），条目维护在 `src/data/lab.ts` 的 `labProjects` 数组。`href` 必须是线上可访问的 HTTPS 地址，卡片会以新标签页打开；`kind` 用短标签说明项目类型，`technologies` 只列真实用到的技术。站点导航、sitemap 与响应式冒烟检查已包含 `/lab`；新增条目后运行 `npm run test` 和 `npm run visual:check`。

## 新增博客文章

在 `content/blog/` 新建 `.md` 文件，文件名会成为文章 slug。需要包含以下 frontmatter：

```yaml
---
title: "文章标题"
description: "文章摘要"
date: "2026-07-31"
updated: "2026-07-31"
tags:
  - "标签"
category: "文章分类"
draft: false
sample: false
published: true
---
```

`cover` 是可选字段；省略时文章列表与详情页不显示封面图。

正文支持标题、列表、引用、代码块、表格和图片。二级、三级标题会自动进入目录。开发环境可以预览样例内容；生产环境只公开同时满足 `draft: false`、`sample: false`、`published: true` 的文章。

目录与正文共用 Markdown 语法解析及 `rehype-slug` 锚点规则，支持带链接、强调和重复标题。`date`、`updated` 必须是真实日历日期，更新日期不能早于发布日期。开发环境每次读取文章都会刷新内容，生产构建保留进程内缓存。

## 修改个人信息

- `src/data/profile.ts`：姓名、身份、介绍、方向和目标
- `src/data/experience.ts`：教育、项目、社团和实践时间线
- `src/data/skills.ts`：技能分类
- `src/data/contact.ts`：邮箱、GitHub 与社交平台
- `src/data/navigation.ts`：导航

`/resume` 为基于相同数据生成的简历概览，提供浏览器打印 / 保存 PDF，不依赖另行维护的附件。仍需补充准确项目日期、更多连续操作演示，或本人最终定稿的简历文件。待补充项目和实习信息不会作为已确认经历展示。

## 环境变量与部署

复制 `.env.example` 为 `.env.local`，把 `NEXT_PUBLIC_SITE_URL` 改成最终 HTTPS 域名。它用于 canonical URL、sitemap 和结构化数据；生产构建缺失、使用 `example.com`、本机地址或 HTTP 时会直接失败。`NEXT_PUBLIC_SIGNAL_HUNT_URL` 可选，未配置时使用正式地址 `https://lottery.berl1n.xyz`；该变量只用于开发环境覆盖到本机服务。`NEXT_PUBLIC_STDM_URL` 采用相同规则，未配置时使用 `https://stdm.berl1n.xyz`。

项目使用 `output: "export"` 静态导出，部署在 Cloudflare Workers（静态资源托管）。部署命令：

```bash
npm run deploy        # next build + wrangler deploy
npm run deploy:preview  # 本地用 wrangler 预览生产构建
```

域名与路由配置在 `wrangler.jsonc`（当前绑定 `berl1n.xyz` 与 `www.berl1n.xyz`）。首次使用需要 `npx wrangler login` 登录 Cloudflare 账号。
