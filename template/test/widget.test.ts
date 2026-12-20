const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const name = "__NAME__";
const js = fs.readFileSync(
  path.join(__dirname, "..", "build", `${name}.js`),
  "utf8",
);

for (const [widgetFamily, expectedTexts, expectedLines, expectedCentered] of [
  [null, [name, "Hello!"], undefined, false],
  ["small", [name, "Test"], undefined, false],
  ["accessoryRectangular", [name, "Test"], undefined, false],
  ["accessoryInline", ["Test"], 1, false],
  ["accessoryCircular", ["Test"], 1, true],
] as const) {
  test(`renders the widget for ${widgetFamily ?? "the in-app preview"}`, async () => {
    const runsInWidget = widgetFamily !== null;
    const texts: string[] = [];
    let preview = false;
    let centered = false;
    const label: {
      lineLimit?: number;
      minimumScaleFactor?: number;
      centerAlignText(): void;
    } = {
      lineLimit: undefined,
      minimumScaleFactor: undefined,
      centerAlignText() {
        centered = true;
      },
    };
    class ListWidget {
      addText(text: string) {
        texts.push(text);
        return label;
      }
      async presentSmall() {
        preview = true;
      }
    }
    await vm.runInNewContext(`(async () => {\n${js}\n})()`, {
      config: { runsInWidget, widgetFamily },
      args: { widgetParameter: runsInWidget ? " Test " : null },
      ListWidget,
      Script: {
        name: () => name,
        setWidget: (widget: unknown) => assert.ok(widget instanceof ListWidget),
        complete() {},
      },
    });
    assert.deepEqual(texts, expectedTexts);
    assert.equal(label.lineLimit, expectedLines);
    assert.equal(label.minimumScaleFactor, expectedLines ? 0.6 : undefined);
    assert.equal(centered, expectedCentered);
    assert.equal(preview, !runsInWidget);
  });
}
