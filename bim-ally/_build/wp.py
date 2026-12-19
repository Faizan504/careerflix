#!/usr/bin/env python3
"""Convert the static BIM Ally site into WordPress theme demo content + home assets.

Output (in ../../bim-ally-wp/bim-ally/):
  demo/content.json   pages, services, projects, jobs, posts (with meta titles/descriptions + alts)
  assets/home.css     homepage-only styles
  assets/home.js      homepage interactions + live GCC board
  assets/home3d.js    homepage 3D tower (ES module)
Run:  python3 _build/wp.py
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEME = os.path.join(os.path.dirname(ROOT), 'bim-ally-wp', 'bim-ally')

SERVICES = ['architectural-bim', 'structural-bim', 'mep-bim-services', 'infrastructure-bim', 'bim-coordination',
            'shop-drawings', 'scan-to-bim', 'bim-management', 'digital-engineering']
PAGES = ['about', 'bim-services', 'bim-staffing-services', 'hire-bim-engineers', 'onsite-bim-staffing',
         'remote-bim-engineers', 'dedicated-bim-team', 'bim-team-augmentation', 'bim-project-delivery',
         'bim-modeling-services', 'offshore-bim-production', 'bim-quality-assurance', 'industries', 'projects',
         'resources', 'careers', 'contact', 'privacy', 'terms']

# Descriptive alt text for any photo that has an empty alt in the static build.
ALTS = {
    '1503387762-592deb58ef4e': 'BIM engineer marking up architectural drawings at a desk',
    '1486406146926-c627a92ad1ab': 'Glass high-rise towers seen from street level',
    '1581094794329-c8112a89af12': 'Engineer reviewing a model on screen during a quality check',
    '1531834685032-c34bf0d84c77': 'Construction crew working on scaffolding of a residential tower',
    '1621905251189-08b45d6a269e': 'Technician installing building services on a construction site',
    '1600880292203-757bb62b4baf': 'Project team reviewing BIM deliverables together in a meeting',
    '1503387837-b154d5074bd2': 'Architectural plans and drafting tools on a designer desk',
    '1541888946425-d81bb19240f5': 'Site team walking across a concrete slab during construction',
    '1497366216548-37526070297c': 'Modern open-plan office interior ready for refurbishment survey',
    '1513828583688-c52646db42da': 'Exposed mechanical ductwork and pipework in a ceiling void',
    '1504307651254-35680f356dfd': 'Rebar and MEP works on a construction deck',
}


def read(name):
    with open(os.path.join(ROOT, name), encoding='utf-8') as f:
        return f.read()


def meta(src):
    t = html.unescape(re.search(r'<title>(.*?)</title>', src, re.S).group(1).strip())
    d = re.search(r'<meta name="description" content="([^"]*)"', src)
    return t, html.unescape(d.group(1)) if d else ''


def link(m):
    attr, target = m.group(1), m.group(2)
    page, _, frag = target.partition('#')
    slug = page[:-5]
    if slug == 'index':
        url = '{{home}}/'
    elif slug in SERVICES:
        url = '{{home}}/bim-services/%s/' % slug
    elif slug == '404':
        url = '{{home}}/'
    else:
        url = '{{home}}/%s/' % slug
    return '%s="%s%s"' % (attr, url, '#' + frag if frag else '')


def fix_alts(body, fallback):
    def rep(m):
        tag = m.group(0)
        if re.search(r'\balt="[^"]+"', tag):
            return tag
        src = re.search(r'src="([^"]*)"', tag)
        alt = fallback
        if src:
            pid = re.search(r'photo-([0-9a-f]+-[0-9a-f]+)', src.group(1))
            if pid and pid.group(1) in ALTS:
                alt = ALTS[pid.group(1)]
        else:
            alt = 'Preview image of the selected BIM service'
        if 'alt=' in tag:
            return re.sub(r'alt=""', 'alt="%s"' % html.escape(alt), tag)
        return tag.replace('<img', '<img alt="%s"' % html.escape(alt), 1)
    return re.sub(r'<img\b[^>]*>', rep, body)


def clean(body, title):
    body = re.sub(r'<script type="application/ld\+json">.*?</script>', '', body, flags=re.S)
    body = re.sub(r'<script\b.*?</script>', '', body, flags=re.S)
    body = re.sub(r'<!-- =+ [^>]*=+ -->\n?', '', body)
    body = re.sub(r'(href|action)="([a-z0-9-]+\.html(?:#[^"]*)?)"', link, body)
    body = body.replace('src="assets/', 'src="{{theme}}/assets/').replace('href="assets/', 'href="{{theme}}/assets/')
    body = body.replace("url('assets/", "url('{{theme}}/assets/")
    body = fix_alts(body, title)
    assert '.html"' not in body and '.html#' not in body, title
    return body.strip()


def block(body):
    return '<!-- wp:html -->\n' + body + '\n<!-- /wp:html -->'


def inner_body(src):
    start = src.index('<div class="mobile-menu" id="mobileMenu">')
    start = src.index('</div>', start) + 6
    ends = [i for i in (src.find('<section class="paths3"', start), src.find('<footer', start)) if i > 0]
    return src[start:min(ends)]


def page_item(slug, src, body, **kw):
    t, d = meta(src)
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', body, re.S)
    title = kw.pop('title', None) or re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', h1.group(1)))).strip() if h1 else t
    item = {'slug': slug, 'title': title, 'meta_title': t, 'meta_desc': d, 'content': block(body)}
    item.update(kw)
    return item


# Readable post titles for pages (H1s are marketing lines).
NAMES = {
    'about': 'About BIM Ally', 'bim-services': 'BIM Services', 'bim-staffing-services': 'BIM Staffing Services',
    'hire-bim-engineers': 'Hire BIM Engineers', 'onsite-bim-staffing': 'Onsite BIM Staffing',
    'remote-bim-engineers': 'Remote BIM Engineers', 'dedicated-bim-team': 'Dedicated BIM Team',
    'bim-team-augmentation': 'BIM Team Augmentation', 'bim-project-delivery': 'BIM Project Delivery',
    'bim-modeling-services': 'BIM Modeling Services', 'offshore-bim-production': 'Offshore BIM Production',
    'bim-quality-assurance': 'BIM Quality Assurance', 'industries': 'Industries', 'projects': 'Projects',
    'resources': 'Resources', 'careers': 'Careers', 'contact': 'Contact', 'privacy': 'Privacy Policy',
    'terms': 'Terms of Use', 'architectural-bim': 'Architectural BIM', 'structural-bim': 'Structural BIM',
    'mep-bim-services': 'MEP BIM Services', 'infrastructure-bim': 'Infrastructure BIM',
    'bim-coordination': 'BIM Coordination', 'shop-drawings': 'Shop Drawings', 'scan-to-bim': 'Scan-to-BIM',
    'bim-management': 'BIM Management & 4D/5D', 'digital-engineering': 'Digital Engineering',
}

data = {'site_title': 'BIM Ally', 'tagline': 'BIM Staffing, Outsourcing & Project Delivery in Dubai, UAE',
        'front_page': 'home', 'posts_page': 'insights', 'pages': [], 'services': [], 'projects': [], 'jobs': [], 'posts': []}

# ---------- Home ----------
idx = read('index.html')
hb = idx[idx.index('<!-- ============ HERO ============ -->'):idx.index('<section class="paths3"')]
t, d = meta(idx)
data['pages'].append({'slug': 'home', 'title': 'Home', 'meta_title': t, 'meta_desc': d, 'content': block(clean(hb, 'BIM Ally'))})

# ---------- Pages ----------
for slug in PAGES:
    src = read(slug + '.html')
    body = clean(inner_body(src), NAMES[slug])
    if slug == 'projects':
        body, n = re.subn(r'<div class="filters rv" data-filter="\.pcard">.*?</div>\s*<div class="grid-3">(?:<a .*?</a>)*</div>', '[bimally_projects]', body, flags=re.S)
        assert n == 1
    if slug == 'careers':
        body, n = re.subn(r'<div class="filters rv" data-filter="\.job">.*?</div>\s*<div style="border-top[^"]*">(?:<div class="job.*?</div>)*</div>', '[bimally_jobs]', body, flags=re.S)
        assert n == 1
    if slug == 'resources':
        body, n = re.subn(r'<div class="grid-3">(?:<article class="post rv">.*?</article>)*</div>', '[bimally_posts count="6"]', body, flags=re.S)
        assert n == 1
        body = re.sub(r"\s*<span class='sample'>[^<]*</span>", '', body)
    item = page_item(slug, src, body, title=NAMES[slug])
    if slug == 'privacy':
        item['meta_desc'] = 'How BIM Ally collects, uses and protects personal data submitted through bim-ally.com, including enquiries, CVs and files, under UAE data protection law.'
    if slug == 'terms':
        item['meta_desc'] = 'Terms of use for the BIM Ally website: content ownership, acceptable use, enquiries and proposals, liability and governing law in Dubai, United Arab Emirates.'
    data['pages'].append(item)

data['pages'].append({'slug': 'insights', 'title': 'BIM Insights',
                      'meta_title': 'BIM Insights: Staffing, Coordination & Delivery in the UAE | BIM Ally',
                      'meta_desc': 'Practical BIM articles from BIM Ally in Dubai on staffing models, clash coordination, BEPs, Scan-to-BIM, MEP ceiling voids and rebar modeling for UAE and GCC projects.',
                      'content': ''})

# ---------- Services (custom post type) ----------
for slug in SERVICES:
    src = read(slug + '.html')
    body = clean(inner_body(src), NAMES[slug])
    img = re.search(r"phero-bg\" style=\"background-image:url\('([^']+)'\)", body)
    item = page_item(slug, src, body, title=NAMES[slug])
    t, d = meta(src)
    item['excerpt'] = d
    if img:
        item['image'] = img.group(1)
        item['image_alt'] = NAMES[slug] + ' services in Dubai and the UAE by BIM Ally'
    data['services'].append(item)

# ---------- Projects ----------
SECTORS = {'commercial': 'Commercial', 'residential': 'Residential', 'infrastructure': 'Infrastructure',
           'hospitality': 'Hospitality', 'healthcare': 'Healthcare & Education', 'industrial': 'Industrial'}
SERVICE_LINK = {'coordination': 'bim-coordination', 'architectural': 'architectural-bim', 'mep': 'mep-bim-services',
                'shop': 'shop-drawings', 'structural': 'structural-bim', 'scan': 'scan-to-bim',
                'management': 'bim-management', 'infrastructure': 'infrastructure-bim'}
prj = read('projects.html')
for cat, img, alt, k, h3, p in re.findall(r'<a href="[^"]*" class="imgcard pcard rv" data-cat="([^"]*)"><img src="([^"]*)" alt="([^"]*)"[^>]*><span class="k">([^<]*)</span><h3>([^<]*)</h3><p>([^<]*)</p>', prj):
    k, h3, p = html.unescape(k), html.unescape(h3), html.unescape(p)
    service, _, loc = k.partition(' · ')
    cats = cat.split()
    svc = next((SERVICE_LINK[c] for c in cats[1:] + cats[:1] if c in SERVICE_LINK), 'bim-services')
    loc_t = loc.title().replace('Jvc', 'JVC').replace('Difc', 'DIFC')
    svc_title = service.title().replace('Mep', 'MEP').replace('Bim', 'BIM').replace('Rc ', 'RC ').replace('4D', '4D')
    content = ('<p>%s for a %s in %s. %s.</p>\n'
               '<h2>Scope</h2>\n<p>BIM Ally provided %s support from model setup through coordinated, issue-free deliverables, working inside the client\'s CDE and naming conventions.</p>\n'
               '<h2>What we delivered</h2>\n<ul><li>Federated, clash-checked models at the agreed LOD</li><li>Weekly coordination reports with tracked issues</li><li>Drawings and schedules extracted from the model</li></ul>\n'
               '<p><em>This is a sample project used to illustrate typical scope. Replace it with your own case study.</em></p>\n'
               '<p><a class="btn btn-primary" href="{{home}}/bim-services/%s/">See the service</a> <a class="btn btn-ghost" href="{{home}}/contact/#proposal">Request a similar proposal</a></p>') % (
        svc_title, h3.lower(), loc_t, p.replace(' · ', ', '), svc_title.lower(), svc)
    slug = re.sub(r'[^a-z0-9]+', '-', (h3 + ' ' + loc_t).lower()).strip('-')
    data['projects'].append({
        'slug': slug, 'title': h3, 'excerpt': '%s in %s: %s.' % (svc_title, loc_t, p.replace(' · ', ', ')),
        'content': content, 'sector': SECTORS[cats[0]], 'image': img, 'image_alt': '%s in %s, %s project by BIM Ally' % (alt, loc_t, svc_title),
        'meta_title': '%s, %s | %s Project | BIM Ally' % (h3, loc_t, svc_title),
        'meta_desc': '%s project in %s by BIM Ally: %s. See the scope, deliverables and how our BIM team supported delivery.' % (svc_title, loc_t, p.replace(' · ', ', ')),
        'meta': {'_project_location': loc_t, '_project_service': svc_title, '_project_meta': p, '_bimally_sample': '1'},
    })

# ---------- Jobs ----------
DISC = {'arch': 'Architecture', 'str': 'Structural', 'mep': 'MEP', 'civil': 'Infrastructure', 'mgmt': 'Management'}
SOFT = {'arch': 'Revit, AutoCAD, Dynamo, Enscape', 'str': 'Revit, Tekla Structures, AutoCAD',
        'mep': 'Revit MEP, Navisworks, AutoCAD MEP', 'civil': 'Civil 3D, InfraWorks, Navisworks',
        'mgmt': 'Revit, Navisworks, ACC/BIM 360, ISO 19650'}
DUTIES = {
    'arch': ['Build and maintain architectural Revit models to LOD 300–400', 'Produce GA plans, sections, elevations and details from the model', 'Keep families, views and sheets to the project BEP'],
    'str': ['Model RC and steel structures from engineer markups', 'Prepare GA, reinforcement and fabrication drawings', 'Resolve structural clashes with MEP and architecture'],
    'mep': ['Lead MEP coordination meetings and clash resolution', 'Produce combined services and builders-work drawings', 'Track issues in Navisworks / BCF and report weekly'],
    'civil': ['Model roads, utilities and grading corridors in Civil 3D', 'Prepare plan-and-profile and cross-section drawings', 'Coordinate utilities with structures and landscape'],
    'mgmt': ['Own the BEP, MIDP and model quality checks', 'Chair coordination meetings and report progress to the client', 'Set up CDE workflows aligned to ISO 19650'],
}
car = read('careers.html')
for i, (cat, title, loc, exp) in enumerate(re.findall(r'<div class="job rv" data-cat="([^"]*)"><h3>([^<]*)</h3><span><i data-lucide="map-pin"></i> ([^<]*)</span><span>([^<]*)</span>', car)):
    title, loc = html.unescape(title), html.unescape(loc)
    city, _, arr = loc.partition(' · ')
    if city == 'Remote':
        city, arr = 'Dubai', 'Remote' + (' (' + arr + ')' if arr else '')
    arr = arr or 'Onsite'
    content = ('<p>BIM Ally is hiring a <strong>%s</strong> to join client projects across the UAE and GCC. You will work %s with a team that values clean models, clear communication and on-time delivery.</p>\n'
               '<h2>What you will do</h2>\n<ul>%s</ul>\n'
               '<h2>What you bring</h2>\n<ul><li>%s of relevant BIM experience, ideally on GCC projects</li><li>Strong skills in %s</li><li>Good English; Arabic is a plus</li><li>A portfolio or sample sheets you can share</li></ul>\n'
               '<h2>Why BIM Ally</h2>\n<ul><li>Varied projects: towers, villas, hospitals, infrastructure</li><li>Visa and medical insurance for UAE-based roles</li><li>Training on Navisworks, Dynamo and ISO 19650</li></ul>') % (
        title, arr.lower() + (' from ' + city if 'Remote' not in arr else ''),
        ''.join('<li>%s</li>' % x for x in DUTIES[cat]), exp, SOFT[cat])
    slug = re.sub(r'[^a-z0-9]+', '-', (title + ' ' + city).lower()).strip('-')
    data['jobs'].append({
        'slug': slug, 'title': title, 'excerpt': '%s · %s · %s' % (city, arr, exp), 'content': content,
        'discipline': DISC[cat],
        'meta_title': '%s Job, %s (%s) | BIM Ally' % (title, city, arr.split(' ')[0]),
        'meta_desc': 'Apply for the %s role at BIM Ally, %s, %s. %s experience with %s. Send your CV today.' % (title, city, arr, exp, SOFT[cat]),
        'meta': {'_job_location': city, '_job_arrangement': arr, '_job_type': 'CONTRACTOR' if 'Remote' in arr else 'FULL_TIME',
                 '_job_experience': exp, '_job_software': SOFT[cat], '_job_valid_days': 60},
    })

# ---------- Blog posts ----------
from wp_articles import ARTICLES  # noqa: E402
res = read('resources.html')
cards = re.findall(r'<article class="post rv"><div class="img"><img src="([^"]*)"[^>]*></div><div class="t"><span class="meta">([^<]*)</span><h3>([^<]*)</h3><p>([^<]*)</p>', res)
for i, (img, cat, title, ex) in enumerate(cards):
    title, ex = html.unescape(title), html.unescape(ex)
    a = ARTICLES[i]
    pid = re.search(r'photo-([0-9a-f]+-[0-9a-f]+)', img).group(1)
    data['posts'].append({
        'slug': a['slug'], 'title': title, 'excerpt': ex, 'content': a['content'],
        'category': cat.title().replace('Bim', 'BIM').replace('Mep', 'MEP').replace('To-Bim', 'to-BIM'),
        'tags': a['tags'], 'image': img.replace('w=700', 'w=1400'), 'image_alt': ALTS.get(pid, title),
        'meta_title': a['meta_title'], 'meta_desc': a['meta_desc'], 'days_ago': 6 + i * 9,
    })

os.makedirs(os.path.join(THEME, 'demo'), exist_ok=True)
with open(os.path.join(THEME, 'demo', 'content.json'), 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=1)

# ---------- Home assets ----------
css = idx[idx.index('<style>') + 7:idx.index('</style>')]
css = css[css.index('/* ---------- LIVE BAR ---------- */'):]
css = re.sub(r'footer\{.*?\.wa svg\{[^}]*\}\n', '', css, flags=re.S)
css = css.replace('  .nav-links,.nav .btn{display:none}.burger{display:block}\n', '').replace('  .foot-grid{grid-template-columns:1fr 1fr}\n', '')
css = css.replace('/* reveal */\n.rv{opacity:0;transform:translateY(40px)}\n', '')
with open(os.path.join(THEME, 'assets', 'home.css'), 'w') as f:
    f.write('/* BIM Ally — homepage sections (loaded on the front page only). Generated from index.html. */\n' + css.strip() + '\n')

js = idx[idx.index('<script>\nlucide.createIcons();') + 8:]
js = js[:js.index('</script>')]
js = js.replace("lucide.createIcons();\ngsap.registerPlugin(ScrollTrigger);\ndocument.getElementById('yr').textContent = new Date().getFullYear();\n", '')
js = re.sub(r"/\* nav \*/\n.*?\n.*?\n\n", '', js, count=1)
js = re.sub(r"/\* reveal on scroll \*/\n.*?\n\n", '', js, count=1)
js = js.replace("document.getElementById('footClock').textContent = local('Asia/Dubai').hm;",
                "const fc = document.getElementById('footClock'); if (fc) fc.textContent = local('Asia/Dubai').hm;")
with open(os.path.join(THEME, 'assets', 'home.js'), 'w') as f:
    f.write('/* BIM Ally — homepage interactions + live GCC board. Generated from index.html. */\n(function () {\nif (!window.gsap || !document.querySelector(\'.hero\')) return;\ngsap.registerPlugin(ScrollTrigger);\n' + js.strip() + '\n})();\n')

mod = idx[idx.index('<script type="module">') + 22:]
mod = mod[:mod.index('</script>')]
with open(os.path.join(THEME, 'assets', 'home3d.js'), 'w') as f:
    f.write(mod.strip() + '\n')

print('pages', len(data['pages']), 'services', len(data['services']), 'projects', len(data['projects']),
      'jobs', len(data['jobs']), 'posts', len(data['posts']))
