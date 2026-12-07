# CareerFlix — marketing website (Next.js)

The careerflix.com public website rebuilt in **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, using the
**CareerFlix New UI** design (careerflixwebsite-new2.vercel.app) and the **content and page structure of the live
careerflix.com**, so existing URLs and SEO are preserved.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Requires Node 20.9+. Deploys to Vercel as-is (set the env vars in the project settings).

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used for metadata, sitemap and JSON-LD (default `https://careerflix.com`). |
| `NEXT_PUBLIC_APP_URL` | The CareerFlix app. "Log in" → `/login/client`, "Start free" → `/signup/client` (default `https://hire.careerflix.com`). |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Search console verification codes (optional). |
| `ALLOW_AI_TRAINING` | `true` lets AI training crawlers in; default keeps them out. |
| `NEXT_PUBLIC_CANDIDATE_URL` | Candidate portal for the "Candidate login" link (default `https://candidate.careerflix.com`). |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Mail server login used to **email form submissions** (any SMTP provider). |
| `FORMS_TO_EMAIL` | Inbox(es) that receive demo/contact submissions; comma-separate several. |
| `FORMS_FROM_EMAIL` | Sender shown on those emails (the SMTP account or an alias it may send as). |
| `FORMS_SEND_CONFIRMATION` | `true` to also send the visitor a "we got your message" email. |
| `FORMS_RATE_LIMIT` | Form submissions allowed per IP per 10 minutes (default 5). |
| `CAREERFLIX_API_URL` | Backend base URL. Demo and contact submissions are POSTed to `{CAREERFLIX_API_URL}/ContactUsInqueries/` (the same endpoint the live site uses). If empty, submissions are validated and logged only — handy for local dev. |

## What's on the homepage (a replica of the New UI)

Every section is rebuilt from the New UI markup, including its motion system:

| Section | What it does |
|---|---|
| Hero | Light beams, 3D candidate lanes, word-by-word headline, and a **36-second scripted product tour** on a 1440×900 canvas: a recruiter types an invite, bulk-uploads 42 candidates, scores count up in *To Evaluate*, Lian's record opens with her **video answer playing**, and she is shortlisted with a WhatsApp toast. Camera zooms follow the action. Hover or press Space to pause. The frame flattens from a 3D tilt as you scroll. **Click it (or “Try it yourself”) on tablet/desktop to switch to a working demo dashboard** (`components/tour/DemoApp.tsx`) with dummy data: clickable sidebar, live dashboard, searchable interviews list with *Create interview* and open/close, invite form with validation, bulk invite by CV files or a CSV (or the sample file), stage tabs with shortlist / hire / talent pool / discard, CSV export, and a candidate page with video, per-question analysis, star rating, tags and notes. Invited candidates “record answers” on their own a few seconds later. Nothing is saved or sent; “Replay tour” switches back. |
| Happening now | A live feed: a new hiring event arrives every few seconds, with "just now / 2m ago" timestamps. |
| Results | Counters count up when they come into view. |
| Who it's for | Four audience tabs, autoplaying with a progress bar; each has its own live panel. |
| How it works | Scroll-driven: three tall steps with a sticky panel that cross-fades between three animated scenes. |
| The platform | Five module tabs (no scrollbar, arrow-key and phone-arrow navigation, autoplay with progress bar), each with a live scripted scene. |
| Candidate record | Six tabs; the camera zooms to the matching part of the record. Includes a pause control. |
| WhatsApp | A broadcast with climbing sent/delivered/read/replied counts, and a phone thread with an AI-agent reply. |
| Make it yours | **Fully functional settings:** brand colour, logo upload with live preview, video and email toggles, a playable welcome video; team invites with validation and a seat counter, role changes and an editable permission matrix; HTTPS-only webhook test deliveries **signed with real HMAC-SHA256**, API-key reveal behind a one-time code, and real CSV/JSON exports. |
| Pricing | Sliding monthly/yearly toggle, animated prices, pointer-tracking card glow, and an expandable comparison of every limit. |
| FAQ, CTA, footer | Accordion with FAQ structured data, a hiring-role input that rewrites the film-credits reel and the trial link, and a giant wordmark footer. |

Inner pages use the same motion system: word-rise headings, reveals, count-ups and the shutter CTA. Each product page shows its module's live scene, plus a real photo (or the candidate's video answer) and a "Watch the tour" video.

