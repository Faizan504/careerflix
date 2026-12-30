# BIM Professionals Community (Next.js)

The BIM services agency and professional community as a Next.js app with its own database.

- **Next.js 16 (App Router), React 19, TypeScript.** Each of the 74 pages is a server-rendered route with clean addresses (`/bim-services/coordination`, `/bim-jobs`, `/bim-qa`...).
- **Database: SQLite through libSQL and Drizzle ORM.** On your computer it is a single file that is created on the first run. In production you can use the same file on a Node server, or a hosted libSQL database (Turso) on Vercel.
- **Accounts and sharing between members:** sign-up, sign-in (httpOnly session cookie, scrypt passwords), posts, Q&A, groups, messages, notifications, companies, jobs and applications, quotes, the delivery network, published projects and the admin portal. Access rules live in `lib/server/api.ts`.
- **SEO and GEO:** per-page titles, descriptions, canonical links, Open Graph and Twitter cards, robots rules, `sitemap.xml`, schema.org structured data, `llms.txt` and `llms-full.txt` for AI assistants, and server-rendered content on every public page. Details are below.
- **Real-time 3D BIM scenes** (three.js) on the home page, the services page and the coordination, Scan to BIM and 4D service pages. They are loaded only on those pages.

## Run it on your computer

You need **Node.js 20.9 or newer**. Version 22 LTS is a good choice; download it from https://nodejs.org. Check your version with:

```bash
node -v
```

1. Unzip the folder and open a terminal in it.

2. Install the dependencies:

```bash
npm install
```

3. Create your local settings file from the example:

```bash
cp .env.example .env.local
```

   On Windows (Command Prompt) use `copy .env.example .env.local`. Open `.env.local` and change `SETUP_CODE` to a secret of at least 8 characters.

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:3000. The database file `data/bpc.db` is created automatically.

6. Create the administrator account: open http://localhost:3000/setup, enter the `SETUP_CODE` from step 3 with your name, email and a password, and you are taken to the admin portal. Setup works only once, while no administrator exists.

To run the optimised production version locally instead:

```bash
npm run build
```

```bash
npm start
```

## Settings (environment variables)

| Variable | What it does | Example |
| --- | --- | --- |
| `SITE_URL` | Public address of the site. Used for canonical links, the sitemap, `llms.txt` and structured data. **Set it before `npm run build`**, because public pages are pre-rendered at build time. | `https://bimprofessionals.community` |
| `SETUP_CODE` | Lets the first person create the administrator account at `/setup`. | a long random secret |
| `DATABASE_URL` | Where the data lives. A local file, or a Turso database. | `file:./data/bpc.db` or `libsql://bpc-yourname.turso.io` |
| `DATABASE_AUTH_TOKEN` | Only for Turso. | (token from Turso) |
| `SITE_NOINDEX` | `1` on a demo or staging copy: every page is noindex, `robots.txt` blocks all crawlers and the sitemap is empty. | `0` |
| `ALLOW_REGISTRATION` | `0` closes new sign-ups. | `1` |
| `SESSION_DAYS` | How long a sign-in lasts. | `30` |

Never commit `.env.local`. It is already in `.gitignore`.

## Push it to GitHub

Create an empty repository on GitHub, without a README, then run these in the project folder:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "BIM Professionals Community: Next.js app"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
```

```bash
git push -u origin main
```

`node_modules`, `.next`, the `data` folder (your database) and `.env.local` are ignored, so no secrets or member data are uploaded.

## Put it live

### Option A: Vercel and Turso (recommended)

Vercel cannot keep a database file between requests, so use a hosted libSQL database from Turso. Turso has a free tier.

1. Install the Turso CLI (see https://docs.turso.tech/cli/installation), then sign in and create a database:

```bash
turso auth login
```

```bash
turso db create bpc
```

2. Get its address and a token:

```bash
turso db show bpc --url
```

```bash
turso db tokens create bpc
```

3. On https://vercel.com, import your GitHub repository. Under **Environment Variables**, add `SITE_URL`, `SETUP_CODE`, `DATABASE_URL` (the `libsql://` address) and `DATABASE_AUTH_TOKEN`.
4. Deploy, then open `https://your-domain/setup` to create the administrator. The tables are created on the first request.

### Option B: any server that runs Node.js

This can be a VPS or a hosting plan with Node.js app support. Upload the project, set the environment variables, then run:

