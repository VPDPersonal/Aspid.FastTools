# Verify a published release

Use the repository root and fetch the explicit source, package and skills tags. Set `version`, `channel` and
`skills_channel` from the release before running these commands.

```sh
git fetch --no-tags origin "refs/tags/v$version:refs/tags/v$version" \
  "refs/tags/$channel/$version:refs/tags/$channel/$version" \
  "refs/tags/$skills_channel/$version:refs/tags/$skills_channel/$version"
node scripts/verify-release.mjs published "$version"
git ls-remote origin "refs/heads/$channel" "refs/heads/$skills_channel"
```

If a historical tag uses a different changelog generator, review that script and run the verifier with a trusted
copy of the matching generator in an isolated directory. The verifier never executes scripts supplied by a Git ref.

Check the moving branches separately. On a new release, verify that both point to the published subtree commits or
report that the channels already advanced. When revisiting an older release, announce which version the channels now
serve. The exact tags determine the verdict for that release.

For Stable, locate an open milestone and ask before closing it.

```sh
gh api 'repos/VPDPersonal/Aspid.FastTools/milestones?state=open&per_page=100' --jq '.[] | select(.title == "<version>" or .title == "v<version>") | .number'
gh api -X PATCH repos/VPDPersonal/Aspid.FastTools/milestones/<number> -f state=closed
```
