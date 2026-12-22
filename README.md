# n1wream — Dreamcore artist website

A responsive one-page artist portfolio built with plain HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a browser.

## Deploy on Render
1. Create a GitHub repository and upload the files in this folder.
2. In Render, choose **New → Static Site** and connect the repository.
3. Render can detect `render.yaml` automatically. If configuring manually:
   - Build command: leave empty
   - Publish directory: `.`
4. Deploy.

## Content notes
- Artist biography is adapted from the n1wream SubmitHub EPK.
- Release links currently open YouTube Music search results for the exact artist/title, rather than claiming unverified direct track URLs.
- Replace the search URLs with canonical track URLs if you have the exact YouTube Music links.
- Hero/interlude photos load from Unsplash; Google Fonts are loaded remotely.

## Files
- `index.html` — page structure and content
- `style.css` — responsive dreamcore styling and motion
- `script.js` — year and cursor glow
- `render.yaml` — Render Static Site configuration
