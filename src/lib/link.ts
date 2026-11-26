export function isInternalHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

/** 独立构建并拷贝到 out/ 子目录的静态子站（非 Next.js App Router 路由），需使用原生 <a> 导航 */
export function isStandaloneSubsiteHref(href: string): boolean {
  return /^\/finding-jobs(\/|$)/.test(href);
}

