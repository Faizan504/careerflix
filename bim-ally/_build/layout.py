"""Shared layout pieces for BIM Ally inner pages."""
from html import escape

U = "https://images.unsplash.com/"
IMG = {
    "skyline": "photo-1512453979798-5ea266f8880c",
    "burj": "photo-1518684079-3c830dcef090",
    "rebar": "photo-1504307651254-35680f356dfd",
    "plans": "photo-1503387762-592deb58ef4e",
    "plans2": "photo-1503387837-b154d5074bd2",
    "code": "photo-1581094794329-c8112a89af12",
    "siteteam": "photo-1541888946425-d81bb19240f5",
    "scaffold": "photo-1531834685032-c34bf0d84c77",
    "towers": "photo-1486406146926-c627a92ad1ab",
    "meeting": "photo-1600880292203-757bb62b4baf",
    "office": "photo-1497366216548-37526070297c",
    "hotel": "photo-1566073771259-6a8506099945",
    "mep": "photo-1513828583688-c52646db42da",
    "hospital": "photo-1519494026892-80bbd2d6fd0d",
    "school": "photo-1580582932707-520aed937b7b",
    "warehouse": "photo-1586528116311-ad8dd3c8310d",
    "villa": "photo-1600585154340-be6161a56a0c",
    "electric": "photo-1621905251189-08b45d6a269e",
    "walk": "photo-1529400971008-f566de0e6dfc",
}


def img(key, w=1200):
    return f"{U}{IMG[key]}?w={w}&q=72&auto=format&fit=crop"


def i(name):
    return f'<i data-lucide="{name}"></i>'


SERVICES = [
    ("architectural-bim.html", "Architectural BIM", "building-2"),
    ("structural-bim.html", "Structural BIM", "columns-3"),
    ("mep-bim-services.html", "MEP BIM", "fan"),
    ("infrastructure-bim.html", "Infrastructure BIM", "milestone"),
    ("bim-coordination.html", "BIM Coordination", "git-merge"),
    ("shop-drawings.html", "Shop Drawings", "ruler"),
    ("scan-to-bim.html", "Scan-to-BIM", "scan-line"),
    ("bim-management.html", "BIM Management & 4D/5D", "clipboard-check"),
    ("digital-engineering.html", "Digital Engineering", "cpu"),
]
STAFFING = [
    ("hire-bim-engineers.html", "Hire BIM Engineers", "user-plus"),
    ("onsite-bim-staffing.html", "Onsite BIM Staffing", "hard-hat"),
    ("remote-bim-engineers.html", "Remote BIM Engineers", "monitor-smartphone"),
    ("dedicated-bim-team.html", "Dedicated BIM Teams", "users-round"),
    ("bim-team-augmentation.html", "BIM Team Augmentation", "layers-3"),
]
DELIVERY = [
    ("bim-project-delivery.html", "End-to-End BIM Delivery", "package-check"),
    ("bim-modeling-services.html", "BIM Modeling Outsourcing", "box"),
    ("offshore-bim-production.html", "Offshore BIM Production", "globe-2"),
    ("bim-quality-assurance.html", "BIM QA & Model Auditing", "shield-check"),
]
# menu also surfaces delivery-framed service pages (strategy §5)
DELIVERY_MENU = DELIVERY[:3] + [
    ("bim-coordination.html", "BIM Coordination Projects", "git-merge"),
    ("shop-drawings.html", "Shop Drawing Packages", "ruler"),
    ("scan-to-bim.html", "Scan-to-BIM & As-Built", "scan-line"),
] + DELIVERY[3:]

LOGO_SVG = '''<svg class="logo-mark" viewBox="0 0 40 40" fill="none"><path d="M6 30 20 8l14 22" stroke="#e0562b" stroke-width="3.2" stroke-linejoin="round"/><path d="M12 30h16M15 24h10" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>'''


def drop(items, hub, hub_label):
    links = "".join(f'<a href="{h}">{i(ic)}{escape(t)}</a>' for h, t, ic in items)
    return f'<div class="drop">{links}<a class="all" href="{hub}">{escape(hub_label)} →</a></div>'


