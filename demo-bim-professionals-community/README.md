# BIM Professionals Community: demo site for client review

Connect. Learn. Build. Grow.

**This is the demo copy.** Everything works exactly as on the live site, but search engines are told not to index any of it:
- every page carries `<meta name="robots" content="noindex, nofollow, noarchive">`
- `.htaccess` sends the header `X-Robots-Tag: noindex, nofollow, noarchive` with every file, including images, downloads and the server's answers
- `robots.txt` blocks the whole site, and there is no `sitemap.xml` and no canonical link

Upload it to the root of your demo domain or subdomain, for example `demo.yourdomain.com`. Hostinger gives each subdomain its own folder, such as `public_html/demo`. Use that folder wherever the steps below say `public_html`. Do not put it in a sub-folder of another site (`yourdomain.com/demo/`), because the short addresses and the not-found page expect to sit at the root.

The full site (75 pages), now with two sides: a BIM services agency (services, projects, quotes and a delivery network) and the free BIM community. It uses the same colours and brand as before. It ships with a small PHP server, `api/index.php`. When you upload it to Hostinger, real people can join, post, answer, vote, message each other, follow, join groups, apply for jobs, request quotes, apply to the delivery network and get notifications. Everyone sees new activity within about 4 seconds, with no page reload.

## Put it live on Hostinger (about 10 minutes)

1. **Upload the files.** In hPanel open **Websites, File Manager**, then go into `public_html`. Delete the default `default.php` or `index.php` if there is one. Upload the zip, right-click it and choose **Extract**. Move the *contents* of the `demo-bim-professionals-community` folder straight into `public_html`, so that `public_html/index.html` and `public_html/api/` exist. Keep the hidden `.htaccess` files. If you cannot see them, use the File Manager setting "Show hidden files".
2. **Check PHP.** Go to **Websites, Advanced, PHP Configuration**. Choose PHP **8.1 or newer** (8.2 or 8.3 is fine). Under PHP extensions, make sure **pdo_sqlite** is ticked. It is on by default on Hostinger.
3. **Turn on SSL.** Go to **Websites, Security, SSL**, install the free certificate, and switch on **Force HTTPS**.
4. **Create the administrator.** Open `https://your-domain/setup.html`. The page checks the server and lists anything to fix. Type the **setup code** from `api/config.php`, then your name, email and a password (at least 10 characters). You land in the admin portal.
   - This package's setup code is in `api/config.php` (`SETUP_CODE`). Change it there before uploading if you want your own.
   - Setup works only once. After the first administrator exists, `setup.html` only shows the server check.
5. **Try it with two people.** Open the site in a second browser, or on your phone, and join as a normal member. Post in the feed, ask a question, or send a message. It appears for the other person within a few seconds.

If `setup.html` reports that the **data folder is not writable**, set the permission of `public_html/api/data` to **755** in the File Manager (right-click, Permissions).

## What happens where

| Where | What |
|---|---|
| `*.html`, `assets/` | The pages. They work like before and talk to the server in the background. |
| `api/index.php` | The whole server: accounts, sign-in sessions, posts, Q&A, groups, messages, notifications, jobs, applications, moderation, admin. |
| `api/config.php` | The setup code, the database location, registration on or off, and how long a sign-in lasts. |
| `api/data/` | The database, one SQLite file. The folder is locked by its own `.htaccess`, and the file name is random. |
| `.htaccess` | Short addresses (`/jobs` opens jobs.html), the scope's SEO addresses (`/bim-jobs` and the others), the not-found page, security headers and caching. |

## Demo-day checklist

