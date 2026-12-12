## Asset Store upload

The user signs in, uploads, submits and publishes the **Stable** release.

- **Order:** the stable version reaches GitHub only after the Asset Store publishes it. A merge of the release PR
  already switches the READMEs and the site to `#upm` and the Release badge (`set-version.sh`, `docs.yml`), while
  `upm` gets the version only with the tag. So the upload runs from the head of `chore/release-<version>` while the PR
  is open. The user merges the PR after the store publishes the version, and "Phase 2" tags it at once.
- **Hold:** until the merge, no other PR that changes `Aspid.FastTools/Packages/tech.aspid.fasttools/`, `CHANGELOG.md`
  or `Website/i18n/ru/CHANGELOG.md` merges into `main`. Otherwise the merge commit, and so `upm/<version>` with the package
  `CHANGELOG.md` that `release.yml` generates from the root one, differs from the uploaded package.
- **Portal:** the UPM Publisher Portal (`https://cloud.unity.com/assetstore/publisher/products`), product `fastTools`
  (id 2333465, store page `https://assetstore.unity.com/packages/package/2333465`). The package technical name
  `tech.aspid.fasttools` is reserved there and must stay the `name` of `package.json`. The old portal
  (`publisher.unity.com`) serves `.unitypackage` assets only: do not upload FastTools there.
- **Tool:** Asset Store UPM Publishing Tools, `com.unity.upm-publishing-tools`. It is free, but it installs only for an
  account that has it in **My Assets** (`https://assetstore.unity.com/packages/package/5368745`): the registry refuses
  the download otherwise. It lives only in the upload project: never commit it to the dev project manifest, where it
  would fail the package resolve of every clone without that entitlement. Do not use the old Asset Store Tools
  (`com.unity.asset-store-tools`): their "Local UPM Package" uploads a `.unitypackage` to the old portal.
- **Editor version for uploads** is 2022.3.62f3, the package minimum and the first entry of `UNITY_VERSIONS` in `ci.yml`.
  The portal records the uploading Editor version and can report older supported versions as unsupported.
  Open the dev project with the version in `Aspid.FastTools/ProjectSettings/ProjectVersion.txt` to avoid rewriting
  its files in an older Editor.
- **Upload project:** a new project on 2022.3.62f3.
  1. Check out the exact head of `chore/release-<version>` in a fresh worktree and record its full SHA in the
     release PR. Run `node scripts/package-changelog.mjs v<version>` there. Copy the package from
     `Aspid.FastTools/Packages/tech.aspid.fasttools` into `Packages/tech.aspid.fasttools` of the upload project.
     Upload that copy as generated and record the SHA for every replacement upload.
  2. Install the Publishing Tools from **Window → Package Manager → My Assets → Asset Store UPM Publishing Tools → Install**.
- **Validator:** Validation Type **UPM**. Fix every failure first. A warning about types outside a namespace that names
  `ProfilerMarkerExtensionsForGenerator` stays: the generator finds that type by name. Put it into the submission
  notes and name that type.
- **Uploader:** the **UPM Packages** tab, **Upload** on `tech.aspid.fasttools`.
- **Portal, package metadata:** the compatible Unity versions (2022.3 and each Unity 6 line covered by `ci.yml`), the release notes (the version's CHANGELOG section) and the package information.
- **Submit** with **Manually publish**. Unity reviews in about five business days.
- **Rejected:** close the release PR without a merge. The fixes go to `main` in ordinary PRs, then "Phase 1" runs
  again: its notes are still under `[Unreleased]` on `main`. Keep the version if the portal takes a new upload of it,
  else take the next one. The rejected version never reaches `main` or a tag. With the same version, delete the old
  branch first, local and remote (`git branch -D chore/release-<version>`,
  `git push origin --delete chore/release-<version>`): "Phase 1" creates it again, and `gh pr view` by the branch
  name could find the closed PR. Use the number of the new PR from then on.
- **Approved:** the user clicks publish in the portal and checks the store page. Then, on the release branch, the date
  in the `## [<version>] — <date>` heading of both CHANGELOGs becomes the publication day. That date is the one
  expected difference between `upm/<version>` and the uploaded package, whose `CHANGELOG.md` keeps the upload day.
  From the repository root, run `node scripts/verify-release.mjs candidate <version> <upload-sha> <pr-head>`.
  The user merges the PR after that comparison passes. Phase 2 repeats it against the merge commit before tagging.
- **Check the install:** in a clean 2022.3.62f3 project, **My Assets → Aspid.FastTools → Install**. The package lands
  in the **Packages** list (not in `Assets/`), its **Samples** tab imports the samples, and the Test Runner lists no
  FastTools tests.
