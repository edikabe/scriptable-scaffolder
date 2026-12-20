const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("the shareable file contains the current widget and its Scriptable settings", () => {
  const read = (name) =>
    fs
      .readFileSync(path.join(__dirname, "..", "build", name), "utf8")
      .replace(/\r\n/g, "\n");
  const name = "__NAME__";
  const bundle = JSON.parse(read(`${name}.scriptable`));
  const [, , icon, ...lines] = read(`${name}.js`).split("\n");
  assert.equal(bundle.name, name);
  assert.equal(bundle.always_run_in_app, false);
  assert.deepEqual(bundle.share_sheet_inputs, []);
  assert.equal(
    icon,
    `// icon-color: ${bundle.icon.color}; icon-glyph: ${bundle.icon.glyph};`,
  );
  assert.ok(
    bundle.script.includes(
      fs
        .readFileSync(path.join(__dirname, "..", "LICENSE"), "utf8")
        .replace(/\r\n/g, "\n")
        .trim(),
    ),
  );
  assert.ok(
    bundle.script === lines.join("\n"),
    "Run npm run package:scriptable after editing the widget",
  );
});
