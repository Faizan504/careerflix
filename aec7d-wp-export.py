#!/usr/bin/env python3
"""Exports the AEC7D static build into WordPress theme parts + demo-content.json."""
import sys, os, re, json, importlib.util, shutil

BUILD = '/tmp/claude-0/s/574801401224/scratchpad/build/build.py'
THEME = '/home/user/careerflix/aec7d-wp-theme/aec7d'
STATIC = '/home/user/careerflix/aec7d-website'
SP = '/tmp/claude-0/s/574801401224/scratchpad'

spec = importlib.util.spec_from_file_location('b', BUILD); b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)

def ph1(h):
    """Depth-1 relative links -> theme placeholders."""
    h = h.replace(b.LOGO_W, '{{theme}}/assets/img/aec7d-logo-white.png')
    h = re.sub(r'(href|src)="\.\./assets/', r'\1="{{theme}}/assets/', h)
    h = h.replace('href="../sitemap.xml"', 'href="{{home}}wp-sitemap.xml"')
    h = re.sub(r'href="\.\./"', 'href="{{home}}"', h)
    h = re.sub(r'href="\.\./([a-z0-9-]+)/(#[^"]*)?"', lambda m: f'href="{{{{url:{m.group(1)}}}}}{m.group(2) or ""}"', h)
    assert '../' not in re.sub(r'https?://\S+', '', h), re.findall(r'.{40}\.\./.{40}', h)[:3]
    return h

def ph0(h):
    """Depth-0 (home) relative links -> placeholders."""
    h = h.replace(b.LOGO_W, '{{theme}}/assets/img/aec7d-logo-white.png')
    h = re.sub(r'(href|src)="assets/', r'\1="{{theme}}/assets/', h)
    h = h.replace('href="sitemap.xml"', 'href="{{home}}wp-sitemap.xml"')
    h = re.sub(r'href=""', 'href="{{home}}"', h)
    h = re.sub(r'href="([a-z0-9-]+)/(#[^"]*)?"', lambda m: f'href="{{{{url:{m.group(1)}}}}}{m.group(2) or ""}"', h)
    return h

def strip_tags(s): return re.sub(r'<[^>]+>', '', s).replace('&amp;', '&')

SERVICE_SLUGS = [s for s, *_ in b.SERVICES]
items = []

def body_for(slug, p, skip=()):
    out = []
    for i, blk in enumerate(p['blocks']):
        if i in skip: continue
        out.append(b.render_block(blk, 1))
    if not any(x[0] == 'cta' for x in p['blocks']) and not p.get('nocta'):
        out.append(b.render_block(('cta', 'Ready to discuss your project?', 'Send your drawings, BEP or resource requirement. Our Dubai team usually replies within one working day.'), 1))
    return ph1('\n'.join(out))

def faq_of(p):
    f = [x for x in p['blocks'] if x[0] == 'faq']
    return [{'q': q, 'a': a} for q, a in f[0][2]] if f else []

ORDER = list(b.PAGES)
for slug in ORDER:
    p = b.PAGES[slug]; p['slug'] = slug
    typ = 'aec_service' if slug in SERVICE_SLUGS else 'page'
    skip = ()
    if slug == 'projects': skip = (0,)          # sector grid rendered dynamically from Projects CPT
    content = '' if slug == 'insights' else body_for(slug, p, skip)
    items.append({
        'type': typ, 'slug': slug, 'title': strip_tags(p['crumbs'][-1][0]) if p.get('crumbs') else strip_tags(p['h1']),
        'content': content, 'excerpt': p['desc'],
        'seo_title': p['title'], 'seo_desc': p['desc'],
        'kicker': p['kicker'], 'h1': p['h1'], 'lead': p['lead'], 'summary': p.get('summary', ''),
        'hero_img': p['img'], 'hero_cta': ph1(p['hero_cta']) if p.get('hero_cta') else '',
        'crumbs': [[n, s] for n, s in p.get('crumbs', [])], 'faq': faq_of(p),
        'service': p.get('service', ''), 'area': p.get('area', []),
        'parent': '', 'menu_order': SERVICE_SLUGS.index(slug) if typ == 'aec_service' else 0,
    })