def nav(active):
    def a(href, label, key, dd=""):
        cls = ' class="act"' if key == active else ""
        chev = i("chevron-down") if dd else ""
        return f'<li><a href="{href}"{cls}>{label}{chev}</a>{dd}</li>'

    menu = "".join([
        a("about.html", "About", "about"),
        a("bim-services.html", "BIM Services", "services", drop(SERVICES, "bim-services.html", "All BIM services")),
        a("bim-staffing-services.html", "BIM Staffing", "staffing", drop(STAFFING, "bim-staffing-services.html", "Staffing overview")),
        a("bim-project-delivery.html", "Project Delivery", "delivery", drop(DELIVERY_MENU, "bim-project-delivery.html", "Delivery overview")),
        a("industries.html", "Industries", "industries"),
        a("projects.html", "Projects", "projects"),
        a("resources.html", "Resources", "resources"),
        a("careers.html", "Careers", "careers"),
    ])

    def mgroup(title, items, hub):
        return f'<details><summary>{title}</summary><a href="{hub}">Overview</a>' + "".join(f'<a href="{h}">{escape(t)}</a>' for h, t, _ in items) + "</details>"

    mobile = (
        '<a href="index.html">Home</a><a href="about.html">About BIM Ally</a>'
        + mgroup("BIM Services", SERVICES, "bim-services.html")
        + mgroup("BIM Staffing", STAFFING, "bim-staffing-services.html")
        + mgroup("Project Delivery", DELIVERY_MENU, "bim-project-delivery.html")
        + '<a href="industries.html">Industries</a><a href="projects.html">Projects</a><a href="resources.html">Resources</a>'
        + '<a href="careers.html">Careers</a><a href="contact.html">Contact</a>'
        + f'<a class="btn btn-primary" href="hire-bim-engineers.html">Hire BIM Professionals {i("arrow-up-right")}</a>'
    )
    return f'''<nav class="nav" id="nav"><div class="wrap">
  <a href="index.html" class="logo" aria-label="BIM Ally home">{LOGO_SVG}BIM&nbsp;Ally</a>
  <ul class="menu">{menu}</ul>
  <a href="hire-bim-engineers.html" class="btn btn-primary cta-btn">Hire BIM Professionals {i("arrow-up-right")}</a>
  <button class="burger" aria-label="Open menu">{i("menu")}</button>
</div></nav>
<div class="mobile-menu" id="mobileMenu">{mobile}</div>'''


FOOTER = f'''<footer><div class="wrap">
  <div class="foot-grid">
    <div>
      <a href="index.html" class="logo" style="color:#fff;margin-bottom:1rem">{LOGO_SVG.replace('currentColor', '#fff')}BIM&nbsp;Ally</a>
      <p style="max-width:30ch">Your BIM Ally. Every step of the way. BIM staffing, outsourcing and project delivery from Dubai.</p>
      <p class="mono" style="margin-top:1rem;font-size:.8rem"><span class="dot"></span>Dubai <span data-live="clock">--:--</span> GST · <span data-live="office">…</span></p>
    </div>
    <div><h5>Services</h5><ul>{"".join(f'<li><a href="{h}">{escape(t)}</a></li>' for h, t, _ in SERVICES[:6])}</ul></div>
    <div><h5>Staffing &amp; delivery</h5><ul>{"".join(f'<li><a href="{h}">{escape(t)}</a></li>' for h, t, _ in STAFFING[1:] + DELIVERY[:1])}</ul></div>
    <div><h5>Company</h5><ul><li><a href="about.html">About BIM Ally</a></li><li><a href="projects.html">Projects</a></li><li><a href="industries.html">Industries</a></li><li><a href="resources.html">BIM Insights &amp; FAQs</a></li><li><a href="careers.html">Careers</a></li><li><a href="contact.html">Contact</a></li><li><a href="assets/BIM-Ally-Company-Profile.pdf" download>Company profile (PDF)</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© <span data-live="year"></span> BIM Ally. Dubai, United Arab Emirates.</span><span><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · <a href="sitemap.xml">Sitemap</a></span></div>
</div></footer>
<a class="wa" href="https://wa.me/" aria-label="Chat on WhatsApp" target="_blank" rel="noopener"><svg viewBox="0 0 32 32"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.1 5.2 16 5.2s10.6 4.7 10.6 10.5S21.8 26.2 16 26.2zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a>'''


