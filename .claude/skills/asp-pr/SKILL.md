---
name: asp-pr
description: Create, update, mark ready, or merge GitHub pull requests in Aspid style. Verify the target worktree and repository rules, and attach existing visual evidence when useful.
allowed-tools: Bash(git branch -m:*) Bash(git switch -c:*) Bash(git push -u origin HEAD) Bash(git diff:*) Bash(git log:*) Bash(gh pr create:*) Bash(gh pr edit:*) Bash(gh pr view:*) Bash(gh pr ready:*) Bash(gh pr checks:*) Bash(sh ${CLAUDE_SKILL_DIR}/scripts/*)
---

# Aspid PR

Create new pull requests as drafts. Treat **ready** and **merge** as separate actions:
marking ready does not authorize merge or auto-merge. Do not change the base, status,
labels, remote, or unrelated work without a reason in the request.

## Bind to the intended worktree

Pass the target worktree explicitly, even when running from a globally installed skill:

```sh
sh "$skill_dir/scripts/ctx.sh" "$worktree"
```

Set `skill_dir` to the absolute directory of the loaded skill (Claude can use
`CLAUDE_SKILL_DIR`). Check `REPO`, `CUR`, `BASE`, and the PR number before writing.
`PR unknown` means lookup failed: verify with `gh pr view/list` in the same worktree.
With `PR merged` or `PR closed`, do not create another PR from that branch unless asked.
With `CANDIDATES`, clarify the base. On main or detached HEAD use `asp-branch`.
When `DIRTY`, use `asp-commit` only for changes in scope, then refresh context.
Check that the PR does not include unrelated commits.

Read `AGENTS.md`, `.claude/asp-pr.md`, and the PR template for repo-specific scopes,
labels, and review requirements. Use the repo template when one exists.

## Open or update

- Write an English Conventional Commits title (72 characters max, no emoji or final
  period). Use only repo-defined scopes. Before pushing, run
  `sh "$skill_dir/scripts/check-length.sh" "$title"`.
- Default body: **Why** (the problem), **What** (up to five short bullets), and
  **Verification** (checks actually run). Add a breaking-change warning or reviewer
  action only when needed. Preserve the user's text when editing.
- From the intended worktree, push the intended branch and use
  `gh pr create --draft --base "$base" --title "$title" --body-file "$body"`
  or edit the existing PR by number. If working outside the repo, pass `-R "$repo"`;
  on create also pass `--head` and `--base`. For forks, confirm the destination repo
  and use the fork owner's qualified head.
- Verify URL, draft status, and body with `gh pr view`. If an attachment command
  exits nonzero, check whether the PR already exists before retrying.

## Visual changes

Use **Before / After** under comparable conditions, or **Result** for a new feature.
Use a PNG for static UI and a short recording when motion matters. For Unity
Inspector or EditorWindow, use the `asp-unity-capture` skill directly if available,
or use existing files. The named `unity-capture` agent is not required. Do not
invent evidence or upload media outside the intended audience.
See [media](references/media.md) for attachment handling.

## Ready, review, and merge

- `gh pr ready <N>` changes draft status only.
- Merge only when explicitly requested, using a separate `gh pr merge` command.
  Verify the head, required checks, reviews, and discussions first; follow the
  repo's merge method. Do not turn on auto-merge while required checks are unverified.
- For an authorized, repo-configured review loop, see [review loop](references/review-loop.md).
- For stacks, use the configured `gh-stack` workflow. Follow repo rules for epic
  bases and submodule updates without folding unrelated changes into the PR.
