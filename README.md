# salt-lab-to-core-codemod

A [jscodeshift](https://github.com/facebook/jscodeshift) transform for imports broken by `@salt-ds/lab` releases 1.0.0-alpha.90 to alpha.110, as [Salt](https://github.com/jpmorganchase/salt-ds) moved components from lab to `@salt-ds/core` (some renamed, e.g. `TabsNext` to `Tabs`) or `@salt-ds/date-components`.

It moves those imports, merges them into existing imports of the new package and renames references. Type-only imports and existing aliases are kept. If a new name would clash with lab's legacy `Tabs` or `Toolbar`, it is imported under the old name instead. Changes that need restructuring (legacy lab `Breadcrumbs`, pre-alpha.96 `MegaMenu`, `DatePickerSinglePanel`) are only reported, with file:line.

Built only from Salt's public changelogs and published packages. [MAPPING.md](MAPPING.md) links every rule to its changelog line and commit.

## Run

```sh
npm install
npm run demo   # tsc, codemod on a copy in out/, tsc again, diff, report
npm test       # one fixture per rule, run-twice check, mapping checks
```

On your own code (then run your formatter):

```sh
npx jscodeshift --parser=tsx --extensions=tsx,ts -t transform.js src/
```

## Output of `npm run demo`

`sample-app/` is hand-written sample data, not a real app. Checked against core 1.77.0, lab 1.0.0-alpha.110 and date-components 1.1.5:

```
=== 1. tsc --noEmit -p sample-app (before the codemod)
sample-app/src/ClashExample.tsx(4,19): error TS2305: Module '"@salt-ds/lab"' has no exported member 'ToolbarNext'.
...
42 errors
...
=== 3. tsc --noEmit -p out/sample-app (after the codemod)
0 errors
```

Then the diff and report: 11 review items in `sample-app/needs-review/` (excluded from tsc; it fails until fixed by hand) and 2 aliases in `out/sample-app/src/ClashExample.tsx`.

## Rough edges

- Named imports only: `import * as`, `export ... from` and `require` are not handled.
- Behaviour changes are out of scope, e.g. `SystemStatus` no longer sets `role="status"` (alpha.109).
- Tried on the sample app only. Next: run it on real lab consumers and compare with the Salt team's own migration tooling, if any.
