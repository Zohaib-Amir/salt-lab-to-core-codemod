// jscodeshift transform: moves imports of components that left @salt-ds/lab (see mapping.js).
//   npx jscodeshift --parser=tsx --extensions=tsx,ts -t transform.js src/
// Mechanical changes only. Anything that needs a person is reported as file:line and left alone.
const { moves, reviews, parse, changelogUrl } = require("./mapping");

const LAB = "@salt-ds/lab";
const MOVES = new Map(); // old name -> { to, row }
for (const row of moves) for (const [from, to] of parse(row)) MOVES.set(from, { to, row });
const REVIEWS = new Map(); // old name -> row
for (const row of reviews) for (const [from] of parse(row)) REVIEWS.set(from, row);

function transform(file, api) {
  const j = api.jscodeshift;
  const report = api.report || ((msg) => console.log(msg));
  const root = j(file.source);
  const labImports = root.find(j.ImportDeclaration, { source: { value: LAB } });
  if (labImports.size() === 0) return file.source;

  // Every identifier in the file. A rename only happens if the new name is unused, so it can
  // never shadow or be shadowed (e.g. lab's legacy Toolbar next to ToolbarNext).
  const used = new Set();
  root.find(j.Identifier).forEach((p) => used.add(p.node.name));
  root.find(j.JSXIdentifier).forEach((p) => used.add(p.node.name));

  const imported = new Set();
  labImports.forEach((p) => p.node.specifiers.forEach((s) => s.imported && imported.add(s.imported.name)));
  const held = new Set(reviews.filter((r) => r.holds && parse(r).some(([n]) => imported.has(n))).map((r) => r.holds));

  const where = (node) => `${file.path}:${node.loc ? node.loc.start.line : "?"}`;
  // Reprinted lines keep the file's quote style (line endings are matched at the end).
  const quote = labImports.get().node.source.extra?.raw?.startsWith("'") ? "single" : "double";
  let changed = false;
  const replacement = new Map(); // lab import node -> first import added in its place

  labImports.forEach((path) => {
    const decl = path.node;
    const typeOnlyDecl = decl.importKind === "type";
    decl.specifiers = decl.specifiers.filter((spec) => {
      if (spec.type !== "ImportSpecifier") return true;
      const name = spec.imported.name;
      const review = REVIEWS.get(name);
      if (review) {
        report(`[review] ${where(spec)} ${name}: ${review.note} (${changelogUrl(review)})`);
        return true;
      }
      const move = MOVES.get(name);
      if (!move) return true;
      if (held.has(move.row.key)) {
        report(`[review] ${where(spec)} ${name}: left in lab with the older MegaMenu parts in this file (${changelogUrl(move.row)})`);
        return true;
      }

      let local = spec.local.name;
      if (local === name && move.to !== name) {
        const reason = used.has(move.to) ? `${move.to} is already used here` : isExported(j, root, name) ? `${name} is re-exported` : null;
        if (reason) {
          report(`[alias] ${where(spec)} ${name} -> ${move.to} from ${move.row.to}, imported as ${name} because ${reason}`);
        } else {
          renameReferences(j, root, name, move.to);
          used.add(move.to);
          local = move.to;
        }
      }
      const newSpec = j.importSpecifier(j.identifier(move.to), j.identifier(local));
      if (spec.importKind === "type") newSpec.importKind = "type";
      const added = addImport(j, root, path, move.row.to, newSpec, typeOnlyDecl);
      if (added && !replacement.has(decl)) replacement.set(decl, added);
      changed = true;
      return false;
    });
  });

  // Drop lab imports that are now empty. Their leading comments (e.g. a file header) move to the
  // import added in their place, or else to the next statement.
  labImports.filter((p) => p.node.specifiers.length === 0).forEach((path) => {
    const body = path.parent.node.body;
    const target = replacement.get(path.node) || body[body.indexOf(path.node) + 1];
    const leading = (path.node.comments || []).filter((c) => c.leading);
    if (target && leading.length) target.comments = [...leading, ...(target.comments || [])];
    j(path).remove();
  });

  const lineTerminator = file.source.includes("\r\n") ? "\r\n" : "\n";
  return changed ? root.toSource({ quote, lineTerminator }) : file.source;
}

// Merge into an existing import of `source` with the same kind (type-only or not), else add one
// next to the lab import it came from. A sorted specifier list stays sorted.
function addImport(j, root, labPath, source, spec, typeOnly) {
  const existing = root
    .find(j.ImportDeclaration, { source: { value: source } })
    .filter((p) => (p.node.importKind === "type") === typeOnly)
    .filter((p) => !p.node.specifiers.some((s) => s.type === "ImportNamespaceSpecifier"));
  if (existing.size() > 0) {
    const specs = existing.get().node.specifiers;
    const dup = specs.some((s) => s.imported && s.imported.name === spec.imported.name && s.local.name === spec.local.name);
    if (dup) return null;
    const wasSorted = specs.every((s, i) => i === 0 || byName(specs[i - 1], s) <= 0);
    specs.push(spec);
    if (wasSorted) specs.sort(byName);
    return null;
  }
  const decl = j.importDeclaration([spec], j.stringLiteral(source));
  decl.importKind = typeOnly ? "type" : "value";
  j(labPath).insertBefore(decl);
  return decl;
}

function byName(a, b) {
  const name = (s) => (s.imported || s.local).name;
  return name(a).localeCompare(name(b), "en");
}

function isExported(j, root, name) {
  return root.find(j.ExportSpecifier, { local: { name } }).size() > 0;
}

function renameReferences(j, root, from, to) {
  root.find(j.Identifier, { name: from }).forEach((p) => {
    const parent = p.parent.node;
    if (parent.shorthand && parent.key === p.node) {
      parent.shorthand = false; // { TabsNext } becomes { TabsNext: Tabs }, keeping the key
      return;
    }
    const isKey = parent.key === p.node && !parent.computed;
    const isMember = /MemberExpression$/.test(parent.type) && parent.property === p.node && !parent.computed;
    const isQualified = parent.type === "TSQualifiedName" && parent.right === p.node;
    if (!isKey && !isMember && !isQualified) p.node.name = to;
  });
  root.find(j.JSXIdentifier, { name: from }).forEach((p) => {
    const parent = p.parent.node;
    if (parent.type === "JSXAttribute" || (parent.type === "JSXMemberExpression" && parent.property === p.node)) return;
    p.node.name = to;
  });
}

module.exports = transform;
module.exports.parser = "tsx";
