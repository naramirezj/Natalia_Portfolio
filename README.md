# Natalia Portfolio
React + Tailwind based portfolio. Showcasing my experience and projects. Check it out: https://nataliaramirezjimenez.com/
## Local development

```sh
npm install
npm run dev
npm run build
```

Routes: `/`, `/engineering`, `/writing`, `/writing/beyond-accuracy`, `/art`, `/awards`, `/about`.
Production hosting must rewrite unknown routes to `index.html` for React Router deep links.

## Add art or photography

From this repository, import a local image:

```sh
npm run art:add -- "/absolute/path/photo.jpg" "Evening light" "Photography" "Warm evening light falling across a city street" 2026 "An evening walk through the city."
```

Use `Paintings` or `Photography`. JPEG, PNG, WebP, and AVIF are supported, up to 15 MB. Prefer compressed web images. The command copies the original into `public/gallery/` under a unique filename and appends its title, category, alt text, optional year, and optional display description to `public/gallery/manifest.json`. Review `/art`, then commit both the image and manifest and deploy through your existing hosting workflow. This is a repository import workflow, not a browser upload service; visitors cannot modify the collection. Edit the manifest to change captions, reorder, or remove entries. Keep descriptive alt text for accessibility. No sample art is presented as your work.

## Editing content

- Navigation: `src/data/siteNavigation.js` (legacy `navLinks` re-exports remain compatible).
- Career: `src/data/experience.js`.
- Projects and toolkit: `src/constants/index.js`.
- Essay: `src/pages/Essay.jsx`. This is an editorial draft for review; calculator and scenarios are illustrative, not research findings.
- Shared appearance: design tokens and portfolio styles in `src/index.css`.

## Chat assistant

The existing assistant calls `${VITE_AGENT_API_URL}/api/chat`, defaulting to `http://localhost:8080`. Run the backend using `agent-server/README.md`. Set `VITE_AGENT_API_URL` to your deployed HTTPS backend for production and configure its allowed frontend origin. API keys belong only on the backend. The frontend displays an unavailable message when the backend cannot be reached; frontend build validation does not verify live AI responses.

## Change gallery titles and descriptions

All display images are in `public/gallery/`. Your original source folder is `/Users/nataliaramirez/Desktop/PortfolioPhotos/`; originals are not moved by the importer. Use `npm run art:add` above to register a new image, or provide a source folder path for a batch import. Simply copying an image into the gallery does not add its manifest entry.

Edit `public/gallery/manifest.json`. Each image has these fields:

```json
{
  "title": "Oslo at sunset",
  "category": "Photography",
  "alt": "The Oslo Opera House and waterfront beneath a golden evening sky.",
  "year": "",
  "src": "/gallery/osloopera.jpg",
  "description": "Your caption or story about this photograph."
}
```

`title` is the visible name. `description` is the visible caption on the card and in the enlarged viewer; leave it empty to hide it. `alt` describes the image for screen readers. Keep `src` unchanged when editing captions. Use `Paintings` for artwork or `Photography` for photos. JSON needs double quotes and commas between entries; do not add a comma after the last field. Refresh `/art` after saving the manifest.

## College writing and conference talks

The `/writing` page includes three college works with original PDFs, two conference workshop summaries, and the interactive research notebook. Entries and summaries live in `src/data/writing.js`; downloadable papers live in `public/writing/`.

The neuroscience paper retains its coauthor credit. The Keynote file is another version of the 2025 talk, not an extra entry. Both presentation sources contain confidentiality labels in their contents or template, so the source decks are not copied into `public/`. Talks currently appear as summaries without slide downloads. Add `slidesUrl` or `recordingUrl` only for materials approved for sharing. The 2026 talk uses its year because the numeric cover date is ambiguous.

## Deploy the static frontend to Hostinger

This workflow is for an existing custom HTML/static website managed through Hostinger File Manager. Hostinger's managed Node.js/Git deployment uses a different workflow.

1. Run `npm run build` in the repository. Vite reads the local production environment at build time. The frontend's `VITE_AGENT_API_URL` must point to the deployed HTTPS chatbot backend; API keys stay on the backend.
2. Package the **contents** of `dist/`, including its hidden `.htaccess`, into a ZIP. `index.html` must be at the ZIP root, alongside `assets/`, `gallery/`, `about/`, and `writing/`.
3. In Hostinger hPanel, open **Websites**, manage the portfolio's domain, and open **File Manager**. Open that domain's `public_html` directory.
4. Download a backup of the current website, including its `.htaccess`, before replacing files. Preserve `.well-known` and any host-managed or unrelated files. Review existing `.htaccess` rules; retain domain/HTTPS redirects and add this project's SPA fallback after those redirects.
5. Upload and extract the build ZIP inside `public_html`, allowing replacement of the previous frontend's matching files. If extraction creates a subfolder, move its contents up: the final path must be `public_html/index.html`, not `public_html/dist/index.html`. Remove a previous default `index.php` only if it is the old site's entry file; it may otherwise take precedence over `index.html`.
6. Confirm `public_html/.htaccess` includes the route fallback from `public/.htaccess`. If File Manager has a **Deploy** button, click it after reviewing the changes. Older File Manager versions apply saved changes directly.
7. Open the HTTPS domain in a private window. Test `/engineering`, `/writing`, `/writing/beyond-accuracy`, `/art`, `/awards`, and `/about`, including a refresh on each route. Check image viewing, PDF links, and a chatbot question. Clear Hostinger/CDN/browser caches if the previous version remains visible.
8. Remove the uploaded ZIP from the public directory after extraction. Keep your backup downloaded locally rather than accessible under `public_html`.

The ZIP deploys only the frontend. The chatbot remains on Render. Deploy the updated `agent-server/knowledge/` changes to that backend separately, using the correct branch, and ensure its `FRONTEND_ORIGIN` matches the live site's origin (including `www` if used). Pushing a branch alone does not update Hostinger unless you have configured Git-based deployment there.

Official Hostinger references:
- https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/
- https://www.hostinger.com/support/1583307-how-to-create-an-htaccess-file-at-hostinger/
