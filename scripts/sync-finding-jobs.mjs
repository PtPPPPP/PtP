import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

export function assertPinnedSource(source) {
  if (
    source?.repository !== "https://github.com/PtPPPPP/finding_jobs.git" ||
    !/^[a-f0-9]{40}$/.test(source?.commit ?? "")
  ) {
    throw new Error("Finding Jobs 必须使用已确认的源码仓库和完整 commit SHA。");
  }
}

export function assertOutputPath(projectRoot, target) {
  if (path.resolve(target) !== path.resolve(projectRoot, "out/finding-jobs")) {
    throw new Error("同步目标必须为当前项目的 out/finding-jobs。");
  }
  for (const candidate of [path.join(projectRoot, "out"), target]) {
    if (fs.existsSync(candidate) && fs.lstatSync(candidate).isSymbolicLink()) {
      throw new Error("同步目标不能经过符号链接。");
    }
  }
}

function run(command, args, cwd, capture = false) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
    timeout: 300_000,
    windowsHide: true,
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(
      path.basename(command) +
        " 执行失败：" +
        (result.stderr ?? "请查看上方日志"),
    );
  return result.stdout?.trim() ?? "";
}

export function syncFindingJobs() {
  const { findingJobs: source } = JSON.parse(
    fs.readFileSync(path.join(root, "scripts/external-projects.json"), "utf8"),
  );
  assertPinnedSource(source);
  const npmCli = process.env.npm_execpath;
  if (!npmCli || !fs.existsSync(npmCli))
    throw new Error(
      "请通过 npm run build 或 npm run sync:finding-jobs 执行，确保使用当前 npm CLI。",
    );
  const sourceDir = path.join(
    root,
    ".external",
    "finding-jobs-" + source.commit,
  );
  fs.mkdirSync(sourceDir, { recursive: true });
  if (!fs.existsSync(path.join(sourceDir, ".git")))
    run("git", ["init", "--quiet"], sourceDir);
  const hasHead =
    spawnSync("git", ["rev-parse", "--verify", "HEAD"], {
      cwd: sourceDir,
      stdio: "ignore",
      windowsHide: true,
    }).status === 0;
  if (!hasHead) {
    console.log("[sync-finding-jobs] 获取固定源码 " + source.commit);
    run(
      "git",
      ["fetch", "--depth=1", source.repository, source.commit],
      sourceDir,
    );
    run("git", ["checkout", "--detach", "FETCH_HEAD"], sourceDir);
  }
  const actualCommit = run("git", ["rev-parse", "HEAD"], sourceDir, true);
  const changes = run(
    "git",
    ["status", "--porcelain", "--untracked-files=normal"],
    sourceDir,
    true,
  );
  if (actualCommit !== source.commit || changes)
    throw new Error(
      "Finding Jobs 缓存版本不符或存在修改；请保留该目录后重新准备干净源码，不会自动覆盖改动。",
    );
  run(process.execPath, [npmCli, "ci", "--no-audit", "--no-fund"], sourceDir);
  run(process.execPath, [npmCli, "run", "build"], sourceDir);
  const distDir = path.join(sourceDir, "dist");
  if (!fs.existsSync(path.join(distDir, "index.html")))
    throw new Error("Finding Jobs 构建未生成 dist/index.html。");
  const targetDir = path.join(root, "out/finding-jobs");
  assertOutputPath(root, targetDir);
  fs.rmSync(targetDir, { recursive: true, force: true });
  fs.cpSync(distDir, targetDir, { recursive: true });
  for (const route of ["privacy", "terms"]) {
    const routeDir = path.join(targetDir, route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.copyFileSync(
      path.join(targetDir, "index.html"),
      path.join(routeDir, "index.html"),
    );
  }
  console.log(
    "[sync-finding-jobs] 已同步固定版本 " +
      source.commit +
      " 到 out/finding-jobs/",
  );
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  syncFindingJobs();
