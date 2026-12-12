# Sri Srinivasa Hospital website

Static HTML/CSS/JS site. No build step.

## Structure
- `index.html` – all sections and SEO/structured data
- `style.css` – design tokens at the top (colours, fonts)
- Videos: edit the "videos" section in `index.html` (comment inside explains how to add one).
- `main.js` – mobile menu, open/closed status, form validation + WhatsApp hand-off
- repository root – `logo.png` (logo with hospital name), `favicon.png` (browser-tab icon) and hospital photos (JPG). Everything sits in the root, and `index.html` loads `style.css`, `main.js`, `logo.png` and the photos by plain file name.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy to GitHub Pages
1. Create a repository and push these files to the `main` branch (index.html at the repo root).
2. Repo Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<username>.github.io/<repo>/`.
4. After you have the final URL: add `<link rel="canonical" href="...">` and make `og:image` an absolute URL in `index.html`; add a `sitemap.xml` and submit it in Google Search Console; claim the Google Business Profile.

## To finish before launch
- If the hospital supplies a higher-resolution logo, replace `logo.png` (same file name).
- Replace the low-resolution photos with higher-resolution originals (same file names). Add consultation-room and lab photos.
- Confirm Sunday hours with the clinic and update `index.html` (timings section and `main.js`).
- Update the "4.8 / 460+ reviews" line from the live Google listing.

## Testing checklist
- [ ] Phone numbers dial on a mobile (header, hero, contact)
- [ ] WhatsApp floating button and form open chat with the right number and filled text
- [ ] Form errors show for empty name and invalid mobile numbers
- [ ] Open/closed badge matches the timings (test by changing system time)
- [ ] Menu works on a 360px-wide screen; no horizontal scrolling
- [ ] Keyboard Tab shows a visible focus ring on every control
- [ ] Google Maps link opens the correct location
- [ ] Lighthouse: Performance, Accessibility, SEO above 90
- [ ] Rich Results Test passes for the structured data
