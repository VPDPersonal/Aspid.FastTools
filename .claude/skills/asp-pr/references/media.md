# Pull request media

Check local support with `gh pr create --help` or `gh pr edit --help` before using
`--attach`. If uploads are unavailable, report the limitation; don't use an
external host without permission.

- Keep media next to the body file and use matching relative paths:
  `![Before](./before.png)` and `--attach ./before.png`. HTML image tags are not
  rewritten. Videos can be appended as players, without alt text.
- A partial upload can return a failure after the PR was created or changed.
  Read the actual body with `gh pr view`, then attach only the missing files to
  the existing PR. Do not rerun creation.
- Compare matching UI states at the same scale. Disclose composed frames or
  other limitations. Do not present a composed cursor as recorded input.
