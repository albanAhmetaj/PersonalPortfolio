# Personal Portfolio — Full-Stack Developer (Angular & .NET)

A fast, static, single-page portfolio built with semantic HTML, modern CSS and a small amount of vanilla JavaScript. No frameworks, no build step and no runtime dependencies.

---

## 1. Project structure

```text
portfolio/
├── index.html                 All page content, SEO metadata and the inline icon set
├── 404.html                   "Page not found" page (served automatically by Cloudflare Pages)
├── assets/
│   ├── fonts/                 Self-hosted variable fonts: Space Grotesk and Inter (latin subset)
│   ├── icons/
│   │   ├── favicon.svg        Favicon placeholder
│   │   └── apple-touch-icon.png
│   └── images/
│       └── og-image.jpg       1200×630 social preview image
├── css/
│   ├── style.css              Design tokens (colours, type, spacing) and all components, mobile-first
│   ├── responsive.css         Tablet / laptop / desktop layout changes
│   └── animations.css         Reveals, marquee, menu motion, reduced-motion handling
├── js/
│   ├── main.js                Header, mobile menu, active nav link, copy-email, contact form, footer year
│   └── animations.js          Hero intro, scroll reveals, marquee loop, project hover previews
├── _headers                   Cloudflare Pages security and caching headers
├── robots.txt
├── sitemap.xml
└── README.md
```

## 2. Technologies

