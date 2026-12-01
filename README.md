# Brig Media — Creative Media Agency Website

A cinematic, editorial portfolio website for **Brig Media**, featuring a 2.2x oversampled Hero camera lens zoom, 6-service 3D depth carousel (`2,000ms` autoplay), Brig Haus instant-reel stacked showcase, Editorial Stagger into the Work portfolio (`34` desktop / `13` mobile reels), Soft Overlap into the Photography Masonry gallery, a dedicated Photography Collection archive (`42` WebP photos across 6 categories with fullscreen lightbox), interactive FAQ folder, one-scroll Impact expansion, scroll-scrubbed Character workflow, and a WhatsApp-integrated project enquiry modal.

---

## Key Features

- **Cinematic Homepage (`index.html`)**: Editorial dark-charcoal visual identity (`#141414` / `#eaeae8`) with self-hosted `General Sans` and Google/Fontshare typography.
- **Hero Camera Lens Transition**: `2.2x` pre-oversampled WebP camera (`2560×1429` desktop, `1440×804` mobile) zooming from `0.4545x` to `1.0x` with a scroll-scrubbed radial lens mask reveal into Services.
- **Services 3D Depth Carousel (`#Characteristics`)**: 6 creative services cycling every `2,000ms` without pausing on hover or pointer movement.
- **Brig Haus (`#Print`) → Work (`#Choose`) Editorial Stagger**: Stacked-card studio showcase (`Shoot`, `Edit`, `Deliver`) followed by a `~550–650ms` desktop (`400–500ms` mobile) Editorial Stagger reveal into the Work circular carousel (`34` desktop videos, `13` mobile videos with counter & play pills hidden on mobile).
- **Work → Photography (`#photography`) Soft Overlap**: Charcoal photography masonry rises over the exiting Work section (`-80px` desktop, `-32px` mobile).
- **Dedicated Photography Collection Page (`photography.html` / `/photography`)**:
  - Category filtering (`All Photography`, `Product & Commercial`, `Food & Hospitality`, `Fashion & Lifestyle`, `Events & Experiences`, `Automotive`) and fullscreen lightbox (`photography-lightbox.js`).
- **One-Scroll Impact (`#impact`) & Sequential Character (`#mobile-app`)**: Centred rounded Impact card expanding on one deliberate scroll with odometer counters, followed by the `01 → 02 → 03 → 04` character workflow (`mascot-0.webp`..`mascot-5.webp`).
- **Interactive FAQ Folder (`#presets`) & Enquiry Modal**: Draggable/clickable FAQ folder and WhatsApp-integrated enquiry form (`mailto:growwithbrig@gmail.com`).
- **Clients Section**: Standalone Clients section has been removed.

---

## Technology Stack

- **HTML5**: `index.html`, `photography.html`, `404.html`
- **CSS3**: `styles.css`, `photography.css`
- **JavaScript (ES6+)**: `photography-data.js`, `photography-lightbox.js`, and inline interactive modules
- **Animation**: GSAP `3.12.5` & ScrollTrigger `3.12.5` (loaded via `cdnjs.cloudflare.com` with `defer`)
- **Typography**: Self-hosted `General-Sans-500` (`.woff2` / `.woff`) and `Kobzarks-400` (`.woff2` / `.woff`)

No Node.js framework, bundler, or backend server is required.

---

## Project Structure

