#!/usr/bin/env python3
"""Builds the AEC7D static website (home + inner pages) from the v3 home page."""
import os, re, json, html, shutil, base64, sys

SRC_HOME = '/home/user/careerflix/aec7d-home-v3.html'
OUT = '/home/user/careerflix/aec7d-website'
LOGO_DIR = '/tmp/claude-0/s/574801401224/scratchpad'
SITE = 'https://aec7d.com'
TODAY = '2026-12-07'
PHONE = '+971 55 180 4191'; PHONE_T = '+971551804191'
EMAIL = 'info@aec7d.com'; JOBS = 'jobs@aec7d.com'
SOCIAL = ['https://www.linkedin.com/company/aec7d-consultancy-private-limited-bim-digital-engineering/',
          'https://www.instagram.com/aec7d_consultancy_pvt.ltd/',
          'https://www.facebook.com/profile.php?id=100088983500563']

def U(i, w=1200): return f'https://images.unsplash.com/photo-{i}?auto=format&fit=crop&w={w}&q=80'
IMG = dict(plans='1503387762-592deb58ef4e', screens='1581094794329-c8112a89af12', cranes='1565008447742-97f6f38c985c',
  cost='1554224155-6726b3ff858f', vr='1592478411213-6153e4ebc07d', survey='1541888946425-d81bb19240f5',
  weld='1504917595217-d4dc5ebe6122', draft='1581092160562-40aa08e78837', towers='1486406146926-c627a92ad1ab',
  facade='1487958449943-2429e8be8625', site='1504307651254-35680f356dfd', office='1497366216548-37526070297c',
  refinery='1516937941344-00b4e0337589', electric='1621905251189-08b45d6a269e', pylons='1473341304170-971dccb5ac1e',
  lab='1581091226825-a6a2a5aee158', solar='1509391366360-2e959784a276', dubai='1512453979798-5ea266f8880c',
  interior='1600607687939-ce8a6c25118c')
def I(k, w=1200): return U(IMG[k], w)

esc = html.escape
LOGO_W = 'data:image/png;base64,' + base64.b64encode(open(LOGO_DIR + '/logo-white-small.png', 'rb').read()).decode()

# ------------------------------------------------------------------ navigation
SERVICES = [  # slug, name, icon, short
 ('architectural-bim-services', 'Architectural BIM', 'ph-building', 'Revit modelling, documentation, façade, interior and landscape BIM.'),
 ('structural-bim-services', 'Structural BIM', 'ph-columns', 'RC and steel modelling, reinforcement detailing and structural shop drawings.'),
 ('mep-bim-services', 'MEP BIM', 'ph-fan', 'HVAC, electrical, plumbing and firefighting models plus builder\'s work drawings.'),
 ('infrastructure-bim-services', 'Infrastructure BIM', 'ph-path', 'Roads, bridges, utilities and drainage in Civil 3D, including corridor modelling.'),
 ('bim-coordination-services', 'BIM Coordination', 'ph-intersect-three', 'Model federation, clash detection, coordination meetings and constructability reviews.'),
 ('bim-shop-drawings', 'BIM Shop Drawings', 'ph-ruler', 'Architectural, structural, MEP, fit-out, joinery and reinforcement drawings.'),
 ('scan-to-bim-services', 'Scan-to-BIM', 'ph-scan', 'Point cloud conversion to existing-condition and as-built BIM models.'),
 ('bim-management-services', 'BIM Management', 'ph-clipboard-text', 'BIM execution plans, standards, model audits and ISO 19650 support.'),
 ('4d-5d-bim-services', '4D & 5D BIM', 'ph-calendar-check', 'Construction sequencing, model-linked scheduling and quantity take-offs.'),
 ('digital-engineering-services', 'Digital Engineering', 'ph-cpu', 'Digital twin support, asset information modelling, automation and digital handover.'),
]
GCC = [('bim-services-dubai','Dubai'),('bim-services-abu-dhabi','Abu Dhabi'),('bim-services-saudi-arabia','Saudi Arabia'),('bim-services-qatar','Qatar')]

PAGES = {}   # slug -> dict
def page(slug, **kw): PAGES[slug] = kw

# ------------------------------------------------------------------ shared blocks
def rel(depth): return '../' * depth
def link(slug, depth): return rel(depth) + ('' if slug == '' else slug + '/')

def header(depth, active=''):
    r = rel(depth)
    L = lambda s: link(s, depth)
    svc = ''.join(f'<a href="{L(s)}"><i class="ph {ic}"></i>{n}</a>' for s, n, ic, _ in SERVICES)
    gcc = ''.join(f'<a href="{L(s)}"><i class="ph ph-map-pin"></i>BIM Services {n}</a>' for s, n in GCC) + f'<a href="{L("gcc-locations")}"><i class="ph ph-globe-hemisphere-east"></i>All GCC locations</a>'
    def a(s, t): return f'<a href="{L(s)}"{" aria-current=\"page\"" if active==s else ""}>{t}</a>'
    return f'''<div class="tb"><div class="w">
  <div class="l"><span class="st" id="officeSt"><span class="d"></span><span id="officeTxt">Dubai office</span></span><span class="hm"><i class="ph ph-clock"></i> Dubai <b id="tbTime" style="color:#fff">--:--</b></span><span class="hm" id="tbWx"></span></div>
  <div class="r"><a href="tel:{PHONE_T}"><i class="ph ph-phone"></i> {PHONE}</a><a href="mailto:{EMAIL}" class="hm"><i class="ph ph-envelope-simple"></i> {EMAIL}</a><a href="{L('careers')}" class="hm">Careers</a></div>
</div></div>
<header><div class="w nav">
  <a href="{L('')}" class="logo" aria-label="AEC7D home"><img src="{LOGO_W}" alt="AEC7D logo" width="128" height="44"></a>
  <nav class="menu" id="menu" aria-label="Main">
    {a('about-aec7d','About')}
    <div class="dd"><span>BIM Services <i class="ph ph-caret-down"></i></span><div class="dd-p">{svc}<a href="{L('bim-services-dubai')}" class="all"><i class="ph ph-squares-four"></i>All BIM services</a></div></div>
    <div class="dd"><span>BIM Staffing <i class="ph ph-caret-down"></i></span><div class="dd-p sm"><a href="{L('bim-staffing-dubai')}"><i class="ph ph-users-three"></i>BIM Staffing Solutions</a><a href="{L('hire-bim-engineers-uae')}"><i class="ph ph-user-plus"></i>Hire BIM Engineers</a></div></div>
    <div class="dd"><span>Project Delivery <i class="ph ph-caret-down"></i></span><div class="dd-p sm"><a href="{L('bim-project-delivery')}"><i class="ph ph-kanban"></i>BIM Project Delivery</a><a href="{L('bim-outsourcing-uae')}"><i class="ph ph-handshake"></i>BIM Outsourcing</a></div></div>
    {a('industries','Industries')}
    {a('projects','Projects')}
    <div class="dd"><span>GCC <i class="ph ph-caret-down"></i></span><div class="dd-p sm">{gcc}</div></div>
    {a('insights','Insights')}
  </nav>
  <div class="nav-r"><a href="{L('contact')}" class="btn btn-ol">Request Proposal</a><a href="{L('hire-bim-engineers-uae')}" class="btn btn-or">Hire BIM Engineers</a>
  <button class="burger" aria-label="Open menu" aria-controls="menu" onclick="document.getElementById('menu').classList.toggle('open')"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button></div>
</div></header>'''

def footer(depth):
    r = rel(depth); L = lambda s: link(s, depth)
    svc = ''.join(f'<li><a href="{L(s)}">{n}</a></li>' for s, n, *_ in SERVICES[:6])
    gcc = ''.join(f'<li><a href="{L(s)}">BIM Services {n}</a></li>' for s, n in GCC)
    soc = ''.join(f'<a href="{u}" target="_blank" rel="noopener" aria-label="{n}"><i class="ph ph-{n.lower()}-logo"></i></a>' for u, n in zip(SOCIAL, ['LinkedIn','Instagram','Facebook']))
    return f'''<footer><div class="w">
  <div class="ft">
    <div><img src="{LOGO_W}" alt="AEC7D" width="134" height="46" style="height:46px;width:auto"><p style="margin-top:18px;max-width:320px">AEC7D is a Dubai-based BIM services, BIM staffing and digital engineering company supporting construction and infrastructure projects across the UAE and GCC.</p><div class="soc">{soc}</div></div>
    <div><h5>BIM Services</h5><ul>{svc}<li><a href="{L('bim-services-dubai')}">All services</a></li></ul></div>
    <div><h5>Company</h5><ul><li><a href="{L('about-aec7d')}">About AEC7D</a></li><li><a href="{L('bim-staffing-dubai')}">BIM Staffing</a></li><li><a href="{L('bim-project-delivery')}">Project Delivery</a></li><li><a href="{L('industries')}">Industries</a></li><li><a href="{L('projects')}">Projects</a></li><li><a href="{L('technology-expertise')}">Technology</a></li><li><a href="{L('insights')}">Insights</a></li><li><a href="{L('careers')}">Careers</a></li></ul></div>
    <div><h5>GCC</h5><ul>{gcc}<li><a href="{L('gcc-locations')}">GCC coverage</a></li></ul></div>
    <div><h5>Contact</h5><ul><li><a href="tel:{PHONE_T}">{PHONE} (Dubai)</a></li><li><a href="tel:+919289334835">+91 92893 34835 (India)</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li><a href="mailto:{JOBS}">{JOBS}</a></li><li>Mon–Fri: 9am to 6pm (GST)</li></ul></div>
  </div>
  <div class="fb"><span>© <span id="yr">2026</span> AEC7D. All rights reserved.</span><span><a href="{L('privacy-policy')}">Privacy Policy</a> · <a href="{r}sitemap.xml">Sitemap</a></span></div>
</div></footer>
<a class="wa" href="https://wa.me/971551804191" target="_blank" rel="noopener" aria-label="Chat with AEC7D on WhatsApp"><i class="ph ph-whatsapp-logo"></i></a>'''

ORG = {"@type": "Organization", "@id": SITE + "/#org", "name": "AEC7D", "alternateName": "AEC7d Consultancy",
       "url": SITE + "/", "logo": SITE + "/assets/img/aec7d-logo-dark.webp", "email": EMAIL,
       "description": "Dubai-based BIM services, BIM staffing and project delivery partner for construction and infrastructure projects across the UAE and GCC.",
       "areaServed": [{"@type": "Country", "name": n} for n in ["United Arab Emirates", "Saudi Arabia", "Qatar", "Bahrain", "Oman", "Kuwait"]],
       "contactPoint": [{"@type": "ContactPoint", "telephone": PHONE_T, "contactType": "sales", "email": EMAIL, "areaServed": "AE", "availableLanguage": ["en"]},
                        {"@type": "ContactPoint", "email": JOBS, "contactType": "human resources"}],
       "sameAs": SOCIAL,
       "knowsAbout": ["Building Information Modeling", "BIM coordination", "Clash detection", "MEP BIM", "Scan to BIM", "BIM staffing", "ISO 19650", "4D BIM", "5D BIM", "Revit", "Navisworks", "Civil 3D"]}

