const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { ROOT, run, tsc, read } = require("./helpers");

const FIXTURES = path.join(__dirname, "fixtures");
const bases = fs.readdirSync(FIXTURES).filter((f) => f.endsWith(".input.tsx")).map((f) => f.slice(0, -".input.tsx".length));

// One input/output pair per rule; a .report.txt holds the expected report lines, if any.
for (const base of bases) {
  test(`fixture ${base}`, () => {
    const { output, reports } = run(read(path.join(FIXTURES, `${base}.input.tsx`)), `${base}.tsx`);
    assert.equal(output, read(path.join(FIXTURES, `${base}.output.tsx`)));
    const reportFile = path.join(FIXTURES, `${base}.report.txt`);
    const expected = fs.existsSync(reportFile) ? read(reportFile).trim().split("\n") : [];
    assert.deepEqual(reports, expected);
  });
}

test("review fixtures leave every reported name in place", () => {
  for (const base of bases.filter((b) => b.startsWith("review-"))) {
    const output = read(path.join(FIXTURES, `${base}.output.tsx`));
    const labImport = output.match(/import [^;]* from "@salt-ds\/lab";/)[0];
    for (const line of read(path.join(FIXTURES, `${base}.report.txt`)).trim().split("\n")) {
      const name = line.split(" ")[2].replace(/:$/, ""); // "[review] file:line Name: why"
      assert.match(labImport, new RegExp(`\\b${name}\\b`), `${base}: ${name}`);
    }
  }
});

test("running the codemod twice changes nothing (fixtures and sample-app)", () => {
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".tsx") ? [path.join(dir, e.name)] : []);
  const files = [...bases.map((b) => path.join(FIXTURES, `${b}.input.tsx`)), ...walk(path.join(ROOT, "sample-app"))];
  for (const file of files) {
    const once = run(read(file)).output;
    assert.equal(run(once).output, once, file);
  }
});

test("rewritten fixture outputs type-check against the installed packages", () => {
  assert.deepEqual(tsc("test/fixtures"), []);
});

test("CRLF files stay CRLF", () => {
  const source = read(path.join(FIXTURES, "merge-existing.input.tsx")).replace(/\n/g, "\r\n");
  const { output } = run(source);
  assert.notEqual(output, source);
  assert.doesNotMatch(output, /[^\r]\n/);
});