| Area | Choice | Why |
|---|---|---|
| Markup | HTML5 | Semantic sections, one `h1`, ordered heading levels, crawlable content |
| Styling | CSS3 custom properties, `clamp()` fluid type, CSS Grid, `color-mix()` | One central palette, no preprocessor needed |
| Behaviour | Vanilla JavaScript (ES2020+), `IntersectionObserver` | About 17 KB unminified (≈5 KB compressed), deferred, no libraries |
| Icons | [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0) embedded once at the top of index.html | No extra requests, works offline and from file://, inherits text colour |
| Fonts | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [Inter](https://fonts.google.com/specimen/Inter) (SIL OFL), self-hosted | No third-party requests, preloaded, `font-display: swap` |

**About GSAP:** the brief listed GSAP as optional. Every effect here (word-by-word headline reveal, staggered scroll reveals, marquee, menu transition) runs on CSS transitions and `IntersectionObserver`, so GSAP isn't loaded. That avoids roughly 70 KB of JavaScript. If you add it later, load it from a CDN with `defer`, add the CDN's domain to `script-src` in `_headers`, and keep the `prefers-reduced-motion` checks.

**Microsoft product logos:** Simple Icons no longer includes C#, SQL Server, Visual Studio or VS Code at Microsoft's request. Those items use neutral Lucide icons instead (for example `#` for C# and a database icon for SQL Server).

## 3. Run locally

You can open `index.html` directly in a browser. A small local server is still recommended, so the page behaves exactly as it will online:

```bash
# Option A — Node.js
npx serve .

# Option B — Python
python -m http.server 8000

# Option C — VS Code
# Install the "Live Server" extension, right-click index.html → "Open with Live Server"
```

Then open the URL it prints (for example `http://localhost:3000` or `http://localhost:8000`).

## 4. Updating your content

### 4.1 Placeholders: find and replace across the project

Use **Find in Files** in your editor (VS Code: `Ctrl+Shift+H`) and replace every occurrence:

| Placeholder | Replace with | Found in |
|---|---|---|
| `[YOUR FULL NAME]` | Your name | index.html, 404.html |
| `[YOUR EMAIL ADDRESS]` | e.g. `name@example.com` | index.html (mailto links, copy button, contact form) |
| `[YOUR LINKEDIN URL]` | e.g. `https://www.linkedin.com/in/your-handle/` | index.html |
| `[YOUR GITHUB URL]` | e.g. `https://github.com/your-handle` | index.html |
| `https://your-portfolio.pages.dev` | Your live URL (with no trailing slash) | index.html, robots.txt, sitemap.xml |

### 4.2 Introduction and headline

These are in the **HERO** block of `index.html`.

- To use the alternative headline, swap the `<h1>` content for the commented "Alternative headline" just above it. Wrap the part you want muted in `<span class="hero__title-muted">`.
- To show the availability badge, remove the `hidden` attribute from `<p class="status" hidden>`. Its text can be changed freely.

### 4.3 Profile photo

1. Export a portrait at **800×1000 px (4:5)** as **WebP**, ideally under 120 KB ([Squoosh](https://squoosh.app) works well).
2. Save it as `assets/images/profile.webp`.
3. In the **ABOUT** block, replace the `<div class="portrait__placeholder" …>…</div>` with the `<img>` from the comment directly above it, and write a meaningful `alt` text.

The photo is shown in greyscale to suit the palette. Remove the `filter` line in `.portrait__image` (in `style.css`) to keep it in colour.

### 4.4 Projects

Each project is one `<li class="project">` in the **SELECTED WORK** block.

- **Confidential work:** keep the `Details available upon request` link. It points to the contact section.
- **Public work:** copy the commented template above Project 04. It includes optional **GitHub** and **Live demo** links and an optional preview image.
- **Preview image (optional):** add a `<figure class="project__media">` containing an `<img>`. Use a 16:10 image, about 1200×750 WebP, saved in `assets/images/projects/`. On desktop it follows the cursor while hovering the project; on phones it appears inline.
- Keep the numbering (`01`, `02` …) in `project__index` sequential.

### 4.5 Technologies

- **Marquee:** add or remove `<li>` items in the **TECHNOLOGY MARQUEE** block. The loop is duplicated automatically, and its speed adjusts to the length of the list.
- **Expertise:** edit the `<p class="expertise__desc">` under each area. Tools are listed only in the Toolkit section, to avoid repeating them.
- **Hero stats:** edit the `<dl class="hero__stats">` block in the hero. Each stat is a `<div class="stat">` with a `<dt>` label and a `<dd>` value.
- **CV download:** the hero's **Download CV** button points to `assets/cv/Alban-Ahmetaj-CV.pdf`. Save your PDF there, or change the `href` to match your file name.
- **Toolkit:** each line is
  `<li class="tool"><svg class="tool__icon" aria-hidden="true"><use href="#ICON-ID"></use></svg>Name</li>`.
  The count shown next to each category heading updates automatically.
- **Adding an icon:** see the **ICONS** block at the top of `<body>` in `index.html` for the available IDs (`i-*` = Lucide, `si-*` = brands). To add one, download the 24×24 SVG from [lucide.dev](https://lucide.dev) or [simpleicons.org](https://simpleicons.org) and copy its inner `<path>` elements into a new `<symbol id="…" viewBox="0 0 24 24">`. Copy the attributes from an existing `i-*` (outline) or `si-*` (filled) symbol.

### 4.6 Social links

LinkedIn, GitHub and email links appear in the contact section, the footer and the mobile menu. Replacing the placeholders in 4.1 updates all three.

### 4.7 Colour palette

All colours derive from three variables at the top of `css/style.css`:

```css
--color-primary: #142B2A;   /* Deep Forest Green */
--color-secondary: #E9E4D8; /* Warm Ivory */
--color-accent: #D69A55;    /* Muted Amber */
```

Tints, lines and muted text are calculated from these with `color-mix()`, so changing these three values re-themes the whole site. Also update `<meta name="theme-color">` in `index.html` and the colours in `assets/icons/favicon.svg` to match.

Contrast rule: the amber accent is used for text only on dark backgrounds. On ivory sections, highlights switch to forest green automatically (`--highlight` in `.surface-light`).

### 4.8 Social preview image

`assets/images/og-image.jpg` (1200×630) shows the headline and role. Replace it with your own design, for example including your name, but keep the same file name and size.

## 5. Contact form

The form is honest by default. With no form service connected, **submitting opens the visitor's email app** with the name, subject and message pre-filled, addressed to `data-email`. The site doesn't send or store anything itself, and the note under the button says so.

To receive messages directly, connect a form service. A static site can't send email by itself.

**Option A: Formspree** (free tier: 50 submissions per month)

1. Create a form at [formspree.io](https://formspree.io) and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. In `index.html`, set `data-endpoint="https://formspree.io/f/abcdwxyz"` on the `<form>`.
3. That's it. `main.js` then posts the form with `fetch`, shows success or error inline, and hides the "opens your email app" note. The hidden `_gotcha` field is Formspree's spam honeypot. `https://formspree.io` is already allowed in `_headers`.

**Option B: other services** (Web3Forms, Getform, Basin and similar)

The same `data-endpoint` mechanism works for any service that accepts a `multipart/form-data` POST and returns a 2xx status. Add any required hidden fields, such as an access key, inside the form. Add the service's domain to `connect-src` in `_headers`.

**Option C: Cloudflare Pages Function**

Add `functions/api/contact.js` and send the email through a provider API such as Resend or Mailgun, using an API key stored as an environment variable. Then set `data-endpoint="/api/contact"`. This option involves the most work.

## 6. Deploying for free on Cloudflare Pages

### 6.1 Create a GitHub repository and push the code

```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
# Create an empty repository on github.com (no README), then:
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

### 6.2 Connect the repository to Cloudflare Pages

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com). A free account is enough.
2. Go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Authorise GitHub and select your `portfolio` repository.
4. Configure the build:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`. If the repository root is the folder *above* `portfolio/`, enter `portfolio` instead.
5. Click **Save and Deploy**. Within about a minute the site is live at `https://<project-name>.pages.dev`.

From then on, **every push to `main` deploys automatically**. Pushes to other branches get their own preview URLs.

### 6.3 After the first deploy

Replace `https://your-portfolio.pages.dev` with your real URL (see 4.1), commit and push. Optionally, submit `https://<your-url>/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

### 6.4 Custom domain (optional; domains cost about €10–15 per year)

1. Buy a domain (Cloudflare Registrar sells at cost, or use any registrar).
2. In your Pages project, open **Custom domains → Set up a custom domain** and enter it, e.g. `yourname.dev`.
3. If the domain uses Cloudflare DNS, the records are created for you. Otherwise, add the `CNAME` record Cloudflare shows (pointing to `<project-name>.pages.dev`) at your registrar.
4. Update the URLs in `index.html`, `robots.txt` and `sitemap.xml` to the new domain.

### 6.5 HTTPS

HTTPS is automatic and free on both `*.pages.dev` and custom domains. The certificate is issued within minutes of the domain being verified. If the domain's DNS is on Cloudflare, also enable **SSL/TLS → Edge Certificates → Always Use HTTPS**.

### 6.6 Alternative: GitHub Pages

1. Push the repository as in 6.1. The `portfolio` folder contents must be at the repository root.
2. Go to **Settings → Pages → Build and deployment → Deploy from a branch**, then select `main` and `/ (root)`.
3. The site is published at `https://<username>.github.io/<repo>/`.

GitHub Pages ignores `_headers`, so the security headers will not apply. All paths in the site are relative, so it works from a sub-path. The exception is `404.html`, which uses root-relative paths and only displays correctly at a domain root.

## 7. Performance and accessibility notes

- **No render-blocking third parties:** fonts are self-hosted and preloaded, and scripts are `defer`red.
- **No layout shift:** an Inter fallback font with matched metrics is used during font loading. The portrait and project images reserve their aspect ratio.
- **Lazy loading:** add `loading="lazy" decoding="async"` with `width`/`height` to any new images (the templates already include them).
- **Reduced motion:** with `prefers-reduced-motion: reduce`, all content is visible immediately, smooth scrolling is off, and the marquee becomes a static wrapped list.
- **No JavaScript:** content and links still work. Only the reveals, marquee loop, counters and form enhancements are skipped.
- **Keyboard:** there is a skip link, visible focus styles, and a focus-trapped mobile menu that closes with `Esc`. Form errors are announced to screen readers.
- **Headers:** `_headers` sets a strict Content-Security-Policy. If you edit the one-line inline script in `<head>`, recompute its hash:
  `node -e "console.log(require('crypto').createHash('sha256').update(\"document.documentElement.classList.add('js')\").digest('base64'))"`

## 8. Credits and licences

- Space Grotesk by Florian Karsten, and Inter by Rasmus Andersson: SIL Open Font License 1.1
- Lucide icons: ISC License
- Simple Icons: CC0 1.0. Brand logos remain trademarks of their respective owners.
