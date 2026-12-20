---
name: release
description: Prepare or publish a GitHub release for __NAME__, choose a patch, minor, or major bump, and align the npm version with the Git tag.
---

# Release __NAME__

Use the [GitHub release procedure](../../../README.md#publish-on-github) from the repository root, with these approval and verification steps:

1. On `main`, review the changes to release and read the current version in `package.json`. Confirm the bump type and exact target version with the user **before** editing files.
2. Check that the target `vX.Y.Z` tag is free locally and on `origin`. Run only the confirmed version bump, and verify in the diff that `package.json` and `package-lock.json` both match the target.
3. Run the lint and tests in the README. Once both pass, commit the version bump with the intended changes and put the matching annotated tag on that commit. If the task is preparation only, stop here.
4. Push the branch and tag atomically **only after the user authorizes publication**. The tag starts the GitHub workflow; do not publish to the npm registry.
5. Wait for the workflow to succeed. Run `gh release view vX.Y.Z --json url,isDraft,assets` with the confirmed tag and verify that the release is not a draft and includes `__NAME__.js` and `__NAME__.scriptable`. Report the release URL.
