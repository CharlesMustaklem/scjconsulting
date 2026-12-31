# SCJ Consulting — scj-consulting.com

A hand-built static website for SCJ Consulting. No frameworks, no build step, no
dependencies: plain HTML5, CSS3 and JavaScript. Every page is a file you can open in a
text editor and change.

---

## 1. What's in the project

```
scjconsulting/
├── index.html            Home — hero, capabilities, service model, value, industries
├── about.html            About the founder, areas of focus, partnership principles
├── services.html         The seven consulting services, 5-step RCA, support programs
├── experience.html       Patent, professional background, industries served
├── contact.html          Inquiry form and direct contact details
├── privacy.html          Privacy policy placeholder — must be reviewed before launch
├── 404.html              Page-not-found page
│
├── assets/
│   ├── css/style.css     All styling. Brand colors are variables at the top.
│   ├── js/main.js        Mobile menu, scroll effects, contact-form validation
│   └── images/           Favicon, app icons, social-sharing image
│
├── documents/            Put downloadable PDFs here (capability deck, spec sheets)
│
├── favicon.ico           Legacy favicon for older browsers
├── site.webmanifest      Icon/theme metadata
├── robots.txt            Search-engine instructions
├── sitemap.xml           Page list for search engines
├── README.md             This file
└── DEPLOYMENT.md         How to publish, connect the domain, and set up the form
```

---

## 2. Previewing the website locally

**Easiest:** double-click `index.html`. All links are relative, so the whole site works
straight from your hard drive.

**Closer to the real thing** (recommended before you publish — this is how the host will
serve it):

```bash
cd scjconsulting
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Press `Ctrl+C` in the terminal to stop.

On Windows without Python, right-click the folder in VS Code and use the **Live Server**
extension, or just double-click `index.html`.

---

## 3. Editing the content

All text lives directly in the HTML files — there is no database and no CMS. Open the
file, find the words, change the words, save, refresh the browser.

### Things that appear on every page

These are duplicated across all seven HTML files, so when you change one, **search and
replace across all of them**:

| What | Where to look |
|---|---|
| Phone number | `317-555-4430` and `tel:+13175554430` |
| Email address | `issa.mustaklem@me.com` (also in `assets/js/main.js`) |
| Navigation links | the `<header class="site-header">` block |
| Footer | the `<footer class="site-footer">` block |
| Page title / description | the `<title>` and `<meta name="description">` tags in `<head>` |

### Brand colors

Everything is driven by variables at the top of `assets/css/style.css`:

```css
--navy:  #14283D;   /* primary */
--gold:  #D7A95B;   /* accent  */
--gray:  #F3F5F7;   /* section backgrounds */
```

Change the value once and it updates site-wide.

### Fonts

IBM Plex Sans (body) and IBM Plex Mono (small technical labels) load from Google Fonts
via the `<link>` in each page's `<head>`. To use different fonts, change that link and
the `--sans` / `--mono` variables in the stylesheet.

### Adding a photograph of Issa

`about.html` contains a monogram placeholder with the replacement markup commented
directly above it. Drop a photo into `assets/images/` and swap the block for:

```html
<div class="portrait">
  <img src="assets/images/issa-mustaklem.jpg" alt="Issa Mustaklem, founder of SCJ Consulting">
</div>
```

A portrait of roughly 1000 × 1250 px, saved as a JPG under about 300 KB, is ideal.

---

## 4. About the images

**The site ships with no photography on purpose.** The photos in the original PowerPoint
are stock images of unknown licensing, and using them on a public commercial website
could create a copyright problem. The hero diagram, the icons, the logo mark and the
social-sharing image were all drawn for this site as code or vector art, so they are
yours to use freely.

When you want real photography, the strongest options are, in order:

1. **Photos of actual work** — equipment Issa has commissioned or supported, with the
   customer's written permission. Nothing else carries the same credibility.
2. **Properly licensed stock** — Adobe Stock, Getty, or Shutterstock, with the license
   kept on file. Search terms that fit: *leak detection instrument*, *vacuum chamber*,
   *industrial test station*, *helium mass spectrometer*.
3. **Free-license stock** — Unsplash or Pexels. Free, but generic; check each image's
   license page before use.

To add a photo to a section, the simplest pattern is an `<img>` inside a `card` or
`panel` element — the stylesheet already handles responsive sizing.

---

## 5. Content accuracy — read before launch

The site contains only what the PowerPoint and the written brief stated. No credentials,
awards, certifications or client names were invented. These points need Issa's
confirmation:

1. ~~**Years of experience.**~~ **Resolved.** The site says **30 years** throughout,
   confirmed by Issa. (The PowerPoint had said 25+; the written brief said
   approximately 30.)
2. **Company name.** The site uses **SCJ Consulting** throughout. One slide of the
   PowerPoint said "SCJ Consultant."
3. **Domain.** Built for **scj-consulting.com**. The PowerPoint's last slide said
   `www.scjconsulting.com`.
4. **Phone number is a placeholder.** The site shows `317-555-4430`. The `555`
   exchange is reserved and does not connect — it is deliberately not a working
   number while the site is in preview. Restore the real one before launch.
5. **Former employers.** Advanced Test Concepts (ATC) and Pfeiffer Vacuum are named on
   the About and Experience pages. This is normal in a professional biography, but the
   wording should be one Issa is comfortable standing behind.

**Verified independently:** U.S. Patent 4,982,760, "Three-way valve with radial seal,"
inventor Issa Mustaklem, assigned to Flotec Inc. of Indianapolis, filed August 30 1989,
granted January 8 1991. The site links to the patent record on Google Patents.

---

## 6. Browser support and accessibility

Works in all current versions of Chrome, Edge, Firefox and Safari, on desktop, tablet
and phone. Built with accessibility in mind: a skip link, keyboard-operable navigation,
visible focus outlines, labelled form fields with error messages announced to screen
readers, `prefers-reduced-motion` support, and text contrast that meets WCAG AA.

---

## 7. Next step

See **DEPLOYMENT.md** for publishing the site, pointing scj-consulting.com at it, turning
on HTTPS, and connecting the contact form so inquiries reach Issa's inbox.
