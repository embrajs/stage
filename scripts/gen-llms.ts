import assert from "node:assert/strict";
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const skillDir = join(root, "skills/embra-stage");
const sourcePath = join(skillDir, "SKILL.md");
const refsDir = join(skillDir, "references");

const raw = await readFile(sourcePath, "utf8");
const content = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "").trimStart();

const refFiles = (await readdir(refsDir)).filter((name) => name.endsWith(".md")).sort();
const refSet = new Set(refFiles);

for (const match of content.matchAll(/\(references\/([^)]+\.md)\)/g)) {
  const file = match[1];
  assert(refSet.has(file), `Missing skill reference file: skills/embra-stage/references/${file}`);
}

const targets = process.argv.slice(2);
if (targets.length === 0) {
  targets.push("llms.txt");
}

for (const target of targets) {
  const outPath = resolve(root, target);
  const outDir = dirname(outPath);
  await mkdir(outDir, { recursive: true });

  if (outDir === root) {
    const rewritten = content
      .replaceAll("(references/", "(skills/embra-stage/references/")
      .replaceAll("`references/", "`skills/embra-stage/references/");
    await writeFile(outPath, rewritten, "utf8");
  } else {
    await writeFile(outPath, content, "utf8");
    const outRefsDir = join(outDir, "references");
    await rm(outRefsDir, { recursive: true, force: true });
    await mkdir(outRefsDir, { recursive: true });
    for (const file of refFiles) {
      await copyFile(join(refsDir, file), join(outRefsDir, file));
    }
  }
}
