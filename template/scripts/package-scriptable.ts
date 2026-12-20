const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const name = "__NAME__";
const source = fs.readFileSync(path.join(root, "build", `${name}.js`), "utf8");
// Scriptable stores icon settings in the JS header locally and in JSON on export.
const header = source.match(
  /^\/\/ Variables used by Scriptable\.\r?\n\/\/ [^\n]*\n\/\/ icon-color: ([^;]+); icon-glyph: ([^;]+);\r?\n/,
);
if (!header) throw new Error(`Unrecognized Scriptable header in ${name}.js`);

const bundle = {
  always_run_in_app: false,
  icon: { color: header[1], glyph: header[2] },
  name,
  script: source.slice(header[0].length),
  share_sheet_inputs: [],
};
fs.writeFileSync(
  path.join(root, "build", `${name}.scriptable`),
  `${JSON.stringify(bundle, null, 2)}\n`,
);
