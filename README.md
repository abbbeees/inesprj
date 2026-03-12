## LendTech News & Blogs – Static Prototype

This project is a static prototype of the Axe Finance **LendTech News & Blogs** page.  
It is designed to be dropped into any simple web server and viewed in a browser.

The repo contains:

- `index.html` – main page markup (copied from the live WordPress/Divi page and adapted for static use)
- `style.css` – all layout and visual styles, including the hero, cards, filters, and footer
- `script.js` – JavaScript that powers:
  - the mobile header menu and interactions
  - the posts grid and category filters
  - calls to the WordPress REST API when pointed at a real WP backend (optional when working locally)
- `img/` – local images used by the page
- `separate.py` – helper script (not required to run the site)

> Note: The HTML still references some **remote images and scripts** from `https://axe.bensmida.com` and from various CDNs (e.g. Google Fonts, Vanta.js, Lottie). An internet connection is recommended for the page to look exactly as designed.

---

## 1. Requirements

You can run this project with **any static HTTP server**. Common options:

- **Python 3** (recommended, already used in this project)
- `node` with a static server package (e.g. `serve`, `http-server`)
- Any other tool you prefer that can serve static files

No build step or bundler is required – this is plain HTML/CSS/JS.

---

## 2. Running the Project Locally

From the project root (where `index.html` lives):

### Option A – Python 3 built‑in server

```bash
cd path/to/inesprj

# Python 3
python -m http.server 8000
```

Then open in your browser:

- `http://localhost:8000/` (or `http://127.0.0.1:8000/`)

To use a different port, change `8000` in the command.

### Option B – Node static server

If you prefer Node:

```bash
cd path/to/inesprj
npm install -g serve
serve -l 8000 .
```

Then open `http://localhost:8000/`.

---

## 3. Project Structure

```text
inesprj/
├── index.html      # Main page
├── style.css       # Styles (hero, cards, filters, footer, responsive rules)
├── script.js       # Header/mobile nav + posts grid + filters
├── separate.py     # Helper script (not required to view the site)
└── img/            # Static images used by the page
```

### Key sections in `index.html`

- **Hero / “carousel” area**
  - Container: `#axf-news .nb-hero`
  - Main title: `Lendtech News & Blogs`
  - Subtitle: the ABeeZee‑styled line under the title
  - Region & category filters
  - Animated background provided by **Vanta.NET**

- **Featured Research**
  - Section: `.featured-research`
  - Highlighted card with title “The State of AI in Lending 2026”

- **Posts Grid**
  - Wrapper: `.nb-main`
  - Grid: `#nbGrid`
  - JavaScript can populate this from the WordPress REST API (see below).

---

## 4. External Dependencies (CDNs & Remote Assets)

This static copy intentionally keeps references to some remote resources:

- **Google Fonts** – Outfit, Space Mono, ABeeZee
- **Vanta.js + three.js** – animated background for the hero section
- **Lottie** – for any animated assets pulled from the original site
- **Divi / WP scripts and styles** – some scripts/styles are still loaded from `axe.bensmida.com`
- **Remote images** – some logos and icons are still served from the live site

If you work offline, these resources may:

- Fail to load, resulting in fallback fonts and no hero animation.

For a fully self‑contained version you could:

- Download those assets locally and update the `<link>`/`<script>`/`<img>` paths.

---

## 5. WordPress REST API Integration (Optional)

`script.js` contains logic that can call a WordPress REST API to populate the posts grid dynamically.

Key points:

- It uses `window.location.origin` as `SITE`, and then calls:
  - `/wp-json/wp/v2/categories`
  - `/wp-json/wp/v2/topics`
  - `/wp-json/wp/v2/posts`
- Filters are built from the categories/topics data.
- Cards in the grid are rendered based on the response.

When you run this purely as a standalone static page (without a backing WordPress site at the same origin), those API calls will return **404** – this is expected and does not prevent the static layout from loading.

If you want the grid to show **real posts**:

1. Host this HTML/CSS/JS within a WordPress installation (e.g. in a theme or a Code Module in Divi).
2. Ensure the WordPress REST API endpoints are available.
3. Adjust `SITE` in `script.js` if the API lives on a different domain than the page.

---

## 6. Customization Guide

A few common things you might want to tweak:

### Hero Title (“Lendtech News & Blogs”)

CSS selector (in `style.css`):

```css
#axf-news .nb-hero h1 { ... }
```

- **Change font size**: edit `font-size: clamp(...)`
- **Change color**: edit `color: #ffffff;` or the `.hl` color for just “Blogs”

### Hero Subtitle

HTML (in `index.html`):

```html
<p class="nb-hero-subtitle">
  Discover the latest LendTech industry insights, product updates, and expert perspectives from Axe Finance.
</p>
```

CSS (in `style.css`):

```css
#axf-news .nb-hero-subtitle {
  font-family: 'ABeeZee', ...;
}

#axf-news .nb-hero p {
  padding-bottom: 35px;
  font-size: clamp(15px, 1.6vw, 18px);
  font-weight: 300;
  color: rgba(255, 255, 255, .55) !important;
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.7;
}
```

### Vanta Background Settings

Look near the bottom of `index.html` for:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.net.min.js"></script>
<script>
  VANTA.NET({
    el: '#nbHeroVanta',
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    scaleMobile: 1.00,
    color: 0x00b1a6,
    backgroundColor: 0x061c34,
    points: 7.00,
    maxDistance: 25.00,
    spacing: 13.00
  });
</script>
```

You can adjust these values to tweak the look of the animated background (density, colors, motion).

---

## 7. Deploying

Because this is a static site, you can deploy it almost anywhere:

- GitHub Pages
- Netlify
- Vercel
- Any static hosting (S3, CloudFront, Nginx, Apache, etc.)

Basic deploy flow:

1. Push the project to GitHub.
2. Configure your hosting provider to serve the repo root as a static site.
3. Ensure the root URL serves `index.html`.

No build process is required – just upload the files as they are.

---

## 8. Known Console Warnings/Errors (Local Static Mode)

When running locally as a plain static site, you may see:

- 404s for:
  - `/wp-json/wp/v2/categories`
  - `/wp-json/wp/v2/topics`
  - `/wp-json/wp/v2/posts`
  - Some remote images (logos) and scripts if offline
- Divi or WordPress‑related scripts throwing warnings because the full WP environment is not present.

These do **not** break the static layout.  
They only affect dynamic content and some theme‑specific behaviors that rely on a live WordPress backend.

