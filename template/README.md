# __NAME__

An iOS widget for [Scriptable](https://scriptable.app). It displays the widget parameter text, or “Hello!” if you leave it blank.

## Development

Use Node.js 22.18 or later. If you use Mise, run `mise install` first.

```sh
npm ci
npm run lint
npm test
```

Edit `src/__NAME__.ts` and update `test/widget.test.ts`. Keep the three header lines and the license. The script must remain standalone, with no runtime imports. The tests simulate the in-app preview and several widget formats, including compact Lock Screen formats. Check the layout on an iPhone as well.

GitHub Actions runs lint and tests on branch pushes and pull requests. With Mise, `mise run fix` formats the code and applies safe Biome fixes.

## Try it on iPhone

Run `npm run build` to create `build/__NAME__.js` and `build/__NAME__.scriptable`. Do not commit `build/`. Transfer the `.scriptable` file to your iPhone. In **Files**, touch and hold the file, choose **Share → Scriptable**, and confirm the import after backing up any customized copy. Run the script in the app to preview the widget.

On a Mac with Scriptable’s iCloud Drive folder already available, run `mise run deploy-test` after `npm ci`. It compiles the script and deploys an orange `__NAME__-testing.js` alongside your other scripts. After iCloud syncs, select `__NAME__-testing` in Scriptable on your iPhone. Rerunning the task replaces only a test copy created by this task; it refuses to overwrite an unrelated script.

## Publish on GitHub

1. On `main`, choose the next version: `patch` for a fix, `minor` for a backward-compatible feature, or `major` for a breaking change. Check that the target tag does not exist locally or on `origin`.
2. Run `npm version patch --no-git-tag-version`, replacing `patch` with the release type you chose. Check that `package.json` and `package-lock.json` have the same version, then run `npm run lint` and `npm test`.
3. Commit the changes and create the matching annotated tag. For example, for version 0.1.1:

   ```sh
   git tag -a v0.1.1 -m "__NAME__ v0.1.1"
   git push --atomic origin main refs/tags/v0.1.1
   ```

4. The tag triggers the [Release](.github/workflows/release.yml) workflow, which checks the project again. Once it finishes, check the **Releases** tab to confirm that the release is published and includes `__NAME__.scriptable` and `__NAME__.js`. Nothing is published to the npm registry.

To offer a **public installation page**, replace `YOUR-ACCOUNT/YOUR-REPOSITORY` in [`docs/index.html`](docs/index.html) with the path to your GitHub repository. Update the description and steps for your widget, then configure GitHub Pages to publish from the `/docs` folder on `main`. Check the download link after publishing your first release.

[MIT License](LICENSE)
