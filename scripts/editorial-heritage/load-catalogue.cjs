// Test-only adapter for the repository's server TypeScript/JSON catalogue.
const fs = require("node:fs"),
  path = require("node:path"),
  ts = require("typescript");
module.exports = function readModule(relative, root = process.cwd()) {
  const cache = new Map();
  function read(file) {
    if (!path.extname(file)) file += ".ts";
    if (file.endsWith(".json"))
      return JSON.parse(fs.readFileSync(file, "utf8"));
    if (cache.has(file)) return cache.get(file).exports;
    const module = { exports: {} };
    cache.set(file, module);
    const js = ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
    }).outputText;
    const local = (id) =>
      id === "server-only"
        ? {}
        : id.startsWith("@/")
          ? read(path.join(root, id.slice(2)))
          : id.startsWith(".")
            ? read(path.resolve(path.dirname(file), id))
            : require(id);
    new Function("require", "exports", "module", js)(
      local,
      module.exports,
      module,
    );
    return module.exports;
  }
  return read(path.join(root, relative));
};
