# n1wream — digital portfolio

Static multi-page portfolio built with HTML5, CSS3 and vanilla JavaScript modules. No build step or server-side code is required.

## Pages

- `index.html` — home
- `about.html` — biography and project information
- `music.html` — release archive
- `videos.html` — YouTube archive (privacy-enhanced embeds, activated on click)
- `gallery.html` — image gallery with lightbox
- `contacts.html` — social links

## Local preview

Because the project uses JavaScript modules, open it through a local static server rather than `file://`.

For example, in the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing content

### Releases — `data/releases.js`

Add entries to the `releases` array:

```js
{
  title: "Exact release title",
  date: "YYYY-MM-DD",
  description: "Optional description",
  cover: "assets/covers/cover-file.jpg",
  links: {
    spotify: "https://...",
    yandex: "https://..."
  }
}
```

Use only verified release details and URLs. Remove platform keys you do not need.

### Videos — `data/videos.js`

Add a verified YouTube ID (the 11-character value from a real video URL):

```js
{ title: "Exact video title", description: "", youtubeId: "REAL_ID_HERE" }
```

The thumbnail is fetched from YouTube and the embedded player is loaded only after a visitor clicks the preview. No IDs are prefilled.

### Gallery — `data/gallery.js`

Copy photographs into `assets/images/`, then add:

```js
{ src: "assets/images/photo-01.jpg", alt: "Short factual description", caption: "Optional caption" }
```

### Social links — `data/socials.js`

Replace the empty `url` values with verified profile URLs. The labels can be edited independently.

### Biography — `about.html`

Replace `[PLACEHOLDER]` notes with confirmed information. The starter content intentionally avoids inventing personal facts.

### Main portrait

Place the artist portrait at `assets/images/artist.jpg`. Update `index.html` to replace the portrait placeholder with:

```html
<img src="assets/images/artist.jpg" alt="n1wream portrait">
```

## Cloudflare Pages deployment

1. Push the complete folder to a GitHub repository.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and production branch (usually `main`).
4. Framework preset: **None**.
5. Build command: leave empty.
6. Build output directory: `/` (repository root).
7. Deploy.

This is a static site: do not deploy it as a Worker and do not run `wrangler deploy` for this project.

## Notes

- Keep filenames and paths case-sensitive; Cloudflare Pages runs on Linux.
- All six pages share the same header and footer, rendered by `script.js`.
- If a page looks blank when opened directly as a local file, use a local static server.
- No release metadata, social URLs, YouTube IDs or artist photos are fabricated in this starter project.
