#!/usr/bin/env bash
# Remembers which lesson code already passed CI, so CI tests only changed code.
#
#   ci-pass.sh todo <lang>              print the lessons whose <lang> code has no pass marker
#   ci-pass.sh mark <lang> <lesson>...  write pass markers after the tests passed
#
# A marker is a file named after a hash of the tracked files that the tests read.
# CI keeps the marker folder (.ci-pass/) in the GitHub Actions cache.
# Set CI_FORCE=1 to treat every lesson as changed.
set -euo pipefail

mode=$1
lang=$2
shift 2
store=".ci-pass/$lang"
mkdir -p "$store"

# The files whose content decides the test result of one lesson in one language.
inputs() {
  local lesson=$1
  echo "lessons/$lesson/$lang"
  echo "scripts/ci-pass.sh"
  if [ "$lang" = rust ]; then
    echo Cargo.toml
    [ -f Cargo.lock ] && echo Cargo.lock
  fi
  return 0
}

fingerprint() {
  # `git ls-files -s` lists the blob hash of every tracked file, so equal output means equal content.
  inputs "$1" | xargs git ls-files -s -- | sha256sum | cut -c1-16
}

case $mode in
  todo)
    for dir in lessons/*/"$lang"; do
      [ -d "$dir" ] || continue
      lesson=$(basename "$(dirname "$dir")")
      if [ "${CI_FORCE:-0}" = 1 ] || [ ! -e "$store/$lesson-$(fingerprint "$lesson")" ]; then
        echo "$lesson"
      fi
    done
    ;;
  mark)
    for lesson in "$@"; do
      touch "$store/$lesson-$(fingerprint "$lesson")"
    done
    ;;
  *)
    echo "unknown mode: $mode" >&2
    exit 2
    ;;
esac