```bash
npm install
```

```bash
npm run build
```

```bash
npm start
```

Keep the process running with your host's Node.js app manager or with `pm2`. Here the database is the file in `data/`, so back it up regularly. Run the site on https.

### A demo copy for client review

Deploy a second copy with `SITE_NOINDEX=1` and its own database. Search engines are told not to index anything on it.

## SEO and GEO: what is built in

- **Every public page is server-rendered.** Crawlers and AI answer engines receive the full text without running JavaScript. That includes services, process, FAQs, the BIM dictionary, Revit shortcuts, the LOD scale, tutorials, and members' approved jobs, questions with answers, and public profiles from the database.
- **Metadata per page:** title, description, canonical link, Open Graph and Twitter card. There is a generated share image (`app/opengraph-image.tsx`).
- **Robots rules:** private pages (dashboard, messages, settings, admin and so on) are `noindex` and disallowed in `robots.txt`. Example content (marked "Example" on the site) is `noindex` and never appears in structured data or the sitemap.
- **`/sitemap.xml`** lists every public page, every service and tutorial, and members' live jobs, questions, projects, groups, verified companies and public profiles. It refreshes hourly.
- **schema.org structured data:**
  - Organization and WebSite (with a search action) on every page.
  - BreadcrumbList on every page.
  - OfferCatalog and FAQPage on the home and services pages.
  - Service with FAQPage on each service page.
  - WebApplication for each free tool.
  - DefinedTermSet for the BIM dictionary.
  - HowTo for each tutorial and Course for each learning path.
  - For real member content only: JobPosting, QAPage with answers, ProfilePage, and Article for published projects.
- **GEO (generative engine optimisation):** `/llms.txt` gives AI assistants a map of the site. `/llms-full.txt` holds the full text of every service, the delivery process, FAQs, the dictionary, the LOD scale and the tutorial steps.
- **Old addresses keep working.** Links from the HTML version (`jobs.html`, `job.html?id=...`, `/services`, `/tool-lod`) redirect permanently (308) to the new ones, so existing links and search rankings carry over.
- **Speed:** fonts are self-hosted, photos go through `next/image` (AVIF and WebP), each page loads only its own script, and three.js is loaded only where a 3D scene appears.

After going live, add the site to Google Search Console and Bing Webmaster Tools, and submit `https://your-domain/sitemap.xml`.

## Project structure

```
app/                     routes: one folder per page, plus api/, sitemap.ts, robots.ts, llms.txt, manifest, share image
  api/[action]/route.ts  the JSON API (state, sync, login, register, quote, contact, admin actions...)
  layout.tsx             header, footer, fonts, shared dialogs, Organization structured data
  site.css               the design system (colours, type, spacing tokens and components)
components/              header and footer, icons, photos, the page-script loader, SEO content and structured data
lib/server/              database schema and connection, access rules (api.ts), passwords and sessions
lib/client/              the browser runtime (store synced with the server, search, notifications), 3D scenes
lib/pages/               each page's interactive behaviour, and the page registry (titles, descriptions, addresses)
lib/data/                content: services, projects, dictionary, tutorials, roles, example content, photo credits
drizzle/                 database migrations, applied automatically on start
public/img/              photos (licences and authors in lib/data/photos.json; credited on the pages that use them)
```

How a page works: the route in `app/` renders the page's HTML on the server (React server components). In the browser, `components/PageScript.tsx` loads that page's behaviour from `lib/pages/` once the member's data has arrived from `/api/state`. Changes members make are sent to `/api/sync` and reach other members' open pages within a few seconds.

To change the database tables, edit `lib/server/schema.ts` and run `npm run db:generate`. The new migration is applied on the next start. `npm run db:studio` opens a browser view of the data.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run typecheck` | TypeScript check |
| `npm run db:generate` | Create a migration after changing `lib/server/schema.ts` |
| `npm run db:studio` | Browse the database |

## Example content

Example members, jobs, questions, events and projects (marked "Example") show how the site looks while it is new. Each visitor can hide them with the switch at the bottom of the page. Administrators can turn them off for everyone in the admin portal.

## Licences

Fonts (Hanken Grotesk, Bricolage Grotesque, JetBrains Mono) are under the SIL Open Font License; see `app/fonts`. Photo authors and licences are in `lib/data/photos.json`. three.js is MIT licensed.
