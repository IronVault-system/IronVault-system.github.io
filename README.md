# IronVault website

Standalone static website for the IronVault project, ready for GitHub Pages.
It has its own Git repository and no build step, external fonts, CDNs, or
trackers.

## Preview locally

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

## Publish to GitHub Pages (separate repository)

This repository is published at
<https://github.com/IronVault-system/IronVault-system.github.io> and deployed
with GitHub Pages at <https://ironvault-system.github.io/>.

`assets/site-config.js` points repository links at
<https://github.com/IronVault-system/ironvault>. Links marked with
`data-repo-link` are hidden if the URL is empty.

GitHub Pages is configured to build with **GitHub Actions**; the workflow at
`.github/workflows/pages.yml` uploads the static site and deploys it on pushes
to `main`.

The site lives in its own repository so the main IronVault source repository
stays focused on the backup system and the website can be versioned/deployed
independently. No secrets or build artifacts are committed here.

## Files

- `index.html` — landing page: features, architecture, quick install, security boundaries.
- `docs.html` — documentation overview (installation, configuration, web UI, hooks/snapshots, recovery, limitations, commands).
- `assets/style.css`, `assets/app.js` — responsive styling, theme toggle, copy buttons, repo-link wiring.
- `assets/logo.svg` — project mark.
- `assets/screenshots/` — Windows desktop app, restored Windows disk, Live Recovery GUI, and the 2 GiB randomized-disk and MySQL 8.4.7 structured-data storage-test screenshots from VM test runs.
- `assets/diagrams/` — static SVG charts summarizing measured storage savings and backup/restore durations from the Windows storage tests.
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow.

## AI disclosure

The site includes an AI-assisted development disclosure on the home page,
documentation page, and 404 page, matching the `AI_DISCLOSURE.md` in the main
project repository.
