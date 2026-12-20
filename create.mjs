import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const [name, directory, ...extra] = process.argv.slice(2);
if (!name || !/^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(name) || extra.length) {
  console.error(
    "Usage: npm run create:script -- MyWidget [directory]\nName: 1 to 40 characters. Start with an ASCII letter; use only ASCII letters, digits, hyphens, and underscores.",
  );
  process.exit(1);
}

const target = resolve(directory ?? `../${name}`);
try {
  mkdirSync(target);
} catch (error) {
  console.error(`Could not create ${target}: ${error.message}`);
  process.exit(1);
}

// Keep local files such as .env and build output out of generated projects.
const files = [
  ".agents/skills/release/SKILL.md",
  ".github/workflows/check.yml",
  ".github/workflows/release.yml",
  ".gitignore",
  "AGENTS.md",
  "LICENSE",
  "README.md",
  "biome.json",
  "docs/index.html",
  "mise.toml",
  "package.json",
  "package-lock.json",
  "scripts/package-scriptable.ts",
  "src/__NAME__.ts",
  "test/package.test.ts",
  "test/widget.test.ts",
  "tsconfig.json",
];

for (const file of files) {
  const source = readFileSync(join(import.meta.dirname, "template", file), "utf8");
  const dest = join(target, file.replaceAll("__NAME__", name));
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(
    dest,
    source.replaceAll("__SLUG__", name.toLowerCase()).replaceAll("__NAME__", name),
    { flag: "wx" },
  );
}

console.log(`Project created in ${target}\nRun npm ci && npm test in that directory.`);
