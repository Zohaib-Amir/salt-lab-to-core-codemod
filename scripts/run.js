// Shared by the demo and the tests.
const path = require("path");
const { spawnSync } = require("child_process");
const jscodeshift = require("jscodeshift");
const transform = require("../transform");

const ROOT = path.join(__dirname, "..");
const j = jscodeshift.withParser("tsx");

// Runs the transform the way the jscodeshift CLI would; returns the new source and the report lines.
function run(source, file = "input.tsx") {
  const reports = [];
  const api = { jscodeshift: j, j, stats: () => {}, report: (msg) => reports.push(msg) };
  return { output: transform({ path: file, source }, api, {}), reports };
}

// tsc --noEmit on a project; returns the error lines. Throws if tsc itself did not run.
function tsc(project) {
  const bin = path.join(ROOT, "node_modules", "typescript", "bin", "tsc");
  const r = spawnSync(process.execPath, [bin, "--noEmit", "--pretty", "false", "-p", project], { cwd: ROOT, encoding: "utf8" });
  const errors = `${r.stdout}${r.stderr}`.split(/\r?\n/).filter((line) => /error TS\d+/.test(line));
  if (r.error || (r.status !== 0 && errors.length === 0)) throw new Error(`tsc failed: ${r.error || r.stderr}`);
  return errors;
}

module.exports = { ROOT, run, tsc };
