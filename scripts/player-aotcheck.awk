# Count each expected field once. Duplicates and unknown fields invalidate the run.
BEGIN {
  total = split("preserved engine generic samplePattern samplePatternInstance", fields)
  for (i = 1; i <= total; i++) expected[fields[i]] = 1
}
{
  start = index($0, "AOTCHECK ")
  if (!start) next
  message = substr($0, start + length("AOTCHECK "))
  split(message, parts)
  if (message ~ /^DONE[[:space:]]*$/) done++
  if (parts[1] == "required") {
    field = parts[2]
    if (!(field in expected) || ++seen[field] != 1) invalid = 1
    else if (parts[3] == "ok") passed++
  }
  if (parts[1] == "reference" && parts[2] == "plain") {
    plain++
    plain_ok = parts[3] == "ok"
  }
}
END {
  if (done != 1) {
    print "no-run"
    exit 1
  }
  printf "%d/%d", passed, total
  if (invalid) printf " invalid"
  if (need_plain && (plain != 1 || !plain_ok)) printf " plain-failed"
  printf "\n"
  if (invalid || passed != total || (need_plain && (plain != 1 || !plain_ok))) exit 1
}