import os as _os
HERO3D = open(_os.path.join(_os.path.dirname(__file__), "hero3d.js"), encoding="utf-8").read()


def page(slug, title, desc, active, body, three=False, schema="", no_paths=False):
    three_js = ('<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",'
                '"three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}</script>\n'
                '<script type="module">\n' + HERO3D + '\n</script>') if three else ""
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)}</title>
<meta name="description" content="{escape(desc)}">
<link rel="canonical" href="https://bim-ally.com/{'' if slug == 'index' else slug.replace('.html', '/')}">
<meta property="og:title" content="{escape(title)}"><meta property="og:description" content="{escape(desc)}"><meta property="og:type" content="website">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Inter+Tight:wght@400;500;600&family=Caveat:wght@500;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
{schema}
</head>
<body>
{nav(active)}
{body}
{"" if no_paths else PATHS}
{FOOTER}
<script src="https://unpkg.com/lucide@latest"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="assets/site.js"></script>
{three_js}
</body>
</html>
'''


# ---------- reusable blocks ----------

def crumbs(trail):
    parts = ['<a href="index.html">Home</a>']
    for href, label in trail:
        parts.append('<span class="sep">/</span>')
        parts.append(f'<a href="{href}">{escape(label)}</a>' if href else f'<span>{escape(label)}</span>')
    return f'<nav class="crumbs hero-in" aria-label="Breadcrumb">{"".join(parts)}</nav>'


def hero(trail, h1, lead, ctas, bg, variant=None, tags=(), notes=("drag to rotate", ""), legend=""):
    stage = ""
    if variant:
        n1, n2 = notes
        stage = f'''<div class="stage" data-variant="{variant}" aria-label="Interactive 3D illustration">
      {f'<span class="note tr hand">{n1}</span>' if n1 else ''}{f'<span class="note bl hand">{n2}</span>' if n2 else ''}{legend}</div>'''
    tag_html = f'<div class="tags hero-in">{"".join(f"<span>{escape(t)}</span>" for t in tags)}</div>' if tags else ""
    cta_html = "".join(f'<a href="{h}" class="btn {"btn-primary" if k == 0 else "btn-ghost"}">{escape(t)} {i(ic)}</a>' for k, (h, t, ic) in enumerate(ctas))
    return f'''<header class="phero{'' if variant else ' short'}">
  <div class="phero-bg" style="background-image:url('{img(bg, 1800)}')"></div><div class="phero-grid"></div>
  <div class="wrap phero-inner">
    <div>{crumbs(trail)}
      <h1 class="hero-in">{h1}</h1>
      <p class="lead hero-in">{lead}</p>
      <div class="ctas hero-in">{cta_html}</div>{tag_html}
    </div>{stage}
  </div>
</header>'''


def legend(items):
    return '<div class="legend">' + "".join(f'<span><i style="background:{c}"></i>{t}</span>' for t, c in items) + "</div>"


def sec_head(h2, p):
    return f'<div class="sec-head"><h2 class="rv">{h2}</h2><p class="rv">{p}</p></div>'


def cards(items, cols=3, link=True):
    out = []
    for n, it in enumerate(items, 1):
        icon, title, text = it[0], it[1], it[2]
        href = it[3] if len(it) > 3 else None
        more = f'<span class="more">Learn more {i("arrow-right")}</span>' if href and link else ""
        tag = "a" if href else "div"
        hattr = f' href="{href}"' if href else ""
        out.append(f'<{tag} class="card rv"{hattr}><span class="idx">{n:02d}</span>{i(icon)}<h3>{escape(title)}</h3><p>{text}</p>{more}</{tag}>')
    return f'<div class="grid-{cols}">{"".join(out)}</div>'


def checks(items):
    return '<ul class="checks">' + "".join(f'<li>{i("check-circle-2")}<span>{t}</span></li>' for t in items) + "</ul>"


def steps(items, dark=False):
    s = "".join(f'<div class="step"><div class="circle">{n:02d}</div><h4>{escape(t)}</h4><p>{d}</p></div>' for n, (t, d) in enumerate(items, 1))
    return f'<div class="steps" style="--n:{len(items)}"><div class="steps-line"><b></b></div>{s}</div>'


def software(items):
    return '<div class="sw-grid rv">' + "".join(f'<div class="sw"><b>{escape(a)}</b><span>{escape(b)}</span></div>' for a, b in items) + "</div>"


def faq(items, title="Questions we hear a lot.", intro=""):
    qs = "".join(f'<details class="q"{" open" if n == 0 else ""}><summary>{escape(q)}<span>{i("plus")}</span></summary><p>{a}</p></details>' for n, (q, a) in enumerate(items))
    schema_items = ",".join('{"@type":"Question","name":%s,"acceptedAnswer":{"@type":"Answer","text":%s}}' % (_js(q), _js(a)) for q, a in items)
    return f'''<section class="s" id="faq"><div class="wrap faq-grid">
  <div><h2 class="h2 rv">{title}</h2><p class="rv muted" style="margin-top:1rem">{intro or 'Something else on your mind? <a href="contact.html" style="color:var(--clay);font-weight:600">Ask us directly →</a>'}</p></div>
  <div class="rv">{qs}</div>
