# Deploy as-is: first deploy to GitHub Pages

This site had never been deployed. The first deploy is the repository's
current code, unchanged.

## What was added (deployment config only)

- `.github/workflows/deploy-pages.yml` — on push to `main` (and manual
  dispatch) runs `npm ci`, `npm run lint` and `npm run build` as gates, then
  publishes the static export to GitHub Pages via `actions/deploy-pages`.
- `.nojekyll` — GitHub Pages must not run Jekyll over the export, because
  Next.js emits underscore-prefixed assets (`_next/`) that Jekyll skips.
  The workflow also writes `.nojekyll` into the published `out/` artifact.

## Assumptions taken from `next.config.ts`

- `output: "export"` → `next build` writes the site to `out/`.
- `trailingSlash: true` → directory-style URLs, which Pages serves natively.
- No `basePath` set → the site is served from the root of the Pages host. If
  it is later served from a project sub-path, set `basePath` to match.

## One-time repository setting

Under Settings → Pages, the Source must be **GitHub Actions**. This is a
repository setting outside the code; the workflow cannot enable it itself.

No application source file was modified by this change.