- **Example content.** The people, companies, jobs and events marked "Example" fill the site so it does not look empty for the demo. In the admin portal, the **Example content** switch on the **Analytics** screen turns them off for everyone once real members arrive. Each visitor can also hide them with the pill at the bottom of the page.
- **Moderation.** New groups, resources, event proposals, practical submissions and jobs start as **Pending review**. Approve them in the admin portal. Companies need **Verify** before their jobs can be approved. Jobs come from employers only: an employer creates a company in the **Employer workspace**, an admin verifies it, then approves each job.
- **Verifying members.** There is no email sending yet, so admins verify members: **Admin portal, Members, Verify**. The same screen restricts, suspends, changes roles, and sets a temporary password for someone who is locked out.
- **Contact form.** Messages arrive in **Admin portal, Contact messages**, and admins get a notification. Reply by email.
- **Quote requests.** The **Get a quote** form works for visitors who have not joined. Requests arrive in **Admin portal, Quote requests**, with a notification for admins. Move each one along New, Contacted, Proposal sent, Won or Lost, reply by email, or download them as CSV. Members who sent a request see its status on the quote page.
- **Delivery network.** Members apply on the **Delivery network** page. Review them in **Admin portal, Delivery network**. Approving adds a **Delivery partner** badge to their profile and lists them on that page.
- **Projects.** The six case studies are examples, marked "Example", and the example switch hides them. Publish real ones in **Admin portal, Projects**, and only with the client's permission.
- **Announcements.** **Admin portal, Announcements** reaches every member's notifications.

## After the client approves: going live

The live version is the same site without the no-index rules: `bim-professionals-community-site.zip`. It has the same setup code and the same database file name, so you can keep everything people created during the demo:
1. In the demo's File Manager, download `api/data/community-….sqlite`.
2. Upload the live zip to the live domain and extract it as in step 1 above. **Do not run setup.html yet.**
3. Upload the downloaded `.sqlite` file into the live site's `api/data/` folder. Your administrator account and all members, posts and jobs come with it.
4. To start fresh instead, skip step 3 and run `setup.html` on the live site.
5. Delete or password-protect the demo site afterwards (hPanel: Advanced, Password Protect Directories), so there are not two copies.

## Backups

All data is in one file: `api/data/community-….sqlite`. To back up, download it from the File Manager. To restore, upload it back to the same place. Hostinger's own daily backups also include it.

## Real, example, and not yet built

- **Real:** everything members create on this server. Live figures on the home page were copied from bimprofessionals.community on 14 December 2026. Reference data (BIM terms, LOD, Revit shortcuts, ISO 19650 naming, BEP sections) is real.
- **Example:** the badged example people, companies, jobs, events, posts, project case studies and delivery partners. Service prices are not shown: each service lists what affects the price, and every quote is priced by hand. Generators (bio, cover letter, interview prep, roadmap) are rule-based templates, not AI. Salary figures come from ranges that employers publish on this site.
- **Agency content to confirm:** the 12 services, their deliverables and the engagement models are written as a sensible starting point. Check them against what the agency really offers before launch.
- **Not yet built, needed for the production launch:**
  - Email sending (verification links, password-reset emails, email notifications and digests). These are done by an admin or shown in the app for now.
  - File storage (CV, portfolio and Revit family uploads). Only file names are shared; images are stored inside the database, so keep them small.
  - Sign in with Google or LinkedIn.
  - Market data feeds (external job boards, salary surveys).
  - Live updates use polling every 4 seconds. That is fine for a demo and a few hundred members. For a large launch, move to MySQL and a push service.

## Run it without a server

Open `index.html` straight from your computer and the site runs as a single-person preview. Everything you do is kept in that browser only, which is handy for checking designs offline. Multi-user features need the upload.

## Pages

75 pages, including Home, Services, a page per service, Projects, project case studies, Get a quote, Delivery network, Feed, Q&A, Groups, Events, Jobs, Companies, Professionals, Learning, Assessments, Resources, Challenges, 12 career tools, 15 technical tools, member pages (dashboard, profile, messages, notifications, saved, my jobs, settings), the employer workspace, the admin portal, `setup.html`, `scope.html` (every scope requirement and its status) and `404.html`. `sitemap.xml` and `robots.txt` leave out private pages, which also carry `noindex`.

## 3D animations

Five real-time 3D BIM animations, each shown once: the home page (disciplines federating into one model), Services (LOD 100 to LOD 400), BIM coordination (a clash found and resolved), Scan to BIM (point cloud to model) and 4D sequencing (24 weeks of construction). They are drawn live with three.js (MIT licence, `assets/js/bim3d.js`, loaded only on those pages), so there are no video files to host. Each has a pause button. They pause when scrolled out of view, start paused for visitors who ask for reduced motion, and fall back to a drawing on devices without WebGL.
