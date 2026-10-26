import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { assertOutputPath, assertPinnedSource } from "./sync-finding-jobs.mjs";

test("only the confirmed repository and a full commit are accepted", () => {
  assert.doesNotThrow(() =>
    assertPinnedSource({
      repository: "https://github.com/PtPPPPP/finding_jobs.git",
      commit: "2f2f517e3fd96e5ddfc0f8a7b654a8fb8387cc72",
    }),
  );
  assert.throws(() =>
    assertPinnedSource({
      repository: "https://github.com/PtPPPPP/finding_jobs.git",
      commit: "main",
    }),
  );
  assert.throws(() =>
    assertPinnedSource({
      repository: "https://github.com/PtPPPPP/f1ti.git",
      commit: "2f2f517e3fd96e5ddfc0f8a7b654a8fb8387cc72",
    }),
  );
});

test("cleanup is confined to the exact generated subsite directory", () => {
  const root = path.resolve(".visual-checks/test-root");
  assert.doesNotThrow(() =>
    assertOutputPath(root, path.join(root, "out/finding-jobs")),
  );
  assert.throws(() => assertOutputPath(root, root));
  assert.throws(() => assertOutputPath(root, path.join(root, "out")));
  assert.throws(() =>
    assertOutputPath(root, path.resolve(root, "../finding-jobs")),
  );
});
