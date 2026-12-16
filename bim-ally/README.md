# BIM Ally website (static HTML)

This is the complete BIM Ally site: the homepage, 29 inner pages, a 404 page, a sitemap and a downloadable company profile. It's built to the BIM Ally Website Strategy & Development Scope.

## Preview

To preview it, open `index.html` in a browser. Every page works when opened straight from disk, 3D included. Some things load from the internet, so you need a connection: fonts, icons, photos, the animation libraries, and the live Dubai weather from Open-Meteo.

## Deploy

1. Upload everything except `_build/` to the web root.
2. Set up clean URLs, so that `/bim-services/` serves `bim-services.html`:
   - **Apache / cPanel:** the included `.htaccess` does this.
   - **nginx (e.g. aaPanel):** copy the rules from `nginx.conf.example` into the site's server block.
3. Submit `sitemap.xml` in Google Search Console.

## Pages

| Section | Pages |
|---|---|
| Home | index.html |
| About | about.html: Who We Are, Why BIM Ally, Our Approach, Our Team |
| BIM Services | bim-services.html, architectural-bim, structural-bim, mep-bim-services, infrastructure-bim, bim-coordination, shop-drawings, scan-to-bim, bim-management (incl. 4D/5D), digital-engineering |
| BIM Staffing | bim-staffing-services.html, hire-bim-engineers, onsite-bim-staffing, remote-bim-engineers, dedicated-bim-team, bim-team-augmentation |
| Project Delivery | bim-project-delivery.html (end-to-end), bim-modeling-services, offshore-bim-production, bim-quality-assurance. The menu also links the coordination, shop drawing and Scan-to-BIM pages as delivery scopes. |
| Industries | industries.html (6 sectors) |
| Projects | projects.html: portfolio, case study format, deliverables |
| Resources | resources.html: insights, software expertise, FAQs |
| Careers | careers.html: open positions, CV upload |
| Contact | contact.html: Request BIM Resources, Build a Dedicated Team, Request Project Proposal, Contact Us |
| Legal | privacy.html, terms.html, 404.html |

The three ways to work with BIM Ally (Hire BIM Professionals, Build a Dedicated BIM Team, Outsource a BIM Project) appear in a strip at the bottom of every page.

## Editing

`index.html` is edited by hand. All inner pages are generated from the files in `_build/`:

```bash
python3 _build/build.py
```

- `_build/services.py`: content for the service pages
- `_build/build.py`: every other page, plus the sitemap, robots.txt and server config files
- `_build/layout.py`: the shared menu, footer, forms and sections
- `_build/hero3d.js`: the 3D hero scenes, one per page (26 in all). Each page picks its scene with `data-variant`
- `_build/company-profile.html`: the source of `assets/BIM-Ally-Company-Profile.pdf`. To update the PDF, edit this file and print it to PDF with background graphics turned on.

## Before launch (scope §12)

1. **Placeholders:** search all pages for `SAMPLE`, `ADD`, `DRAFT` and `[`. They mark example projects, job listings, the office address, the WhatsApp number (`https://wa.me/`), the legal entity details and the legal text. Replace each with verified content.
2. **Forms:** they don't send anything yet. Connect them to the sales inbox or CRM; the spot is marked `TODO` in `assets/site.js`. Keep the consent box, spam protection and file limits (10 MB for job descriptions, 25 MB for project files).
3. **Analytics:** add GA4 and the Search Console verification tag.
4. **Legal pages:** have `privacy.html` and `terms.html` approved by a legal advisor.
5. **Software and services:** publish only capabilities the team can demonstrate (scope §3 and §10).
6. **GCC pages:** country landing pages such as `/bim-services-saudi-arabia/` are left out on purpose. The scope says to add them only once delivery in that market is verified.
