# Deployment Guide — scj-consulting.com

Everything needed to take this folder from your hard drive to a live website at
`https://scj-consulting.com`.

Work through it in order. Budget about an hour for the first pass; DNS changes then take
anywhere from a few minutes to a few hours to spread across the internet.

---

## Before you start

- [ ] Confirm the content points listed in **README.md § 5** (years of experience,
      company name, domain, former employers)
- [ ] Review and complete `privacy.html` — it ships as a placeholder with `[DATE]` and
      `[bracketed notes]` still in it
- [ ] Decide who receives inquiries (the form currently defaults to
      `issa.mustaklem@me.com`)
- [ ] Have the login for wherever **scj-consulting.com** was registered
- [ ] Confirm the real phone number — the site ships with a placeholder (see checklist below)

---

## 1. Set up the contact form

Do this **first** — the form needs an endpoint before the site goes live, or inquiries
fall back to opening the visitor's own email program, which loses a meaningful share of
them.

A static site cannot send email by itself; something has to receive the submission. The
recommended option is **Formspree** — free for 50 submissions a month, no server to
maintain.

### Formspree (recommended)

1. Go to <https://formspree.io> and create an account using the address that should
   receive inquiries.
2. Create a new form. Name it "SCJ Consulting — Website Inquiries."
3. Formspree gives you an endpoint that looks like
   `https://formspree.io/f/xxxxxxxx`. Copy it.
4. Open `contact.html`, find this line (around line 60):

   ```html
   action="REPLACE_WITH_YOUR_FORM_ENDPOINT"
   ```

   and replace the placeholder with your endpoint:

   ```html
   action="https://formspree.io/f/xxxxxxxx"
   ```

5. Save. Formspree will ask you to confirm the email address the first time a real
   submission comes through.

### If you host on Netlify, you can skip Formspree

Netlify has a form handler built in. In `contact.html`, change the opening form tag to:

```html
<form class="form" id="inquiry-form" method="POST" name="inquiry"
      data-netlify="true" netlify-honeypot="company_website"
      action="/thank-you.html" novalidate>
```

