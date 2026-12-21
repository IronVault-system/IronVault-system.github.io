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

1. Create a new GitHub repository (for example `ironvault-website`).
2. Set the repository URL in `assets/site-config.js`:

   ```js
   window.IRONVAULT_SITE = {
     repoUrl: "https://github.com/your-org/ironvault",
     docsRepoUrl: "https://github.com/your-org/ironvault"
   };
   ```

   Links marked with `data-repo-link` are hidden when the URL is empty.
3. Commit and push this repository (or add it as a remote):

   ```bash
   git remote add origin git@github.com:your-org/ironvault-website.git
   git push -u origin main
   ```
4. In the repository settings, set **Pages → Build and deployment** to
   **GitHub Actions**. The workflow at `.github/workflows/pages.yml` uploads
   the static site and deploys it to `https://your-org.github.io/ironvault-website/`
   (or your custom domain).

The site lives in its own repository so the main IronVault source repository
stays focused on the backup system and the website can be versioned/deployed
independently. No secrets or build artifacts are committed here.

## Files

- `index.html` — landing page: features, architecture, quick install, security boundaries.
- `docs.html` — documentation overview (installation, configuration, web UI, hooks/snapshots, recovery, limitations, commands).
- `assets/style.css`, `assets/app.js` — responsive styling, theme toggle, copy buttons, repo-link wiring.
- `assets/logo.svg` — project mark.
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow.
