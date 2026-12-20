import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

test("generates and verifies a standalone project without overwriting an existing directory", (t) => {
  const tmp = mkdtempSync(join(tmpdir(), "scriptable-"));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const cwd = join(tmp, "My widget");
  const create = (name) =>
    execFileSync(process.execPath, ["create.mjs", name, cwd], { stdio: "pipe" });
  assert.throws(() => create("../Test"), /Usage/);
  create("MyTides");
  assert.throws(() => create("AnotherWidget"), /EEXIST/);

  const read = (file) => readFileSync(join(cwd, file), "utf8");
  assert.equal(JSON.parse(read("package.json")).name, "mytides");
  const releaseSkill = ".agents/skills/release/SKILL.md";
  const agents = read("AGENTS.md");
  assert.ok(agents.includes(releaseSkill));
  assert.ok(agents.includes("src/MyTides.ts"));
  const skill = read(releaseSkill);
  assert.match(skill, /^name: release$/m);
  assert.match(skill, /MyTides\.js.*MyTides\.scriptable/);
  assert.doesNotMatch(agents + skill, /__NAME__|naolib/i);
  assert.match(read(".github/workflows/check.yml"), /^  pull_request:/m);
  assert.match(read(".github/workflows/release.yml"), /build\/MyTides\.scriptable/);
  const mise = read("mise.toml");
  assert.match(mise, /^\[tasks\.deploy-test\]$/m);
  assert.match(mise, /MyTides-testing\.js/);
  const page = read("docs/index.html");
  assert.match(page, /<html lang="en">/);
  assert.match(page, /releases\/latest\/download\/MyTides\.scriptable/);
  assert.doesNotMatch(page, /__NAME__|naolib/i);
  assert.doesNotMatch(read("src/MyTides.ts"), /naolib|monbus|nantes-mobilite|bus-tracker/i);

  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  for (const args of [["ci", "--no-audit", "--no-fund"], ["run", "lint"], ["test"]]) {
    execFileSync(process.execPath, [process.env.npm_execpath, ...args], {
      cwd, env, stdio: "inherit",
    });
  }
  assert.equal(JSON.parse(read("build/MyTides.scriptable")).name, "MyTides");
});