### Media
- `public/media/careerflix-tour.{mp4,webm,jpg}`: product-tour video **recorded from the site's own hero tour** (36 s). It plays in the "Watch the tour" dialog.
- `public/media/lian-answer.*` and `sara-welcome.*`: short looping clips made from the design's portraits (subtle motion). **Swap in real product footage** when you have it; the file names are all the code depends on.
- `public/images/*`: workplace photography from Unsplash (free to use under the Unsplash licence), self-hosted.
- `public/people/*`: the demo portraits used in the design.

### "Real-time" data
The marketing demos run on a **simulated live feed** (`components/motion/live.ts`): it starts after page load and emits events every few seconds, and counters drift upward. There is no public CareerFlix API for live stats. If one is added (SSE or websocket), replace `useLiveFeed`'s interval with that subscription. The forms are fully live (see `/api/forms`).

## Form emails

Each demo or contact submission is emailed to `FORMS_TO_EMAIL` as a formatted message, with **Reply-To set to the visitor** so you can just hit Reply. Delivery happens in `lib/mailer.ts` and works with any SMTP provider:

| Provider | `SMTP_HOST` | `SMTP_PORT` | Password |
|---|---|---|---|
| Google Workspace / Gmail | `smtp.gmail.com` | `465` | An **App Password** (Google Account → Security → 2-Step Verification → App passwords) |
| Microsoft 365 / Outlook | `smtp.office365.com` | `587` | The mailbox password; an admin may need to enable *Authenticated SMTP* for it |
| Zoho Mail | `smtp.zoho.com` | `465` | An app-specific password |
| cPanel / hosting email | `mail.yourdomain.com` | `465` | The mailbox password |

If `CAREERFLIX_API_URL` is also set, submissions go to both destinations. The visitor sees success if at least one of them receives the message.

## SEO and GEO (search engines and AI assistants)

Everything is generated from the content files, so it stays correct when copy or prices change.

**Search engines (SEO)**
- Every page: unique title and description, canonical URL, Open Graph and Twitter tags, and a **branded 1200×630 share image** (`opengraph-image.tsx` per route, rendered at build time with `lib/og.tsx`).
- Structured data (JSON-LD), linked into one graph by stable `@id`s (`lib/seo.tsx`):
  - site-wide: `Organization`, `WebSite`, and `SoftwareApplication` with real plans and prices;
  - each page: `WebPage` (`AboutPage`, `ContactPage` or `CollectionPage` where they fit);
  - product pages: the module as a `SoftwareApplication` with its features and price range, a `HowTo` for its steps, `BreadcrumbList` and `FAQPage`.
- `sitemap.xml` with real last-modified dates and image entries; `robots.txt`; web manifest; PNG and Apple touch icons; rich-preview settings for Google (`max-image-preview: large`).
- One `<h1>` per page, semantic headings, server-rendered HTML (crawlers see the full content without running JavaScript).