</div>
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{schema_items}]}}</script></section>'''


def _js(s):
    import json, re
    return json.dumps(re.sub(r"<[^>]+>", "", s))


CTA_LINES = '<svg class="cta-lines" viewBox="0 0 400 400" fill="none" stroke="#fff" stroke-width="1.2"><path d="M80 360 200 40l120 320M120 260h160M150 180h100M200 40v320M80 360h240"/><circle cx="200" cy="40" r="6"/><circle cx="80" cy="360" r="6"/><circle cx="320" cy="360" r="6"/></svg>'


PATHS = f'''<section class="paths3" aria-label="Ways to work with BIM Ally"><div class="wrap">
  <p class="hand">three ways in. pick the one that sounds like you →</p>
  <a href="hire-bim-engineers.html"><span class="mono">01</span><b>Hire BIM Professionals</b><small>Need one or more BIM resources</small>{i("arrow-up-right")}</a>
  <a href="dedicated-bim-team.html#team-form"><span class="mono">02</span><b>Build a Dedicated BIM Team</b><small>Need ongoing or multi-discipline capacity</small>{i("arrow-up-right")}</a>
  <a href="contact.html#proposal"><span class="mono">03</span><b>Outsource a BIM Project</b><small>Need a defined scope and deliverables</small>{i("arrow-up-right")}</a>
</div></section>'''


def cta(h2="Let's get your BIM team sorted.", p="Tell us what you're building and where you're stretched. We'll come back with people or a plan, usually within one working day.",
        primary=("hire-bim-engineers.html", "Hire BIM Professionals", "users"), secondary=("contact.html#proposal", "Request Project Proposal", "file-text"), related=None):
    rel = ""
    if related:
        rel = '<div class="related rv">' + "".join(f'<a class="chip" href="{h}">{i(ic)}{escape(t)}</a>' for h, t, ic in related) + "</div>"
    return f'''<section class="s tight"><div class="wrap">
  <div class="cta-box rv">{CTA_LINES}<h2>{h2}</h2><p>{p}</p>
    <div class="ctas"><a href="{primary[0]}" class="btn btn-dark">{primary[1]} {i(primary[2])}</a><a href="{secondary[0]}" class="btn btn-ghost">{secondary[1]} {i(secondary[2])}</a></div>
  </div>{f'<p class="hand rv" style="font-size:1.5rem;margin-top:2.4rem">related, if you are still looking around ↓</p>' + rel if rel else ''}
