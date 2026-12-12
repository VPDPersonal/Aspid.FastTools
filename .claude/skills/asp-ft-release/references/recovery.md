## Release failed

Read the failed step: `gh run view <id> --log-failed`. Then:

- **The job `Preflight`, a `CI / …` job or `release` failed.** Only the `v<version>` tag is out: the push of the tags is atomic.
  1. Report the cause.
  2. A transient cause (network, Unity license): ask, then run `gh run rerun <id> --failed`.
     It keeps the finished jobs. Go to "Phase 3" when the run ends.
  3. Preflight says the commit is not in `main`: there is nothing to fix in `main`. The tag is on the wrong commit.
     Merge that commit into `main` with a PR. Then go to step 5 with the merge commit.
  4. Any other cause: the fix goes to `main` in a separate PR.
  5. After the fix, ask before you delete the tag: `git push origin :refs/tags/v<version>`, `git tag -d v<version>`.
  6. Resume Phase 2 from the release candidate checks with the merge commit of that PR, including the upload comparison for Stable.
- **Only the job `GitHub release` failed.** The tags and the channel branch are out.
  1. Run `gh run rerun <id> --failed`. It runs only that job. Go to "Phase 3" when the run ends.
     Do not rerun the whole run: preflight would refuse the UPM and skills tags that the first run already published.
  2. It fails again → ask, then create the release by hand.
     The command is in the comment above the job in `release.yml`.

## Stable PR merged before the Asset Store publication

Ask the user to choose the recovery. The README and site can point to the new tag before it exists.

- Keep the normal order by reverting the release commit through a PR. The notes return to `[Unreleased]`.
  Restart with Phase 1 once main is restored.
- Publish to GitHub first only when the user explicitly approves the exception. Record the intended Store candidate
  and verify its package against the release SHA, then continue with the tag approval in Phase 2.
