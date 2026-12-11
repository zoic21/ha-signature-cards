#!/usr/bin/env bash
# Run after the bundle, tests, and HACS checks have passed.
set -euo pipefail

tag="v${VERSION:?Missing validated package version}"
assets=(dist/ha-signature-cards.js dist/ha-signature-editor.js)

if [[ "$GITHUB_REF" == refs/tags/* && "${GITHUB_REF#refs/tags/}" != "$tag" ]]; then
  echo "The Git tag does not match package.json ($tag)." >&2
  exit 1
fi

if [[ "$GITHUB_EVENT_NAME" == push && "$GITHUB_REF" == refs/heads/main &&
      -n "${PREVIOUS_COMMIT:-}" && "$PREVIOUS_COMMIT" != 0000000000000000000000000000000000000000 ]]; then
  git cat-file -e "$PREVIOUS_COMMIT^{commit}"
  if git cat-file -e "$PREVIOUS_COMMIT:package.json" 2>/dev/null; then
    old_version=$(git show "$PREVIOUS_COMMIT:package.json" | jq -er .version)
    if [[ "$VERSION" == "$old_version" ]]; then
      echo "Package version is unchanged."
      exit 0
    fi
  fi
fi

if git rev-parse --verify --quiet "refs/tags/$tag" >/dev/null; then
  if [[ "$(git rev-parse "$tag^{commit}")" != "$(git rev-parse HEAD)" ]]; then
    echo "$tag belongs to a different commit." >&2
    exit 1
  fi
fi

release_args=()
if [[ "$VERSION" == *-* ]]; then release_args+=(--prerelease); fi

if release_info=$(gh release view "$tag" --json isDraft,assets); then
  downloaded=$(mktemp -d)
  trap 'rm -rf "$downloaded"' EXIT
  for asset in "${assets[@]}"; do
    name=${asset##*/}
    if jq -e --arg name "$name" 'any(.assets[]; .name == $name)' <<<"$release_info" >/dev/null; then
      gh release download "$tag" -p "$name" -D "$downloaded"
      cmp "$asset" "$downloaded/$name"
    else
      gh release upload "$tag" "$asset"
    fi
  done
  if jq -e .isDraft <<<"$release_info" >/dev/null; then
    gh release edit "$tag" --draft=false "${release_args[@]}"
  fi
else
  gh release create "$tag" "${assets[@]}" --target "$(git rev-parse HEAD)" \
    --title "$tag" --generate-notes "${release_args[@]}"
fi
