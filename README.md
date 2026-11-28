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
| `NEXT_PUBLIC_CANDIDATE_URL` | Candidate portal for the "Candidate login" link (default `https://candidate.careerflix.com`). |
| `CAREERFLIX_API_URL` | Backend base URL. Demo and contact submissions are POSTed to `{CAREERFLIX_API_URL}/ContactUsInqueries/` (the same endpoint the live site uses). If empty, submissions are validated and logged only — handy for local dev. |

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
  sections/               Reusable page sections (hero, stats, feature grid, steps, tables, FAQ, CTA band…)
  mocks/                  Product UI mockups (client-portal frame + one panel per module)
  forms/                  Demo & contact forms
  pricing/                Pricing cards with monthly/yearly toggle
  ui/                     Buttons, logo, icons, accordion, reveal-on-scroll, avatars, score ring
public/people/            Demo portraits used in mockups (self-hosted, from Unsplash)
```

**Editing content:** all copy lives in `lib/content/*`. Change a price once in `plans.ts` and every pricing card and
table on the site updates. Adding a product page = adding an entry to `modules.ts`. The content files are typed and
shaped so they can be moved into a headless CMS later without touching components.

**Design tokens** (colours, fonts, easing) are in `app/globals.css` under `@theme`, copied from the New UI.

## Quality

- Every page statically prerendered; product pages via `generateStaticParams`.
- Per-page titles/descriptions match the live site; canonical URLs, Open Graph, FAQPage / BreadcrumbList / Product / Organization JSON-LD.
- Accessible: skip link, labelled forms with inline errors, keyboard-operable menus/tabs/accordions, `prefers-reduced-motion` respected.
- Checked at 390px, 768px and 1440px with no horizontal overflow.
