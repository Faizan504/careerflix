# BIM Professionals Community: design preview

A static HTML version of the full site, for client design approval before the live build.

## Open it
Unzip and open `index.html` in a browser. No server or install needed. Fonts load from Google Fonts, so they need an internet connection; the site falls back to system fonts without one.

## What is real and what is example
- **Live figures** (questions, challenges, learning paths, resources, public profiles, categories, disciplines, CV rubric weights) were copied from bimprofessionals.community on 14 December 2026.
- **Example content** (people, companies, jobs, events, posts, questions) carries an "Example" badge. The "Hide examples" pill at the bottom of every page switches it off, so only live data and your own entries show.
- **Reference data** (BIM terms, LOD levels, Revit shortcuts, ISO 19650 naming) is real and accurate.

## How it works without a backend
- Everything you create (account, posts, answers, applications, group joins, event registrations, progress, resumes) is saved in this browser only (`localStorage`, keys starting `bpc:`). Changes sync between open tabs.
- Forms and messages say clearly that nothing was sent. Submissions are saved as "Pending review".
- The CV score page reads .txt files or pasted text in this preview.
- `assets/js/app.js` has a `LIVE_FEED` setting. Point it at a JSON endpoint to show live counts on the home page.

## Photos
All photos come from Wikimedia Commons under Creative Commons licences. Each page credits its photo in the footer, and `assets/img/credits.json` lists them all. No photo is used on more than one page.

## Pages (35)
Home, Feed, Q&A, Question, Groups, Group, Events, Jobs, Job, Companies, Company, Professionals, Profile, Learning, Path, Assessment, Resource library, Challenges, Tools, Naming convention builder, BEP checklist, QA/QC checklist, LOD reference, BIM dictionary, Revit shortcuts, Clash triage, RACI matrix, CV score, Resume builder, Messages, Dashboard, Join / sign in, About, For employers, Trust and guidelines.