# Projects (custom post type): sectors from aec7d.com project categories. No invented client projects.
PROJ_DETAIL = {
 'Oil & Gas': ('oil-gas', 'Process facilities and industrial plant modelling, including piping, equipment and structural supports.', ['mep-bim-services', 'structural-bim-services', 'bim-coordination-services']),
 'Mechanical': ('mechanical', 'Plant rooms, piping and mechanical services coordination for buildings and industrial facilities.', ['mep-bim-services', 'bim-coordination-services', 'bim-shop-drawings']),
 'Power & Energy': ('power-energy', 'Energy facilities and electrical infrastructure, modelled and coordinated with civil and structural works.', ['infrastructure-bim-services', 'mep-bim-services', 'bim-coordination-services']),
 'Industrial': ('industrial', 'Equipment layouts and industrial facility BIM for factories, plants and warehouses.', ['structural-bim-services', 'mep-bim-services', 'scan-to-bim-services']),
 'Renewable Energy': ('renewable-energy', 'Solar and renewable energy facility layouts and supporting infrastructure.', ['infrastructure-bim-services', '4d-5d-bim-services', 'bim-coordination-services']),
 'Fabrication': ('fabrication', 'Fabrication models and shop drawings that fabricators can build from.', ['bim-shop-drawings', 'structural-bim-services', 'mep-bim-services']),
}
for i, (n, imk, t) in enumerate(b.PROJ):
    slug, detail, rel = PROJ_DETAIL[n]
    body = ph1(b.render_block(('intro', 'Sector experience', f'{n} <em>BIM</em>', [detail, 'Detailed, client-approved references for this sector are shared during proposal discussions, subject to client confidentiality.'], imk, None), 1)
               + b.render_block(('related', rel), 1)
               + b.render_block(('cta', f'Planning a {n.lower()} project?', 'Tell us about the scope and we will share relevant, approved references.'), 1))
    items.append({'type': 'aec_project', 'slug': slug, 'title': n, 'content': body, 'excerpt': t,
        'seo_title': f'{n} BIM Projects | AEC7D', 'seo_desc': f'AEC7D BIM experience in {n.lower()} projects: {detail[0].lower() + detail[1:]}',
        'kicker': 'Project experience', 'h1': f'{n} <em>BIM projects</em>', 'lead': t, 'summary': '', 'hero_img': b.I(imk),
        'hero_cta': '', 'crumbs': [['Projects', 'projects'], [n, slug]], 'faq': [], 'service': '', 'area': [], 'parent': '', 'menu_order': i,
        'thumb_alt': f'{n} BIM project'})

# Blog posts: the four Insights guides
POST_META = {
 'onsite-vs-remote': ('onsite-vs-remote-bim-staffing', 'Onsite vs Remote BIM Staffing: Which Suits Your Project? | AEC7D', 'When to use onsite BIM staff, remote BIM staff or a mix of both on UAE and GCC construction projects.', 'survey'),
 'what-is-bep': ('what-a-bim-execution-plan-should-contain', 'What a BIM Execution Plan (BEP) Should Contain | AEC7D', 'The key sections of a BIM execution plan: roles, software, LOD, naming, coordination, CDE and quality checks.', 'office'),
 'what-is-lod': ('lod-explained', 'LOD Explained: How Much Detail Does a BIM Model Need? | AEC7D', 'Level of development (LOD) explained from LOD 100 to LOD 500, and how to specify LOD per element and stage.', 'plans'),
 'clash-detection': ('bim-clash-detection-reduces-rework', 'How BIM Clash Detection Reduces Site Rework | AEC7D', 'Hard and soft clashes, and why clash resolution, not detection, is what reduces rework on site.', 'screens'),
}
for i, (gid, t, tag, body) in enumerate(b.GUIDES):
    slug, st, sd, imk = POST_META[gid]
    html = '<section><div class="w prose post-body">' + ''.join(f'<p>{x}</p>' for x in body) + '</div></section>'
    html += ph1(b.render_block(('cta', 'Need help on your project?', 'Talk to our Dubai team about BIM services, staffing or project delivery.'), 1))
    items.append({'type': 'post', 'slug': slug, 'title': t, 'content': html, 'excerpt': sd, 'seo_title': st, 'seo_desc': sd,
        'kicker': tag, 'h1': t, 'lead': sd, 'summary': '', 'hero_img': b.I(imk), 'hero_cta': '', 'crumbs': [['Insights', 'insights'], [t, slug]],
        'faq': [], 'service': '', 'area': [], 'parent': '', 'menu_order': i, 'category': 'BIM Guides', 'tag': tag, 'thumb_alt': t})

