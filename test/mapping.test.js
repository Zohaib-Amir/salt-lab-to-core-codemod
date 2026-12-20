const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { moves, reviews, parse } = require("../mapping");
const { render } = require("../scripts/mapping-md");
const { ROOT, tsc, read } = require("./helpers");

const rows = [...moves, ...reviews];
const oldNames = rows.flatMap((r) => parse(r).map(([from]) => from));

test("each cited changelog line belongs to the cited commit and lab release", () => {
  // The CHANGELOG.md shipped in the installed @salt-ds/lab 1.0.0-alpha.110 package.
  const changelog = read(path.join(ROOT, "node_modules", "@salt-ds", "lab", "CHANGELOG.md")).split("\n");
  for (const row of rows) {
    let i = row.line - 1;
    while (!changelog[i].startsWith("- ")) i--;
    assert.ok(changelog[i].startsWith(`- ${row.commit}: `), `${row.key}: line ${row.line} is not part of ${row.commit}`);
    while (!changelog[i].startsWith("## ")) i--;
    assert.equal(changelog[i], `## ${row.lab}`, row.key);
  }
});

test("no old name is mapped twice", () => {
  assert.deepEqual(oldNames.filter((n, i) => oldNames.indexOf(n) !== i), []);
});

test("old names are gone from lab and new names exist where the codemod sends them", () => {
  const dir = path.join(ROOT, "out", "probe");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const targets = {}; // package -> new names
  for (const row of moves) {
    targets[row.to] ||= new Set();
    parse(row).forEach(([, to]) => targets[row.to].add(to));
  }
  const imports = Object.entries(targets).map(([pkg, names]) => `import type { ${[...names].join(", ")} } from "${pkg}";`);
  fs.writeFileSync(path.join(dir, "new.ts"), `${imports.join("\n")}\n`);
  fs.writeFileSync(path.join(dir, "old.ts"), `import type { ${oldNames.join(", ")} } from "@salt-ds/lab";\n`);
  fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify({ extends: "../../sample-app/tsconfig.json", include: ["*.ts"] }));

  const errors = tsc("out/probe");
  assert.deepEqual(errors.filter((e) => e.includes("new.ts")), []);
  const missing = (n) => errors.some((e) => e.includes("old.ts") && (e.includes(`member '${n}'`) || e.includes(`member named '${n}'`)));
  assert.deepEqual(oldNames.filter((n) => !missing(n)), [], "still exported by @salt-ds/lab");
});

test("MAPPING.md is up to date with mapping.js", () => {
  assert.equal(read(path.join(ROOT, "MAPPING.md")), render());
});
