# AEC7D website (static build)

Upload the contents of this folder to the web root of aec7d.com. Every page is a folder with an `index.html`, giving clean URLs such as `/bim-services-dubai/`.

## Pages (28)
- `/` Home (interactive 3D BIM viewer)
- `/architectural-bim-services/` Architectural BIM services for UAE &amp; GCC projects
- `/structural-bim-services/` Structural BIM, RC detailing &amp; steel modelling
- `/mep-bim-services/` MEP BIM services for UAE contractors &amp; consultants
- `/infrastructure-bim-services/` Infrastructure BIM for roads, utilities &amp; bridges
- `/bim-coordination-services/` BIM coordination &amp; clash detection in Dubai
- `/bim-shop-drawings/` BIM shop drawing services for fabrication &amp; site
- `/scan-to-bim-services/` Scan-to-BIM &amp; as-built modelling
- `/bim-management-services/` BIM management, BEPs &amp; ISO 19650 support
- `/4d-5d-bim-services/` 4D construction sequencing &amp; 5D quantity take-offs
- `/digital-engineering-services/` Digital engineering, digital twins &amp; handover
- `/bim-services-dubai/` BIM services in Dubai for UAE &amp; GCC projects
- `/bim-staffing-dubai/` BIM staffing for UAE &amp; GCC projects
- `/hire-bim-engineers-uae/` Hire BIM engineers in the UAE
- `/bim-project-delivery/` Managed BIM project delivery
- `/bim-outsourcing-uae/` BIM outsourcing with a Dubai point of contact
- `/about-aec7d/` Your BIM &amp; digital engineering partner across the GCC
- `/industries/` BIM for every construction sector in the GCC
- `/projects/` BIM project experience
- `/gcc-locations/` Based in Dubai. Working across the GCC.
- `/bim-services-abu-dhabi/` BIM services for Abu Dhabi projects
- `/bim-services-saudi-arabia/` BIM services for Saudi Arabia projects
- `/bim-services-qatar/` BIM services for Qatar projects
- `/technology-expertise/` Fluent in your BIM toolchain
- `/insights/` BIM insights &amp; practical guides
- `/careers/` Build your BIM career with AEC7D
- `/contact/` Request a BIM proposal
- `/privacy-policy/` Privacy policy

## SEO / GEO included
- Unique title, meta description, canonical, Open Graph and Twitter tags on every page
- JSON-LD: Organization, WebPage, BreadcrumbList, Service and FAQPage (no LocalBusiness: add only once the office address is verified)
- `sitemap.xml`, `robots.txt` (search and AI crawlers allowed), `llms.txt` (summary for AI answer engines)
- One H1 per page, "In short" answer summaries and FAQ sections written as direct answers
- Breadcrumbs, internal links between related services, descriptive image alt text, lazy-loaded images

## Before launch
1. **Forms** do not send data yet. Connect `aecSubmit()` in `assets/js/main.js` (and the home page contact form) to secure server-side processing.
2. **Privacy policy** is a starting draft: have it reviewed.
3. **Projects**: add verified, client-approved case studies when available.
4. **Certifications**: none are claimed. Add only documented ones.
5. **Nginx**: set `error_page 404 /404.html;` and `try_files $uri $uri/ =404;`.

Photos: Unsplash (free under the Unsplash License). Logo: official AEC7D logo.
