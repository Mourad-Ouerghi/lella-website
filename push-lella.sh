#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "This folder is not a Git checkout. Open the cloned lella-website folder and try again."
  exit 1
fi

git switch main
git add --all

if git diff --cached --quiet; then
  echo "No new file changes to commit. Checking whether main needs to be updated."
else
  git commit -m "Update LELLA website"
fi

git pull --rebase origin main
git push origin main

echo
echo "Done. The latest changes are on GitHub."
echo "If Netlify is connected to this repository, it will publish the update automatically."