```text
.
├── index.html                  # Main cinematic homepage
├── photography.html            # Dedicated Photography Collection page
├── 404.html                    # Custom 404 error page
├── styles.css                  # Homepage & shared design system styles
├── photography.css             # Photography Collection & lightbox styles
├── photography-data.js         # Centralized archive of 47 WebP photos & categories
├── photography-lightbox.js     # Fullscreen image viewer component
├── General-Sans-500-1.woff2    # Primary sans-serif webfont (WOFF2)
├── General-Sans-500-2.woff     # Primary sans-serif webfont (WOFF)
├── Kobzarks-400-3.woff2        # Display/editorial serif webfont (WOFF2)
├── Kobzarks-400-4.woff         # Display/editorial serif webfont (WOFF)
├── robots.txt                  # Search engine crawl directives
├── sitemap.xml                 # XML sitemap (brigmedia.in)
├── _headers                    # Cloudflare Pages caching & UTF-8 headers
├── vercel.json                 # Vercel cleanUrls & trailingSlash config
├── netlify.toml                # Static publish root config
├── .htaccess                   # Apache 404 fallback
├── .gitignore                  # Excludes raw unoptimised media & backups
├── assets/                     # Optimised production media
│   ├── photography/            # 47 WebP photos + responsive -thumb.webp variants
│   ├── work-videos/            # 23 web-optimised MP4 reels (all < 16 MiB)
│   ├── work-posters/           # WebP poster frames for Work carousel videos
│   ├── favicon-32x32.png       # Browser tab icon (32x32)
│   ├── favicon-64x64.png       # Browser tab icon (64x64)
│   ├── favicon.png             # High-res icon (192x192)
│   ├── apple-touch-icon.png    # iOS home screen icon (180x180)
│   └── ...                     # Hero, client logos, icons & 404 video
└── docs/
    └── screenshots/            # Documentation screenshots (optional)
```

---

## Local Installation & Running

This is a static HTML/CSS/JS website. Serve it over a local HTTP server (avoid opening `file://` directly so relative paths and clean URLs work properly):

```bash
git clone https://github.com/vigneshbs1809-website/brig-media-website.git
cd brig-media-website
```

Start any local static server from the project root:

```bash
# Using Python
python -m http.server 8080

# OR using Node.js (serve)
npx serve . -l 8080
```

Then open `http://localhost:8080/` (and `http://localhost:8080/photography.html`) in your browser.

---

## Production Build

No build step is required. The repository root is directly deployable as static files to Cloudflare Pages, Vercel, or any static web host.

---

## Animation Architecture

- **Scroll-Driven Timelines**: Powered by GSAP `3.12.5` and `ScrollTrigger` (`defer`-loaded) to orchestrate section entrances, Work carousel depth/arc positioning, and portal transitions.
- **Work → Photography Portal**: Expands and transitions the active Work media frame seamlessly into the Photography section.
- **Photography → Clients Portal**: Transitions the Masonry photography layout into the Clients section.
- **Performance Approach**: GPU-composited transforms (`transform`, `opacity`), poster frames (`assets/work-posters/*.webp`) prior to video playback, and responsive breakpoint adjustments so animations remain fluid on desktop and mobile.

---

## Photography and Media Management

- **Photography Archive**: Optimised WebP images live in `assets/photography/` and are registered in `photography-data.js`.
- **Categories**: Configured in `photography-data.js` (`product-commercial`, `food-hospitality`, `fashion-lifestyle`, `events-experiences`, `automotive`).
- **Featured Homepage Photos**: Selected via `featured: true` and `featuredOrder` in `photography-data.js` (10 cards across 3 masonry columns).
- **Adding New Photos**: Add both a full-size `.webp` and thumbnail `-thumb.webp` to `assets/photography/`, then append an entry to the `photos` array in `photography-data.js`.
- **Work Videos & Large Media Handling**: Raw camera/source files (`videos/`, `photos/`, `*.zip`) are excluded via `.gitignore`. Web-optimised H.264 MP4 copies (`-movflags +faststart`, all under 16 MiB) are stored in `assets/work-videos/` so every asset complies with Cloudflare Pages' 25 MiB per-file limit and GitHub's 100 MiB limit.

---

## Enquiry System

The enquiry modal in `index.html` collects:
- **Name**, **Email**, and **Phone**
- **Service** selection
- **Date of Event** (interactive calendar picker)
- **Project Details**

Upon validation, the form constructs a pre-filled WhatsApp message and opens `https://wa.me/...` in a new tab. No backend server or database is required.

---

## Cloudflare Pages Deployment