def head(p, depth):
    url = SITE + '/' + (p['slug'] + '/' if p['slug'] else '')
    crumbs = [{"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"}]
    for i, (n, s) in enumerate(p.get('crumbs', []), 2):
        crumbs.append({"@type": "ListItem", "position": i, "name": n, "item": SITE + '/' + s + '/'})
    graph = [ORG, {"@type": "WebPage", "@id": url + "#page", "url": url, "name": p['title'], "description": p['desc'],
                   "isPartOf": {"@type": "WebSite", "name": "AEC7D", "url": SITE + "/"}, "about": {"@id": SITE + "/#org"},
                   "inLanguage": "en", "dateModified": TODAY, "primaryImageOfPage": p['img']}]
    if len(crumbs) > 1: graph.append({"@type": "BreadcrumbList", "itemListElement": crumbs})
    if p.get('service'):
        graph.append({"@type": "Service", "name": p['service'], "serviceType": p['service'], "provider": {"@id": SITE + "/#org"},
                      "areaServed": p.get('area', ["United Arab Emirates", "Saudi Arabia", "Qatar", "Bahrain", "Oman", "Kuwait"]),
                      "description": p['desc'], "url": url})
    faq = [b for b in p['blocks'] if b[0] == 'faq']
    if faq:
        graph.append({"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq[0][2]]})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    r = rel(depth)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{esc(p['title'])}</title>
<meta name="description" content="{esc(p['desc'])}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="geo.region" content="AE-DU"><meta name="geo.placename" content="Dubai">
<meta property="og:type" content="website"><meta property="og:site_name" content="AEC7D">
<meta property="og:title" content="{esc(p['title'])}"><meta property="og:description" content="{esc(p['desc'])}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{p['img']}"><meta property="og:locale" content="en_AE">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{r}assets/img/aec7d-logo-dark.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hind:wght@300;400;500;600;700&family=Sora:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{r}assets/css/site.css">
<script src="https://unpkg.com/@phosphor-icons/web@2.1.1" defer></script>
<script type="application/ld+json">{ld}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div id="prog"></div>
'''

# ------------------------------------------------------------------ block renderers
def li(items): return ''.join(f'<li><i class="ph ph-check-circle"></i><span>{x}</span></li>' for x in items)

def render_block(b, depth):
    t = b[0]; L = lambda s: link(s, depth)
    if t == 'intro':   # ('intro', kicker, heading, [paras], image_key, bullets)
        _, k, h, ps, im, bl = b
        return f'''<section><div class="w split2">
<div data-r><span class="kicker mono"><b></b> {k}</span><h2>{h}</h2>{''.join(f'<p class="muted lp">{p}</p>' for p in ps)}{f'<ul class="chk">{li(bl)}</ul>' if bl else ''}</div>
<figure class="pic" data-r="rt"><img src="{I(im,1000)}" alt="{esc(re.sub('<[^>]+>','',h))}" loading="lazy" width="1000" height="750"></figure>
</div></section>'''
    if t == 'cards':   # ('cards', kicker, heading, [(icon,title,text,slug|None)], dark)
        _, k, h, cards, dark = b
        cs = ''.join(f'''<{'a href="'+L(s)+'"' if s else 'div'} class="card" data-r><i class="ph {ic}"></i><h3>{ti}</h3><p>{tx}</p>{'<span class="more">Learn more <i class="ph ph-arrow-right"></i></span>' if s else ''}</{'a' if s else 'div'}>''' for ic, ti, tx, s in cards)
        return f'<section class="{"dk" if dark else ""}"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> {k}</span><h2>{h}</h2></div><div class="cards">{cs}</div></div></section>'
    if t == 'table':   # ('table', kicker, heading, headers, rows, note)
        _, k, h, hd, rows, note = b
        th = ''.join(f'<th scope="col">{x}</th>' for x in hd)
        tr = ''.join('<tr>' + ''.join(f'<{"th scope=row" if i==0 else "td"}>{c}</{"th" if i==0 else "td"}>' for i, c in enumerate(r)) + '</tr>' for r in rows)
        return f'<section class="lt"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> {k}</span><h2>{h}</h2></div><div class="tbl" data-r><table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>{f"<p class=note>{note}</p>" if note else ""}</div></section>'
    if t == 'steps':
        _, k, h, steps = b
        ss = ''.join(f'<div class="stp" data-r><span class="n mono">{i:02d}</span><h3>{a}</h3><p>{c}</p></div>' for i, (a, c) in enumerate(steps, 1))
        return f'<section><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> {k}</span><h2>{h}</h2></div><div class="steps">{ss}</div></div></section>'
    if t == 'chips':
        _, k, h, chips, txt = b
        return f'<section class="lt"><div class="w ctr"><div class="sh" data-r><span class="kicker mono"><b></b> {k}</span><h2>{h}</h2>{f"<p class=muted>{txt}</p>" if txt else ""}</div><div class="chips" data-r>{"".join(f"<span>{c}</span>" for c in chips)}</div></div></section>'
    if t == 'compare':
        return f'''<section class="lt"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Choose the right model</span><h2>BIM staffing or BIM <em>project delivery?</em></h2><p class="muted">The two are kept separate so it is always clear who supplies people and who is accountable for the outputs.</p></div>
<div class="tbl" data-r><table><thead><tr><th></th><th scope="col">BIM Staffing</th><th scope="col">BIM Project Delivery</th></tr></thead><tbody>
<tr><th scope="row">You buy</th><td>Technical resource capacity</td><td>Defined deliverables</td></tr>
<tr><th scope="row">Managed by</th><td>Your team (client-led)</td><td>AEC7D</td></tr>
<tr><th scope="row">Pricing</th><td>Monthly resource fee</td><td>Project fee, milestones or time-and-materials</td></tr>
<tr><th scope="row">Contract</th><td>Resource deployment agreement</td><td>Scope of work and delivery milestones</td></tr>
<tr><th scope="row">Next step</th><td><a class="tl" href="{L('hire-bim-engineers-uae')}">Hire BIM Engineers →</a></td><td><a class="tl" href="{L('contact')}">Request Project Proposal →</a></td></tr>
</tbody></table></div></div></section>'''
    if t == 'faq':
        _, h, qa = b
        qs = ''.join(f'<details class="fq" data-r><summary><h3>{q}</h3><i class="ph ph-plus"></i></summary><p>{a}</p></details>' for q, a in qa)
        return f'<section><div class="w faqw"><div class="sh" data-r><span class="kicker mono"><b></b> FAQs</span><h2>{h}</h2></div><div>{qs}</div></div></section>'
    if t == 'related':
        _, slugs = b
        cs = ''.join(f'<a href="{L(s)}" class="rel" data-r><i class="ph {ic}"></i><span>{n}</span><i class="ph ph-arrow-up-right"></i></a>' for s, n, ic, _ in SERVICES if s in slugs)
        return f'<section class="lt"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Related services</span><h2>Often delivered <em>together</em></h2></div><div class="rels">{cs}</div></div></section>'
    if t == 'html':
        return b[1](depth) if callable(b[1]) else b[1]
    if t == 'cta':
        _, h, txt = b
        return f'''<section class="cta-band"><div class="w"><div data-r><h2>{h}</h2><p>{txt}</p></div><div class="ctas" data-r><a href="{L('contact')}" class="btn btn-or">Request BIM Proposal <i class="ph ph-arrow-right"></i></a><a href="{L('hire-bim-engineers-uae')}" class="btn btn-ol">Hire BIM Engineers</a></div></div></section>'''
    raise ValueError(t)

def render(slug):
    p = PAGES[slug]; p['slug'] = slug
    depth = 1
    crumbs = ''.join(f'<li><a href="{link(s,depth)}">{n}</a></li>' for n, s in p.get('crumbs', [])[:-1])
    last = p['crumbs'][-1][0] if p.get('crumbs') else p['h1']
    hero = f'''<main id="main">
<section class="ph-hero"><div class="bg"><img src="{p['img']}" alt="" fetchpriority="high"></div><div class="w">
<nav aria-label="Breadcrumb"><ol class="bc"><li><a href="{link('',depth)}">Home</a></li>{crumbs}<li aria-current="page">{last}</li></ol></nav>
<span class="kicker mono"><b></b> {p['kicker']}</span>
<h1>{p['h1']}</h1>
<p class="lead">{p['lead']}</p>
<div class="ctas">{p.get('hero_cta') or f'<a href="{link("contact",depth)}" class="btn btn-or">Request BIM Proposal <i class="ph ph-arrow-right"></i></a><a href="{link("hire-bim-engineers-uae",depth)}" class="btn btn-ol">Hire BIM Engineers</a>'}</div>
{f'<div class="tldr" data-r><b>In short:</b> {p["summary"]}</div>' if p.get('summary') else ''}
</div></section>'''
    body = ''.join(render_block(b, depth) for b in p['blocks'])
    if not any(b[0] in ('cta',) for b in p['blocks']) and not p.get('nocta'):
        body += render_block(('cta', 'Ready to discuss your project?', 'Send your drawings, BEP or resource requirement. Our Dubai team usually replies within one working day.'), depth)
    return head(p, depth) + header(depth, slug) + hero + body + '</main>\n' + footer(depth) + f'\n<script src="{rel(depth)}assets/js/main.js" defer></script>\n</body>\n</html>\n'

# ================================================================== CONTENT
STD_AREA = ["United Arab Emirates", "Saudi Arabia", "Qatar", "Bahrain", "Oman", "Kuwait"]

def svc_page(slug, name, kicker, h1, lead, summary, img, intro, scope_cards, deliverables, software, faq, related, title=None, desc=None):
    page(slug, title=title or f'{name} Services in Dubai & UAE | AEC7D', desc=desc, kicker=kicker, h1=h1, lead=lead, summary=summary,
         img=I(img), service=f'{name} Services', crumbs=[('BIM Services', 'bim-services-dubai'), (name, slug)],
         blocks=[('intro', 'Overview', intro[0], intro[1], intro[2], None),
                 ('cards', 'Scope', 'What this service <em>covers</em>', scope_cards, True),
                 ('chips', 'Deliverables', 'What you <em>receive</em>', deliverables, None),
                 ('chips', 'Software', 'Tools we <em>work in</em>', software, 'We adapt to your templates, naming conventions and common data environment.'),
                 ('faq', f'{name}: common questions', faq),
                 ('related', related)])

svc_page('architectural-bim-services', 'Architectural BIM', 'Architectural BIM · Dubai',
 'Architectural BIM services for <em>UAE &amp; GCC</em> projects',
 'Revit models and documentation that carry design intent from concept through construction, built to your LOD and BIM execution plan.',
 'AEC7D produces architectural BIM models, Revit documentation, façade, interior and landscape models for architects, consultants and contractors working on UAE and GCC projects.',
 'facade',
 ('From sketch to <em>coordinated</em> model', ['We convert sketches, 2D CAD, PDFs or point clouds into intelligent Revit models that your team can keep developing.', 'Each model is built to the level of development (LOD) agreed in your BIM execution plan, so it is ready for coordination with structure and MEP.'], 'facade'),
 [('ph-cube', 'Architectural modelling', 'Walls, floors, roofs, stairs, openings and rooms modelled to the agreed LOD.', None),
  ('ph-file-text', 'Revit documentation', 'Plans, sections, elevations, schedules and sheet sets from the model.', None),
  ('ph-buildings', 'Façade modelling', 'Curtain walls, cladding systems and façade panels with accurate geometry.', None),
  ('ph-armchair', 'Interior BIM', 'Fit-out, partitions, ceilings, finishes and joinery models.', None),
  ('ph-tree', 'Landscape BIM', 'Hardscape, softscape and external works modelled with the building.', None),
  ('ph-swap', '2D to 3D conversion', 'CAD, PDF and paper drawings converted to Revit models.', None)],
 ['Native Revit models (.rvt)', 'IFC exports', 'Drawing sets (PDF/DWG)', 'Door, window & room schedules', 'Area & quantity schedules', 'Model QA report'],
 ['Autodesk Revit', 'AutoCAD', 'Navisworks', 'Enscape', 'Dynamo', 'Autodesk Construction Cloud'],
 [('What inputs do you need to start architectural BIM modelling?', 'Architectural drawings in DWG or PDF, the project BIM execution plan (if one exists), your Revit template and the required LOD. We can also work from sketches or point cloud scans.'),
  ('Can you work in our Revit template and standards?', 'Yes. We model in your template, families and naming conventions so the model drops straight into your workflow.'),
  ('Which LOD do you model to?', 'We model to the LOD defined in your BIM execution plan, typically LOD 200 to LOD 400 for architectural elements.'),
  ('Do you provide onsite architectural BIM staff?', 'Yes. Architectural BIM engineers and Revit technicians can be deployed onsite in the UAE or work remotely through our BIM staffing service.')],
 ['structural-bim-services', 'mep-bim-services', 'bim-coordination-services'],
 desc='Architectural BIM services in Dubai and the UAE: Revit modelling, documentation, façade, interior and landscape BIM for GCC construction projects.')

svc_page('structural-bim-services', 'Structural BIM', 'Structural BIM · Dubai',
 'Structural BIM, RC detailing &amp; <em>steel modelling</em>',
 'Concrete and steel models, reinforcement detailing and structural shop drawings coordinated with architecture and MEP.',
 'AEC7D delivers structural BIM modelling, RC and reinforcement detailing, steel modelling and structural shop drawings for UAE and GCC projects.',
 'site',
 ('Structure that <em>fits</em> everything else', ['Structural models are where most coordination problems start. We model columns, beams, slabs, walls and foundations accurately, then coordinate them with MEP openings and architectural finishes.', 'For contractors we produce reinforcement models and fabrication-ready structural shop drawings.'], 'site'),
 [('ph-columns', 'Structural modelling', 'Foundations, columns, beams, slabs, walls and cores in Revit.', None),
  ('ph-grid-four', 'RC detailing', 'Concrete detailing with sections, schedules and bending details.', None),
  ('ph-link', 'Reinforcement modelling', '3D rebar models for congested zones and clash-free placement.', None),
  ('ph-wrench', 'Steel modelling', 'Steel members, connections and secondary steel.', None),
  ('ph-ruler', 'Structural shop drawings', 'Fabrication and installation drawings for site.', None),
  ('ph-hole', 'Openings & sleeves', 'MEP penetrations coordinated and shown on structural drawings.', None)],
 ['Revit structural models', 'Rebar models', 'GA & RC drawings', 'Bar bending schedules', 'Steel shop drawings', 'IFC exports'],
 ['Autodesk Revit', 'Tekla Structures', 'AutoCAD', 'Navisworks', 'Dynamo'],
 [('Do you produce bar bending schedules?', 'Yes. Reinforcement models can generate bar bending schedules alongside RC detail drawings.'),
  ('Can you model steel connections?', 'Yes. We model structural steel members and connections for fabrication drawings, in Revit or Tekla depending on project requirements.'),
  ('How do you handle MEP openings in structure?', 'We run coordination with MEP models and show agreed sleeves and openings on structural drawings before they are issued.')],
 ['architectural-bim-services', 'bim-shop-drawings', 'bim-coordination-services'],
 desc='Structural BIM services in Dubai and UAE: Revit structural modelling, RC and reinforcement detailing, steel modelling and structural shop drawings.')

svc_page('mep-bim-services', 'MEP BIM', 'MEP BIM · UAE',
 'MEP BIM services for <em>UAE</em> contractors &amp; consultants',
 'HVAC, electrical, plumbing and firefighting models coordinated in tight ceiling voids, with builder\'s work drawings your site team can use.',
 'AEC7D provides MEP BIM services in the UAE: HVAC, electrical, plumbing and firefighting modelling, MEP coordination and builder\'s work drawings for GCC projects.',
 'electric',
 ('Services that fit <em>first time</em>', ['MEP systems carry most of the clashes on a typical project. We model every service to its real size, including insulation and access zones, then coordinate it with structure and architecture before anything is installed.', 'The result is fewer site RFIs and faster shop drawing approvals.'], 'electric'),
 [('ph-fan', 'HVAC BIM', 'Ductwork, equipment, chilled water and air distribution.', None),
  ('ph-lightning', 'Electrical BIM', 'Cable trays, containment, lighting and power distribution.', None),
  ('ph-drop', 'Plumbing BIM', 'Water supply, drainage and sanitary systems.', None),
  ('ph-fire-extinguisher', 'Firefighting BIM', 'Sprinklers, hydrants and fire protection piping.', None),
  ('ph-intersect-three', 'MEP coordination', 'Multi-trade coordination and clash resolution.', 'bim-coordination-services'),
  ('ph-hammer', "Builder's work drawings", 'Openings, sleeves and plinths for civil works.', None)],
 ['Coordinated MEP models', 'Combined services drawings', "Builder's work drawings", 'MEP shop drawings', 'Clash reports', 'Equipment schedules'],
 ['Autodesk Revit MEP', 'Navisworks Manage', 'AutoCAD MEP', 'Autodesk Construction Cloud', 'Dynamo'],
 [('What MEP disciplines do you model?', 'HVAC, electrical, plumbing, drainage and firefighting, including equipment, containment and builder\'s work requirements.'),
  ('Do you produce combined services drawings?', 'Yes. Coordinated combined services drawings and sections are standard deliverables for MEP coordination.'),
  ('Can MEP BIM engineers work onsite with our team?', 'Yes. MEP BIM engineers and coordinators can be deployed onsite in the UAE through AEC7D BIM staffing.'),
  ('Do you prepare MEP shop drawings for submission?', 'Yes. We produce MEP shop drawings from the coordinated model for consultant review.')],
 ['bim-coordination-services', 'bim-shop-drawings', 'structural-bim-services'],
 desc='MEP BIM services in UAE: HVAC, electrical, plumbing and firefighting BIM, MEP coordination and builder\'s work drawings for Dubai and GCC projects.')

svc_page('infrastructure-bim-services', 'Infrastructure BIM', 'Infrastructure BIM · GCC',
 'Infrastructure BIM for roads, utilities &amp; <em>bridges</em>',
 'Civil 3D models for roads, bridges, utilities and drainage, coordinated with buildings and existing services.',
 'AEC7D provides infrastructure BIM services across the UAE and GCC: roads, bridges, utilities, drainage, Civil 3D and corridor modelling.',
 'pylons',
 ('Civil models that <em>connect</em> the site', ['Infrastructure projects depend on accurate ground, alignment and utility models. We build corridors, surfaces and underground networks in Civil 3D and coordinate them with structures and existing services.'], 'pylons'),
 [('ph-road-horizon', 'Roads & highways', 'Alignments, profiles, corridors and surfaces.', None),
  ('ph-bridge', 'Bridges', 'Bridge structures modelled with approaches and utilities.', None),
  ('ph-pipe', 'Utilities BIM', 'Water, power, telecom and gas networks.', None),
  ('ph-drop-half', 'Drainage', 'Storm and foul drainage networks and structures.', None),
  ('ph-mountains', 'Civil 3D modelling', 'Grading, earthworks and existing ground models.', None),
  ('ph-path', 'Corridor modelling', 'Linear assemblies for roads and utility corridors.', None)],
 ['Civil 3D models', 'Utility network models', 'Plan & profile drawings', 'Earthwork quantities', 'Clash reports', 'IFC exports'],
 ['Autodesk Civil 3D', 'Revit', 'Navisworks', 'InfraWorks', 'AutoCAD'],
 [('Which infrastructure types do you model?', 'Roads, bridges, utilities, drainage networks and site grading, using Civil 3D and corridor modelling.'),
  ('Can you coordinate underground utilities with building foundations?', 'Yes. Utility networks are federated with structural and building models to identify clashes before excavation.'),
  ('Do you supply Civil 3D modelers as staff?', 'Yes. Civil 3D modelers and infrastructure BIM engineers are available onsite or remote through BIM staffing.')],
 ['bim-coordination-services', '4d-5d-bim-services', 'scan-to-bim-services'],
 desc='Infrastructure BIM services in UAE and GCC: roads, bridges, utilities, drainage, Civil 3D and corridor modelling for infrastructure projects.')

svc_page('bim-coordination-services', 'BIM Coordination', 'BIM Coordination · Dubai',
 'BIM coordination &amp; clash detection in <em>Dubai</em>',
 'Model federation, clash detection and resolution, coordination meetings and constructability reviews, so problems are solved in the model, not on site.',
 'AEC7D provides BIM coordination services in Dubai and the GCC: model federation, clash detection, coordination meetings, clash resolution and constructability reviews across architecture, structure and MEP.',
 'screens',
 ('Clash-free models, <em>fewer</em> site surprises', ['Our coordination service brings every discipline into one federated model. We run clash tests, prioritise the issues that matter, and track them to resolution in regular coordination meetings.', 'The goal is a clash-free, constructible model with minimal design changes, fewer RFIs and less rework.'], 'screens'),
 [('ph-stack', 'Model federation', 'All discipline models combined in one coordination model.', None),
  ('ph-warning-diamond', 'Clash detection', 'Hard and soft clash tests with rules agreed per project.', None),
  ('ph-users-three', 'Coordination meetings', 'Regular meetings with consultants and trade contractors.', None),
  ('ph-check-square', 'Clash resolution', 'Issues assigned, tracked and closed out.', None),
  ('ph-hard-hat', 'Constructability reviews', 'Access, installation sequence and maintenance space checks.', None),
  ('ph-chart-bar', 'Coordination reporting', 'Clear clash reports and progress dashboards.', None)],
 ['Federated coordination model', 'Clash reports', 'Issue tracker', 'Combined services drawings', 'Meeting minutes', 'Coordination sign-off'],
 ['Navisworks Manage', 'Autodesk Revit', 'Autodesk Construction Cloud', 'Solibri', 'BIM Collaborate'],
 [('What is BIM coordination?', 'BIM coordination combines architectural, structural and MEP models into one federated model, detects clashes between them, and resolves those clashes with the project team before construction.'),
  ('How often do you run clash detection?', 'Clash runs follow the project coordination cycle, usually weekly or per model drop, as defined in the BIM execution plan.'),
  ('Can you lead coordination meetings for our project?', 'Yes. AEC7D BIM coordinators can lead or support coordination meetings onsite in the UAE or remotely.'),
  ('Do you work in our common data environment?', 'Yes. We work in the CDE specified by your project, such as Autodesk Construction Cloud.')],
 ['mep-bim-services', 'bim-shop-drawings', 'bim-management-services'],
 desc='BIM coordination services in Dubai and UAE: model federation, clash detection, coordination meetings, clash resolution and constructability reviews.')

svc_page('bim-shop-drawings', 'BIM Shop Drawings', 'Shop Drawings · UAE',
 'BIM shop drawing services for <em>fabrication</em> &amp; site',
 'Architectural, structural, MEP, fit-out, joinery and reinforcement drawings generated from coordinated models.',
 'AEC7D produces BIM shop drawings in the UAE and GCC: architectural, structural, MEP, fit-out, joinery and reinforcement drawings from coordinated models.',
 'weld',
 ('Drawings that translate <em>design intent</em>', ['Shop drawings tell fabricators and installers exactly how to make, assemble and install each component. Producing them from a coordinated model means dimensions, levels and penetrations are already checked.'], 'weld'),
 [('ph-building', 'Architectural shop drawings', 'Partitions, ceilings, finishes and façade details.', None),
  ('ph-columns', 'Structural shop drawings', 'Concrete, steel and connection details.', None),
  ('ph-fan', 'MEP shop drawings', 'Duct, pipe, electrical and fire protection layouts.', None),
  ('ph-armchair', 'Fit-out drawings', 'Interior fit-out layouts and details.', None),
  ('ph-hammer', 'Joinery drawings', 'Joinery and millwork details for workshops.', None),
  ('ph-link', 'Reinforcement drawings', 'Rebar placement and bending details.', None)],
 ['Shop drawing sets (PDF/DWG)', 'Sections & details', 'Fabrication schedules', 'Revision logs', 'Native models'],
 ['Autodesk Revit', 'AutoCAD', 'Navisworks', 'Tekla Structures'],
 [('What are BIM shop drawings?', 'Shop drawings are detailed fabrication and installation drawings. BIM shop drawings are produced from a coordinated 3D model, so clashes have been checked before drawings are issued.'),
  ('Do you follow consultant submission formats?', 'Yes. Drawings are prepared in your title blocks and submission format, and revised against consultant comments.'),
  ('Which trades do you prepare shop drawings for?', 'Architectural, structural, MEP, interior fit-out, joinery and reinforcement.')],
 ['mep-bim-services', 'bim-coordination-services', 'structural-bim-services'],
 desc='BIM shop drawing services in UAE: architectural, structural, MEP, fit-out, joinery and reinforcement shop drawings from coordinated BIM models.')

svc_page('scan-to-bim-services', 'Scan-to-BIM', 'Scan-to-BIM · UAE',
 'Scan-to-BIM &amp; <em>as-built</em> modelling',
 'Point clouds converted into accurate existing-condition and as-built BIM models for renovation, retrofit and facility management.',
 'AEC7D converts laser scan point clouds into existing-condition and as-built BIM models for renovation, retrofit and facility management projects in the UAE and GCC.',
 'survey',
 ('Start from what is <em>really</em> there', ['Renovation and retrofit projects need an accurate record of existing conditions. We model walls, slabs, structure, MEP services and façades from registered point clouds to the accuracy and LOD your project needs.'], 'survey'),
 [('ph-scan', 'Point cloud conversion', 'Registered scans modelled into Revit.', None),
  ('ph-cube-transparent', 'Laser scan modelling', 'Architecture, structure and MEP from scan data.', None),
  ('ph-house-line', 'Existing-condition BIM', 'Baseline models for design and refurbishment.', None),
  ('ph-seal-check', 'As-built BIM', 'Record models at handover for operations.', None),
  ('ph-file-dashed', '2D CAD from scans', 'Plans, sections and elevations from point clouds.', None),
  ('ph-ruler', 'Deviation checks', 'Model compared against scan data.', None)],
 ['Revit as-built models', '2D CAD drawings', 'Point cloud references', 'Deviation reports'],
 ['Autodesk ReCap Pro', 'Autodesk Revit', 'Navisworks', 'AutoCAD'],
 [('What file formats do you accept for Scan-to-BIM?', 'Common registered point cloud formats such as RCP, RCS, E57 and LAS.'),
  ('Can you model MEP services from scans?', 'Yes, visible MEP services such as ducts, pipes and trays can be modelled from scan data where they are captured.'),
  ('Do you provide the laser scanning?', 'We model from scan data supplied by your surveyor. Please contact us to discuss your scanning requirement.')],
 ['architectural-bim-services', 'digital-engineering-services', 'bim-coordination-services'],
 desc='Scan-to-BIM services in UAE: point cloud conversion, laser scan modelling, existing-condition and as-built BIM models for renovation and FM.')

svc_page('bim-management-services', 'BIM Management', 'BIM Management · GCC',
 'BIM management, BEPs &amp; <em>ISO 19650</em> support',
 'BIM execution plans, standards, model audits and information management that keep a project\'s BIM process on track.',
 'AEC7D provides BIM management for UAE and GCC projects: BIM execution plans, BIM standards, model audits, information management and ISO 19650 support.',
 'office',
 ('Process before <em>production</em>', ['Good models come from a clear process. We help clients and contractors define how information is produced, shared and checked, then audit models against those rules throughout the project.', 'We work with client BIM execution plans, employer\'s information requirements, common data environments and applicable local requirements.'], 'office'),
 [('ph-clipboard-text', 'BIM execution plans', 'Pre- and post-contract BEPs aligned to client requirements.', None),
  ('ph-book-open', 'BIM standards', 'Naming, modelling and drawing standards and templates.', None),
  ('ph-magnifying-glass', 'Model audits', 'Model health checks against standards and LOD.', None),
  ('ph-database', 'Information management', 'CDE setup, workflows and permissions.', None),
  ('ph-certificate', 'ISO 19650 support', 'Processes aligned with ISO 19650 principles.', None),
  ('ph-chalkboard-teacher', 'BIM onboarding & training', 'Workshops for project stakeholders and teams.', None)],
 ['BIM execution plan', 'Responsibility matrix', 'Model audit reports', 'CDE workflows', 'BIM standards & templates'],
 ['Autodesk Construction Cloud', 'Navisworks', 'Solibri', 'Revit', 'Dynamo'],
 [('What is a BIM execution plan?', 'A BIM execution plan (BEP) defines how a project team will produce, share and manage information: roles, standards, software, LOD, model exchange and the common data environment.'),
  ('Is AEC7D ISO 19650 certified?', 'AEC7D supports clients with processes aligned to ISO 19650 principles. Please ask us about current certifications for your project requirements.'),
  ('Can you audit models produced by others?', 'Yes. We carry out independent model audits against your BEP and standards and report issues for correction.')],
 ['bim-coordination-services', 'digital-engineering-services', '4d-5d-bim-services'],
 desc='BIM management services in UAE and GCC: BIM execution plans, BIM standards, model audits, information management and ISO 19650 support.')

svc_page('4d-5d-bim-services', '4D & 5D BIM', '4D & 5D BIM · UAE',
 '4D construction sequencing &amp; <em>5D</em> quantity take-offs',
 'Model-linked schedules and quantities that let you see the build sequence and the cost before work starts on site.',
 'AEC7D provides 4D BIM construction sequencing, model-linked scheduling, quantity take-offs and cost planning support for UAE and GCC projects.',
 'cranes',
 ('Time and cost, <em>linked</em> to the model', ['4D BIM links the 3D model to the project programme to simulate the construction sequence. 5D BIM adds quantities and cost data from the same model.', 'Together they support logistics planning, progress visualisation, quantity surveying and payment milestone tracking.'], 'cranes'),
 [('ph-calendar-check', 'Construction sequencing', '4D simulations of the build sequence.', None),
  ('ph-link-simple', 'Model-linked scheduling', 'Model elements linked to programme activities.', None),
  ('ph-truck', 'Logistics planning', 'Site layout, cranes and access over time.', None),
  ('ph-list-numbers', 'Quantity take-offs', 'Quantities extracted directly from models.', None),
  ('ph-currency-circle-dollar', 'Cost planning support', 'Quantities structured for estimating and BOQs.', None),
  ('ph-chart-line-up', 'Progress visualisation', 'Planned versus actual dashboards.', None)],
 ['4D simulations (video)', 'Linked schedule models', 'Quantity take-off reports', 'BOQ-ready schedules'],
 ['Navisworks Timeliner', 'Synchro', 'Primavera P6 / MS Project links', 'Autodesk Revit', 'Excel'],
 [('What is 4D BIM?', '4D BIM links a 3D model to the construction schedule so the build sequence can be simulated and reviewed over time.'),
  ('What is 5D BIM?', '5D BIM adds quantity and cost information to the model, supporting estimates, BOQs and payment milestones.'),
  ('Which scheduling software do you link to?', 'We link models with schedules from Primavera P6 or MS Project using tools such as Navisworks Timeliner and Synchro.')],
 ['bim-coordination-services', 'bim-management-services', 'infrastructure-bim-services'],
 desc='4D and 5D BIM services in UAE: construction sequencing, model-linked scheduling, quantity take-offs and cost planning support.')

svc_page('digital-engineering-services', 'Digital Engineering', 'Digital Engineering · GCC',
 'Digital engineering, digital twins &amp; <em>handover</em>',
 'Asset information models, automation and structured handover data that keep working after construction is complete.',
 'AEC7D provides digital engineering services for GCC projects: digital twin support, asset information modelling, BIM automation and digital handover.',
 'lab',
 ('Information that <em>outlives</em> construction', ['At handover, a model is only valuable if facility teams can use it. We structure asset information, automate repetitive BIM tasks and prepare digital handover packages for operation and maintenance.'], 'lab'),
 [('ph-cpu', 'Digital twin support', 'Models prepared for connection to operational systems.', None),
  ('ph-database', 'Asset information modelling', 'Asset data structured for facility management.', None),
  ('ph-flow-arrow', 'BIM automation', 'Dynamo scripts to speed up modelling and checks.', None),
  ('ph-package', 'Digital handover', 'COBie-style data and record models.', None),
  ('ph-virtual-reality', 'VR & AR visualisation', 'Immersive walkthroughs of the future building.', None),
  ('ph-books', 'BIM content libraries', 'Standardised Revit families and BIM objects.', None)],
 ['Asset information models', 'Handover data sets', 'Automation scripts', 'Revit family libraries', 'VR walkthroughs'],
 ['Autodesk Revit', 'Dynamo', 'Autodesk Construction Cloud', 'Enscape', 'IFC / openBIM'],
 [('What is digital handover?', 'Digital handover is the delivery of record models and structured asset data at project completion so facility managers can operate and maintain the building.'),
  ('Do you create Revit families?', 'Yes. We create parametric Revit families and BIM content libraries to client standards.'),
  ('Can you automate BIM tasks?', 'Yes. We use Dynamo to automate repetitive modelling, data entry and model checking tasks.')],
 ['bim-management-services', 'scan-to-bim-services', '4d-5d-bim-services'],
 desc='Digital engineering services in GCC: digital twin support, asset information modelling, BIM automation, Revit families and digital handover.')

# ---------- Services hub (Dubai)
page('bim-services-dubai', title='BIM Services in Dubai, UAE | AEC7D',
 desc='Dubai-based BIM services for UAE and GCC projects: architectural, structural, MEP and infrastructure BIM, coordination, shop drawings, Scan-to-BIM and 4D/5D.',
 kicker='BIM Services · Dubai', h1='BIM services in <em>Dubai</em> for UAE &amp; GCC projects',
 lead='Ten BIM service lines delivered from Dubai to your BIM execution plan, LOD and standards, for contractors, consultants, architects and developers.',
 summary='AEC7D is a Dubai-based BIM services company offering architectural, structural, MEP and infrastructure BIM, BIM coordination, shop drawings, Scan-to-BIM, BIM management, 4D/5D BIM and digital engineering for projects in the UAE and GCC.',
 img=I('dubai'), service='BIM Services', area=['Dubai', 'United Arab Emirates'], crumbs=[('BIM Services', 'bim-services-dubai')],
 blocks=[('cards', 'Our services', 'Every discipline, <em>one</em> coordinated model', [(ic, n, t, s) for s, n, ic, t in SERVICES], True),
  ('intro', 'Why a Dubai-based team', 'Local presence, <em>regional</em> delivery', ['Working with a Dubai-based BIM team means the same time zone, attendance at coordination meetings, and familiarity with how GCC projects run.', 'We work with client BIM execution plans, project information requirements, common data environments and applicable local authority requirements.'], 'towers',
   ['Onsite BIM resources mobilised in the UAE', 'Remote teams for production capacity', 'Multidisciplinary coordination', 'Clear scope and accountability']),
  ('compare',),
  ('faq', 'BIM services in Dubai: common questions', [
   ('What BIM services does AEC7D offer in Dubai?', 'Architectural, structural, MEP and infrastructure BIM; BIM coordination and clash detection; shop drawings; Scan-to-BIM; BIM management; 4D and 5D BIM; and digital engineering.'),
   ('Can AEC7D supply BIM engineers onsite in Dubai?', 'Yes. AEC7D provides onsite and remote BIM professionals through its BIM staffing service, including BIM managers, coordinators, modelers and MEP BIM engineers.'),
   ('Does AEC7D work outside the UAE?', 'Yes. AEC7D supports projects in Saudi Arabia, Qatar, Bahrain, Oman and Kuwait through onsite mobilisation and remote delivery.'),
   ('How do I get a BIM proposal?', 'Send your drawings, scope or BEP through the Request BIM Proposal form or email info@aec7d.com. We usually reply within one working day.')])])

# ---------- Staffing
ROLES = [('BIM Manager','Leads the BIM process, BEP compliance and model coordination.'),('BIM Coordinator','Runs clash detection, coordination meetings and issue tracking.'),
 ('BIM Architect','Develops architectural models and documentation.'),('Architectural BIM Engineer','Models architectural elements to project LOD.'),
 ('Structural BIM Engineer','Models structure, RC and steel, and coordinates openings.'),('MEP BIM Engineer','Models and coordinates HVAC, electrical, plumbing and fire.'),
 ('Infrastructure BIM Engineer','Models roads, utilities and drainage.'),('BIM Modeler','Produces discipline models in Revit.'),
 ('CAD Draftsman','Produces 2D drawings and drawing revisions.'),('Revit Technician','Develops models, families and sheets in Revit.'),
 ('Civil 3D Modeler','Builds surfaces, corridors and utility networks.'),('Rebar Detailer','Produces reinforcement models and bar schedules.')]
page('bim-staffing-dubai', title='BIM Staffing in Dubai & UAE | Onsite & Remote BIM Engineers | AEC7D',
 desc='BIM staffing in Dubai: onsite and remote BIM managers, coordinators, MEP BIM engineers, modelers and CAD draftsmen for UAE and GCC construction projects.',
 kicker='BIM Staffing · Dubai', h1='BIM staffing for UAE &amp; <em>GCC</em> projects',
 lead='Onsite and remote BIM professionals who join your team, work to your BEP and scale with your programme.',
 summary='AEC7D supplies BIM professionals in Dubai and across the GCC: onsite staffing, remote staffing, team augmentation, dedicated BIM teams, project-based staffing and monthly BIM resource outsourcing.',
 img=I('survey'), service='BIM Staffing', crumbs=[('BIM Staffing', 'bim-staffing-dubai')],
 hero_cta='<a href="../hire-bim-engineers-uae/" class="btn btn-or"><i class="ph ph-user-plus"></i> Hire BIM Engineers</a><a href="../contact/" class="btn btn-ol">Talk to our team</a>',
 blocks=[('cards', 'Staffing solutions', 'Flexible ways to <em>add capacity</em>', [
   ('ph-hard-hat','Onsite BIM Staffing','BIM professionals working at your office or project site.',None),
   ('ph-laptop','Remote BIM Staffing','Dedicated BIM resources working remotely for your team.',None),
   ('ph-users-three','BIM Team Augmentation','Extra capacity integrated with your existing BIM team.',None),
   ('ph-buildings','Dedicated BIM Teams','Multidisciplinary teams for long-term assignments.',None),
   ('ph-calendar','Project-Based Staffing','Short-term or milestone-based technical support.',None),
   ('ph-arrows-clockwise','BIM Resource Outsourcing','Flexible monthly engineering support.',None)], True),
  ('html', lambda d: '<section><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Professional categories</span><h2>Roles we <em>deploy</em></h2></div><div class="roles2">' + ''.join(f'<div class="role2" data-r><h3>{n}</h3><p>{t}</p></div>' for n, t in ROLES) + '</div></div></section>'),
  ('steps', 'How staffing works', 'From requirement to <em>mobilisation</em>', [
   ('Share your requirement','Role, discipline, number of resources, experience, software and onsite/remote preference.'),
   ('Receive profiles','We shortlist candidates against your requirement and share anonymised profiles.'),
   ('Interview & confirm','You interview and select. We agree the resource deployment terms.'),
   ('Mobilise & support','Resources start on your agreed date, with ongoing account support.')]),
  ('compare',),
  ('faq', 'BIM staffing: common questions', [
   ('What is BIM staffing?', 'BIM staffing supplies qualified BIM professionals to work under your management, onsite or remotely, on a monthly resource basis.'),
   ('How is BIM staffing different from BIM project delivery?', 'With staffing you buy resource capacity and manage the work. With project delivery AEC7D owns the scope and is accountable for the deliverables.'),
   ('Can you provide BIM engineers with GCC project experience?', 'Yes. Specify GCC experience as a requirement and we shortlist candidates accordingly.'),
   ('Do you offer remote BIM staff?', 'Yes. Remote BIM staffing provides dedicated resources working in your systems and hours.')])])

page('hire-bim-engineers-uae', title='Hire BIM Engineers in UAE | Request BIM Resources | AEC7D',
 desc='Hire BIM engineers in the UAE: request onsite or remote BIM managers, coordinators, MEP BIM engineers, Revit technicians and CAD draftsmen from AEC7D.',
 kicker='Hire BIM Engineers · UAE', h1='Hire BIM engineers in the <em>UAE</em>',
 lead='Tell us the role, discipline and start date. We will shortlist suitable BIM professionals for onsite or remote deployment.',
 summary='Use this form to request BIM resources from AEC7D: BIM managers, coordinators, architectural, structural, MEP and infrastructure BIM engineers, modelers, Revit technicians, Civil 3D modelers, CAD draftsmen and rebar detailers.',
 img=I('screens'), service='BIM Staffing', crumbs=[('BIM Staffing', 'bim-staffing-dubai'), ('Hire BIM Engineers', 'hire-bim-engineers-uae')],
 hero_cta='<a href="#request" class="btn btn-or"><i class="ph ph-user-plus"></i> Request BIM resources</a><a href="../bim-staffing-dubai/" class="btn btn-ol">See staffing options</a>', nocta=True,
 blocks=[('html', lambda d: '<section id="request"><div class="w split2 top"><div data-r><span class="kicker mono"><b></b> Request BIM resources</span><h2>What do you <em>need?</em></h2><p class="muted lp">The more detail you share, the faster we can match profiles. Required fields are marked *.</p><ul class="chk">' + li(['Onsite in the UAE or remote', 'Single resources or full teams', 'Short-term, project-based or long-term', 'Anonymised profiles shared for your review']) + f'</ul><div class="ci"><a href="tel:{PHONE_T}"><i class="ph ph-phone-call"></i><div>{PHONE}<small>Dubai</small></div></a><a href="https://wa.me/971551804191"><i class="ph ph-whatsapp-logo"></i><div>WhatsApp<small>Fastest for urgent requirements</small></div></a></div></div><div class="frm" data-r="rt">' + FORM_STAFF + '</div></div></section>'),
  ('html', lambda d: '<section class="lt"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Available roles</span><h2>Professional <em>categories</em></h2></div><div class="roles2">' + ''.join(f'<div class="role2" data-r><h3>{n}</h3><p>{t}</p></div>' for n, t in ROLES) + '</div></div></section>'),
  ('faq', 'Hiring BIM engineers: common questions', [
   ('How quickly can BIM engineers be mobilised?', 'Mobilisation time depends on the role, location and requirements. Share your target date in the form and we will confirm availability.'),
   ('What information should I include?', 'Company, project location, position, discipline, number of resources, minimum experience, GCC experience, software skills, onsite or remote preference, mobilisation date, duration and a job description if available.'),
   ('Who manages the BIM engineers?', 'Under BIM staffing, resources work under your management. If you want AEC7D to manage delivery, see BIM Project Delivery.')])])

OUTS = ['End-to-End BIM Project Delivery','Architectural BIM Outsourcing','Structural BIM Outsourcing','MEP BIM Outsourcing','Infrastructure BIM Project Delivery','Multidisciplinary BIM Coordination','Construction Shop Drawing Production','Scan-to-BIM & As-Built Delivery','BIM Model Audit & Quality Assurance','Offshore BIM Production Teams']
page('bim-project-delivery', title='BIM Project Delivery Services | Managed BIM | AEC7D',
 desc='Managed BIM project delivery for UAE and GCC: AEC7D owns the scope, team and QA and delivers BIM models, coordination and shop drawings against milestones.',
 kicker='BIM Project Delivery', h1='Managed BIM <em>project delivery</em>',
 lead='Hand us a defined scope. We staff it, run QA and coordination, and deliver against agreed milestones, with one accountable lead.',
 summary='In AEC7D BIM project delivery, AEC7D is responsible for defined deliverables: complete BIM production, multidisciplinary coordination, construction documentation and managed engineering delivery, priced by project fee, milestones or time-and-materials.',
 img=I('towers'), service='BIM Project Delivery', crumbs=[('BIM Project Delivery', 'bim-project-delivery')],
 hero_cta='<a href="../contact/" class="btn btn-or">Request Project Proposal <i class="ph ph-arrow-right"></i></a><a href="../bim-outsourcing-uae/" class="btn btn-ol">BIM outsourcing services</a>',
 blocks=[('intro', 'How it works', 'AEC7D-led, <em>milestone</em>-driven', ['You define what you need delivered. We agree a scope of work, deliverables, LOD and milestones, then manage the team, the quality checks and the reporting.', 'Progress is shared through regular model drops in your CDE, clash reports and progress updates.'], 'towers',
   ['Scope of work and delivery milestones', 'Named delivery lead', 'Internal QA before every issue', 'Regular progress reporting']),
  ('steps', 'Delivery methodology', 'From brief to <em>handover</em>', [
   ('Brief & BEP review','We review your EIR, BEP and drawings and confirm scope in writing.'),
   ('Team mobilisation','The right discipline leads, onsite or remote, set up in your CDE.'),
   ('Model & coordinate','Regular model drops, clash runs and coordination meetings.'),
   ('QA & audit','Models checked against your standards before every issue.'),
   ('Report & hand over','Native files, clash logs, progress reports and handover data.')]),
  ('html', lambda d: '<section class="dk"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Delivery services</span><h2>What we <em>deliver</em></h2></div><div class="olist">' + ''.join(f'<div data-r><span class="mono">{i:02d}</span>{n}</div>' for i, n in enumerate(OUTS, 1)) + f'</div><p data-r style="margin-top:30px"><a class="btn btn-or" href="{link("bim-outsourcing-uae", d)}">Explore BIM outsourcing <i class="ph ph-arrow-right"></i></a></p></div></section>'),
  ('compare',),
  ('faq', 'BIM project delivery: common questions', [
   ('What is managed BIM project delivery?', 'Managed BIM project delivery means AEC7D takes responsibility for a defined BIM scope, including the team, coordination, quality assurance and delivery against milestones.'),
   ('How is project delivery priced?', 'By project fee, milestone payments or time-and-materials, depending on the scope.'),
   ('Can you combine delivery with onsite staff?', 'Yes. Many projects combine an onsite BIM coordinator with a remote production team managed by AEC7D.')])])

page('bim-outsourcing-uae', title='BIM Outsourcing in UAE | Architectural, Structural & MEP | AEC7D',
 desc='BIM outsourcing in the UAE: architectural, structural, MEP and infrastructure BIM outsourcing, shop drawing production, model audits and offshore BIM teams.',
 kicker='BIM Outsourcing · UAE', h1='BIM outsourcing with a <em>Dubai</em> point of contact',
 lead='Outsource BIM production to a team that understands GCC projects, with local coordination and scalable production capacity.',
 summary='AEC7D outsources BIM production for UAE and GCC firms: architectural, structural, MEP and infrastructure BIM, multidisciplinary coordination, shop drawing production, Scan-to-BIM, model audits and offshore BIM production teams.',
 img=I('plans'), service='BIM Outsourcing', crumbs=[('BIM Project Delivery', 'bim-project-delivery'), ('BIM Outsourcing', 'bim-outsourcing-uae')],
 blocks=[('cards', 'Outsourcing services', 'Ten ways to <em>outsource</em> BIM', [
   ('ph-kanban','End-to-End BIM Project Delivery','Full BIM scope delivered and managed by AEC7D.','bim-project-delivery'),
   ('ph-building','Architectural BIM Outsourcing','Revit models and documentation.','architectural-bim-services'),
   ('ph-columns','Structural BIM Outsourcing','Structural models, RC and steel detailing.','structural-bim-services'),
   ('ph-fan','MEP BIM Outsourcing','HVAC, electrical, plumbing and fire models.','mep-bim-services'),
   ('ph-path','Infrastructure BIM Delivery','Civil 3D roads, utilities and drainage.','infrastructure-bim-services'),
   ('ph-intersect-three','Multidisciplinary Coordination','Federated models and clash resolution.','bim-coordination-services'),
   ('ph-ruler','Shop Drawing Production','Trade shop drawings from coordinated models.','bim-shop-drawings'),
   ('ph-scan','Scan-to-BIM & As-Built','Point cloud to as-built models.','scan-to-bim-services'),
   ('ph-seal-check','Model Audit & QA','Independent model checks.','bim-management-services'),
   ('ph-globe-hemisphere-east','Offshore BIM Production Teams','Dedicated remote production capacity.',None)], True),
  ('intro', 'Why outsource with AEC7D', 'Scale without <em>losing control</em>', ['Outsourcing works when the team follows your standards and communication is easy. AEC7D combines a Dubai-based point of contact with scalable production capacity.'], 'plans',
   ['Your templates, standards and CDE', 'Clear scope and milestones', 'Cost benefits and flexible payment options', 'Secure handling of project information']),
  ('faq', 'BIM outsourcing: common questions', [
   ('What BIM work can be outsourced?', 'Architectural, structural, MEP and infrastructure modelling, coordination, shop drawings, Scan-to-BIM, model audits and documentation.'),
   ('How do you protect project information?', 'We work within your CDE and permissions, and agree confidentiality terms before project data is shared.'),
   ('Can outsourced teams work in our hours?', 'Yes. Working hours are agreed to overlap with your team for meetings and reviews.')])])

# ---------- About
page('about-aec7d', title='About AEC7D | Dubai-Based BIM & Digital Engineering Company',
 desc='AEC7D is a Dubai-based BIM services, BIM staffing and digital engineering company supporting construction and infrastructure projects across the UAE and GCC.',
 kicker='About AEC7D', h1='Your BIM &amp; digital engineering partner <em>across the GCC</em>',
 lead='Specialised BIM professionals, multidisciplinary engineering services and end-to-end BIM project delivery, from Dubai.',
 summary='AEC7D is a Dubai-based BIM services and digital engineering company with 13+ years of experience, 267+ projects and 483+ customers. It provides BIM services, BIM staffing and BIM project delivery to contractors, consultants, architects, developers and infrastructure organisations in the UAE and GCC.',
 img=I('dubai'), crumbs=[('About AEC7D', 'about-aec7d')],
 blocks=[('html', lambda d: '<section class="statsb"><div class="w"><div class="stats2"><div data-r><strong><span data-count="13">13</span>+</strong><span>Years experience</span></div><div data-r><strong><span data-count="267">267</span>+</strong><span>Projects</span></div><div data-r><strong><span data-count="483">483</span>+</strong><span>Happy customers</span></div><div data-r><strong>6</strong><span>GCC markets served</span></div></div></div></section>'),
  ('intro', 'Who we are', 'Engineering precision. <em>Digital excellence.</em>', ['AEC7D is a BIM and digital engineering consultancy providing BIM consulting, Revit modelling, BIM staffing and managed BIM delivery to architects, engineers, contractors, MEP contractors, developers and facility managers.', 'We focus on the needs of GCC projects: working to client BIM execution plans, mobilising onsite resources, coordinating multiple disciplines and being accountable for what we deliver.', 'Alongside project work, we provide BIM training so client teams can build long-term capability.'], 'towers', None),
  ('cards', 'Core offerings', 'Three ways we <em>help</em>', [
   ('ph-cube-focus','BIM Services & Digital Engineering','Modelling, coordination, clash detection, shop drawings, Scan-to-BIM, BIM management and 4D/5D.','bim-services-dubai'),
   ('ph-users-three','BIM Staffing & Resource Deployment','Onsite and remote BIM engineers, architects, coordinators, managers and CAD draftsmen.','bim-staffing-dubai'),
   ('ph-kanban','BIM Project Delivery & Managed Outsourcing','Complete BIM production, coordination and managed engineering delivery.','bim-project-delivery')], True),
  ('cards', 'Why AEC7D', 'What clients can <em>expect</em>', [
   ('ph-map-pin','Local presence','Dubai-based team in your time zone, ready to attend site and coordination meetings.',None),
   ('ph-globe','International standards','Experience with international BIM standards and client BEPs.',None),
   ('ph-buildings','Onsite & offshore options','Choose the model that suits your project and budget.',None),
   ('ph-certificate','Qualified resources','Highly qualified and experienced BIM professionals.',None),
   ('ph-arrows-out','Scalable manpower','Scale resources up or down as your programme changes.',None),
   ('ph-shield-check','Early issue resolution','Structured QC that catches problems early.',None)], False),
  ('faq', 'About AEC7D: common questions', [
   ('Where is AEC7D based?', 'AEC7D is based in Dubai, United Arab Emirates, and serves projects across the UAE and GCC.'),
   ('Who does AEC7D work with?', 'Main contractors, engineering consultants, architecture firms, MEP contractors, developers, infrastructure contractors and interior fit-out contractors.'),
   ('What makes AEC7D different from offshore BIM outsourcing companies?', 'AEC7D is Dubai-based and focused on GCC projects, combining onsite BIM resource mobilisation with managed delivery and local project knowledge.')])])

# ---------- Industries
IND = [('High-Rise & Commercial','ph-building-office','Towers, offices and mixed-use developments with dense MEP coordination.','towers'),
 ('Residential Developments','ph-house-line','Villas, apartments and residential communities.','interior'),
 ('Infrastructure & Transport','ph-road-horizon','Roads, bridges, railways and utilities.','pylons'),
 ('Interior Fit-Out','ph-armchair','Retail, hospitality, offices and joinery.','office'),
 ('Healthcare & Education','ph-first-aid-kit','Hospitals, schools and universities with complex services.','screens'),
 ('Industrial & Logistics','ph-factory','Factories, warehouses and industrial facilities.','refinery')]
CUST = [('Main Contractors','Project Directors, Construction Managers, BIM Managers','Onsite BIM staffing, coordination, shop drawings'),
 ('Engineering Consultants','Engineering Directors, Discipline Leads, BIM Directors','BIM modelling, remote teams, technical staffing'),
 ('Architecture Firms','Design Directors, BIM Managers','Architectural BIM, Revit modelling, documentation'),
 ('MEP Contractors','MEP Directors, Technical Managers','MEP BIM, coordination, MEP shop drawings'),
 ('Developers','Development Directors, Digital Delivery Managers','BIM management, audits, project delivery'),
 ('Infrastructure Contractors','Project Managers, Infrastructure BIM Leads','Civil 3D, utilities BIM, infrastructure modelling'),
 ('Interior Fit-Out Contractors','Technical Managers, Design Managers','Interior BIM, joinery and fit-out drawings')]
page('industries', title='Industries We Serve | BIM for GCC Construction Sectors | AEC7D',
 desc='BIM services for high-rise, residential, infrastructure, fit-out, healthcare, education and industrial projects in the UAE and GCC.',
 kicker='Industries', h1='BIM for every <em>construction sector</em> in the GCC',
 lead='From towers to utility corridors, our teams adapt the BIM approach to the project type and the people who build it.',
 summary='AEC7D supports high-rise and commercial, residential, infrastructure and transport, interior fit-out, healthcare and education, and industrial and logistics projects across the UAE and GCC.',
 img=I('towers'), crumbs=[('Industries', 'industries')],
 blocks=[('html', lambda d: '<section><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Sectors</span><h2>Industries we <em>serve</em></h2></div><div class="inds">' + ''.join(f'<article class="ind" data-r><img src="{I(im,900)}" alt="{n} construction" loading="lazy" width="900" height="600"><div><i class="ph {ic}"></i><h3>{n}</h3><p>{t}</p></div></article>' for n, ic, t, im in IND) + '</div></div></section>'),
  ('table', 'Who we work with', 'Clients and what they <em>typically need</em>', ['Customer', 'Typical decision-makers', 'Main offering'], CUST, None),
  ('faq', 'Industries: common questions', [
   ('Which project types does AEC7D support?', 'High-rise and commercial, residential, infrastructure and transport, interior fit-out, healthcare and education, and industrial and logistics projects.'),
   ('Do you work with fit-out contractors?', 'Yes. We provide interior BIM, fit-out and joinery drawings for retail, hospitality and office projects.')])])

# ---------- Projects (no fabricated case studies)
PROJ = [('Oil & Gas','refinery','Process facilities and industrial plant modelling.'),('Mechanical','electric','Plant rooms, piping and mechanical services coordination.'),('Power & Energy','pylons','Energy facilities and electrical infrastructure.'),('Industrial','lab','Equipment layouts and industrial facility BIM.'),('Renewable Energy','solar','Solar and renewable energy facility layouts.'),('Fabrication','weld','Fabrication models and shop drawings.')]
page('projects', title='BIM Projects & Portfolio | AEC7D',
 desc='AEC7D BIM project experience across mechanical, oil and gas, power and energy, industrial and building projects. 267+ projects delivered.',
 kicker='Projects & Portfolio', h1='BIM project <em>experience</em>',
 lead='267+ projects across industrial, energy and building sectors. Detailed case studies are shared on request, subject to client confidentiality.',
 summary='AEC7D has delivered 267+ BIM projects, with experience across mechanical, oil and gas, power and energy, industrial and building projects.',
 img=I('refinery'), crumbs=[('Projects', 'projects')],
 blocks=[('html', lambda d: '<section class="dk"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Sectors</span><h2>Where our <em>experience</em> lies</h2></div><div class="inds">' + ''.join(f'<article class="ind dark" data-r><img src="{I(im,900)}" alt="{n} BIM project" loading="lazy" width="900" height="600"><div><h3>{n}</h3><p>{t}</p></div></article>' for n, im, t in PROJ) + '</div></div></section>'),
  ('intro', 'Case studies', 'Project details <em>on request</em>', ['Much of our work is under client confidentiality. We share relevant, approved project references during proposal discussions.', 'Tell us about your project type and we will send examples that match it.'], 'site', None),
  ('faq', 'Projects: common questions', [('Can I see examples of similar projects?', 'Yes. Contact us with your project type and we will share relevant, client-approved references.'), ('How many projects has AEC7D delivered?', 'AEC7D has delivered more than 267 projects.')])])

# ---------- GCC coverage + landing pages
page('gcc-locations', title='BIM Services Across the GCC | UAE, Saudi Arabia, Qatar | AEC7D',
 desc='AEC7D supports BIM projects across the GCC from Dubai: UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait, through onsite mobilisation and remote delivery.',
 kicker='GCC Locations', h1='Based in Dubai. <em>Working</em> across the GCC.',
 lead='The UAE is our home market. We support projects in Saudi Arabia and Qatar, followed by Bahrain, Oman and Kuwait.',
 summary='AEC7D is headquartered in Dubai and supports BIM projects in the UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait through onsite resource mobilisation and remote delivery. These are markets served, not branch offices.',
 img=I('dubai'), crumbs=[('GCC Locations', 'gcc-locations')],
 blocks=[('html', lambda d: f'<section><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> Live · local time &amp; weather</span><h2>Markets we <em>serve</em></h2><p class="muted">Updated live. Dubai is our headquarters; other locations are markets served, not branch offices.</p></div><div class="cl-g" id="cities" data-cities="all"></div><div class="mk" data-r>' + ''.join(f'<a href="{link(s,d)}" class="rel"><i class="ph ph-map-pin"></i><span>BIM Services {n}</span><i class="ph ph-arrow-up-right"></i></a>' for s, n in GCC) + '</div></div></section>'),
  ('table', 'Coverage', 'How we support <em>each market</em>', ['Market', 'Priority', 'How we support projects'], [
   ('United Arab Emirates', 'Primary', 'Dubai HQ. Onsite BIM staff and managed delivery in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah and Fujairah.'),
   ('Saudi Arabia', 'Priority', 'Onsite mobilisation and remote delivery for Saudi projects.'),
   ('Qatar', 'Priority', 'Onsite mobilisation and remote delivery for Qatar projects.'),
   ('Bahrain', 'Expansion', 'Remote delivery and onsite support by arrangement.'),
   ('Oman', 'Expansion', 'Remote delivery and onsite support by arrangement.'),
   ('Kuwait', 'Expansion', 'Remote delivery and onsite support by arrangement.')], 'Market coverage reflects delivery capability, not branch offices.'),
  ('faq', 'GCC coverage: common questions', [
   ('Which countries does AEC7D serve?', 'The UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait.'),
   ('Does AEC7D have offices outside Dubai?', 'AEC7D is headquartered in Dubai. Other GCC markets are supported through onsite mobilisation and remote delivery.')])])

def city(slug, name, area, img, h1, lead, summary, ptypes, notes, faq):
    page(slug, title=f'BIM Services in {name} | BIM Staffing & Coordination | AEC7D',
     desc=f'BIM services for {name} projects from Dubai-based AEC7D: BIM modelling, coordination, shop drawings and onsite or remote BIM staffing.',
     kicker=f'BIM Services · {name}', h1=h1, lead=lead, summary=summary, img=I(img), service=f'BIM Services in {name}', area=area,
     crumbs=[('GCC Locations', 'gcc-locations'), (f'BIM Services {name}', slug)],
     blocks=[('intro', f'{name} delivery', f'How we support <em>{name}</em> projects', notes, img, None),
      ('cards', 'Project types', f'Typical {name} <em>scopes</em>', ptypes, True),
      ('cards', 'Services available', 'What we can <em>deliver</em>', [(ic, n, t, s) for s, n, ic, t in SERVICES[:6]], False),
      ('compare',),
      ('faq', f'BIM services in {name}: common questions', faq)])

city('bim-services-abu-dhabi', 'Abu Dhabi', ['Abu Dhabi', 'United Arab Emirates'], 'interior',
 'BIM services for <em>Abu Dhabi</em> projects',
 'BIM modelling, coordination and onsite BIM resources for contractors and consultants working in Abu Dhabi.',
 'AEC7D supports Abu Dhabi projects from its Dubai headquarters with BIM modelling, coordination, shop drawings and onsite or remote BIM staffing.',
 [('ph-house-line','Residential communities','Villa and apartment typologies with repeatable models.',None),('ph-building-office','Commercial & mixed-use','Offices and mixed-use developments.',None),('ph-first-aid-kit','Healthcare & education','Hospitals, schools and universities.',None),('ph-road-horizon','Infrastructure','Roads, utilities and community infrastructure.',None)],
 ['Abu Dhabi is within our primary UAE market. BIM professionals can be mobilised to Abu Dhabi project sites and offices, supported by our Dubai team.', 'We work to the client\'s BIM execution plan, project information requirements and the CDE specified for the project.'],
 [('Can AEC7D deploy BIM staff to Abu Dhabi sites?', 'Yes. BIM coordinators, MEP BIM engineers and other professionals can be mobilised to Abu Dhabi offices and sites.'), ('Does AEC7D have an office in Abu Dhabi?', 'AEC7D is headquartered in Dubai and supports Abu Dhabi projects through onsite mobilisation and remote delivery.')])
city('bim-services-saudi-arabia', 'Saudi Arabia', ['Saudi Arabia'], 'cranes',
 'BIM services for <em>Saudi Arabia</em> projects',
 'Onsite BIM resources and managed BIM delivery for contractors and consultants working on Saudi projects.',
 'AEC7D supports projects in Saudi Arabia from Dubai with BIM modelling, coordination, shop drawings, onsite BIM staffing and managed BIM delivery.',
 [('ph-building-office','Large mixed-use developments','Coordination across multiple buildings and disciplines.',None),('ph-road-horizon','Infrastructure','Roads, utilities and drainage in Civil 3D.',None),('ph-first-aid-kit','Healthcare','MEP-intensive hospital coordination.',None),('ph-factory','Industrial','Industrial and logistics facilities.',None)],
 ['Saudi Arabia is a priority GCC market for AEC7D. We support Saudi projects through onsite mobilisation of BIM professionals and remote production from our team.', 'Discuss your location, mobilisation date and requirements with us to confirm the delivery arrangement.'],
 [('Does AEC7D support projects in Saudi Arabia?', 'Yes. Saudi Arabia is a priority market, supported through onsite mobilisation and remote delivery.'), ('Can you provide remote BIM teams for Saudi projects?', 'Yes. Remote BIM staffing and managed delivery are available for Saudi projects.')])
city('bim-services-qatar', 'Qatar', ['Qatar'], 'towers',
 'BIM services for <em>Qatar</em> projects',
 'BIM coordination, shop drawings and BIM professionals for contractors and consultants delivering projects in Qatar.',
 'AEC7D supports projects in Qatar from Dubai with BIM modelling, coordination, shop drawings and onsite or remote BIM staffing.',
 [('ph-building-office','Commercial towers','Tower and podium coordination.',None),('ph-armchair','Hospitality & fit-out','Interior BIM and fit-out drawings.',None),('ph-road-horizon','Infrastructure','Utilities and roads modelling.',None),('ph-house-line','Residential','Apartment and villa developments.',None)],
 ['Qatar is a priority GCC market for AEC7D. We provide remote BIM production and arrange onsite resources for Qatar projects according to project requirements.'],
 [('Does AEC7D work on projects in Qatar?', 'Yes. Qatar is a priority market, supported through remote delivery and onsite mobilisation by arrangement.'), ('Can you prepare shop drawings for Qatar projects?', 'Yes. We prepare architectural, structural and MEP shop drawings to the project\'s submission format.')])
city('bim-services-dubai-local', 'Dubai', ['Dubai'], 'dubai', '', '', '', [], [], [])  # placeholder removed below
del PAGES['bim-services-dubai-local']

# ---------- Technology
SW = [('Autodesk Revit','Architectural, structural and MEP modelling and documentation'),('Navisworks Manage','Model federation, clash detection and 4D Timeliner'),('AutoCAD','2D drafting and drawing production'),('Civil 3D','Infrastructure, corridors, grading and utilities'),('Tekla Structures','Steel and reinforcement detailing'),('Autodesk Construction Cloud','Common data environment and collaboration'),('Dynamo','Automation and computational workflows'),('ReCap Pro','Point cloud processing for Scan-to-BIM'),('Synchro','4D construction sequencing'),('Solibri','Model checking and quality assurance'),('Enscape','Real-time visualisation and VR'),('IFC / openBIM','Open data exchange between platforms')]
page('technology-expertise', title='BIM Software & Technology Expertise | Revit, Navisworks, Civil 3D | AEC7D',
 desc='AEC7D BIM technology expertise: Revit, Navisworks, AutoCAD, Civil 3D, Tekla, Autodesk Construction Cloud, Dynamo, ReCap, Synchro, Solibri and IFC.',
 kicker='Technology & Expertise', h1='Fluent in your <em>BIM toolchain</em>',
 lead='We work in the software, templates and common data environment your project already uses.',
 summary='AEC7D teams work in Autodesk Revit, Navisworks, AutoCAD, Civil 3D, Tekla Structures, Autodesk Construction Cloud, Dynamo, ReCap Pro, Synchro, Solibri, Enscape and IFC/openBIM workflows.',
 img=I('screens'), crumbs=[('Technology & Expertise', 'technology-expertise')],
 blocks=[('table', 'Software', 'Tools and <em>what we use them for</em>', ['Software', 'Use'], SW, None),
  ('cards', 'Standards & process', 'How we <em>work</em>', [
   ('ph-clipboard-text','Client BEPs & EIRs','We work to your BIM execution plan and information requirements.','bim-management-services'),
   ('ph-database','Common data environments','Model exchange and reviews inside your CDE.',None),
   ('ph-stack','Level of development','Models built to the LOD agreed per element and stage.',None),
   ('ph-seal-check','Quality control','Model checks before every issue.',None)], True),
  ('faq', 'Technology: common questions', [
   ('Which BIM software does AEC7D use?', 'Revit, Navisworks, AutoCAD, Civil 3D, Tekla Structures, Autodesk Construction Cloud, Dynamo, ReCap Pro, Synchro, Solibri and Enscape, plus IFC for open data exchange.'),
   ('Can you work in a client\'s software version?', 'Yes. We agree software versions at the start of each project to avoid compatibility issues.')])])

# ---------- Insights (evergreen guides, no invented news)
GUIDES = [
 ('onsite-vs-remote', 'Onsite vs remote BIM staffing: which suits your project?', 'Staffing', ['<b>Onsite BIM staff</b> work in your office or site. They are best when daily coordination with site teams, consultants and subcontractors is needed, for example during construction-stage MEP coordination.', '<b>Remote BIM staff</b> work in your systems from elsewhere. They suit modelling and drawing production with predictable inputs and are usually more cost-efficient.', '<b>A common mix</b> is an onsite BIM coordinator supported by a remote production team.']),
 ('what-is-bep', 'What a BIM execution plan should contain', 'BIM management', ['A BIM execution plan (BEP) defines how a project will produce and manage information. It typically covers roles and responsibilities, software and versions, model breakdown, naming conventions, LOD by stage, coordination and clash procedures, model exchange, the common data environment, and quality checks.', 'A clear BEP reduces rework because every party models to the same rules.']),
 ('what-is-lod', 'LOD explained: how much detail does a model need?', 'Modelling', ['Level of development (LOD) describes how complete and reliable a model element is. LOD 100–200 suits concept and early design, LOD 300 suits coordinated design, LOD 350–400 suits coordination and fabrication, and LOD 500 describes verified as-built elements.', 'Specify LOD per element and project stage in the BEP rather than one number for the whole model.']),
 ('clash-detection', 'How BIM clash detection reduces site rework', 'Coordination', ['Clash detection checks federated models for hard clashes (elements occupying the same space) and soft clashes (insufficient clearance for access or maintenance).', 'Value comes from resolution, not detection: clashes are grouped, prioritised, assigned and tracked to close-out in coordination meetings.']),
]
def insights_html(d):
    cards = ''.join(f'<article class="post" id="{gid}" data-r><span class="mono">{tag}</span><h2>{t}</h2>{"".join(f"<p>{x}</p>" for x in body)}</article>' for gid, t, tag, body in GUIDES)
    toc = ''.join(f'<li><a href="#{gid}">{t}</a></li>' for gid, t, *_ in GUIDES)
    return f'<section><div class="w posts"><aside data-r><h3>Guides</h3><ol>{toc}</ol></aside><div>{cards}</div></div></section>'
page('insights', title='BIM Insights & Guides | BEP, LOD, Clash Detection, Staffing | AEC7D',
 desc='Practical BIM guides from AEC7D: onsite vs remote BIM staffing, BIM execution plans, LOD explained and how clash detection reduces rework.',
 kicker='Insights & Resources', h1='BIM insights &amp; <em>practical guides</em>',
 lead='Short, practical explanations of the BIM topics GCC project teams ask us about most.',
 summary='Practical BIM guides covering onsite versus remote BIM staffing, what a BIM execution plan contains, LOD explained and how clash detection reduces site rework.',
 img=I('draft'), crumbs=[('Insights', 'insights')], blocks=[('html', insights_html)])

# ---------- Careers
page('careers', title='BIM Careers in Dubai & GCC | Join AEC7D',
 desc='BIM careers with AEC7D: BIM managers, coordinators, modelers, MEP BIM engineers, Revit technicians and CAD draftsmen. Send your CV to jobs@aec7d.com.',
 kicker='Careers', h1='Build your BIM career <em>with AEC7D</em>',
 lead='We are always interested in hearing from experienced BIM professionals for projects in the UAE and GCC.',
 summary='AEC7D recruits BIM professionals for onsite and remote roles on UAE and GCC projects. Send your CV to jobs@aec7d.com or use the form on this page.',
 img=I('site'), crumbs=[('Careers', 'careers')], nocta=True,
 hero_cta=f'<a href="#apply" class="btn btn-or">Submit your CV <i class="ph ph-arrow-right"></i></a><a href="mailto:{JOBS}" class="btn btn-ol">{JOBS}</a>',
 blocks=[('chips', 'Roles we recruit for', 'Professional <em>categories</em>', [n for n, _ in ROLES], 'Open positions depend on current project requirements. Register your CV and we will contact you when a suitable role opens.'),
  ('html', lambda d: '<section id="apply"><div class="w split2 top"><div data-r><span class="kicker mono"><b></b> Submit your CV</span><h2>Register your <em>interest</em></h2><p class="muted lp">Tell us your discipline, experience and software skills. We will keep your details on file for suitable roles.</p></div><div class="frm" data-r="rt">' + FORM_CV + '</div></div></section>')])

# ---------- Contact
page('contact', title='Contact AEC7D | Request a BIM Proposal | Dubai, UAE',
 desc='Contact AEC7D in Dubai: request a BIM proposal, hire BIM engineers or ask about BIM services. Call +971 55 180 4191 or email info@aec7d.com.',
 kicker='Contact', h1='Request a BIM <em>proposal</em>',
 lead='Send your drawings or resource requirement. We usually reply within one working day with scope, team and price.',
 summary=f'Contact AEC7D in Dubai on {PHONE}, by email at {EMAIL}, or through the proposal form. Office hours are Monday to Friday, 9am to 6pm Gulf Standard Time.',
 img=I('office'), crumbs=[('Contact', 'contact')], nocta=True,
 hero_cta='<a href="#form" class="btn btn-or">Request BIM Proposal <i class="ph ph-arrow-right"></i></a><a href="../hire-bim-engineers-uae/" class="btn btn-ol">Hire BIM Engineers</a>',
 blocks=[('html', lambda d: f'<section id="form"><div class="w split2 top"><div data-r><span class="kicker mono"><b></b> Get in touch</span><h2>Talk to our <em>Dubai</em> team</h2><div class="ci"><a href="tel:{PHONE_T}"><i class="ph ph-phone-call"></i><div>{PHONE}<small>Dubai</small></div></a><a href="tel:+919289334835"><i class="ph ph-phone"></i><div>+91 92893 34835<small>India</small></div></a><a href="mailto:{EMAIL}"><i class="ph ph-envelope-simple"></i><div>{EMAIL}<small>Proposals &amp; enquiries</small></div></a><a href="mailto:{JOBS}"><i class="ph ph-briefcase"></i><div>{JOBS}<small>Careers</small></div></a><a href="https://wa.me/971551804191"><i class="ph ph-whatsapp-logo"></i><div>WhatsApp<small>Quick questions</small></div></a></div><p class="muted" style="margin-top:20px"><span class="st" id="officeSt2"><span class="d"></span></span> Monday–Friday, 9am–6pm (GST). <span id="officeNow"></span></p></div><div class="frm" data-r="rt">{FORM_PROPOSAL}</div></div></section>'),
  ('faq', 'Contact: common questions', [('How quickly will AEC7D reply?', 'We usually reply within one working day.'), ('What should I send with a proposal request?', 'Drawings (PDF/DWG), the BIM execution plan if available, required LOD, scope and target dates.'), ('Which form should I use for staff?', 'Use the Hire BIM Engineers page to request onsite or remote BIM resources.')])])

page('privacy-policy', title='Privacy Policy | AEC7D', desc='How AEC7D collects and uses information submitted through aec7d.com forms.',
 kicker='Legal', h1='Privacy <em>policy</em>', lead='How we handle the information you send us through this website.', img=I('office'), crumbs=[('Privacy Policy', 'privacy-policy')], nocta=True,
 blocks=[('html', f'<section><div class="w prose" data-r><h2>Information we collect</h2><p>When you submit a form on this website we collect the details you enter, such as your name, company, email, phone number, project information and any files you attach.</p><h2>How we use it</h2><p>We use this information only to respond to your enquiry, prepare proposals, process staffing requests or assess job applications.</p><h2>Sharing</h2><p>We do not sell your information. Candidate profiles shared with clients are anonymised unless you agree otherwise.</p><h2>Retention</h2><p>We keep enquiry and CV information only as long as needed for these purposes.</p><h2>Contact</h2><p>To access, correct or delete your information, email <a href="mailto:{EMAIL}">{EMAIL}</a>.</p><p class="note">This policy should be reviewed by AEC7D\'s legal adviser before publication.</p></div></section>')])

# ------------------------------------------------------------------ forms
COUNTRIES = ''.join(f'<option>{c}</option>' for c in ['United Arab Emirates','Saudi Arabia','Qatar','Bahrain','Oman','Kuwait','Other'])
FORM_PROPOSAL = f'''<form class="fp on" data-form="proposal" onsubmit="return aecSubmit(this)"><h3 class="fh">Request BIM Proposal</h3><div class="fg">
<div class="f"><label for="p1">Company *</label><input id="p1" name="company" required autocomplete="organization"></div>
<div class="f"><label for="p2">Contact name *</label><input id="p2" name="name" required autocomplete="name"></div>
<div class="f"><label for="p3">Work email *</label><input id="p3" type="email" name="email" required autocomplete="email"></div>
<div class="f"><label for="p4">Phone</label><input id="p4" type="tel" name="phone" autocomplete="tel"></div>
<div class="f"><label for="p5">Project country</label><select id="p5" name="country">{COUNTRIES}</select></div>
<div class="f"><label for="p6">Service</label><select id="p6" name="service">{''.join(f'<option>{n}</option>' for _, n, *_ in SERVICES)}<option>BIM Project Delivery</option><option>Other</option></select></div>
<div class="f full"><label for="p7">Project brief *</label><textarea id="p7" name="brief" rows="4" required placeholder="Project type, size, LOD, deadline…"></textarea></div>
<div class="f full"><label class="up" for="p8"><i class="ph ph-upload-simple"></i><span>Upload drawings or scope (PDF, DWG, RVT)</span></label><input type="file" id="p8" name="files" hidden></div>
<button class="btn btn-or full" type="submit">Send proposal request <i class="ph ph-paper-plane-tilt"></i></button></div></form>'''
FORM_STAFF = f'''<form class="fp on" data-form="staffing" onsubmit="return aecSubmit(this)"><h3 class="fh">Request BIM Resources</h3><div class="fg">
<div class="f"><label for="s1">Company *</label><input id="s1" name="company" required autocomplete="organization"></div>
<div class="f"><label for="s2">Contact name *</label><input id="s2" name="name" required autocomplete="name"></div>
<div class="f"><label for="s3">Work email *</label><input id="s3" type="email" name="email" required autocomplete="email"></div>
<div class="f"><label for="s4">Country</label><select id="s4" name="country">{COUNTRIES}</select></div>
<div class="f"><label for="s5">Project location</label><input id="s5" name="location" placeholder="e.g. Dubai Marina"></div>
<div class="f"><label for="s6">Required position *</label><select id="s6" name="position" required>{''.join(f'<option>{n}</option>' for n, _ in ROLES)}</select></div>
<div class="f"><label for="s7">Discipline</label><select id="s7" name="discipline"><option>Architecture</option><option>Structure</option><option>MEP</option><option>Infrastructure</option><option>Multidisciplinary</option></select></div>
<div class="f"><label for="s8">Number of resources</label><input id="s8" type="number" name="count" min="1" value="1"></div>
<div class="f"><label for="s9">Minimum experience</label><select id="s9" name="experience"><option>2–4 years</option><option>5–8 years</option><option>8+ years</option></select></div>
<div class="f"><label for="s10">GCC experience required?</label><select id="s10" name="gcc"><option>Yes</option><option>Preferred</option><option>Not required</option></select></div>
<div class="f"><label for="s11">Onsite / remote</label><select id="s11" name="mode"><option>Onsite</option><option>Remote</option><option>Hybrid</option></select></div>
<div class="f"><label for="s12">Mobilisation date</label><input id="s12" type="date" name="start"></div>
<div class="f"><label for="s13">Duration</label><input id="s13" name="duration" placeholder="e.g. 6 months"></div>
<div class="f"><label for="s14">Software skills</label><input id="s14" name="software" placeholder="Revit, Navisworks…"></div>
<div class="f full"><label class="up" for="s15"><i class="ph ph-upload-simple"></i><span>Upload job description</span></label><input type="file" id="s15" name="jd" hidden></div>
<button class="btn btn-or full" type="submit">Request BIM resources <i class="ph ph-paper-plane-tilt"></i></button></div></form>'''
FORM_CV = f'''<form class="fp on" data-form="careers" onsubmit="return aecSubmit(this)"><h3 class="fh">Submit your CV</h3><div class="fg">
<div class="f"><label for="c1">Full name *</label><input id="c1" name="name" required autocomplete="name"></div>
<div class="f"><label for="c2">Email *</label><input id="c2" type="email" name="email" required autocomplete="email"></div>
<div class="f"><label for="c3">Phone</label><input id="c3" type="tel" name="phone" autocomplete="tel"></div>
<div class="f"><label for="c4">Current location</label><input id="c4" name="location"></div>
<div class="f"><label for="c5">Role *</label><select id="c5" name="role" required>{''.join(f'<option>{n}</option>' for n, _ in ROLES)}</select></div>
<div class="f"><label for="c6">Years of experience</label><select id="c6" name="experience"><option>0–2</option><option>2–4</option><option>5–8</option><option>8+</option></select></div>
<div class="f full"><label for="c7">Software skills</label><input id="c7" name="software" placeholder="Revit, Navisworks, Civil 3D…"></div>
<div class="f full"><label class="up" for="c8"><i class="ph ph-upload-simple"></i><span>Upload CV (PDF) *</span></label><input type="file" id="c8" name="cv" accept=".pdf,.doc,.docx" hidden required></div>
<button class="btn btn-or full" type="submit">Submit CV <i class="ph ph-paper-plane-tilt"></i></button></div></form>'''

# ================================================================== HOME PAGE (from v3)
def build_home():
    s = open(SRC_HOME, encoding='utf-8').read()
    # strip embedded base64 logos -> asset files
    s = re.sub(r'src="data:image/webp;base64,[^"]+"', 'src="' + LOGO_W + '"', s)
    s = re.sub(r'<link rel="icon" href="data:image/webp;base64,[^"]+">', '<link rel="icon" href="assets/img/aec7d-logo-dark.webp" type="image/webp">', s)
    # SEO head
    s = s.replace('<link rel="preconnect" href="https://fonts.googleapis.com">', f'''<link rel="canonical" href="{SITE}/">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="geo.region" content="AE-DU"><meta name="geo.placename" content="Dubai">
<meta property="og:type" content="website"><meta property="og:site_name" content="AEC7D"><meta property="og:locale" content="en_AE">
<meta property="og:title" content="AEC7D | BIM Services, Staffing &amp; Project Delivery UAE">
<meta property="og:description" content="Dubai-based BIM services, BIM staffing and project delivery for UAE and GCC construction projects.">
<meta property="og:url" content="{SITE}/"><meta property="og:image" content="{I('dubai')}"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">''', 1)
    home_ld = {"@context": "https://schema.org", "@graph": [ORG, {"@type": "WebSite", "@id": SITE + "/#site", "url": SITE + "/", "name": "AEC7D", "publisher": {"@id": SITE + "/#org"}, "inLanguage": "en"},
        {"@type": "WebPage", "url": SITE + "/", "name": "AEC7D | BIM Services, Staffing & Project Delivery UAE", "isPartOf": {"@id": SITE + "/#site"}, "about": {"@id": SITE + "/#org"}, "dateModified": TODAY},
        {"@type": "ItemList", "name": "AEC7D BIM services", "itemListElement": [{"@type": "ListItem", "position": i, "name": n, "url": f"{SITE}/{sl}/"} for i, (sl, n, *_) in enumerate(SERVICES, 1)]}]}
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', '<script type="application/ld+json">' + json.dumps(home_ld, ensure_ascii=False) + '</script>', s, count=1, flags=re.S)
    # header/topbar/footer → shared
    s = re.sub(r'<!-- TOP BAR -->.*?</header>', '<a class="skip" href="#main">Skip to content</a>\n' + header(0, ''), s, count=1, flags=re.S)
    s = re.sub(r'<footer>.*?</footer>\s*<a class="wa"[^>]*>.*?</a>', footer(0), s, count=1, flags=re.S)
    s = s.replace('<!-- HERO with interactive BIM viewer -->', '<main id="main">\n<!-- HERO with interactive BIM viewer -->', 1)
    s = s.replace('<!-- ================= THREE.JS', '</main>\n<!-- ================= THREE.JS', 1) if '</main>' not in s else s
    # H1 per scope
    s = s.replace('<h1><span class="ln"><span>BIM services,</span></span><span class="ln"><span>staffing &amp; delivery</span></span><span class="ln"><span><em>across the GCC.</em></span></span></h1>',
                  '<h1><span class="ln"><span>BIM services, staffing</span></span><span class="ln"><span>&amp; digital engineering</span></span><span class="ln"><span><em>across the GCC.</em></span></span></h1>')
    # remove testimonials (not verified) + slider JS
    s = re.sub(r'<!-- TESTIMONIALS -->.*?</section>\s*', '', s, count=1, flags=re.S)
    s = re.sub(r'// testimonials slider.*?addEventListener\(\'resize\',\(\)=>go\(ti\)\);\n', '', s, count=1, flags=re.S)
    # project tiles: category labels only (no invented project names)
    for a, b in [('Industrial process facility', 'Process facilities'), ('Plant room coordination', 'Plant rooms &amp; MEP'), ('Energy facility model', 'Energy infrastructure'),
                 ('Piping &amp; equipment BIM', 'Equipment &amp; piping'), ('Solar plant layout', 'Renewable energy'), ('Process skid fabrication', 'Fabrication models')]:
        s = s.replace(f'<h4>{a}</h4>', f'<h4>{b}</h4>')
    s = s.replace('<a class="pj', '<a href="projects/" class="pj').replace('class="pj big" data-c="oil" href="#"', 'class="pj big" data-c="oil"')
    s = re.sub(r'(<a href="projects/" class="pj[^"]*" data-c="\w+") href="#"', r'\1', s)
    # services "Learn more" → service pages (order of v3 cards)
    order = ['architectural-bim-services', 'bim-coordination-services', '4d-5d-bim-services', '4d-5d-bim-services', 'digital-engineering-services', 'scan-to-bim-services', 'bim-shop-drawings', 'digital-engineering-services']
    it = iter(order)
    s = re.sub(r'<a href="#contact">Learn more', lambda m: f'<a href="{next(it)}/">Learn more', s)
    # contact section anchors keep; CTA buttons pointing to #contact are fine (form on page). Add links to staffing pages
    s = s.replace('<a href="#contact" class="btn btn-dk" data-tab="h">Hire onsite', '<a href="hire-bim-engineers-uae/" class="btn btn-dk">Hire onsite')
    s = s.replace('<a href="#contact" class="btn btn-or" data-tab="p">Request proposal', '<a href="bim-project-delivery/" class="btn btn-or">Managed delivery')
    s = s.replace('<a href="#contact" class="btn btn-dk" data-tab="h">Build a team', '<a href="bim-outsourcing-uae/" class="btn btn-dk">Build a team')
    s = s.replace('Replacement guarantee', 'Work to your BEP and standards')  # avoid unverified commitment
    s = s.replace('<span>Onsite BIM Staffing</span>', '<span>Onsite BIM Staffing</span>')
    # GCC markets: scope lists GCC (remove USA/NY to stay on-scope)
    s = s.replace(",\n {n:'New York',tz:'America/New_York',lat:40.7128,lon:-74.006,wk:[1,2,3,4,5]}];", "];")
    s = s.replace(",[40.71,-74.0]]", "]")
    s = s.replace("<option>USA</option>", "")
    s = s.replace("'UAE','Saudi Arabia','Qatar','Bahrain','Oman','Kuwait','USA','Other'", "'UAE','Saudi Arabia','Qatar','Bahrain','Oman','Kuwait','Other'")
    s = s.replace('<span><i class="ph ph-map-pin"></i> Dubai · Abu Dhabi · Qatar · KSA · Bahrain</span>', '<span><i class="ph ph-map-pin"></i> Dubai HQ · UAE · KSA · Qatar · Bahrain · Oman · Kuwait</span>')
    s = s.replace('<span data-count="7">0</span></strong><span>Markets served</span>', '<span data-count="6">0</span></strong><span>GCC markets</span>')
    s = s.replace('<h2 data-r>Industrial-grade <em>BIM.</em></h2>', '<h2 data-r>Project <em>experience.</em></h2>')
    # SEO internal links section (GEO: crawlable list of services)
    s = s.replace('<!-- CONTACT -->', '''<section style="padding:90px 0;background:var(--lt)"><div class="w"><span class="kicker mono"><b></b> Explore</span><h2 style="margin-bottom:30px">Find the right <em>service</em></h2>
<div class="links-grid">''' + ''.join(f'<a href="{sl}/"><i class="ph {ic}"></i>{n}</a>' for sl, n, ic, _ in SERVICES) + ''.join(f'<a href="{sl}/"><i class="ph ph-map-pin"></i>BIM Services {n}</a>' for sl, n in GCC) +
        '<a href="bim-staffing-dubai/"><i class="ph ph-users-three"></i>BIM Staffing Dubai</a><a href="bim-outsourcing-uae/"><i class="ph ph-handshake"></i>BIM Outsourcing UAE</a></div></div></section>\n<!-- CONTACT -->', 1)
    # load shared stylesheet additions + main.js (header/footer/nav styles live there too)
    s = s.replace('</head>', '<link rel="stylesheet" href="assets/css/site.css">\n</head>', 1)
    s = s.replace('</body>', '<script src="assets/js/main.js" defer></script>\n</body>', 1)
    s = s.replace('<html class="no-js" lang="zxx">', '<html lang="en">').replace('max-width:1280px', 'max-width:1440px')
    return s

# ================================================================== CSS / JS
def build_css():
    s = open(SRC_HOME, encoding='utf-8').read()
    base = re.search(r'<style>(.*?)</style>', s, re.S).group(1).replace('max-width:1280px','max-width:1440px')
    extra = r'''
/* ===== shared additions: inner pages ===== */
.burger{width:44px;height:44px;place-items:center;border-radius:8px}@media(max-width:1200px){.burger{display:grid!important}.menu.open{max-height:calc(100vh - 120px);overflow-y:auto}}
.nav .logo{flex:none;display:flex;align-items:center}.nav .logo img{height:44px;width:auto;max-width:none;display:block}.menu{flex:1;justify-content:center}
.skip{position:absolute;left:-999px;top:0;background:var(--or);color:#fff;padding:10px 16px;z-index:999}.skip:focus{left:10px}
.dd-p.sm{width:300px;grid-template-columns:1fr}
.dd-p .all{grid-column:1/-1;border-top:1px solid var(--ln);margin-top:4px}
.menu a[aria-current=page]{color:var(--or)}
.ph-hero{background:var(--blk);color:#fff;padding:70px 0 90px;position:relative;overflow:hidden}
.ph-hero .bg{position:absolute;inset:0}.ph-hero .bg img{width:100%;height:100%;object-fit:cover;opacity:.28;transform:scale(1.05);animation:kb 18s ease-out forwards}
@keyframes kb{to{transform:scale(1)}}
.ph-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--blk) 25%,rgba(23,23,23,.55) 70%,rgba(23,23,23,.25))}
.ph-hero .w{position:relative;z-index:2}
.ph-hero h1{font-size:clamp(2.3rem,4.8vw,4rem);font-weight:800;max-width:900px;margin:4px 0 20px;animation:fu .9s cubic-bezier(.2,.8,.2,1) both}
.ph-hero .lead{font-size:1.15rem;color:rgba(255,255,255,.75);max-width:640px;margin-bottom:30px;animation:fu .9s .1s cubic-bezier(.2,.8,.2,1) both}
.ph-hero .ctas{animation:fu .9s .2s cubic-bezier(.2,.8,.2,1) both}
@keyframes fu{from{opacity:0;transform:translateY(24px)}}
.bc{display:flex;flex-wrap:wrap;gap:8px;list-style:none;font-size:.88rem;color:rgba(255,255,255,.55);margin-bottom:26px}
.bc li+li::before{content:"/";margin-right:8px;opacity:.5}.bc a:hover{color:var(--or)}
.tldr{margin-top:36px;max-width:820px;padding:18px 22px;border-left:3px solid var(--or);background:rgba(255,255,255,.05);border-radius:0 10px 10px 0;color:rgba(255,255,255,.8);font-size:1rem}
.tldr b{color:var(--or)}
.lt{background:var(--lt)}
.sh{max-width:780px;margin-bottom:46px}.ctr .sh{margin-left:auto;margin-right:auto;text-align:center}
.sh .muted{margin-top:12px}
.split2{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.split2.top{align-items:start}
.lp{margin-top:16px;font-size:1.05rem}
.pic{border-radius:14px;overflow:hidden;box-shadow:0 40px 70px -40px rgba(0,0,0,.45)}.pic img{width:100%;height:460px;object-fit:cover;transition:transform 1.2s}.pic:hover img{transform:scale(1.04)}
.chk{list-style:none;margin-top:24px;display:grid;gap:10px}.chk li{display:flex;gap:10px;font-weight:500}.chk i{color:var(--or);font-size:1.2rem;margin-top:2px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{display:flex;flex-direction:column;padding:30px 26px;border:1px solid var(--ln);border-radius:14px;background:#fff;transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s,border-color .3s;position:relative;overflow:hidden}
.card::before{content:"";position:absolute;left:0;top:0;height:3px;width:0;background:var(--or);transition:width .5s}
.card:hover{transform:translateY(-6px);box-shadow:0 30px 50px -30px rgba(0,0,0,.3)}.card:hover::before{width:100%}
.card>i{font-size:1.6rem;color:var(--or);width:52px;height:52px;border-radius:12px;background:var(--or-soft);display:grid;place-items:center}
.card h3{font-size:1.15rem;margin:18px 0 8px}.card p{color:var(--gry);font-size:.95rem;flex:1}
.card .more{margin-top:16px;color:var(--or);font-weight:600;font-size:.9rem;display:flex;gap:6px;align-items:center}
.dk .card{background:var(--blk-2);border-color:var(--ln-d)}.dk .card p{color:rgba(255,255,255,.6)}.dk .card>i{background:rgba(252,137,2,.14)}
.tbl{overflow-x:auto;border-radius:14px;border:1px solid var(--ln);background:#fff}
.tbl table{width:100%;border-collapse:collapse;min-width:560px}
.tbl th,.tbl td{padding:16px 20px;text-align:left;border-bottom:1px solid var(--ln);vertical-align:top}
.tbl thead th{background:var(--blk);color:#fff;font-family:Sora;font-size:.9rem;font-weight:600}
.tbl tbody th{font-weight:600;color:var(--blk)}.tbl td{color:var(--gry)}
.tbl tbody tr:hover{background:#fffaf2}.tbl tr:last-child th,.tbl tr:last-child td{border-bottom:0}
.tl{color:var(--or);font-weight:600}
.note{font-size:.85rem;color:var(--gry-2);margin-top:14px}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px;counter-reset:s}
.stp{padding:28px 24px;border-radius:14px;background:var(--lt);position:relative;transition:.3s}
.stp:hover{background:var(--blk);color:#fff}.stp:hover p{color:rgba(255,255,255,.65)}
.stp .n{color:var(--or);font-size:.85rem}.stp h3{font-size:1.1rem;margin:12px 0 6px}.stp p{color:var(--gry);font-size:.93rem}
.chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.chips span{padding:11px 20px;border-radius:30px;background:#fff;border:1px solid var(--ln);font-weight:500;transition:.2s}
.chips span:hover{border-color:var(--or);color:var(--or);transform:translateY(-2px)}
.faqw{display:grid;grid-template-columns:1fr 1.4fr;gap:60px;align-items:start}
.fq{border-bottom:1px solid var(--ln);padding:6px 0}
.fq summary{list-style:none;display:flex;justify-content:space-between;gap:20px;align-items:center;cursor:pointer;padding:16px 0}
.fq summary::-webkit-details-marker{display:none}
.fq h3{font-size:1.05rem;font-weight:600}.fq summary i{color:var(--or);font-size:1.2rem;transition:transform .3s;flex:none}
.fq[open] summary i{transform:rotate(45deg)}.fq p{color:var(--gry);padding:0 0 18px;max-width:680px}
.rels,.mk{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.mk{margin-top:30px;grid-template-columns:repeat(4,1fr)}
.rel{display:flex;align-items:center;gap:14px;padding:20px 22px;border-radius:12px;background:#fff;border:1px solid var(--ln);font-weight:600;transition:.3s}
.rel span{flex:1}.rel i:first-child{color:var(--or);font-size:1.4rem}.rel:hover{border-color:var(--or);transform:translateY(-3px)}
.rel:hover i:last-child{color:var(--or)}
.cta-band{background:var(--or);color:#fff;padding:80px 0}
.cta-band .w{display:flex;justify-content:space-between;align-items:center;gap:40px;flex-wrap:wrap}
.cta-band h2{font-size:clamp(1.8rem,3.4vw,2.7rem)}.cta-band p{opacity:.9;margin-top:8px;max-width:560px}
.cta-band .btn-or{background:var(--blk)}.cta-band .btn-or:hover{background:#000}.cta-band .btn-ol{border-color:rgba(255,255,255,.6)}.cta-band .btn-ol:hover{color:#fff;border-color:#fff;background:rgba(255,255,255,.1)}
.roles2{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.role2{padding:22px;border-radius:12px;border:1px solid var(--ln);background:#fff;transition:.3s}
.role2:hover{border-color:var(--or);box-shadow:0 20px 40px -28px rgba(0,0,0,.35)}.role2 h3{font-size:1rem;margin-bottom:6px}.role2 p{font-size:.88rem;color:var(--gry)}
.olist{display:grid;grid-template-columns:1fr 1fr;gap:0 40px}
.olist div{display:flex;gap:16px;align-items:center;padding:16px 0;border-bottom:1px solid var(--ln-d);font-weight:500;font-size:1.05rem;transition:.3s}
.olist div:hover{padding-left:8px;color:var(--or)}.olist .mono{color:var(--or)}
.inds{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.ind{border-radius:14px;overflow:hidden;background:#fff;border:1px solid var(--ln);transition:.4s}
.ind:hover{transform:translateY(-6px);box-shadow:0 30px 50px -30px rgba(0,0,0,.35)}
.ind img{height:210px;width:100%;object-fit:cover;transition:transform .9s}.ind:hover img{transform:scale(1.06)}
.ind>div{padding:22px 24px 26px}.ind i{color:var(--or);font-size:1.5rem}.ind h3{font-size:1.15rem;margin:8px 0 6px}.ind p{color:var(--gry);font-size:.93rem}
.ind.dark{background:var(--blk-2);border-color:var(--ln-d)}.ind.dark p{color:rgba(255,255,255,.6)}
.statsb{padding:0;background:var(--blk)}.stats2{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--ln-d)}
.stats2>div{padding:34px 0 38px 28px;border-left:1px solid var(--ln-d);color:#fff}.stats2>div:first-child{border:0;padding-left:0}
.stats2 strong{display:block;font-family:Sora;font-size:clamp(2rem,3.4vw,3rem);line-height:1;color:#fff}.stats2 span{color:rgba(255,255,255,.55)}
.posts{display:grid;grid-template-columns:280px 1fr;gap:60px;align-items:start}
.posts aside{position:sticky;top:120px;padding:24px;border-radius:12px;background:var(--lt)}.posts aside h3{margin-bottom:12px}
.posts aside ol{padding-left:18px;display:grid;gap:10px}.posts aside a:hover{color:var(--or)}
.post{padding:0 0 44px;margin-bottom:44px;border-bottom:1px solid var(--ln);scroll-margin-top:110px}.post .mono{color:var(--or)}
.post h2{font-size:clamp(1.5rem,2.6vw,2.1rem);margin:10px 0 16px}.post p{color:var(--gry);margin-bottom:12px;font-size:1.05rem}.post b{color:var(--blk)}
.prose{max-width:780px}.prose h2{font-size:1.5rem;margin:34px 0 10px}.prose p{color:var(--gry)}
.frm .fh{font-size:1.3rem;margin-bottom:18px}
.frm .btn.full{justify-content:center;border:0}
.ci{display:grid;gap:12px;margin-top:28px}
.ci a{display:flex;gap:14px;align-items:center;padding:14px 18px;border:1px solid var(--ln);border-radius:10px;transition:.25s;background:#fff}
.ci a:hover{border-color:var(--or)}.ci i{font-size:1.4rem;color:var(--or)}.ci small{display:block;color:var(--gry)}
.cta .ci a{background:transparent;border-color:var(--ln-d)}.cta .ci small{color:rgba(255,255,255,.5)}
.links-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.links-grid a{display:flex;gap:10px;align-items:center;padding:14px 16px;background:#fff;border:1px solid var(--ln);border-radius:10px;font-weight:500;transition:.2s}
.links-grid a:hover{border-color:var(--or);color:var(--or)}.links-grid i{color:var(--or);font-size:1.2rem}
.cl-g{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.fsent{text-align:center;padding:40px 10px}.fsent i{font-size:3.2rem;color:var(--or)}
@media(max-width:1200px){.menu.open .dd-p{display:grid;position:static;opacity:1;visibility:visible;transform:none;width:auto;box-shadow:none;background:transparent;padding:0 0 0 14px;grid-template-columns:1fr}.menu.open .dd-p a{color:rgba(255,255,255,.75)}.menu.open .dd-p a:hover{background:transparent}
 .split2,.faqw,.posts{grid-template-columns:1fr;gap:40px}.cards,.inds{grid-template-columns:1fr 1fr}.roles2,.links-grid,.mk{grid-template-columns:1fr 1fr}.posts aside{position:static}}
@media(max-width:720px){.tb .r a:not(:first-child),.tb .l .hm{display:none}.tb .w{font-size:.78rem}.nav-r .btn{padding:10px 12px;font-size:.82rem}.nav .logo img{height:34px;width:auto}.nav-r .btn-ol{display:none}.cards,.inds,.roles2,.olist,.rels,.links-grid,.mk,.cl-g{grid-template-columns:1fr}.stats2{grid-template-columns:1fr 1fr}.stats2>div:nth-child(3){border:0;padding-left:0}.pic img{height:300px}.ph-hero{padding:50px 0 70px}}
'''
    return '/* AEC7D site styles. Brand colours from aec7d.com. */\n' + base.strip() + '\n' + extra

MAIN_JS = r'''/* AEC7D shared UI: reveal, nav, forms, live Dubai time & weather */
(function(){
/* Local preview (file://): browsers don't open a folder's index.html, so point folder links at it. Servers keep clean URLs. */
if(location.protocol==='file:'){document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');
 if(/^(https?:|mailto:|tel:|#|data:)/.test(h))return;var m=h.match(/^([^?#]*)(.*)$/);
 if(m[1]===''||m[1].slice(-1)==='/')a.setAttribute('href',(m[1]||'./')+'index.html'+m[2]);
 else if(m[1]==='..'||/\/\.\.$/.test(m[1]))a.setAttribute('href',m[1]+'/index.html'+m[2])});}
var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
var prog=document.getElementById('prog');
if(prog)addEventListener('scroll',function(){prog.style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
if(!window.__aecReveal){window.__aecReveal=1;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 document.querySelectorAll('[data-r]').forEach(function(el){io.observe(el)});
 document.querySelectorAll('.cards,.inds,.roles2,.steps,.rels,.olist').forEach(function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i%4)*80+'ms'})});
}
document.querySelectorAll('input[type=file]').forEach(function(f){f.addEventListener('change',function(){var l=f.previousElementSibling&&f.previousElementSibling.querySelector('span');if(l&&f.files[0])l.textContent=f.files[0].name})});
window.aecSubmit=window.aecSubmit||function(f){
 /* TODO (developer): connect to secure server-side form processing per scope (no data is sent yet). */
 f.innerHTML='<div class="fsent"><i class="ph ph-check-circle"></i><h3 style="margin:12px 0 6px">Thank you</h3><p class="muted">Our Dubai team will reply within one working day.</p></div>';return false};
/* live Dubai time + real office hours (Mon–Fri 9am–6pm GST) */
var DAYS={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
function parts(tz){var o={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit',weekday:'short',hour12:false}).formatToParts(new Date()).forEach(function(x){o[x.type]=x.value});o.h=+o.hour%24;return o}
var CITIES=[{n:'Dubai',tz:'Asia/Dubai',lat:25.2048,lon:55.2708,hq:1,wk:[1,2,3,4,5]},{n:'Abu Dhabi',tz:'Asia/Dubai',lat:24.4539,lon:54.3773,wk:[1,2,3,4,5]},{n:'Riyadh',tz:'Asia/Riyadh',lat:24.7136,lon:46.6753,wk:[0,1,2,3,4]},{n:'Doha',tz:'Asia/Qatar',lat:25.2854,lon:51.531,wk:[0,1,2,3,4]},{n:'Manama',tz:'Asia/Bahrain',lat:26.2285,lon:50.586,wk:[0,1,2,3,4]},{n:'Muscat',tz:'Asia/Muscat',lat:23.588,lon:58.3829,wk:[0,1,2,3,4]},{n:'Kuwait City',tz:'Asia/Kuwait',lat:29.3759,lon:47.9774,wk:[0,1,2,3,4]}];
var box=document.querySelector('[data-cities]');
if(box){CITIES.forEach(function(c,i){box.insertAdjacentHTML('beforeend','<div class="cc"><div class="t"><b>'+c.n+'</b><span class="pill'+(c.hq?' hq':'')+'">'+(c.hq?'HQ':'Market')+'</span></div><div class="v"><span id="xt'+i+'">--:--</span><span id="xw'+i+'">--°C</span></div><div class="wk" id="xs'+i+'">—</div></div>')})}
function tick(){var d=parts('Asia/Dubai'),t=String(d.h).padStart(2,'0')+':'+d.minute,open=[1,2,3,4,5].indexOf(DAYS[d.weekday])>-1&&d.h>=9&&d.h<18;
 ['tbTime','gTime'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=t});
 ['officeSt','officeSt2'].forEach(function(id){var e=document.getElementById(id);if(e)e.classList.toggle('open',open)});
 var ot=document.getElementById('officeTxt');if(ot)ot.textContent=open?'Dubai office open now':'Office closed · opens Mon–Fri 9am GST';
 var on=document.getElementById('officeNow');if(on)on.textContent=open?'We are open now ('+t+' in Dubai).':'Currently closed ('+t+' in Dubai).';
 if(box)CITIES.forEach(function(c,i){var p=parts(c.tz),o=c.wk.indexOf(DAYS[p.weekday])>-1&&p.h>=9&&p.h<18;document.getElementById('xt'+i).textContent=String(p.h).padStart(2,'0')+':'+p.minute+' · '+p.weekday;document.getElementById('xs'+i).textContent=o?'● Business hours':'○ Outside business hours'})}
if(!document.getElementById('cities')||box){tick();setInterval(tick,15000)}
function wx(){var list=box?CITIES:[CITIES[0]];
 fetch('https://api.open-meteo.com/v1/forecast?latitude='+list.map(function(c){return c.lat})+'&longitude='+list.map(function(c){return c.lon})+'&current=temperature_2m').then(function(r){return r.json()}).then(function(a){a=Array.isArray(a)?a:[a];
  var tw=document.getElementById('tbWx');if(tw&&!tw.textContent.trim())tw.innerHTML='<i class="ph ph-sun"></i> '+Math.round(a[0].current.temperature_2m)+'°C Dubai';
  if(box)a.forEach(function(d,i){document.getElementById('xw'+i).textContent=Math.round(d.current.temperature_2m)+'°C'})}).catch(function(){})}
if(!document.getElementById('bim')||box)wx();
})();
'''

# ================================================================== write
def main():
    if os.path.exists(OUT): shutil.rmtree(OUT)
    os.makedirs(OUT + '/assets/css'); os.makedirs(OUT + '/assets/js'); os.makedirs(OUT + '/assets/img')
    shutil.copy(LOGO_DIR + '/logo-white.png', OUT + '/assets/img/aec7d-logo-white.webp')
    shutil.copy(LOGO_DIR + '/logo-dark.png', OUT + '/assets/img/aec7d-logo-dark.webp')
    open(OUT + '/assets/css/site.css', 'w').write(build_css())
    open(OUT + '/assets/js/main.js', 'w').write(MAIN_JS)
    open(OUT + '/index.html', 'w').write(build_home())
    for slug in PAGES:
        os.makedirs(f'{OUT}/{slug}', exist_ok=True)
        open(f'{OUT}/{slug}/index.html', 'w').write(render(slug))
    # 404
    p404 = dict(title='Page not found | AEC7D', desc='The page you are looking for could not be found.', kicker='404', h1='Page <em>not found</em>', lead='The page may have moved. Try one of these links instead.', img=I('plans'), nocta=True,
                blocks=[('related', [s for s, *_ in SERVICES[:6]])])
    PAGES['404'] = p404
    h = render('404').replace('<link rel="canonical" href="https://aec7d.com/404/">', '').replace('content="index, follow, max-image-preview:large"', 'content="noindex"')
    h = h.replace('href="../', 'href="/').replace('src="../', 'src="/')
    open(OUT + '/404.html', 'w').write(h); del PAGES['404']
    # sitemap
    urls = [''] + list(PAGES)
    pri = lambda s: '1.0' if s == '' else '0.9' if s in ('bim-services-dubai', 'bim-staffing-dubai', 'hire-bim-engineers-uae', 'bim-outsourcing-uae', 'bim-project-delivery', 'contact') else '0.3' if s == 'privacy-policy' else '0.8'
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{SITE}/{s + "/" if s else ""}</loc><lastmod>{TODAY}</lastmod><priority>{pri(s)}</priority></url>\n' for s in urls) + '</urlset>\n'
    open(OUT + '/sitemap.xml', 'w').write(sm)
    open(OUT + '/robots.txt', 'w').write(f'''# AEC7D robots.txt
User-agent: *
Allow: /
Disallow: /404.html

# AI / answer-engine crawlers are welcome (GEO)
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Bingbot
Allow: /

Sitemap: {SITE}/sitemap.xml
''')
    # llms.txt (GEO)
    L = [f'# AEC7D', '', '> AEC7D is a Dubai-based BIM services, BIM staffing and digital engineering company supporting construction and infrastructure projects across the UAE and GCC (Saudi Arabia, Qatar, Bahrain, Oman, Kuwait). 13+ years experience, 267+ projects, 483+ customers.', '',
         f'Contact: {PHONE} (Dubai) · {EMAIL} · Careers: {JOBS} · Hours: Mon–Fri 9am–6pm GST', '', '## Core offerings']
    L += [f'- [BIM Services in Dubai]({SITE}/bim-services-dubai/): all BIM service lines', f'- [BIM Staffing]({SITE}/bim-staffing-dubai/): onsite and remote BIM professionals', f'- [Hire BIM Engineers UAE]({SITE}/hire-bim-engineers-uae/): request BIM resources', f'- [BIM Project Delivery]({SITE}/bim-project-delivery/): AEC7D-managed delivery', f'- [BIM Outsourcing UAE]({SITE}/bim-outsourcing-uae/): outsourced BIM production', '', '## BIM services']
    L += [f'- [{n}]({SITE}/{s}/): {t}' for s, n, _, t in SERVICES]
    L += ['', '## Markets'] + [f'- [BIM Services {n}]({SITE}/{s}/)' for s, n in GCC] + [f'- [GCC coverage]({SITE}/gcc-locations/): markets served, not branch offices', '', '## Company']
    L += [f'- [About AEC7D]({SITE}/about-aec7d/)', f'- [Industries]({SITE}/industries/)', f'- [Projects]({SITE}/projects/)', f'- [Technology & Expertise]({SITE}/technology-expertise/)', f'- [Insights]({SITE}/insights/): BEP, LOD, clash detection, staffing guides', f'- [Careers]({SITE}/careers/)', f'- [Contact]({SITE}/contact/)', '']
    open(OUT + '/llms.txt', 'w').write('\n'.join(L))
    # .htaccess for clean URLs + 404 on Apache, nginx note in README
    open(OUT + '/.htaccess', 'w').write('ErrorDocument 404 /404.html\nDirectoryIndex index.html\n<IfModule mod_expires.c>\nExpiresActive On\nExpiresByType text/css "access plus 30 days"\nExpiresByType application/javascript "access plus 30 days"\nExpiresByType image/webp "access plus 90 days"\n</IfModule>\n')
    open(OUT + '/README.md', 'w').write(f'''# AEC7D website (static build)

Upload the contents of this folder to the web root of aec7d.com. Every page is a folder with an `index.html`, giving clean URLs such as `/bim-services-dubai/`.

## Pages ({len(PAGES)+1})
- `/` Home (interactive 3D BIM viewer)
''' + '\n'.join(f'- `/{s}/` {re.sub("<[^>]+>","",PAGES[s]["h1"])}' for s in PAGES) + f'''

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
''')
    print('pages:', len(PAGES) + 1)

if __name__ == '__main__':
    main()
