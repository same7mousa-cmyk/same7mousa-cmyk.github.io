# Sameh Moussa — Interactive Multi-Track Executive CV & Application Dossier

> **Companion to [SamehInsights.com](https://samehinsights.com)** — *Sameh Insights | Strategic Digital PMO & Portfolio Governance — Bridging the Gap Between Strategy and Execution with AI-Driven Insight.*

Live GitHub Pages site: **[https://same7mousa-cmyk.github.io/](https://same7mousa-cmyk.github.io/)**

---

## Role in the 3-Pillar Career Flywheel

1. **Primary Executive Brand & Thought-Leadership Hub:** **[https://samehinsights.com](https://samehinsights.com)** ([About](https://samehinsights.com/about) · [Verified Certificates](https://samehinsights.com/certificates) · [Articles](https://samehinsights.com/articles) · [Resources](https://samehinsights.com/resources))
2. **Open-Source Frameworks Companion:** **[executive-pmo-ai-governance-playbook](https://github.com/same7mousa-cmyk/executive-pmo-ai-governance-playbook)**
3. **Interactive 3-Track ATS CV & Application Dossier (This Repo):** **[https://same7mousa-cmyk.github.io/](https://same7mousa-cmyk.github.io/)**

## Key Features

1. **3-Track Executive Switcher with Shareable Deep-Links**
   - **AI Governance & Risk:** `https://same7mousa-cmyk.github.io/?track=ai-governance`
   - **Digital Transformation & Portfolio Strategy:** `https://same7mousa-cmyk.github.io/?track=digital-transformation`
   - **Strategic PMO / SMO / IT PMO:** `https://same7mousa-cmyk.github.io/?track=pmo`
2. **Dynamic SamehInsights.com Integration**
   - Direct credential verification link to `https://samehinsights.com/certificates`.
   - Track-matched live articles & resources from `https://samehinsights.com/articles` and `https://samehinsights.com/resources/operational-excellence` rendered dynamically per track in both EN and AR.
3. **Bilingual English / Arabic (`RTL`) Toggle**
   - Full Arabic executive translation with `dir="rtl"` layout and `IBM Plex Sans Arabic` typography (`?lang=ar`).
4. **ATS-Clean Print-to-PDF Resume View**
   - Dedicated `@media print` stylesheet producing a clean A4 executive resume prominently displaying `https://samehinsights.com` and `/certificates`.
5. **LinkedIn OpenGraph (PNG) & Structured Machine-Readable Metadata**
   - Full `og:*` (`image/png`, `1200x630` `assets/og-preview.png` for LinkedIn & X compatibility), favicon (`assets/favicon.png`), JSON-LD `Person` schema, [JSON Resume (`resume.json`)](https://same7mousa-cmyk.github.io/resume.json), [AI Recruiter Summary (`llms.txt`)](https://same7mousa-cmyk.github.io/llms.txt), and XML Sitemap (`sitemap.xml`).

---

## Optional Custom Subdomain (`cv.samehinsights.com`)

You may optionally expose this GitHub Pages CV dossier under **`https://cv.samehinsights.com/`** while keeping **`https://samehinsights.com/`** untouched on its live Next.js host:

> [!CAUTION]
> **NEVER** modify the root/apex `@` (`A` / `ALIAS` / `ANAME`) or `www` DNS records for `samehinsights.com`. Only add a **`CNAME`** record for the `cv` subdomain so your primary Next.js website at `https://samehinsights.com` stays 100% live and unaffected.

1. In your DNS provider for `samehinsights.com`, add a single DNS record:
   - **Type:** `CNAME`
   - **Name / Host:** `cv`
   - **Target / Value:** `same7mousa-cmyk.github.io`
2. Wait for DNS propagation, then in GitHub: **Repository Settings → Pages → Custom domain**, enter `cv.samehinsights.com`, save, and enable **Enforce HTTPS** once the TLS certificate provisions.
3. GitHub automatically creates/maintains the `CNAME` file in this repository once configured (or you can commit a `CNAME` file containing `cv.samehinsights.com` when ready).

---

## Repository Files

- `index.html` — Semantic HTML5 portfolio shell, OpenGraph PNG tags, ATS print header, and JSON-LD `Person` schema
- `styles.css` — Executive theme, RTL rules, and ATS `@media print` resume styles
- `app.js` — Bilingual (`en`/`ar`) verified CV data + track-matched `samehinsights.com` insights across all 3 tracks
- `resume.json` — Standard JSON Resume v1.0.0 dossier for ATS & programmatic recruiters
- `llms.txt` — Structured Markdown brief for AI recruiting agents & executive search tools
- `sitemap.xml` & `robots.txt` — Search crawler & sitemap configuration
- `assets/og-preview.png` (`1200x630`) & `assets/favicon.png` (`64x64`) — LinkedIn/X social preview card & site icon (plus vector `assets/og-preview.svg`)
- `.nojekyll` — Disables Jekyll processing for fast static delivery on GitHub Pages