1. Sign in to [Cloudflare](https://dash.cloudflare.com/).
2. Open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the `vigneshbs1809-website/brig-media-website` repository.
4. Choose the production branch (`main`).
5. Enter the build settings below and click **Save and Deploy**.
6. Test the generated `*.pages.dev` preview URL.
7. Connect your custom domain (`brigmedia.in`) once approved.

| Setting | Value |
|---|---|
| Framework preset | `None` |
| Build command | *(Leave empty)* |
| Build output directory | `.` *(or leave empty/root)* |
| Root directory | `/` |

Caching headers and UTF-8 `Content-Type` rules are configured automatically via `_headers`.

---

## Vercel Deployment

1. Sign in to [Vercel](https://vercel.com/).
2. Click **Add New… → Project** and import `vigneshbs1809-website/brig-media-website`.
3. Keep **Framework Preset** as **Other**.
4. Leave **Build Command** and **Output Directory** as default (static root `.`).
5. Click **Deploy** and verify the preview URL.
6. Connect your custom domain once approved.

> **Note on Licensing**: Vercel's **Hobby** plan is restricted to personal, non-commercial use. Commercial agency websites require an appropriate paid **Vercel Pro** (or Enterprise) plan.

Routing (`cleanUrls: true`, `trailingSlash: false`) is configured in `vercel.json`.

---

## Updating the Website

Make edits locally, test via a local HTTP server, and push updates:

```bash
git status
git add .
git commit -m "Describe the website update"
git push
```

Any push to the configured production branch (`main`) automatically triggers a new deployment on Cloudflare Pages / Vercel. For major updates, test on a feature branch first and preview the generated branch URL before merging into `main`.

---

## Post-Deployment Manual SEO Steps

- Verify `https://brigmedia.in` in **Google Search Console** and submit `https://brigmedia.in/sitemap.xml`.
- Configure **Google Analytics** (if desired) and link **Google Business Profile** after DNS cutover.

---

## Recent Architecture & Performance Updates

- **Hero Camera Lens Zoom & HD Assets**: Upgraded desktop hero camera to `2560 × 1429` (`assets/hero-clean.webp`) and mobile to `1440 × 804` (`assets/hero-clean-mobile.webp`), bounded max zoom scale for crisp lens clarity, and shortened `.hero-lens-track` (`124svh` desktop / `120svh` mobile) to complete in ~2 scroll gestures.
- **Services 2-Second Auto-Switching**: `#services-depth-carousel` automatically advances every `2000ms` continuously while visible, regardless of hover or scroll state.
- **Services → Brig Haus & 1-Scroll-Per-Tab**: Shortened `.services-portal-track` (`130svh` desktop / `122svh` mobile) and `#Print` (`210svh` desktop) so Shoot, Edit, and Deliver advance ~1 tab per scroll gesture.
- **Brig Haus 3-Stage Boundary & Editorial Stagger**: Fixed `#Choose` grid height/negative-margin overlap so Brig Haus (`01 Shoot`, `02 Edit`, `03 Deliver`) completes on both desktop and mobile before Work enters with an Editorial Stagger (`350ms` heading + `400ms` carousel).
- **Soft Overlap (Work → Photography) & Document Scroll Bounds**: Removed `#Choose` 5,480px grid-row void and `#mobile-app` overflow so `#photography` overlaps `#Choose` seamlessly (`48px` desktop / `24px` mobile) and the document ends cleanly at `#footer` + `.footer_copyright-bar` with zero extra scrollable blank space.
- **Removed Standalone Clients Section**: Removed `#client-reviews`, `#cinema-modal`, and the Photography-to-Clients portal so `#photography` flows directly into FAQ (`#presets`).
- **Character Progression & Laptop Responsiveness**: Shortened `#mobile-app` to `250svh` desktop / `210svh` mobile (~2 scrolls per stage) and widened `.ph-container`, `.ph-header`, `.brig-haus-stack-wrap`, and `.impact-inner` to eliminate right-side empty space on 14" and 16" laptops.

---

## Ownership and Copyright

© Brig Media. All rights reserved.

All brand assets, logos, photographs, videos, copy, and design elements in this repository are proprietary to **Brig Media** and their respective clients. No public redistribution, reuse, or open-source license is granted without explicit written permission.