</div></section>'''


# ---------- forms (fields per strategy §10) ----------

DISCIPLINES = ["Architectural", "Structural", "MEP", "Infrastructure", "Coordination", "BIM Management"]
SOFTWARE = ["Revit", "Navisworks", "AutoCAD", "Tekla", "Civil 3D", "ACC / BIM 360", "Dynamo", "ReCap"]
COUNTRIES = ["United Arab Emirates", "Saudi Arabia", "Qatar", "Bahrain", "Oman", "Kuwait", "Other"]


def _opts(xs):
    return "".join(f"<option>{escape(x)}</option>" for x in xs)


def _checks(name, xs):
    return '<div class="checkset">' + "".join(f'<label><input type="checkbox" name="{name}" value="{escape(x)}">{escape(x)}</label>' for x in xs) + "</div>"


OK = f'<div class="ok">{i("check-circle-2")}<h3>Thanks, that’s with us.</h3><p style="color:#aab7c0;margin-top:.5rem">Someone from the Dubai team will reply within one working day. If it’s urgent, WhatsApp is quickest.</p></div>'
CONSENT = '<label class="consent"><input type="checkbox" required> I agree BIM Ally may contact me about this request and store the details I’ve shared. No newsletters unless I ask.</label><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'


def staffing_form(title="Request BIM resources", note="about 2 minutes"):
    return f'''<div class="form rv" id="staffing-form"><span class="fnote hand">{note}</span>
<form><h3>{title}</h3><p>Tell us who you need. We reply with anonymized profiles you can review before anyone joins.</p>
<div class="fgrid">
  <div><label>Company name</label><input required name="company"></div>
  <div><label>Contact person</label><input required name="contact"></div>
  <div><label>Work email</label><input type="email" required name="email" placeholder="you@company.ae"></div>
  <div><label>Phone</label><input type="tel" name="phone" placeholder="+971"></div>
  <div><label>Country</label><select name="country">{_opts(COUNTRIES)}</select></div>
  <div><label>Project location</label><input name="location" placeholder="e.g. Business Bay, Dubai"></div>
  <div class="full"><label>Work arrangement</label><div class="seg"><button type="button" class="on">Onsite</button><button type="button">Remote</button><button type="button">Hybrid</button></div><input type="hidden" name="arrangement" value="Onsite"></div>
  <div class="full"><label>BIM discipline</label>{_checks("discipline", DISCIPLINES)}</div>
  <div><label>Required position</label><select name="role">{_opts(["BIM Manager","BIM Coordinator","BIM Architect","Architectural BIM Engineer","Structural BIM Engineer","MEP BIM Engineer","Infrastructure BIM Engineer","BIM Modeler","Revit Technician","Civil 3D Modeler","CAD Draftsman","Rebar Detailer"])}</select></div>
  <div><label>Minimum experience</label><select name="experience">{_opts(["2+ years","4+ years","6+ years","8+ years","10+ years"])}</select></div>
  <div class="full"><label>Number of resources</label><div class="range-row"><input type="range" min="1" max="25" value="2" name="qty"><output>2</output></div></div>
  <div class="full"><label>Software skills</label>{_checks("software", SOFTWARE)}</div>
  <div><label>Joining date</label><input type="date" name="start"></div>
  <div><label>Assignment duration</label><select name="duration">{_opts(["Under 1 month","1–3 months","3–6 months","6–12 months","12+ months / ongoing"])}</select></div>
  <div class="full"><label>Job description (optional upload)</label><input type="file" name="jd" accept=".pdf,.doc,.docx" data-max-mb="10"><small style="color:#8a99a4;font-size:.72rem">PDF or Word, max 10 MB</small></div>
  <div class="full"><label>Anything else we should know?</label><textarea name="notes" placeholder="Project stage, standards (BEP, LOD), site requirements…"></textarea></div>
</div>{CONSENT}
<button class="btn btn-primary" type="submit">Send resource request {i("send")}</button></form>{OK}</div>'''


def team_form(title="Build a dedicated BIM team", note="for 3+ people or ongoing work"):
    return f'''<div class="form rv" id="team-form"><span class="fnote hand">{note}</span>
