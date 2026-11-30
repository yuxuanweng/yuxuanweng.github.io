# Yuxuan Weng — academic homepage

A lightweight, responsive academic homepage for GitHub Pages. The site uses plain HTML, CSS, JavaScript, and JSON, so there is no build step.

## Before publishing

1. In `index.html`, replace `your.email@ust.hk` with your current email.
2. Add your introduction inside the marked introduction area.
3. Replace the portrait placeholder with your own image.
4. Add your experience to the timeline.
5. Update football details in the `Beyond Research` section.
6. Add a CV PDF and change the `CV` link to its file path.
7. Review `data/publications.json` against Google Scholar.

## Publication format

Edit `data/publications.json`. Each publication has:

```json
{
  "year": "2026",
  "title": "Paper title",
  "authors": ["Yuxuan Weng", "Coauthor"],
  "venue": "Venue, year",
  "links": [
    { "label": "Paper", "url": "https://example.com" }
  ]
}
```

## Publish with GitHub Pages

1. Create a public repository named `wengyx97.github.io`.
2. Upload everything in this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder.
6. Visit `https://wengyx97.github.io/` after deployment finishes.

## Local preview

Serve this folder through any simple local web server. Opening `index.html` directly will not load `data/publications.json` in some browsers.
