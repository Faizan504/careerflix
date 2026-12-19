=== BIM Ally ===
Requires at least: 6.4
Tested up to: 7.2
Requires PHP: 7.4
Version: 1.0.0
License: GPLv2 or later

Custom theme for BIM Ally: BIM staffing, outsourcing and project delivery in Dubai, UAE.
It has 3D hero scenes, scroll animation, a live GCC site board, built-in SEO/GEO and one-click demo import.

== Install ==

1. Appearance → Themes → Add New → Upload Theme. Choose bim-ally-theme.zip and activate it.
2. Appearance → BIM Ally Setup → "Import demo content".
   This imports 21 pages, 9 BIM services, 9 projects, 6 jobs and 6 blog posts.
   It also sets up the header and footer menus, the front page, the blog page (/insights/) and "Post name" permalinks.
   Images go into the Media Library with alt text.
   The import is safe to run again: it matches items by slug.
3. Appearance → Customize → BIM Ally company: set the phone, email, WhatsApp, address, map coordinates, hours and social links.
   These feed the footer, structured data and llms.txt.

== Content types ==

* BIM Services: /bim-services/<slug>/
* Projects (with Sectors): /projects/<slug>/
* Jobs (with Disciplines): /careers/<slug>/. Each job outputs Google Jobs (JobPosting) schema.
* Enquiries: private. Every website form is saved here and emailed to the admin email address.
  Change the recipient with the bimally_enquiry_recipient filter.

Shortcodes, usable on any page:
* [bimally_projects]
* [bimally_jobs]
* [bimally_posts count="6"]

== SEO & GEO ==

* An "SEO & GEO" box on every page, post, service, project and job holds:
  meta title, meta description, social image, card image + alt text, and noindex.
* Built-in tags:
  * meta title and meta description
  * canonical
  * Open Graph and Twitter cards
  * robots (max-image-preview:large)
  * hreflang en-ae
  * geo.region AE-DU, geo.position and ICBM
* JSON-LD structured data:
  * ProfessionalService / Organization, with address, geo coordinates and areas served
  * WebSite with SearchAction
  * BreadcrumbList
  * Service
  * JobPosting
  * BlogPosting
  * FAQPage, built automatically from FAQ blocks (<details class="q">)
  * Speakable
* /llms.txt is generated automatically as a summary for AI assistants.
* robots.txt allows search and AI answer engines (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) and lists the sitemap.
* Images always get alt text: from the Media Library, from the meta box, or from a descriptive fallback.
  New uploads get alt text from the file title.
* XML sitemap: core /wp-sitemap.xml (private enquiries are excluded).
* If Yoast SEO, Rank Math, AIOSEO, SEOPress or The SEO Framework is active, the theme hands meta tags over to the plugin.
  It keeps only the schema the plugin doesn't produce.

== Editing pages ==

Imported pages are stored as Custom HTML blocks, so the design stays pixel-identical.
Edit the text inside the block. Links use {{home}} and {{theme}} placeholders, so content survives a domain change.

== Credits ==

* three.js (MIT), GSAP (Standard license), Lucide icons (ISC)
* Photos from Unsplash (Unsplash License)
