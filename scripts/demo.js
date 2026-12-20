// npm run demo: type-check sample-app, run the codemod on a copy, type-check the copy,
// then print the diff and the manual-review report. Exits 1 unless before fails and after passes.
const fs = require("fs");
const path = require("path");
const { createTwoFilesPatch } = require("diff");
const { ROOT, run, tsc } = require("./run");

const OUT = path.join(ROOT, "out");
const posix = (p) => p.split(path.sep).join("/");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : /\.tsx?$/.test(e.name) ? [p] : [];
  });
}

function heading(text) {
  console.log(`\n=== ${text}`);
}

heading("1. tsc --noEmit -p sample-app (before the codemod)");
const before = tsc("sample-app");
before.forEach((line) => console.log(line));
console.log(`${before.length} errors`);

heading("2. codemod on a copy: out/sample-app");
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "sample-app"), path.join(OUT, "sample-app"), { recursive: true });
const reports = [];
const diffs = [];
const files = walk(path.join(OUT, "sample-app"));
for (const file of files) {
  const name = posix(path.relative(OUT, file)); // e.g. sample-app/src/Dashboard.tsx
  const source = fs.readFileSync(file, "utf8");
  const result = run(source, name);
  reports.push(...result.reports);
  if (result.output === source) continue;
  fs.writeFileSync(file, result.output);
  diffs.push(createTwoFilesPatch(name, `out/${name}`, source, result.output, "", "", { context: 2 }));
}
console.log(`${diffs.length} of ${files.length} files changed`);

heading("3. tsc --noEmit -p out/sample-app (after the codemod)");
const after = tsc("out/sample-app");
after.forEach((line) => console.log(line));
console.log(`${after.length} errors`);

heading("4. diff");
diffs.forEach((d) => console.log(d.replace(/^=+\n/, "")));

heading("5. manual review (nothing below was rewritten, except [alias] lines)");
reports.forEach((line) => console.log(line));
fs.writeFileSync(path.join(OUT, "report.txt"), `${reports.join("\n")}\n`);
const count = (tag) => reports.filter((r) => r.startsWith(tag)).length;
console.log(`\n${count("[review]")} to review, ${count("[alias]")} aliased; saved to out/report.txt`);

process.exitCode = before.length > 0 && after.length === 0 ? 0 : 1;
