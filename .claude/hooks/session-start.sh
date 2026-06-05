#!/bin/bash
# SessionStart hook: install the anthropics/skills collection into
# .claude/skills so all 17 skills are available in web sessions.
# Runs synchronously and is idempotent (safe to re-run).
set -euo pipefail

# Only run in the Claude Code on the web / remote environment.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

SKILLS_DIR="${CLAUDE_PROJECT_DIR:-$PWD}/.claude/skills"
MARKER="$SKILLS_DIR/.installed-from-anthropics-skills"

# Skip if already installed in this (cached) container.
if [ -f "$MARKER" ]; then
  exit 0
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# Shallow clone keeps this fast; fonts/PDF binaries come along for free.
git clone --depth 1 https://github.com/anthropics/skills.git "$tmp" >&2

mkdir -p "$SKILLS_DIR"
cp -r "$tmp"/skills/* "$SKILLS_DIR"/
date -u +"installed %Y-%m-%dT%H:%M:%SZ from anthropics/skills@$(git -C "$tmp" rev-parse --short HEAD)" > "$MARKER"

echo "Installed $(find "$SKILLS_DIR" -maxdepth 1 -mindepth 1 -type d | wc -l) skills into .claude/skills" >&2
