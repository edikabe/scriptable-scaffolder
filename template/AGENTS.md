# __NAME__

## Build

Edit `src/__NAME__.ts`, not the compiled files. Use `mise run transpile` (or `npx tsc` after `npm ci`) for JavaScript only, or `npm run build` for both the JavaScript and the shareable Scriptable package. Attach the files in `build/` to GitHub releases instead of committing them.

## Release

Follow the [release skill](.agents/skills/release/SKILL.md) when choosing a version bump, preparing a release, or publishing to GitHub.
