#!/usr/bin/env bash
# Run an already built player on a simulator owned by this invocation.
set -euo pipefail

app="$1" bundle_id="$2" timeout="$3"
device=

cleanup() {
  if [ -n "$device" ]; then
    xcrun simctl shutdown "$device" >/dev/null 2>&1 || true
    if ! xcrun simctl delete "$device" >&2; then
      echo "ios-sim: could not delete the temporary simulator $device" >&2
      return 1
    fi
  fi
}
trap 'status=$?; cleanup || status=1; exit "$status"' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

# Pick a runtime and model from Xcode's definitions. Existing devices are never candidates.
pair="$(xcrun simctl list --json | python3 -c '
import json, sys

catalog = json.load(sys.stdin)
runtimes = [r for r in catalog["runtimes"] if r["isAvailable"] and ".iOS-" in r["identifier"]]
runtimes.sort(key=lambda r: tuple(map(int, r["version"].split("."))), reverse=True)
for runtime in runtimes:
    types = runtime.get("supportedDeviceTypes", catalog["devicetypes"])
    phone = next((t for t in types if t["name"].startswith("iPhone")), None)
    if phone:
        print(phone["identifier"], runtime["identifier"])
        break
')"
if [ -z "$pair" ]; then
  echo "ios-sim: install an iOS Simulator runtime with an iPhone device type in Xcode" >&2
  exit 1
fi
read -r model runtime <<< "$pair"
name="FastTools PlayerBuildCheck $(uuidgen)"
created="$(xcrun simctl create "$name" "$model" "$runtime")"
if ! [[ "$created" =~ ^[[:xdigit:]]{8}-[[:xdigit:]]{4}-[[:xdigit:]]{4}-[[:xdigit:]]{4}-[[:xdigit:]]{12}$ ]]; then
  echo "ios-sim: create did not return a simulator UUID" >&2
  exit 1
fi
device="$created"

xcrun simctl boot "$device"
perl -e 'alarm shift; exec @ARGV' "$timeout" xcrun simctl bootstatus "$device" -b >/dev/null
xcrun simctl install "$device" "$app"
perl -e 'alarm shift; exec @ARGV' "$timeout" xcrun simctl launch --console-pty "$device" "$bundle_id"
