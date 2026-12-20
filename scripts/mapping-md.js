// Renders MAPPING.md from mapping.js: npm run mapping
const fs = require("fs");
const path = require("path");
const { moves, reviews, parse, changelogUrl, commitUrl, sourceUrl } = require("../mapping");

const commit = (r) => (r.noCommitPage ? `\`${r.commit}\` (no commit page)` : `[${r.commit}](${commitUrl(r)})`);
const cite = (r) => `${r.lab} | ${commit(r)} | [L${r.line}](${changelogUrl(r)}) | [lab@${r.last}](${sourceUrl(r)})`;
const names = (r) => parse(r).map(([from, to]) => (from === to ? from : `${from} → ${to}`)).join(", ");

function render() {
  return [
    "# Mapping",
    "",
    "Generated from `mapping.js` by `npm run mapping`. Each row is one entry in the",
    "[@salt-ds/lab changelog](https://github.com/jpmorganchase/salt-ds/blob/%40salt-ds/lab%401.0.0-alpha.110/packages/lab/CHANGELOG.md)",
    "as published in 1.0.0-alpha.110. The changelog names the components but not every related",
    "export (props types, hooks, the full TabsNext family), so every old name was checked against the",
    "type declarations of the last lab release that exported it (git tag in the \"Checked at\" column).",
    "`npm test` checks that every new name is exported by the installed packages and that no old",
    "name is still exported by @salt-ds/lab 1.0.0-alpha.110.",
    "",
    "## Moved by the codemod",
    "",
    "| Removed from lab in | Commit | Changelog | Checked at | Now in | Names (old → new) |",
    "| --- | --- | --- | --- | --- | --- |",
    ...moves.map((r) => `| ${cite(r)} | ${r.to}${r.core ? ` ${r.core}` : ""} | ${names(r)} |`),
    "",
    "## Reported with file:line, not rewritten",
    "",
    "| Changed in | Commit | Changelog | Checked at | Names | Why |",
    "| --- | --- | --- | --- | --- | --- |",
    ...reviews.map((r) => `| ${cite(r)} | ${names(r)} | ${r.note.replace(/\|/g, "\\|")} |`),
    "",
  ].join("\n");
}

if (require.main === module) {
  fs.writeFileSync(path.join(__dirname, "..", "MAPPING.md"), render());
  console.log("wrote MAPPING.md");
}
module.exports = { render };
