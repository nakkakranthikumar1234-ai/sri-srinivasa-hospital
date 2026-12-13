# Sri Srinivasa Hospital website

Static HTML/CSS/JS site. No build step.

## Structure
- `index.html` – all sections and SEO/structured data
- `style.css` – design tokens at the top (colours, fonts); Telugu-mode rules at the bottom
- `main.js` – mobile menu, open/closed status, form validation + WhatsApp hand-off
- `lang.js` – English / Telugu switcher (floating button, right side above the WhatsApp button)
- Videos: edit the "videos" section in `index.html` (comment inside explains how to add one).
- repository root – `logo.png` (English logo), `telugu-logo.jpg` (Telugu logo, shown in Telugu mode), `favicon.png` and hospital photos (JPG). Everything sits in the root.

## Language switch (English / Telugu)
- English text stays in `index.html`. Every translatable element has `data-i18n="key"` (or `data-i18n-attr="alt:key"` for alt/aria-label/title/placeholder).
- Telugu text lives in `lang.js` (object `TE`) under the same key.
- To translate something new: add `data-i18n="myKey"` in `index.html` and `myKey: "..."` in `lang.js`.
- The visitor's choice is remembered in the browser. A link ending in `?lang=te` opens the Telugu version directly (useful for WhatsApp / Google Business Profile links).
- Telugu fonts (Noto Sans Telugu, Noto Serif Telugu) load from Google Fonts only when Telugu text is shown.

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
- Have a Telugu speaker at the clinic proofread the Telugu text in `lang.js`.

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
- [ ] Language button switches English <-> Telugu; logo changes; no text overlaps at 360px, tablet and desktop widths
- [ ] Everything above still works in Telugu mode