# Home page (front page)
home_p = {'type': 'page', 'slug': 'home', 'title': 'Home', 'content': '', 'excerpt': 'Dubai-based BIM services, BIM staffing and project delivery for UAE and GCC construction projects.',
    'seo_title': 'AEC7D | BIM Services, Staffing & Project Delivery UAE',
    'seo_desc': 'Dubai-based BIM services, BIM staffing and project delivery for UAE and GCC construction projects. Hire BIM engineers or request a BIM proposal.',
    'kicker': '', 'h1': '', 'lead': '', 'summary': '', 'hero_img': b.I('dubai'), 'hero_cta': '', 'crumbs': [], 'faq': [], 'service': '', 'area': [], 'parent': '', 'menu_order': 0}
items.insert(0, home_p)

os.makedirs(THEME + '/inc', exist_ok=True)
json.dump({'version': 1, 'items': items}, open(THEME + '/inc/demo-content.json', 'w'), ensure_ascii=False, indent=1)

# header / footer parts
open(THEME + '/parts/header.html', 'w').write(ph1(b.header(1, '')))
open(THEME + '/parts/footer.html', 'w').write(ph1(b.footer(1)))

# home: main region + scripts from built static index
s = open(STATIC + '/index.html', encoding='utf-8').read()
main = s[s.index('<main id="main">'):s.index('<footer>')]
main = main.replace('</main>', '')  # main is closed by front-page.php
# name attributes for home form fields (from labels)
def name_fields(m):
    block = m.group(0)
    def f(mm):
        label = re.sub(r'[^a-z0-9]+', '_', strip_tags(mm.group(1)).lower()).strip('_') or 'field'
        tag = mm.group(2)
        if ' name=' in tag: return mm.group(0)
        tag = re.sub(r'^<(input|select|textarea)', lambda t: f'<{t.group(1)} name="{label}"', tag)
        return f'<label>{mm.group(1)}</label>{tag}'
    return re.sub(r'<label>(.*?)</label>(<(?:input|select|textarea)[^>]*>)', f, block)
main = re.sub(r'<form class="fp[^"]*" id="f[ph]".*?</form>', name_fields, main, flags=re.S)
main = main.replace('id="fp" onsubmit="return done(this)"', 'id="fp" data-form="proposal"').replace('id="fh" onsubmit="return done(this)"', 'id="fh" data-form="staffing"')
main = re.sub(r'<label class="up" for="(u\d)">', r'<label class="up" for="\1">', main)
main = main.replace('<input type="file" id="u1" hidden>', '<input type="file" id="u1" name="files" hidden>').replace('<input type="file" id="u2" hidden>', '<input type="file" id="u2" name="jd" hidden>')
open(THEME + '/parts/home.html', 'w').write(ph0(main))
scripts = s[s.index('<script type="importmap">'):s.index('<script src="assets/js/main.js"')]
scripts = scripts.replace('function done(f){', 'function done_unused(f){')
open(THEME + '/parts/home-scripts.html', 'w').write(ph0(scripts))

# assets
os.makedirs(THEME + '/assets/css', exist_ok=True); os.makedirs(THEME + '/assets/js', exist_ok=True); os.makedirs(THEME + '/assets/img', exist_ok=True)
shutil.copy(STATIC + '/assets/css/site.css', THEME + '/assets/css/site.css')
shutil.copy(STATIC + '/assets/js/main.js', THEME + '/assets/js/main.js')
shutil.copy(SP + '/logo-white-small.png', THEME + '/assets/img/aec7d-logo-white.png')
shutil.copy(SP + '/logo-dark-small.png', THEME + '/assets/img/aec7d-logo-dark.png')
print('items:', {t: sum(1 for i in items if i['type'] == t) for t in ('page', 'aec_service', 'aec_project', 'post')})
