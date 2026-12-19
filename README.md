# GitHub Pages workflow demo

This folder is a deliberately simple static website for learning the GitHub Pages
publishing workflow. It has no build step and no package dependencies.

## Preview locally

Open `index.html` directly in a browser, or run a local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to GitHub Pages

1. Create the repository on GitHub.
2. Keep the repository private only if your GitHub plan supports Pages from a
   private repository.
3. Push this folder to the repository's `main` branch.
4. Open **Settings > Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select `main` and `/ (root)`, then save.
7. Wait for the Pages deployment and open the generated URL.

## Important privacy limit

GitHub Free personal accounts cannot publish Pages from a private repository.
GitHub Pro can keep the source repository private while publishing a public
Pages website. GitHub Enterprise Cloud organizations can publish a private
Pages website.