**AI assistants (GEO, generative engine optimisation)**
- [`/llms.txt`](https://llmstxt.org): a short markdown summary of CareerFlix with links to every page, for ChatGPT, Claude, Perplexity and others.
- `/llms-full.txt`: the full product facts in one markdown file (every module's features, steps, limits and FAQs, the pricing table, security, integrations).
- `robots.txt` explicitly allows AI answer engines (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot…). AI *training* crawlers stay blocked, matching careerflix.com today; set `ALLOW_AI_TRAINING=true` to allow them.
- Answer-first copy: a clear definition of CareerFlix, concrete numbers (limits, prices, retention days) and FAQ answers on every product page, which assistants can quote.

**When you go live**
1. Set `NEXT_PUBLIC_SITE_URL` to the real domain (e.g. `https://careerflix.com`). Canonicals, the sitemap, share images and structured data all use it.
2. **Cloudflare:** careerflix.com currently serves Cloudflare's managed robots.txt, which blocks AI crawlers before this site's rules apply. In Cloudflare, go to *Security → Bots* and turn off **Block AI bots** and the **managed robots.txt** (AI Crawl Control), or the GEO rules above have no effect.
3. Verify the domain in Google Search Console and Bing Webmaster Tools (paste the codes into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION`), then submit `https://your-domain/sitemap.xml` in both.
4. Check a few pages with Google's Rich Results Test and a share preview (e.g. LinkedIn Post Inspector).
5. When copy or prices change, bump `CONTENT_UPDATED` in `lib/seo.tsx`.

## Pages (all live careerflix.com URLs are kept, with trailing slashes)

| URL | Page |
|---|---|
| `/` | Home — New UI design (hero, live ticker, audiences, how it works, platform tabs, candidate record, WhatsApp, branding picker, pricing, FAQ, role CTA) |
| `/platform/` | All modules, choose-by-goal, availability by plan |
| `/one-way-video-interview-software/` | Video Interviews |
| `/skills-assessment-software/` | Assessments |
| `/talent-pool-software/` | Talent Pool |
| `/whatsapp-recruitment/` | WhatsApp |
| `/ai-resume-screening-software/` | Bulk Resume Analyzer |
| `/recruitment-resume-editor/` | Bulk Resume Editor |
| `/ai-recruitment-software/` | AI Hiring Flow |
| `/job-application-form-software/` | Job Forms |
| `/hiring-solutions/` | Agencies, HR teams, hiring managers, high-volume (anchors `#recruitment-agencies` etc.) |
| `/plans-and-pricing/` | Plan cards (monthly/yearly), full comparison table, billing, pricing FAQ |
| `/request-demo/` | Demo booking form (live) |
| `/contact/` | Contact form (live); `?topic=enterprise` preselects Enterprise |
| `/faq/`, `/security/`, `/recruitment-integrations-webhooks/`, `/about-careerflix/` | Resources & company |
| `/privacy-policy/`, `/terms-and-conditions/` | Legal (verbatim from the live site) |
| `/sitemap.xml`, `/robots.txt` | Generated |

Redirects: `/pricing`, `/about`, `/terms-of-service`, `/demo` → their canonical pages.

## Project structure

```
app/
  layout.tsx              Root layout: font, header/footer, Organization JSON-LD
  page.tsx                Home
  [slug]/page.tsx         The 8 product pages (one template, statically generated)
  …/page.tsx              Other pages
  api/forms/route.ts      Validates inquiries (zod), honeypot + rate limit, forwards to the backend
  sitemap.ts, robots.ts
lib/
  site.ts                 URLs, navigation, footer links
  seo.tsx                 Metadata + JSON-LD helpers (FAQPage, BreadcrumbList)
  forms.ts                Shared zod schemas for demo/contact forms (client + server)
  content/
    modules.ts            Every product page's copy, features, steps, plan table, FAQ
    plans.ts              Prices & limits — the single source for every pricing table
    pages.ts              FAQ, solutions, security, integrations, about, legal text
components/
  layout/                 Header (sticky pill nav, dropdowns, mobile menu), Footer
  home/                   Homepage sections from the New UI
  sections/               Reusable page sections (hero, stats, feature grid, steps, tables, FAQ, CTA band, photos…)
  forms/                  Demo & contact forms
  pricing/                Pricing cards with monthly/yearly toggle
  ui/                     Buttons, logo, icons, accordion, reveal-on-scroll, avatars, score ring
  motion/                 Motion system: MotionProvider, Words (headline animation), Stage (scaled tour canvas),
                          CountUp, timeline helpers, live feed
  tour/                   Scripted product-tour scenes (hero, how-it-works, modules, record, WhatsApp, talent pool)
  legal/                  Legal document layout
public/people/            Demo portraits used in mockups (self-hosted, from Unsplash)
```

**Editing content:** all copy lives in `lib/content/*`. Change a price once in `plans.ts` and every pricing card and
table on the site updates. Adding a product page = adding an entry to `modules.ts`. The content files are typed and
shaped so they can be moved into a headless CMS later without touching components.

**Design tokens** (colours, fonts, easing) are in `app/globals.css` under `@theme`. The New UI motion rules (reveals, word animation, keyframes, `no-scrollbar`) are in `app/motion.css`. Both are copied from the New UI. Everything respects `prefers-reduced-motion`: the tours show a still frame instead of playing.

## Quality

- Every page statically prerendered; product pages via `generateStaticParams`.
- Per-page titles/descriptions match the live site; canonical URLs, Open Graph, FAQPage / BreadcrumbList / Product / Organization JSON-LD.
- Accessible: skip link, labelled forms with inline errors, keyboard-operable menus/tabs/accordions, `prefers-reduced-motion` respected.
- Checked at 390px, 768px and 1440px with no horizontal overflow.