Submissions then appear under **Forms** in your Netlify dashboard, and you can set up
email notifications there. (You'll want to create a simple `thank-you.html` page too.)

### No endpoint configured?

The site degrades gracefully: `assets/js/main.js` detects the missing endpoint and opens
the visitor's email client with the inquiry pre-filled. It works, but relies on the
visitor having a configured mail program, so treat it as a stopgap rather than the plan.

### Test it

After deploying, submit a real inquiry yourself. Check that it arrives, and check the
spam folder. Then reply to it to confirm the reply-to address is right.

---

## 2. Publish the website

All three options below are free at this scale and give you HTTPS automatically. Pick
one.

### Option A — Netlify drag-and-drop *(easiest, no technical setup)*

1. Create a free account at <https://app.netlify.com>.
2. Go to **Sites** → **Add new site** → **Deploy manually**.
3. Drag the entire `scjconsulting` folder onto the drop zone.
4. The site goes live in seconds at a temporary address like
   `random-name-12345.netlify.app`. Open it and click through every page.

To update the site later, drag the folder on again — it replaces the old version.

### Option B — Cloudflare Pages

1. Create a free account at <https://dash.cloudflare.com>.
2. **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Upload the `scjconsulting` folder, give the project a name, deploy.

Particularly convenient if you also move the domain's DNS to Cloudflare, since
everything lives in one dashboard.

### Option C — Traditional web host (cPanel, GoDaddy, Bluehost, etc.)

1. Open the host's **File Manager**, or connect by FTP/SFTP with the credentials they
   gave you.
2. Navigate to the web root — usually `public_html/`, sometimes `www/` or `htdocs/`.
3. Upload **the contents** of the `scjconsulting` folder, not the folder itself.
   `index.html` must sit directly in the web root.
4. Keep the `assets/` folder structure exactly as it is.

### Option D — GitHub Pages *(free, version-controlled, needs Git)*

```bash
cd scjconsulting
git init
git add .
git commit -m "Initial SCJ Consulting website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/scjconsulting.git
git push -u origin main
```

Then in the repository: **Settings → Pages → Source: main branch, / (root)**.
Custom domains on GitHub Pages need a `CNAME` file in the root containing
`scj-consulting.com`.

---

## 3. Connect the domain scj-consulting.com

You need two DNS records: one for `scj-consulting.com` and one for
`www.scj-consulting.com`. Exact values come from your host — the shapes below are what to
expect.

### On Netlify

1. In your site: **Domain management** → **Add a domain** → enter `scj-consulting.com`.
2. Netlify shows you the records to create. Normally:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `75.2.60.5` |
   | CNAME | `www` | `your-site-name.netlify.app` |

3. Log in to your domain registrar (where scj-consulting.com was bought), find **DNS
   settings** / **Manage DNS**, and add those records.
4. Delete any pre-existing "parking page" A record for `@` first, or the two will fight.
5. Back in Netlify, set `scj-consulting.com` as the **primary domain** so the `www`
   version redirects to it (or the reverse — just pick one and be consistent, because
   search engines treat them as different sites).

### On Cloudflare Pages

**Custom domains** → **Set up a domain** → enter `scj-consulting.com`. If the domain's
nameservers already point to Cloudflare, the records are created for you.

### On a traditional host

The host provides a nameserver pair (`ns1.examplehost.com`, `ns2.examplehost.com`).
Enter those at your registrar under **Nameservers**, replacing what's there.

### Checking it worked

DNS changes propagate in anything from five minutes to a few hours. Check progress at
<https://dnschecker.org> by entering `scj-consulting.com`. Don't start troubleshooting
until at least an hour has passed.

---

## 4. Enable HTTPS

Netlify, Cloudflare Pages and GitHub Pages all issue a free Let's Encrypt certificate
automatically once DNS resolves — usually within minutes. There is nothing to buy.

- **Netlify:** Domain management → HTTPS → **Verify DNS configuration**, then
  **Provision certificate**. Turn on **Force HTTPS**.
- **cPanel hosts:** look for **SSL/TLS Status** or **Let's Encrypt** and run it for both
  `scj-consulting.com` and `www.scj-consulting.com`. Then enable **Force HTTPS Redirect**.

Confirm by visiting `http://scj-consulting.com` — it should jump to `https://`
automatically, with a padlock in the address bar.

---

## 5. Tell search engines about the site

1. **Google Search Console** — <https://search.google.com/search-console>. Add
   `scj-consulting.com` as a domain property and verify it with a DNS TXT record.
2. Submit the sitemap: under **Sitemaps**, enter `sitemap.xml`.
3. **Bing Webmaster Tools** — <https://www.bing.com/webmasters> — lets you import
   directly from Search Console.
4. **Google Business Profile** — worth creating if Issa wants to appear in local search
   for engineering consulting.

Indexing typically takes a few days to a couple of weeks. Nothing is wrong if the site
doesn't appear on day one.

### What the site already does for SEO

Unique titles and meta descriptions per page, canonical URLs, Open Graph and Twitter
card tags, `ProfessionalService` structured data on the home page, semantic headings, a
sitemap, and a robots.txt. The pages are keyword-aligned to engineering consulting,
vacuum technology consulting, air leak detection, industrial engineering services,
vacuum system applications and technical engineering consulting.

**One thing to fix if you change the domain:** the canonical and Open Graph URLs are
hard-coded as `https://scj-consulting.com/...` in each page's `<head>`. Search and replace
them if the domain differs.

---

## 6. Launch checklist

- [ ] **Restore the real phone number.** The site currently shows `317-555-4430`.
      `555` is a reserved placeholder exchange — it does not connect to anything.
      Search for `555-4430` and `+13175554430` across the project and put the real
      number back before launch
- [ ] Contact form endpoint configured and a test inquiry received
- [ ] `privacy.html` completed, `[DATE]` and bracketed notes removed
- [ ] Phone and email correct on every page
- [ ] Every navigation and footer link clicked and working
- [ ] Checked on a phone, not just a desktop browser
- [ ] HTTPS active and forced
- [ ] `www` and non-`www` both resolve, one redirecting to the other
- [ ] Social preview checked at <https://www.opengraph.xyz>
- [ ] Sitemap submitted to Google Search Console
- [ ] A copy of this folder saved somewhere safe as a backup

---

## 7. Keeping it running

| Item | Frequency | Note |
|---|---|---|
| Domain renewal | Annual | Turn on auto-renew; a lapsed domain takes the site down |
| Hosting | Free on Netlify/Cloudflare at this traffic level | |
| SSL certificate | Automatic | Renews itself on all recommended hosts |
| Content review | Every 6–12 months | Years of experience, services, contact details |
| Backup | After each change | Keep a zipped copy of the folder |

---

## Troubleshooting

**The site loads but has no styling.** The `assets/` folder didn't upload, or it
uploaded one level too deep. `assets/css/style.css` must sit beside `index.html`.

**Links return 404.** On a traditional host you probably uploaded the `scjconsulting`
folder rather than its contents. `index.html` belongs directly in the web root.

**The domain shows a parking page.** The registrar's default A record is still there.
Delete it, then wait for DNS to update.

**Form submissions never arrive.** Check the endpoint in `contact.html` for typos,
confirm the Formspree address was verified, and check the spam folder.

**A change doesn't show up.** Hard-refresh: `Ctrl+Shift+R` on Windows,
`Cmd+Shift+R` on Mac.
