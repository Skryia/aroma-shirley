# Aroma Shirley — Static Website

A premium, fully static café website. Pure HTML, CSS, JavaScript (+ jQuery),
Font Awesome and Google Fonts. **No build step. No npm. No framework.**
Drop the files on any static host (GitHub Pages, Netlify, Cloudflare Pages, S3…) and it works.

## Folder structure

```
/
├── index.html        ← the whole site (single page)
├── css/
│   └── styles.css    ← design system + responsive styles
├── js/
│   └── script.js     ← nav, scroll-reveal and lightbox
├── images/           ← all photographs (replace with your own)
└── README.md
```

## Running locally

Just open `index.html` in your browser. That's it.
(If your browser blocks the Google Maps iframe via `file://`, serve the folder with any tiny static server — e.g. `python3 -m http.server`.)

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Commit and push these files to the `main` branch (the `index.html` must be at the repo root).
3. In the repository, go to **Settings → Pages**.
4. Under *Source*, choose **Deploy from a branch** → `main` → `/ (root)` → **Save**.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute.

## Replacing images

All images live in `/images/`. Swap any file in that folder using the **same
filename** and the site will pick it up automatically. Recommended sizes:

| File | Used for | Suggested size |
|------|----------|---------------|
| `hero.jpg` | Hero background | 1920 × 1280 |
| `interior.jpg` | About section | 1280 × 896 |
| `breakfast.jpg`, `coffee.jpg`, `tea.jpg`, `panini.jpg`, `cake.jpg`, `brunch.jpg` | Menu & gallery | 1024 × 1024 |

Use JPG for photos, keep file sizes under ~300 KB each for fast loading.

## Updating the menu

Open `index.html` and find the `<!-- MENU -->` section. Each menu highlight
is a `<article class="card">` — copy/paste a card to add a new highlight,
or edit the `<h3>` and `<p>` inside an existing one.

## Contact links

The site has no contact form, form-processing code, email-sending service or
email credentials. Visitors use the **Call** and **Email us** buttons, which open
their device's phone or email app. Update the `tel:` and `mailto:` links in
`index.html` if the café's contact details change.

## SEO & accessibility

- Semantic HTML5 sections, ARIA labels, keyboard-friendly lightbox.
- `<title>`, meta description, Open Graph and Twitter card tags pre-filled.
- `schema.org/CafeOrCoffeeShop` JSON-LD with address, phone, hours.
- Visible focus states, alt text on every image, reduced-motion support.
- Lighthouse-friendly: no heavy frameworks, lazy-loaded images.

## Credits

- Fonts: Playfair Display + Inter via Google Fonts
- Icons: Font Awesome 6 (CDN)
- jQuery 3.7 (CDN)

Replace placeholder photography, reviews and contact details with the
café's own content before going live.