# Scriptable Scaffolder

Create an iOS widget project for [Scriptable](https://scriptable.app) based on [NaolibGO](https://github.com/edikabe/naolibgo), without its data, settings, or network calls. The generator needs only Node.js 22.18+ and npm. There is nothing to install in this repository.

## Create a script

From this repository:

```sh
npm run create:script -- MyTides
cd ../MyTides
npm ci
npm run lint
npm test
```

By default, the project is created **next to** this repository. To choose another location, pass a second argument, for example `npm run create:script -- MyTides ../my-tides`. The parent directory must exist, and the generator will not write into an existing directory. The script name must start with an ASCII letter. It can contain up to 40 ASCII letters, digits, hyphens, and underscores.

Open `src/MyTides.ts`: the example displays the widget parameter text and offers an in-app preview. Replace the message and layout with your own logic, then update `test/widget.test.ts`. Running `npm test` compiles the script, builds `build/MyTides.scriptable`, and tests both the simulated widget and its package. The project includes GitHub Actions checks for branches and pull requests, tag-based releases for Scriptable files, and an iPhone installation page you can customize for GitHub Pages.

The generated project also includes an `AGENTS.md` with build instructions and a release skill at `.agents/skills/release/SKILL.md`.

The generated project is standalone. The generator does not create a remote repository, and later template changes do not affect projects you have already generated.

## Update the template

- Edit the files in `template/`. `__NAME__` is the script name; `__SLUG__` is its lowercase npm name.
- Add any new text file to the `files` list in `create.mjs`. This list prevents local files from being copied by accident.
- Run `npm test` from the repository root. The test generates a temporary project, runs `npm ci` (which may need npm registry access), lints and tests the project, then removes the temporary directory.

## Catalog

Open [docs/index.html](docs/index.html) in a browser. This static page needs no build step. You can publish it with GitHub Pages from the `main` branch, using the `/docs` folder.

To add a script **after releasing it**, duplicate the `<article>` block in `.gallery`, update the title, description, and links, then replace the contents of `.preview` with an illustration or screenshot (`<img src="my-tides.png" alt="">`). The arrows and counter appear when there are two or more entries. Touch scrolling works without JavaScript.

[MIT License](LICENSE)
