# Iman Jasni — professional portfolio demo

This folder is a static professional portfolio based on the current career and
evidence-bank documents. It has no build step and no package dependencies.

The site now has:

- a shallow summary and branch map
- a shallow summary-to-subject branching map
- a long-form engineering philosophy page
- a central source and citation index
- a fusion and nuclear R&D chapter
- a dedicated Woodruff Engineering project chapter with source limits
- a combined undergraduate coursework hub for laser micromachining and engineering foresight
- a hopping-robot internship and experimental-R&D chapter
- a visual evidence gallery sourced from LinkedIn activity
- a target-first astrophotography archive with a reusable capture template
- a creative/astrophotography chapter
- a comprehensive skill atlas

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

## Content and privacy

The public page intentionally omits private phone and email details. The
WordPress export and source CV documents should not be committed to this public
repository.

## Add an astrophotography capture

Open `astro-data.js` and copy one existing capture object into the correct
target's `captures` array. Update the date, image path, iteration,
telescope/lens, camera, mount, exposure, processing and notes. The archive
layout is rendered by
`astro.js`, so no HTML changes are needed for each new image.

## Important GitHub Pages limit

GitHub Free personal accounts cannot publish Pages from a private repository.
GitHub Pro can keep the source repository private while publishing a public
Pages website. GitHub Enterprise Cloud organizations can publish a private
Pages website.
