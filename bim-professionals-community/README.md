# BIM Professionals Community: design preview

Connect. Learn. Build. Grow.

A static HTML version of the full site, built against the website scope document, for client design approval before the live build. `scope.html` lists every scope requirement and whether it works in this preview or needs the live platform.

## Open it
Unzip and open `index.html` in a browser. No server or install needed. Fonts load from Google Fonts, so they need an internet connection; without one the site uses system fonts.

## What is real and what is example
- **Live figures** (questions, challenges, learning paths, resources, public profiles, categories, disciplines, CV rubric weights) were copied from bimprofessionals.community on 14 December 2026.
- **Example content** (people, companies, jobs, events, posts, questions, applicants) carries an "Example" badge. The "Hide examples" pill at the bottom of every page switches it off, so only live data and your own entries show.
- **Reference data** (BIM terms, LOD levels, Revit shortcuts, ISO 19650 naming and BEP sections) is real.
- **Generators** (bio, cover letter, interview prep, roadmap) are rule-based templates, not AI. **Calculators** (salary, quantity) show their assumptions.

## How it works without a backend
- Everything you create is saved in this browser only (`localStorage`, keys starting `bpc:`): account, profile, posts, answers, polls, applications, alerts, group joins, event registrations, learning progress, assessment attempts, resumes, employer workspace data and admin actions. Changes sync between open tabs.
- Forms, messages, emails and notifications say clearly that nothing was sent. Submissions are saved as "Pending review", and the admin portal (`admin.html`) can approve them, so you can try both sides.
- Consents are off by default: employer search, CareerFlix sharing and contact sharing on applications all need the member to opt in (Settings, Privacy).
- `assets/js/app.js` has a `LIVE_FEED` setting. Point it at a JSON endpoint to show live counts on the home page.

## Pages (67)
- **Public:** Home, How it works, Features and access, Feed, Q&A, Question, Groups, Group, Events (list and calendar), Jobs, Job, Companies, Company, Professionals, Member profile, Learning (paths, courses, tutorials, resources), Learning path, Track, Tutorial, Assessments, Assessment, Resource library, Challenges, About, For employers, Trust and guidelines, Contact, Sitemap.
- **Career tools (12):** Resume builder, CV score, ATS checker, Profile checker, Portfolio builder, Job matcher, Skill gap, Career roadmap, Salary explorer, Interview prep, Cover letter, Bio generator.
- **Technical tools (15):** Naming convention, BEP checklist (with Word template download), QA/QC, LOD reference, Dictionary, Revit shortcuts, Clash triage, RACI matrix, Model health, Coordination meeting, Deliverables tracker, Family standards, IFC export, Quantity takeoff, Standards library. Hub: Tools.
- **Member (private, noindex):** Dashboard, Profile editor, Messages (inbox, requests, blocked), Notifications, Saved, My jobs, Settings, Join and sign in.
- **Employer and admin (private, noindex):** Employer workspace (company, roles, applicants, candidate search), Admin portal (analytics, members, moderation, Q&A, groups, jobs and employers, learning, assessments, tools, announcements, audit log, privacy requests).
- **Project:** Scope coverage (`scope.html`).

`sitemap.xml` and `robots.txt` are generated; private pages are excluded and carry `noindex`.

## Photos
All photos come from Wikimedia Commons under Creative Commons licences. Each page credits its photo in the footer, and `assets/img/credits.json` lists them all. No photo is used on more than one page.
