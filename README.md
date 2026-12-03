# Namma Bhoomi Properties — Migrated Beyot Theme (`public_html`)

This folder contains the Hostinger-ready static web build (`HTML5` + `CSS3` + `Vanilla JavaScript`) migrating **https://nammabhoomiproperties.com** into the **Beyot Real Estate Theme** architecture (`#FE6A00` signature orange, `#222222` charcoal header/footer, `#112C4B` mortgage/trust panel, Beyot ribbon badges, full-bleed property info strip, advanced search tabs, and EMI calculator).

## 1. Live Demo Deployment (GitHub + Vercel)

This repository includes `vercel.json` configured with `"outputDirectory": "public_html"` so Vercel serves the static site automatically with zero build step.

1. Push this repository to GitHub (`realestate`):
   ```bash
   git remote add origin https://github.com/Utsavthesiya146/realestate.git
   git branch -M main
   git push -u origin main
   ```
2. Open [Vercel Dashboard](https://vercel.com/new) → **Add New Project** → select your GitHub repository.
3. Keep **Framework Preset: `Other`** and click **Deploy** (`vercel.json` automatically maps `public_html/`).
4. Share the generated `*.vercel.app` live link for client/team demo approval.

## 2. Hostinger Deployment (`public_html`)

1. Open **Hostinger hPanel → Files → File Manager**.
2. Open the domain's `public_html` directory.
3. Upload all contents inside `d:\HB\realestat\public_html\` directly into `public_html/` (preserving `assets/`, `css/`, `js/`, `.htaccess`, and all `.html` files).
4. Legacy WordPress paths (`/about-us/`, `/services/`, `/team/`, `/gallery/`, `/contact-us/`) automatically resolve via `.htaccess`.

## 3. Admin Panel (`/admin`) & Updating Services / Content

Open **`/admin`** (e.g. `https://nammabhoomiproperties.vercel.app/admin` or `/admin.html`) to manage the entire website from one dashboard:
- **Default Login:** `admin@nammabhoomiproperties.com` / `NammaAdmin@2026`
- **Manage:** Company & Social Media Icons, Hero Slides, Services, Properties, Gallery, Blogs & Guides, Testimonials, FAQs, and Client Inquiries / Owner Submissions.
- **Live & Permanent Publishing:** Changes preview immediately in your browser via `localStorage`. Click **Download site-data.js** inside `/admin` and replace `public_html/js/site-data.js` to publish updates permanently to all visitors on Vercel/Hostinger.

All company details, services, property listings, team profiles, and gallery items are stored in `public_html/js/site-data.js`.

## 4. Migrated Pages

| Original URL | New Page | Purpose |
|---|---|---|
| `/` | `index.html` | Beyot Hero Slider, Search Tabs, Services, Featured Listings, EMI Calculator, Team & Testimonials |
| `/services/` | `services.html` | Core Real Estate Services & Execution Process |
| `/about-us/` | `about-us.html` | Our Story, Vision, Mission & Values |
| `/gallery/` | `gallery.html` | Filterable Portfolio Gallery + Lightbox |
| `/blogs/` | `blogs.html` | Bengaluru Real Estate & Construction Blogs |
| `/contact-us/` | `contact-us.html` | Inquiry Form, Laggere Bengaluru Office Card & Google Map |
| *Services Menu* | `properties.html` | Filterable Grid/List Archive + Compare Drawer & Favorites |
| *Services Menu* | `property-details.html` | Gallery, Specs, Amenities, Inquiry & EMI Estimator |
| *Services Menu* | `submit-property.html` | Free Property Registration & Appraisal Form |
| `/admin` | `admin.html` | Complete CMS Admin Panel |

