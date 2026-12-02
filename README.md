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



## 4 Colour palette

All colours derive from three variables at the top of `css/style.css`:

```css
--color-primary: #142B2A;   /* Deep Forest Green */
--color-secondary: #E9E4D8; /* Warm Ivory */
--color-accent: #D69A55;    /* Muted Amber */
```

## 5. Contact form

The form is honest by default. With no form service connected, **submitting opens the visitor's email app** with the name, subject and message pre-filled, addressed to `data-email`. The site doesn't send or store anything itself, and the note under the button says so.

<!-- To receive messages directly, connect a form service. A static site can't send email by itself. -->
<!-- 
**Option A: Formspree** (free tier: 50 submissions per month)

1. Create a form at [formspree.io](https://formspree.io) and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. In `index.html`, set `data-endpoint="https://formspree.io/f/abcdwxyz"` on the `<form>`.
3. That's it. `main.js` then posts the form with `fetch`, shows success or error inline, and hides the "opens your email app" note. The hidden `_gotcha` field is Formspree's spam honeypot. `https://formspree.io` is already allowed in `_headers`.

**Option B: other services** (Web3Forms, Getform, Basin and similar)

The same `data-endpoint` mechanism works for any service that accepts a `multipart/form-data` POST and returns a 2xx status. Add any required hidden fields, such as an access key, inside the form. Add the service's domain to `connect-src` in `_headers`.

**Option C: Cloudflare Pages Function**

Add `functions/api/contact.js` and send the email through a provider API such as Resend or Mailgun, using an API key stored as an environment variable. Then set `data-endpoint="/api/contact"`. This option involves the most work. -->

## 6. Performance and accessibility notes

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