<form><h3>{title}</h3><p>Describe the team you need. We'll propose a structure, a ramp-up plan and anonymized profiles for each role.</p>
<div class="fgrid">
  <div><label>Company name</label><input required name="company"></div>
  <div><label>Contact person</label><input required name="contact"></div>
  <div><label>Work email</label><input type="email" required name="email"></div>
  <div><label>Phone</label><input type="tel" name="phone" placeholder="+971"></div>
  <div><label>Country</label><select name="country">{_opts(COUNTRIES)}</select></div>
  <div><label>Project / programme</label><input name="project" placeholder="e.g. 3-tower residential, Dubai Creek"></div>
  <div class="full"><label>Disciplines the team must cover</label>{_checks("disciplines", DISCIPLINES)}</div>
  <div><label>Team lead needed?</label><select name="lead">{_opts(["Yes, BIM Manager","Yes, BIM Coordinator","No, we lead in-house"])}</select></div>
  <div><label>Work arrangement</label><select name="arrangement">{_opts(["Onsite","Remote","Mixed onsite + remote"])}</select></div>
  <div class="full"><label>Total team size</label><div class="range-row"><input type="range" min="3" max="40" value="5" name="size"><output>5</output></div></div>
  <div class="full"><label>Software the team must use</label>{_checks("software", SOFTWARE)}</div>
  <div><label>Start date</label><input type="date" name="start"></div>
  <div><label>Expected duration</label><select name="duration">{_opts(["3–6 months","6–12 months","12–24 months","Ongoing / programme-wide"])}</select></div>
  <div class="full"><label>Team requirements (optional upload)</label><input type="file" name="brief" accept=".pdf,.doc,.docx,.xlsx" data-max-mb="10"><small style="color:#8a99a4;font-size:.72rem">PDF, Word or Excel, max 10 MB</small></div>
  <div class="full"><label>Notes</label><textarea name="notes" placeholder="Ramp-up phases, standards, CDE, site access…"></textarea></div>
</div>{CONSENT}
<button class="btn btn-primary" type="submit">Request team proposal {i("send")}</button></form>{OK}</div>'''


def project_form(title="Request a BIM project proposal", note="the more detail, the sharper the quote"):
    return f'''<div class="form rv" id="project-form"><span class="fnote hand">{note}</span>
<form><h3>{title}</h3><p>Share the scope and we’ll return a proposal with milestones, deliverables and a commercial model that fits.</p>
<div class="fgrid">
  <div><label>Company name</label><input required name="company"></div>
  <div><label>Work email</label><input type="email" required name="email"></div>
  <div><label>Project type</label><select name="type">{_opts(["Commercial / high-rise","Residential","Infrastructure","Hospitality & interiors","Healthcare & education","Industrial & logistics","Other"])}</select></div>
  <div><label>Project location</label><input name="location" placeholder="City, country"></div>
  <div class="full"><label>Disciplines</label>{_checks("disciplines", DISCIPLINES)}</div>
  <div class="full"><label>Scope of work</label>{_checks("scope", ["Modeling","Coordination / clash","Shop drawings","Scan-to-BIM","Quantity takeoff","4D sequencing","Model audit"])}</div>
  <div><label>Approximate project size</label><input name="size" placeholder="e.g. 45,000 m² GFA / 3 km road"></div>
  <div><label>Expected timeline</label><select name="timeline">{_opts(["ASAP","Within 1 month","1–3 months","3–6 months","Not fixed yet"])}</select></div>
  <div class="full"><label>Expected deliverables</label><input name="deliverables" placeholder="e.g. LOD 350 Revit models, NWD, IFC, coordinated shop drawings"></div>
  <div class="full"><label>Available input documents</label>{_checks("inputs", ["CAD drawings","PDF drawings","Existing models","Point cloud","Specifications","BEP / EIR"])}</div>
  <div class="full"><label>Files (optional, max 25 MB)</label><input type="file" name="files" multiple accept=".pdf,.dwg,.dxf,.rvt,.ifc,.nwd,.zip,.jpg,.png" data-max-mb="25"><small style="color:#8a99a4;font-size:.72rem">PDF, DWG, RVT, IFC, NWD, ZIP or images, max 25 MB total</small></div>
</div>{CONSENT}
<button class="btn btn-primary" type="submit">Request proposal {i("send")}</button></form>{OK}</div>'''


def examples(items):
    out = []
    for key, k, h, p, meta in items:
        dl = "".join(f"<dt>{escape(a)}</dt><dd>{escape(b)}</dd>" for a, b in meta)
        out.append(f'<article class="example rv"><div class="img"><img src="{img(key, 700)}" alt="{escape(h)}" loading="lazy"></div><div class="t"><span class="sample">{k}</span><h3>{escape(h)}</h3><p>{p}</p><dl>{dl}</dl></div></article>')
    return '<div class="grid-3">' + "".join(out) + "</div>"
