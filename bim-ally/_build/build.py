"""Generate BIM Ally inner pages.  Run:  python3 _build/build.py  (from bim-ally/)"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from layout import *  # noqa
from layout import _checks, _opts
from services import SERVICE_PAGES, SAMPLE

OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ALL = {h: (t, ic) for h, t, ic in SERVICES + STAFFING + DELIVERY}
PAGES = {}


def emit(slug, *a, **k):
    PAGES[slug] = page(slug, *a, **k)


def rel(slugs):
    return [(s, ALL[s][0], ALL[s][1]) for s in slugs]


ROLES = [("BIM Manager", "lead"), ("BIM Coordinator", "clash"), ("BIM Architect", "arch"), ("Architectural BIM Engineer", "arch"),
         ("Structural BIM Engineer", "str"), ("MEP BIM Engineer", "mep"), ("Infrastructure BIM Engineer", "civil"), ("BIM Modeler", "model"),
         ("CAD Draftsman", "docs"), ("Revit Technician", "model"), ("Civil 3D Modeler", "civil"), ("Rebar Detailer", "str")]


def roles_html():
    return '<div class="roles rv">' + "".join(f'<div class="role">{r} <small>{t}</small></div>' for r, t in ROLES) + "</div>"


# =====================================================================
# SERVICE PAGES
# =====================================================================
for s in SERVICE_PAGES:
    g = s["glance"]
    glance = f'''<aside class="glance rv"><h4>Typical inputs</h4><ul>{"".join(f"<li>{i('file-input')}{x}</li>" for x in g["inputs"])}</ul>
      <h4>Delivered as</h4><div class="pills">{"".join(f"<span>{x}</span>" for x in g["formats"])}</div>
      <h4>Software</h4><div class="pills">{"".join(f"<span>{x}</span>" for x in g["software"])}</div>
      <a class="btn btn-primary" style="margin-top:1.6rem;width:100%;justify-content:center" href="contact.html#proposal">Get a quote for {s["name"]} {i("arrow-right")}</a></aside>'''
    body = hero([("bim-services.html", "BIM Services"), (None, s["name"])], s["h1"], s["lead"],
                [("contact.html#proposal", "Request a proposal", "file-text"), ("hire-bim-engineers.html", f"Hire {s['name'].split(' &')[0]} engineers", "user-plus")],
                s["bg"], s["variant"], s["tags"], s["notes"], legend(s["legend"]))
    body += f'''
<section class="s"><div class="wrap split">
  <div class="prose">
    <h2 class="h2 rv">Overview</h2>
    {"".join(f'<p class="rv">{p}</p>' for p in s["overview"])}
    <span class="hand rv">{s["hand"]}</span>
    <div class="photo tilt parallax rv" style="height:340px;margin-top:1.5rem"><span class="tape"></span><img src="{img(s["photo"], 1100)}" alt="{s["name"]} work in progress" loading="lazy"></div>
  </div>
  {glance}
</div></section>

<section class="s bg-sand"><div class="wrap">
  {sec_head(f"What's included in our {s['name']} scope.", "Pick the whole scope or just the parts you're short on. Every item is modeled to your BEP and LOD matrix.")}
  {cards(s["scope"], 3)}
</div></section>

<section class="s bg-ink"><div class="wrap">
  {sec_head("How the work flows.", "Same rhythm on every package, so you always know what's coming next and when.")}
  {steps(s["steps"])}
</div></section>

<section class="s"><div class="wrap">
  {sec_head("What we need, and what you get back.", "Clear inputs make for an accurate quote. If something's missing, we'll tell you what it'll cost to work around it.")}
  <div class="io">
    <div class="in rv"><h3>Inputs required</h3><p class="sub">What helps us start fast</p>{checks(s["inputs"])}</div>
    <div class="out rv"><h3>Deliverables</h3><p class="sub">What lands in your CDE</p>{checks(s["deliverables"])}</div>
  </div>
</div></section>

<section class="s tight bg-sand"><div class="wrap">
  <h2 class="h2 rv" style="margin-bottom:2rem">Supported software</h2>
  {software(s["software"])}
</div></section>

<section class="s"><div class="wrap">
  {sec_head("Relevant project examples.", "Example scopes of the kind of work this service covers. Approved project credentials will replace these before launch.")}
  {examples([(a, SAMPLE, b, c, d) for a, b, c, d in s["examples"]])}
</div></section>
{faq(s["faqs"], f"{s['name']} FAQs.")}
{cta(f"Need {s['name']} support?", "Send us drawings, a model or just a description of the scope. We'll reply with questions, then a proposal.",
     ("contact.html#proposal", "Request Project Proposal", "file-text"), ("hire-bim-engineers.html", "Hire BIM Engineers", "users"), rel(s["related"]))}'''
    schema = f'<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Service","name":"{s["name"]}","provider":{{"@type":"Organization","name":"BIM Ally","url":"https://bim-ally.com"}},"areaServed":["AE","SA","QA","BH","OM","KW"]}}</script>'
    emit(s["slug"], s["title"], s["desc"], "services", body, three=True, schema=schema)


# =====================================================================
# SERVICES HUB
# =====================================================================
svc_cards = [(ALL[x["slug"]][1], x["name"], x["lead"].split(". ")[0] + ".", x["slug"]) for x in SERVICE_PAGES]
body = hero([(None, "BIM Services")], "BIM services, <em>discipline by discipline.</em>",
            "Architectural, structural, MEP and infrastructure BIM, plus coordination, shop drawings, Scan-to-BIM and BIM management. Modeled to your standards, checked before it leaves us.",
            [("contact.html#proposal", "Request a proposal", "file-text"), ("hire-bim-engineers.html", "Hire BIM engineers", "user-plus")],
            "towers", "disciplines", ["Revit", "Navisworks", "Tekla", "Civil 3D", "ACC", "ISO 19650"], ("drag to rotate", "every discipline, one model"), legend([("Structure", "#e0562b"), ("MEP", "#4fb3ff"), ("Envelope", "#9fc4dc")]))
body += f'''
<section class="s"><div class="wrap">
  {sec_head("Nine services. One coordinated model.", "Each service works on its own, but they're designed to fit together, so your architectural, structural and MEP models actually agree.")}
  {cards(svc_cards, 3)}
</div></section>
<section class="s bg-ink"><div class="wrap">
  {sec_head("Three ways to buy the same expertise.", "Every service on this page is available as a managed package or as people who join your team.")}
  <div class="grid-3">
    <a href="bim-project-delivery.html" class="imgcard rv"><img src="{img("towers", 900)}" alt="" loading="lazy"><span class="k">PROJECT DELIVERY</span><h3>We run the scope</h3><p>Fixed-price or milestone-based packages with BIM Ally accountable for quality.</p></a>
    <a href="dedicated-bim-team.html" class="imgcard rv"><img src="{img("scaffold", 900)}" alt="" loading="lazy"><span class="k">DEDICATED TEAM</span><h3>A team that's yours</h3><p>Several engineers assigned only to your projects, managed day to day by you.</p></a>
    <a href="hire-bim-engineers.html" class="imgcard rv"><img src="{img("electric", 900)}" alt="" loading="lazy"><span class="k">STAFFING</span><h3>One more pair of hands</h3><p>An individual BIM engineer onsite or remote, for as long as you need.</p></a>
  </div>
</div></section>
<section class="s tight"><div class="wrap">
  <h2 class="h2 rv" style="margin-bottom:2rem">Software we work in every day</h2>
  {software([("Autodesk Revit","arch · str · mep"),("Navisworks Manage","coordination"),("Tekla Structures","steel · rebar"),("Civil 3D","infrastructure"),("AutoCAD","2D documentation"),("Autodesk ACC","CDE · collaboration"),("ReCap","point cloud"),("Dynamo + Python","automation"),("Enscape / Twinmotion","visualization"),("IFC · ISO 19650","open standards")])}
  <p class="stat-note rv">We only list tools our team uses on live work. Ask for sample outputs in any of them.</p>
</div></section>
{faq([("Can I combine several services in one package?", "Yes. Most projects do: modeling plus coordination plus shop drawings, run by one BIM Ally lead."),
      ("Do you work for consultants or contractors?", "Both, plus developers. The deliverables change (design documentation vs shop drawings), the standards don't."),
      ("Where are your engineers based?", "Our team supports UAE and GCC projects from Dubai, with engineers available onsite or remotely depending on the engagement."),
      ("How do you price services?", "Fixed price for well-defined scopes, milestone or time-and-materials where the scope will evolve. We'll explain the trade-offs in the proposal.")])}
{cta()}'''
emit("bim-services.html", "BIM Services UAE | Modeling, Coordination, Shop Drawings | BIM Ally",
     "BIM services in the UAE: architectural, structural, MEP and infrastructure BIM, coordination, shop drawings, Scan-to-BIM and BIM management.", "services", body, three=True)


# =====================================================================
# STAFFING PAGES
# =====================================================================
STAFF = [
  dict(slug="onsite-bim-staffing.html", variant="site", note2="on site with your crew", leg=[("Crew", "#ffc542"), ("Structure", "#9aa5ad")], name="Onsite BIM Staffing",
       title="Onsite BIM Staffing Dubai | BIM Engineers at Your Office or Site | BIM Ally",
       desc="Onsite BIM staffing in Dubai and the UAE: BIM engineers, coordinators and managers working from your office or construction site.",
       h1="Onsite BIM engineers, <em>at your desk or on your site.</em>", bg="siteteam",
       lead="BIM professionals who sit with your team, attend your meetings and walk your site, managed by you, supported by us.",
       when=["You need someone in the weekly coordination meeting, every week", "Site teams need a BIM person they can grab in the corridor", "Your client or contract requires BIM staff on site", "You work with sensitive models that can't leave your network"],
       how=[("Brief", "Role, discipline, site, start date and working pattern."), ("Shortlist", "Anonymized profiles with sample work within days."), ("Interview", "You interview and select; we handle the paperwork."), ("Mobilise", "Engineer onboarded to your tools, site and standards."), ("Support", "Monthly check-ins, replacements if ever needed.")],
       benefits=[("map-pin", "UAE-based", "Engineers available for offices and sites across the Emirates."), ("shield-check", "Screened", "Technical test and reference check before you see a profile."), ("file-check-2", "Admin handled", "Contracts, payroll and compliance on our side."), ("refresh-ccw", "Replacement cover", "If someone leaves or isn't the right fit, we find a replacement.")],
       faqs=[("Who manages the engineer day to day?", "You do. They work to your instructions, hours and standards. We handle employment and HR."),
             ("Can they work on a construction site?", "Yes. Site-based roles are common, and we confirm PPE, site access and induction requirements with you up front."),
             ("What hours do they work?", "Your office or site hours, including the weekend pattern your project runs on."),
             ("Can we extend or end the assignment?", "Yes, within the notice terms agreed in the contract. Most clients extend.")]),
  dict(slug="remote-bim-engineers.html", variant="globe", note2="every line ends in Dubai", leg=[("Dubai hub", "#e0562b"), ("Remote", "#f4efe6")], name="Remote BIM Engineers",
       title="Remote BIM Engineers | Dedicated Remote BIM Staff | BIM Ally",
       desc="Hire remote BIM engineers dedicated to your projects: Revit, Navisworks and Civil 3D professionals working in your CDE and standards.",
       h1="Remote BIM engineers <em>who work like they're down the hall.</em>", bg="code",
       lead="Dedicated BIM professionals working remotely on your servers or CDE, in your time zone, on your projects only.",
       when=["Your office is full, but your workload isn't slowing down", "You need specialist skills not available locally", "You want to scale without adding overhead", "Your project data already lives in ACC or another cloud CDE"],
       how=[("Brief", "Role, skills, tools, hours and security requirements."), ("Shortlist", "Anonymized profiles and a short technical test if you want one."), ("Set-up", "Access to your CDE / VPN, accounts and templates."), ("Work", "Daily stand-ups and progress in your tools."), ("Review", "Monthly performance check-ins with you.")],
       benefits=[("clock", "GCC working hours", "Overlap with your team's day, not a night shift handover."), ("lock", "Secure access", "Work through your VPN, VDI or CDE, under your security policy."), ("trending-up", "Scale quickly", "Add or reduce engineers as workload changes."), ("message-circle", "Always reachable", "Teams, WhatsApp, email, whatever your team already uses.")],
       faqs=[("Are remote engineers dedicated to us?", "Yes. A remote BIM engineer works only on your projects for the length of the assignment."),
             ("How do you handle data security?", "Engineers work inside your environment (VPN, VDI or CDE) under an NDA, so files stay where your policy says."),
             ("What time zone do they work in?", "Hours are agreed to overlap with your team, typically GCC business hours."),
             ("Can a remote engineer visit site?", "Occasional visits can be arranged; if you need regular site presence, onsite or hybrid staffing is a better fit.")]),
  dict(slug="dedicated-bim-team.html", variant="team", note2="one team, one model", leg=[("Your model", "#e0562b"), ("Team", "#4fb3ff")], name="Dedicated BIM Teams",
       title="Dedicated BIM Team UAE | Your Own Extended BIM Team | BIM Ally",
       desc="Build a dedicated BIM team in the UAE: BIM managers, coordinators and modelers assigned to one client or project, onsite or remote.",
       h1="A dedicated BIM team <em>that only works for you.</em>", bg="meeting",
       lead="A ready-formed team of BIM managers, coordinators and modelers assigned to your project or your company, with the continuity of an in-house department.",
       when=["You've won a large project and need a full BIM department quickly", "You want consistency across a programme of projects", "Your in-house team needs a lead plus production capacity", "You'd rather not hire permanently for a multi-year project"],
       how=[("Plan", "Team structure, roles and ramp-up plan agreed."), ("Assemble", "Lead first, then production engineers."), ("Onboard", "Templates, standards and CDE set up together."), ("Deliver", "Team works to your programme, reporting to you."), ("Adjust", "Scale up or down by project stage.")],
       benefits=[("users-round", "Team, not individuals", "A lead plus engineers who already know how to work together."), ("repeat", "Continuity", "The same people across phases, so knowledge stays in the team."), ("bar-chart-3", "Visibility", "Weekly reporting on progress, hours and issues."), ("sliders-horizontal", "Flexible size", "Ramp up for detailed design, down after handover.")],
       faqs=[("How big can a dedicated team be?", "From 3 people upwards. We'll recommend a structure based on scope and programme."),
             ("Who leads the team?", "Usually a BIM Ally team lead who reports to your project or BIM manager; you can also lead directly."),
             ("Can the team be split between onsite and remote?", "Yes. A common setup is a coordinator onsite with modelers working remotely."),
             ("How is this different from project delivery?", "With a dedicated team, you direct the work. With project delivery, we take responsibility for a defined scope.")]),
  dict(slug="bim-team-augmentation.html", variant="augment", note2="capacity, added", leg=[("Your team", "#8d9aa4"), ("BIM Ally", "#e0562b")], name="BIM Team Augmentation",
       title="BIM Team Augmentation Services | Add BIM Capacity Fast | BIM Ally",
       desc="BIM team augmentation: add experienced BIM engineers to your existing team for peaks, deadlines and specialist skills, short or long term.",
       h1="Extra BIM capacity, <em>slotted into the team you already have.</em>", bg="scaffold",
       lead="Add one engineer or five to your existing BIM team for a submission peak, a specialist gap or a project that grew faster than planned.",
       when=["A tender or submission deadline is landing on an already-full team", "You need a specialist (Tekla, Civil 3D, Dynamo) for a few months", "Someone's on leave during a critical project stage", "You're testing demand before making a permanent hire"],
       how=[("Gap", "Tell us the skills and the time you need covered."), ("Match", "Profiles matched to your tools and standards."), ("Slot in", "Engineer joins your workflow and reports to your lead."), ("Deliver", "Capacity for exactly as long as needed."), ("Release", "Clean handover of files and knowledge.")],
       benefits=[("zap", "Short-term or long-term", "From a few weeks to ongoing support."), ("puzzle", "Fits your workflow", "Your templates, your CDE, your BIM lead."), ("wallet", "Predictable cost", "Monthly or agreed resource fee, no recruitment fees."), ("graduation-cap", "Specialists on tap", "Skills you need occasionally but can't justify full-time.")],
       faqs=[("What's the shortest assignment?", "We regularly support short-term peaks of a few weeks. Tell us the dates and we'll be honest about what's possible."),
             ("Do augmented engineers follow our standards?", "Yes. They work as part of your team, under your BIM lead and standards."),
             ("Is there a recruitment fee?", "No. Augmentation is charged as a monthly or agreed resource fee."),
             ("Can we hire the engineer permanently later?", "It's possible under terms agreed in the contract. Ask us early if that's your plan.")]),
]

for s in STAFF:
    body = hero([("bim-staffing-services.html", "BIM Staffing"), (None, s["name"])], s["h1"], s["lead"],
                [("#staffing-form", "Request BIM resources", "users"), ("bim-staffing-services.html", "Compare staffing models", "git-compare")],
                s["bg"], s["variant"], ["Onsite", "Remote", "Hybrid", "Short or long term"], ("drag to rotate", s["note2"]),
                legend(s["leg"]))
    body += f'''
<section class="s"><div class="wrap split">
  <div class="prose"><h2 class="h2 rv">When {s["name"].lower()} makes sense</h2>
    <p class="rv">Every client's reason is a bit different, but most conversations start with one of these.</p>
    <div class="rv">{checks(s["when"])}</div>
    <span class="hand rv" style="margin-top:1.6rem">sound familiar? that's usually the first call.</span></div>
  <div class="photo tilt parallax rv" style="height:420px"><span class="tape"></span><img src="{img(s["bg"], 1000)}" alt="{s["name"]}" loading="lazy"></div>
</div></section>
<section class="s bg-ink"><div class="wrap">
  {sec_head("How it works.", "From first message to engineer at work, with you choosing who joins.")}
  {steps(s["how"])}
</div></section>
<section class="s bg-sand"><div class="wrap">
  {sec_head("Roles we can place.", "Every profile you see is anonymized, with skills, software and sample deliverables, never personal details.")}
  {roles_html()}
</div></section>
<section class="s"><div class="wrap">
  {sec_head("What you get with BIM Ally.", "The flexibility of contract staff with the support of a BIM company behind them.")}
  {cards(s["benefits"], 4)}
</div></section>
<section class="s bg-sand"><div class="wrap split">
  <div class="prose"><h2 class="h2 rv">Tell us who you need.</h2>
    <p class="rv">Fill in what you know. A real person in Dubai reads every request and replies within one working day.</p>
    <span class="hand rv">rough answers are fine. we'll ask.</span>
    <p class="rv mono" style="font-size:.85rem;margin-top:1.4rem"><span class="dot"></span>Dubai <span data-live="clock">--:--</span> · <span data-live="office">…</span></p></div>
  {team_form() if s["slug"] == "dedicated-bim-team.html" else staffing_form()}
</div></section>
{faq(s["faqs"], f"{s['name']} FAQs.")}
{cta(primary=("#staffing-form", "Request BIM Resources", "users"), related=rel([x for x in ["onsite-bim-staffing.html", "remote-bim-engineers.html", "dedicated-bim-team.html", "bim-team-augmentation.html"] if x != s["slug"]]))}'''
    emit(s["slug"], s["title"], s["desc"], "staffing", body, three=True)

# ---- Staffing hub ----
MODELS = [("hard-hat", "Onsite BIM Engineers", "Technical professionals working at your office or construction site.", "onsite-bim-staffing.html"),
          ("monitor-smartphone", "Remote BIM Engineers", "Dedicated BIM professionals working remotely in your CDE.", "remote-bim-engineers.html"),
          ("users-round", "Dedicated BIM Teams", "Multiple professionals assigned to one client or project.", "dedicated-bim-team.html"),
          ("layers-3", "BIM Team Augmentation", "Additional capacity integrated with your existing team.", "bim-team-augmentation.html"),
          ("timer", "Short-Term BIM Support", "Flexible resources for urgent or time-limited requirements.", "bim-team-augmentation.html"),
          ("calendar-days", "Long-Term BIM Outsourcing", "Extended technical capacity for ongoing workloads.", "dedicated-bim-team.html"),
          ("flag", "Project-Based Resources", "Resources assigned for a defined project phase.", "hire-bim-engineers.html")]
body = hero([(None, "BIM Staffing")], "BIM staffing that <em>bends to your project,</em> not the other way round.",
            "Onsite and remote BIM engineers, dedicated teams and short-term augmentation for consultants, contractors and developers across the UAE and GCC.",
            [("hire-bim-engineers.html", "Hire BIM Professionals", "users"), ("#compare", "Staffing vs delivery", "git-compare")],
            "siteteam", "network", ["BIM Managers", "Coordinators", "Modelers", "CAD", "Rebar detailers"], ("drag to rotate", "one project, many specialists"), legend([("Project", "#e0562b"), ("BIM pros", "#f4efe6")]))
body += f'''
<section class="s"><div class="wrap">
  {sec_head("Seven ways to add BIM capacity.", "Choose by where they work, how long you need them, and how many. You can change model as the project changes.")}
  {cards(MODELS, 4)}
</div></section>
<section class="s bg-sand"><div class="wrap split">
  <div><h2 class="h2 rv" style="margin-bottom:1rem">BIM professionals available by discipline.</h2>
    <p class="rv muted" style="margin-bottom:2rem">Every candidate is technically tested before you see them. You'll get an anonymized profile with approved skills, sample deliverables and experience, never personal information.</p>
    {roles_html()}</div>
  <div class="rv"><div class="card" style="padding:2rem"><span class="sample">ANONYMIZED PROFILE · SAMPLE</span>
    <h3 style="margin:1rem 0 .3rem;font-size:1.5rem">MEP BIM Coordinator</h3><p class="mono" style="font-size:.8rem">Ref. BA-MEP-0412 · 8 yrs · UAE-based</p>
    <h4 class="mono" style="font-size:.75rem;color:var(--clay);margin:1.3rem 0 .5rem">APPROVED SKILLS</h4><div class="pills"><span>Revit MEP</span><span>Navisworks</span><span>ACC</span><span>Dynamo</span><span>CSDs</span></div>
    <h4 class="mono" style="font-size:.75rem;color:var(--clay);margin:1.3rem 0 .5rem">PROJECT TYPES</h4><p>Hospitals, high-rise residential, hotels</p>
    <h4 class="mono" style="font-size:.75rem;color:var(--clay);margin:1.3rem 0 .5rem">SAMPLE DELIVERABLES</h4><p>Combined services drawings, clash reports, plant room layouts</p>
    <h4 class="mono" style="font-size:.75rem;color:var(--clay);margin:1.3rem 0 .5rem">AVAILABILITY</h4><p>Onsite or hybrid · notice period applies</p>
    <a class="btn btn-primary" href="hire-bim-engineers.html" style="margin-top:1.5rem">Request similar profiles {i("arrow-right")}</a></div>
    <p class="hand" style="font-size:1.4rem;margin-top:1rem;transform:rotate(-2deg)">this is what you'll see, minus names</p></div>
</div></section>
<section class="s" id="compare"><div class="wrap">
  {sec_head("Staffing or project delivery?", "Both get you BIM capacity. The difference is who manages the work and what you're paying for.")}
  <div class="compare">
    <div class="cmp rv"><h3>BIM Staffing</h3><p class="sub">You lead. We supply the people.</p>
      <dl><dt>Client purchases</dt><dd>Dedicated resource capacity</dd><dt>Daily management</dt><dd>Primarily client-led</dd><dt>Commercial model</dt><dd>Monthly or agreed resource fee</dd><dt>Accountability</dt><dd>Resource availability and agreed performance</dd></dl>
      <a href="hire-bim-engineers.html" class="btn btn-primary">Hire BIM Engineers {i("arrow-right")}</a></div>
    <div class="cmp dark rv"><h3>BIM Project Delivery</h3><p class="sub">We lead. You get the deliverables.</p>
      <dl><dt>Client purchases</dt><dd>Defined engineering deliverables</dd><dt>Daily management</dt><dd>BIM Ally-led</dd><dt>Commercial model</dt><dd>Fixed-price, milestone, or time-and-materials</dd><dt>Accountability</dt><dd>Scope, milestones and deliverable quality</dd></dl>
      <a href="bim-project-delivery.html" class="btn btn-ghost">Request Project Proposal {i("arrow-right")}</a></div>
  </div>
</div></section>
<section class="s bg-ink"><div class="wrap">
  {sec_head("From request to engineer at work.", "Five steps, with you choosing who joins your team.")}
  {steps([("Request","Send the role, skills and start date."),("Shortlist","Receive anonymized profiles to review."),("Interview","Meet your shortlist, online or in Dubai."),("Onboard","We handle contracts; you handle the welcome."),("Check in","Monthly reviews and replacement cover.")])}
</div></section>
{faq([("How fast can you supply BIM engineers?", "It depends on role, seniority and location. Remote roles are usually fastest. We'll give you a realistic date on the first call."),
      ("Are your engineers employees or freelancers?", "Engagement terms vary by role and location; we'll explain exactly how each placement is contracted before you commit."),
      ("Do you place BIM staff outside the UAE?", "Yes, across the GCC: Saudi Arabia, Qatar, Bahrain, Oman and Kuwait, subject to visa and site requirements."),
      ("What if an engineer isn't the right fit?", "Tell us early. We'll address it or arrange a replacement under the agreed terms.")])}
{cta(primary=("hire-bim-engineers.html", "Hire BIM Professionals", "users"))}'''
emit("bim-staffing-services.html", "BIM Staffing Services UAE | Onsite & Remote BIM Engineers | BIM Ally",
     "BIM staffing services in the UAE: onsite and remote BIM engineers, dedicated BIM teams and team augmentation for consultants, contractors and developers.", "staffing", body, three=True)

# ---- Hire BIM engineers (form page) ----
body = hero([("bim-staffing-services.html", "BIM Staffing"), (None, "Hire BIM Engineers")], "Hire BIM engineers <em>in Dubai &amp; across the GCC.</em>",
            "Tell us the discipline, software and start date. We'll send screened, anonymized profiles you can interview before anyone joins.",
            [("#staffing-form", "Start your request", "arrow-down"), ("https://wa.me/", "WhatsApp us", "message-circle")], "electric", "profiles", ["Anonymized profiles", "Screened", "Interview first"], ("", "anonymized until you shortlist"), legend([("Shortlisted", "#3ddc84"), ("Profiles", "#f4efe6")]))
body += f'''
<section class="s bg-sand"><div class="wrap split">
  <div>
    <h2 class="h2 rv" style="margin-bottom:1.3rem">Three things to know before you fill this in.</h2>
    <div class="grid-2" style="grid-template-columns:1fr">
      <div class="card rv">{i("eye-off")}<h3>Profiles are anonymized</h3><p>You see approved skills, software, experience and sample work, not names or personal details, until you shortlist.</p></div>
      <div class="card rv">{i("message-square-text")}<h3>A person replies</h3><p>Every request is read by someone in our Dubai team, usually the same day, always within one working day.</p></div>
      <div class="card rv">{i("handshake")}<h3>No obligation</h3><p>Requesting profiles costs nothing. You only commit once you've interviewed and chosen.</p></div>
    </div>
    <p class="rv mono" style="font-size:.85rem;margin-top:2rem"><span class="dot"></span>Dubai <span data-live="clocks">--:--:--</span> · <span data-live="office">…</span> · <span data-live="weather">…</span></p>
    <span class="hand rv" style="font-size:1.6rem;display:block;margin-top:.6rem">yes, that's the real weather outside our window</span>
  </div>
  {staffing_form("Hire BIM professionals", "about 2 minutes")}
</div></section>
<section class="s"><div class="wrap">
  {sec_head("Roles we place most often.", "Can't see the role you need? Describe it in the form. If we can't fill it well, we'll say so.")}
  {roles_html()}
</div></section>
{faq([("What information do you need?", "At minimum: role, discipline, software, location, onsite or remote, and start date. The more you tell us, the better the shortlist."),
      ("How many profiles will I receive?", "Usually two to four strong matches rather than a pile of CVs."),
      ("Can I upload a job description?", "Yes, the form accepts PDF or Word job descriptions."),
      ("What does it cost?", "Staffing is charged as a monthly or agreed resource fee depending on role, seniority and duration. We'll quote once we understand the requirement.")])}'''
emit("hire-bim-engineers.html", "Hire BIM Engineers Dubai | Request BIM Professionals | BIM Ally",
     "Hire BIM engineers in Dubai and the GCC. Request screened, anonymized BIM profiles for onsite or remote roles: managers, coordinators, modelers and CAD.", "staffing", body, three=True)


# =====================================================================
# DELIVERY PAGES
# =====================================================================
COMMERCIAL = f'''<div class="grid-3">
  <div class="card rv">{i("lock")}<h3>Fixed price</h3><p>Best for well-defined scopes with complete inputs. One price, agreed deliverables, no surprises.</p></div>
  <div class="card rv">{i("flag")}<h3>Milestone-based</h3><p>Payment linked to agreed project stages, ideal for longer projects with clear stage gates.</p></div>
  <div class="card rv">{i("timer")}<h3>Time &amp; materials</h3><p>For evolving scopes. Transparent weekly reporting of hours against progress.</p></div>
</div>'''

DELIVERY_STEPS = [("Enquiry & discovery", "Project context, objectives and available inputs understood."),
                  ("Scope definition", "Disciplines, exclusions, deliverables, LOD/LOI and assumptions confirmed."),
                  ("Proposal & mobilization", "Commercial terms, milestones, responsibilities and channels agreed."),
                  ("Production", "Models and drawings developed to the agreed standards and workflows."),
                  ("QA/QC & coordination", "Model quality reviewed, issues resolved, checks recorded."),
                  ("Submission & closeout", "Deliverables submitted, comments tracked, scope closed.")]

DLEG = {"milestones": [("Milestones", "#e0562b"), ("Progress", "#ffc542")], "modular": [("Elements", "#f4efe6"), ("Slabs", "#e0562b")],
        "pipeline": [("In production", "#e0562b"), ("QA passed", "#3ddc84")], "audit": [("Passed", "#3ddc84"), ("Issue", "#ff3b30")]}

DELIV = [
  dict(slug="bim-project-delivery.html", name="BIM Project Delivery", crumb="Project Delivery", bg="towers", variant="milestones",
       title="BIM Project Delivery & Outsourcing UAE | End-to-End BIM | BIM Ally",
       desc="End-to-end BIM project delivery and outsourcing in the UAE and GCC: managed multidisciplinary BIM production, construction-stage BIM and milestone-based deliverables.",
       h1="End-to-end BIM delivery. <em>You set the scope, we own the outcome.</em>",
       lead="Managed, multidisciplinary BIM production from kickoff to final model, with BIM Ally accountable for milestones and deliverable quality.",
       intro=["Sometimes you don't want more people to manage. You want a defined scope delivered, on time, to standard, with one point of contact.",
              "That's what project delivery is. We scope it with you, staff it, manage it, check it and deliver it, reporting progress against milestones you can hold us to."],
       hand="one contact. one schedule. one model.",
       what=[("package-check", "End-to-end BIM delivery", "All disciplines from kickoff to final model.", "bim-project-delivery.html"),
             ("box", "BIM modeling outsourcing", "Production capacity for defined modeling packages.", "bim-modeling-services.html"),
             ("git-merge", "Coordination & clash resolution", "Managed coordination with closed-out issues.", "bim-coordination.html"),
             ("ruler", "Shop drawing production", "Approval-ready packages per trade.", "shop-drawings.html"),
             ("scan-line", "Scan-to-BIM & as-built", "Existing-condition and record models.", "scan-to-bim.html"),
             ("shield-check", "BIM QA & model auditing", "Independent checks of any model.", "bim-quality-assurance.html"),
             ("building-2", "Architectural BIM project delivery", "Architectural packages run by our leads.", "architectural-bim.html"),
             ("columns-3", "Structural BIM project delivery", "Concrete, steel and rebar packages.", "structural-bim.html"),
             ("fan", "MEP BIM project delivery", "Coordinated MEP models and CSDs.", "mep-bim-services.html"),
             ("milestone", "Infrastructure BIM outsourcing", "Roads, utilities and civil packages.", "infrastructure-bim.html"),
             ("globe-2", "Offshore BIM production", "Scalable remote production, managed from Dubai.", "offshore-bim-production.html")],
       faqs=[("Who is our point of contact?", "A named BIM Ally delivery lead who owns the schedule, the team and the quality of what we issue."),
             ("How do you report progress?", "Weekly progress against the milestone plan, with model snapshots and an open-issues list."),
             ("What happens if inputs change mid-project?", "We assess the impact and agree any change in scope, time or cost before proceeding."),
             ("Can you deliver to our client directly?", "Yes, or under your name. We agree the interface in the proposal.")]),
  dict(slug="bim-modeling-services.html", name="BIM Modeling Outsourcing", crumb="BIM Modeling Outsourcing", bg="plans", variant="modular",
       title="BIM Modeling Outsourcing | Revit Modeling Packages | BIM Ally",
       desc="BIM modeling outsourcing for consultants and contractors: architectural, structural and MEP Revit modeling packages delivered to milestone and standard.",
       h1="Outsource the modeling. <em>Keep the design decisions.</em>",
       lead="Hand us defined modeling packages (a building, a discipline, a stage) and get back clean, standard-compliant models on agreed dates.",
       intro=["Modeling is often the most predictable part of a BIM project, and the most time-consuming. It's also the easiest to outsource well, if the inputs and standards are clear.",
              "We take packages from CAD, PDF or design models and return Revit models built in your template, at your LOD, with QA reports showing what was checked."],
       hand="your template in, your template out",
       what=[("building-2", "Architectural modeling", "From design drawings to LOD 300–350 Revit models.", "architectural-bim.html"),
             ("columns-3", "Structural modeling", "Concrete and steel models ready for documentation.", "structural-bim.html"),
             ("fan", "MEP modeling", "Each service modeled with real sizes and clearances.", "mep-bim-services.html"),
             ("repeat", "CAD to BIM conversion", "2D legacy drawings into parametric models.", "architectural-bim.html"),
             ("puzzle", "Family creation", "Parametric Revit families to your standards.", None),
             ("milestone", "Infrastructure modeling", "Civil 3D corridors and networks.", "infrastructure-bim.html")],
       faqs=[("What do you need to start?", "Drawings or models, your template and standards, and the LOD required. We'll list anything missing in the proposal."),
             ("How do you ensure quality?", "Every package passes our internal QA checklist before issue, and we include a QA report with each delivery."),
             ("Can you work on our server?", "Yes, or in ACC / BIM 360, or we deliver files to your CDE at agreed milestones."),
             ("How are packages priced?", "Usually fixed price per package once inputs are confirmed.")]),
  dict(slug="offshore-bim-production.html", name="Offshore BIM Production", crumb="Offshore BIM Production", bg="code", variant="pipeline",
       title="Offshore BIM Production | Managed Remote BIM Capacity | BIM Ally",
       desc="Offshore BIM production managed by BIM Ally in Dubai: scalable remote modeling and drawing capacity with local project management, QA and a single point of contact.",
       h1="Offshore BIM production, <em>managed from Dubai.</em>",
       lead="Scalable remote production capacity for large modeling and drawing volumes, with a Dubai-based lead who owns the schedule, the QA and the conversation with you.",
       intro=["Some scopes are simply big: hundreds of sheets, repetitive typologies, tight programmes. Remote production makes that volume affordable, but only if someone local is accountable for it.",
              "That's how we run it. Production happens remotely; scoping, coordination, QA and client contact stay with a BIM Ally lead in Dubai, working in your time zone and your standards."],
       hand="remote production. local accountability.",
       what=[("layers", "High-volume modeling", "Typologies, repetitive floors and large building programmes.", "bim-modeling-services.html"),
             ("file-stack", "Drawing production", "Documentation and shop drawing sets at volume.", "shop-drawings.html"),
             ("repeat", "CAD to BIM conversion", "Legacy drawings rebuilt as parametric models.", "architectural-bim.html"),
             ("shield-check", "Dubai-based QA", "Every package checked locally before it reaches you.", "bim-quality-assurance.html"),
             ("clock", "GCC-hours coordination", "A lead available in your working day.", None),
             ("lock", "Secure data handling", "Work inside your CDE under NDA and your security policy.", None)],
       faqs=[("Where is offshore production carried out?", "Production locations are confirmed per project in the proposal, together with how data is handled. Project management and QA remain with BIM Ally in Dubai."),
             ("How do you keep quality consistent?", "Your templates and standards, a documented QA checklist, and a Dubai-based review before every issue."),
             ("Is offshore production cheaper?", "For large, well-defined volumes it usually is. For small or fast-changing scopes, onsite or remote staffing may be better value."),
             ("Can we speak to the production team directly?", "Yes, if you want to. Most clients prefer one point of contact, but there's no wall between you and the people doing the work.")]),
  dict(slug="bim-quality-assurance.html", name="BIM QA & Model Auditing", crumb="BIM QA & Model Auditing", bg="code", variant="audit",
       title="BIM Quality Assurance & Model Auditing | BIM Ally UAE",
       desc="Independent BIM quality assurance and model auditing: model health checks, BEP and LOD compliance, clash status and ISO 19650-aligned information checks.",
       h1="BIM QA &amp; model auditing: <em>a second pair of eyes</em> before it matters.",
       lead="Independent checks of models from any team: model health, standards compliance, LOD, coordination status and data quality, with clear, prioritised findings.",
       intro=["Models get issued with problems that nobody had time to look for: duplicated elements, wrong coordinates, missing parameters, warnings in the thousands.",
              "Our model audits find those issues before your client, contractor or FM team does, and explain each finding in plain language with a recommended fix."],
       hand="better us than your client",
       what=[("activity", "Model health checks", "Warnings, file size, purging, worksets and performance.", None),
             ("clipboard-check", "BEP & standards compliance", "Naming, parameters, LOD and template use.", "bim-management.html"),
             ("crosshair", "Coordination audits", "Clash status and unresolved issue review.", "bim-coordination.html"),
             ("database", "Data quality", "Asset data, COBie and parameter completeness.", "bim-management.html"),
             ("map-pin", "Coordinates & setting out", "Shared coordinates and survey alignment checks.", None),
             ("file-bar-chart", "Audit reports", "Prioritised findings with screenshots and fixes.", None)],
       faqs=[("Can you audit models made by other companies?", "Yes, that's the point of an independent audit. We report findings objectively."),
             ("Will you fix the issues you find?", "We can, as a separate scope, or leave fixes to the model author with our guidance."),
             ("How long does an audit take?", "A single model typically takes a few days; programme-wide audits are scheduled monthly or per milestone."),
             ("What standards do you audit against?", "The project BEP and EIR, your company standards, and ISO 19650-aligned principles.")]),
]
for s in DELIV:
    trail = [(None, s["crumb"])] if s["slug"] == "bim-project-delivery.html" else [("bim-project-delivery.html", "Project Delivery"), (None, s["crumb"])]
    body = hero(trail, s["h1"], s["lead"], [("#project-form", "Request Project Proposal", "file-text"), ("bim-staffing-services.html", "Prefer to hire staff?", "users")],
                s["bg"], s["variant"], ["Fixed price", "Milestones", "T&M", "QA included"], ("drag to rotate", ""), legend(DLEG[s["variant"]]))
    body += f'''
<section class="s"><div class="wrap split">
  <div class="prose"><h2 class="h2 rv">How {s["name"].lower()} works</h2>{"".join(f'<p class="rv">{p}</p>' for p in s["intro"])}<span class="hand rv">{s["hand"]}</span></div>
  <div class="photo tilt parallax rv" style="height:400px"><span class="tape"></span><img src="{img(s["bg"], 1000)}" alt="" loading="lazy"></div>
</div></section>
<section class="s bg-sand"><div class="wrap">
  {sec_head("What we can deliver.", "Each item can be delivered on its own or combined into one managed package.")}
  {cards(s["what"], 4 if len(s["what"]) >= 8 else 3)}
</div></section>
<section class="s bg-ink"><div class="wrap">
  {sec_head("Milestones you can hold us to.", "Every delivery project follows the same controlled stages.")}
  {steps(DELIVERY_STEPS)}
</div></section>
<section class="s"><div class="wrap">
  {sec_head("Commercial models.", "We'll recommend the one that matches how well-defined your scope is.")}
  {COMMERCIAL}
</div></section>
<section class="s bg-sand"><div class="wrap split">
  <div class="prose"><h2 class="h2 rv">Request a project proposal.</h2><p class="rv">Describe the scope and share what drawings or models you have. We'll come back with questions, then a proposal with milestones and price.</p>
    <span class="hand rv">attach whatever you have, even rough</span>
    <p class="rv mono" style="font-size:.85rem;margin-top:1.4rem"><span class="dot"></span>Dubai <span data-live="clock">--:--</span> · <span data-live="office">…</span></p></div>
  {project_form()}
</div></section>
{faq(s["faqs"], f"{s['name']} FAQs.")}
{cta("Hand us the scope.", "We'll hand back a plan, a price and a named lead who owns the outcome.", ("#project-form", "Request Project Proposal", "file-text"), ("hire-bim-engineers.html", "Hire BIM Engineers instead", "users"),
     rel([x for x in ["bim-project-delivery.html", "bim-modeling-services.html", "offshore-bim-production.html", "bim-quality-assurance.html"] if x != s["slug"]]))}'''
    emit(s["slug"], s["title"], s["desc"], "delivery", body, three=True)


# =====================================================================
# ABOUT
# =====================================================================
body = hero([(None, "About BIM Ally")], "We're the BIM team <em>you didn't have to hire.</em>",
            "BIM Ally is a Dubai-based BIM services and engineering outsourcing company supporting architects, consultants, contractors and developers across the UAE and GCC.",
            [("hire-bim-engineers.html", "Hire BIM Professionals", "users"), ("contact.html", "Talk to us", "message-circle")], "burj", "tower",
            ["Dubai HQ", "UAE & GCC", "Staffing", "Delivery"], ("drag to rotate", "built floor by floor, like trust"), legend([("Slabs", "#e0562b"), ("Envelope", "#9fc4dc")]))
body += f'''
<section class="s" id="who"><div class="wrap split">
  <div class="prose"><h2 class="h2 rv">Who we are</h2>
    <p class="rv">BIM Ally started with a simple observation: most firms in the region don't need another BIM consultancy telling them how to work. They need dependable BIM people who'll work <em>their</em> way, at the moment the workload spikes.</p>
    <p class="rv">So that's what we built. A Dubai-based team of BIM engineers, coordinators and managers who can join your office or site, work remotely in your CDE, or take a whole scope off your hands when that's easier.</p>
    <p class="rv">We call it being an ally. Not a vendor, not a replacement for your team, but the extension that lets it take on more.</p>
    <span class="hand rv">your BIM ally. every step of the way.</span></div>
  <div style="position:relative;height:520px" class="rv">
    <div class="photo parallax" style="position:absolute;inset:0 20% 20% 0"><img src="{img("plans", 1000)}" alt="Engineer reviewing drawings" loading="lazy"></div>
    <div class="photo tilt" style="position:absolute;right:0;bottom:0;width:55%;height:50%"><span class="tape"></span><img src="{img("burj", 800)}" alt="Dubai coastline" loading="lazy"></div>
  </div>
</div></section>
<section class="s bg-sand" id="why"><div class="wrap">
  {sec_head("Why BIM Ally.", "Verified differentiators only. If we can't back it up, it doesn't go on this page.")}
  {cards([("map-pin","Dubai-based","Our team and leadership are in Dubai, close to the projects and people we support."),
          ("sliders-horizontal","Flexible engagement","Staffing, dedicated teams or managed delivery. Switch as your project changes."),
          ("handshake","Your standards first","We work in your templates, BEP and CDE rather than imposing ours."),
          ("eye","Transparent","Anonymized profiles before you commit, weekly reporting once we start."),
          ("layers","Multidisciplinary","Architecture, structure, MEP and infrastructure under one roof."),
          ("globe-2","GCC reach","Support for projects in the UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait.")], 3)}
</div></section>
<section class="s bg-ink" id="approach"><div class="wrap">
  {sec_head("Our approach.", "Three principles behind every engagement, whether it's one engineer or fifty drawings.")}
  <div class="grid-3">
    <div class="card rv"><span class="idx">01</span>{i("ear")}<h3>Listen before modeling</h3><p>We start with your standards, your deadlines and your constraints, then propose how we fit in.</p></div>
    <div class="card rv"><span class="idx">02</span>{i("shield-check")}<h3>Check before issuing</h3><p>Nothing leaves us without a QA pass against the BEP and our own checklist.</p></div>
    <div class="card rv"><span class="idx">03</span>{i("message-circle")}<h3>Say it early</h3><p>Missing inputs, unrealistic dates, design gaps: we raise them on day one, not at the deadline.</p></div>
  </div>
</div></section>
<section class="s" id="team"><div class="wrap">
  {sec_head("Our team.", "BIM professionals across disciplines, led by people who've delivered on GCC projects.")}
  <div class="grid-4">
    {"".join(f'<div class="card rv">{i(ic)}<h3>{t}</h3><p>{d}</p></div>' for ic, t, d in [("crown","Leadership","Directors and BIM managers who scope, staff and oversee every engagement."),("git-merge","Coordinators","Run clash sessions and keep issues moving to closure."),("box","Engineers & modelers","Architectural, structural, MEP and infrastructure specialists."),("pen-tool","Drafters & detailers","CAD, shop drawings, rebar and joinery detailing.")])}
  </div>
  <p class="hand rv" style="font-size:1.4rem;margin-top:2rem">team photos coming soon. we promise they're real people.</p>
</div></section>
<section class="s bg-sand"><div class="wrap split">
  <div class="prose"><h2 class="h2 rv">Based in Dubai.</h2><p class="rv">Our office is in Dubai, United Arab Emirates. From here we support projects across the Emirates and the wider GCC, onsite and remote.</p>
    <p class="rv mono" style="font-size:.9rem"><span class="dot"></span>Right now in Dubai: <b data-live="clocks">--:--:--</b><br>{i("thermometer")} <span data-live="weather">…</span><br><span data-live="office">…</span></p>
    <a class="btn btn-primary rv" href="contact.html" style="margin-top:1.4rem">Visit or contact us {i("arrow-right")}</a></div>
  <div class="photo rv" style="height:380px"><img src="{img("skyline", 1100)}" alt="Dubai skyline" loading="lazy"></div>
</div></section>
{cta()}'''
emit("about.html", "About BIM Ally | Dubai-Based BIM Staffing & Outsourcing Partner",
     "About BIM Ally: a Dubai-based BIM services and outsourcing company providing BIM staffing, dedicated teams and project delivery across the UAE and GCC.", "about", body, three=True)


# =====================================================================
# INDUSTRIES
# =====================================================================
IND = [("commercial", "towers", "Commercial & High-Rise", "Office towers, mixed-use and commercial developments.", "Tall buildings concentrate every coordination problem into a typical floor repeated forty times. We help get that floor right, then the exceptions: transfer levels, plant floors and podiums.", ["Typical floor coordination", "Façade BIM", "Plant room MEP", "Transfer structure modeling"]),
       ("residential", "villa", "Residential", "Villas, residential towers and communities.", "Residential is about volume and repetition. Our teams build typology-based models and automate sheets so a 200-villa community doesn't mean 200 manual models.", ["Villa typologies", "Tower apartments", "Community infrastructure", "Shop drawings for fit-out"]),
       ("infrastructure", "skyline", "Infrastructure", "Roads, bridges, utilities and transportation.", "Corridors, utilities and structures modeled in Civil 3D and coordinated with what's already in the ground.", ["Roads & interchanges", "Utility diversions", "Drainage networks", "Bridges & underpasses"]),
       ("hospitality", "hotel", "Hospitality & Interiors", "Hotels, resorts and interior fit-out.", "Hotels combine high-spec interiors with dense MEP in tight ceiling voids. We coordinate both, then produce fit-out and joinery shop drawings.", ["Guest room modeling", "FF&E coordination", "Joinery shop drawings", "Ceiling MEP coordination"]),
       ("healthcare", "hospital", "Healthcare & Education", "Hospitals, schools and universities.", "Hospitals are among the most MEP-dense buildings there are. Schools and campuses often have to be built around live operations. Both reward careful BIM.", ["Medical gas & MEP", "Equipment coordination", "Phased 4D sequencing", "As-built handover for FM"]),
       ("industrial", "warehouse", "Industrial & Logistics", "Warehouses, factories and industrial buildings.", "Large-span steel, heavy MEP and process services. We model structure and services together so racking, cranes and ducts don't collide.", ["Steel portal frames", "Process & utility MEP", "Racking coordination", "External works"])]
IND_X = {"commercial": (["Architectural", "Structural", "MEP", "Coordination"], ["Coordinated models", "CSDs", "Façade shop drawings", "4D sequences"]),
         "residential": (["Architectural", "Structural", "MEP"], ["Typology models", "Documentation sets", "RC shop drawings", "Quantities"]),
         "infrastructure": (["Infrastructure", "Structural", "Coordination"], ["Corridor models", "Utility conflict reports", "Plan & profile drawings"]),
         "hospitality": (["Architectural", "MEP", "Interiors"], ["Interior models", "Joinery drawings", "Ceiling CSDs"]),
         "healthcare": (["MEP", "Architectural", "BIM Management"], ["Coordinated MEP models", "Equipment layouts", "COBie handover"]),
         "industrial": (["Structural", "MEP", "Infrastructure"], ["Steel models", "Erection drawings", "External works models"])}
body = hero([(None, "Industries")], "Industries we <em>build models for.</em>",
            "From villa communities to hospitals and logistics hubs, we adapt BIM to how each sector actually builds.",
            [("contact.html#proposal", "Discuss your project", "message-circle"), ("projects.html", "See project examples", "folder-open")], "skyline", "city", ["Commercial", "Residential", "Infrastructure", "Hospitality", "Healthcare", "Industrial"], ("drag to rotate", "six sectors, one block"), "")
body += '<section class="s"><div class="wrap">' + "".join(f'''<div class="ind-row" id="{k}">
  <div class="photo parallax rv"><img src="{img(im, 1100)}" alt="{t}" loading="lazy"></div>
  <div class="rv"><span class="mono" style="color:var(--clay);font-size:.8rem">{n:02d} / {len(IND):02d}</span><h2>{t}</h2><p class="muted" style="font-weight:600;margin-bottom:.8rem">{sub}</p><p class="muted" style="margin-bottom:1.2rem">{p}</p>{checks(pts)}
    <p class="mono" style="font-size:.72rem;color:var(--clay);margin-top:1.3rem">DISCIPLINES</p><div class="pills">{"".join(f"<span>{x}</span>" for x in IND_X[k][0])}</div>
    <p class="mono" style="font-size:.72rem;color:var(--clay);margin-top:1rem">TYPICAL DELIVERABLES</p><div class="pills">{"".join(f"<span>{x}</span>" for x in IND_X[k][1])}</div>
    <p class="stat-note"><span class="sample">ADD VERIFIED PROJECT EXAMPLE</span></p>
    <a class="btn btn-ghost" style="margin-top:1.5rem" href="contact.html#proposal">Talk about a {t.split(" &")[0].lower()} project {i("arrow-right")}</a></div>
</div>''' for n, (k, im, t, sub, p, pts) in enumerate(IND, 1)) + "</div></section>" + cta()
emit("industries.html", "Industries We Serve | BIM for Buildings, Infrastructure & Healthcare | BIM Ally",
     "BIM services for commercial, residential, infrastructure, hospitality, healthcare, education and industrial projects across the UAE and GCC.", "industries", body, three=True)


# =====================================================================
# PROJECTS
# =====================================================================
PROJ = [("towers", "commercial coordination", "Mixed-use tower", "Dubai", "Coordination & MEP", "38 floors · 6 disciplines"),
        ("villa", "residential architectural", "Villa community", "Abu Dhabi", "Architectural BIM", "6 typologies · LOD 350"),
        ("hospital", "healthcare mep", "Hospital wing", "Dubai", "MEP BIM", "12 coordination cycles"),
        ("skyline", "infrastructure", "Road interchange", "Dubai", "Infrastructure BIM", "2.4 km corridor"),
        ("hotel", "hospitality shop", "Resort fit-out", "Ras Al Khaimah", "Shop drawings", "Interiors & joinery"),
        ("warehouse", "industrial structural", "Logistics warehouse", "Jebel Ali", "Structural BIM", "Steel · Tekla"),
        ("office", "commercial scan", "Office refurbishment", "DIFC", "Scan-to-BIM", "3 floors · ±15 mm"),
        ("school", "healthcare management", "School campus", "Abu Dhabi", "4D sequencing", "Phased construction"),
        ("scaffold", "residential structural shop", "Residential tower", "JVC, Dubai", "RC shop drawings", "28 floors · BBS")]
FILT = [("all", "All"), ("commercial", "Commercial"), ("residential", "Residential"), ("infrastructure", "Infrastructure"), ("hospitality", "Hospitality"), ("healthcare", "Healthcare & Education"), ("industrial", "Industrial")]
body = hero([(None, "Projects")], "Project portfolio &amp; <em>BIM deliverables.</em>",
            "A look at the kind of work our teams deliver across the UAE and GCC: models, coordination, shop drawings and more.",
            [("contact.html#proposal", "Start a project", "file-text"), ("#deliverables", "Sample deliverables", "file-search")], "towers", "portfolio", ["Models", "Coordination", "Shop drawings", "Scan-to-BIM"], ("", "a little model shelf"), "")
body += f'''
<section class="s"><div class="wrap">
  <p class="rv" style="background:var(--sand);border:1.5px dashed var(--line);border-radius:12px;padding:1rem 1.3rem;font-size:.9rem;margin-bottom:2.5rem">{i("info")} <b>Note for launch:</b> entries below are representative example scopes. Replace each with approved project credentials, client permissions and real deliverable images before publishing.</p>
  <div class="filters rv" data-filter=".pcard">{"".join(f'<button data-v="{v}" class="{"on" if v=="all" else ""}">{t}</button>' for v, t in FILT)}</div>
  <div class="grid-3">{"".join(f'<a href="contact.html#proposal" class="imgcard pcard rv" data-cat="{c}"><img src="{img(im, 800)}" alt="{t}" loading="lazy"><span class="k">{svc.upper()} · {loc.upper()}</span><h3>{t}</h3><p>{m}</p><span class="sample" style="margin-top:.7rem;color:#fff;align-self:flex-start">SAMPLE</span></a>' for im, c, t, loc, svc, m in PROJ)}</div>
</div></section>
<section class="s bg-ink" id="case-studies"><div class="wrap split">
  <div class="prose"><span class="sample">CASE STUDY TEMPLATE</span><h2 class="h2 rv" style="margin-top:1rem">How a case study will read.</h2>
    <p class="rv" style="color:#aab7c0">Each approved case study will follow the same structure so buyers can compare quickly: the challenge, the BIM Ally scope, the team, the timeline and the measurable outcome, with permission from the client.</p>
    <div class="rv" style="color:#cfd8de">{checks(["Challenge: what the client was facing", "Scope: services, disciplines, LOD", "Team: roles and engagement model", "Timeline: milestones as delivered", "Outcome: verified results only"])}</div></div>
  <div class="photo tilt rv" style="height:440px"><span class="tape"></span><img src="{img("meeting", 1000)}" alt="" loading="lazy"></div>
</div></section>
<section class="s" id="deliverables"><div class="wrap">
  {sec_head("BIM deliverables we produce.", "The outputs that end up in your CDE, whatever the engagement model.")}
  {cards([("box","Revit models","Discipline models at LOD 200–400."),("layers-3","Federated models","NWD files for coordination and review."),("file-bar-chart","Clash reports","Grouped issues with viewpoints and owners."),("ruler","Shop drawings","Approval-ready DWG and PDF packages."),("calculator","Quantities","Model-based takeoffs and schedules."),("calendar-range","4D sequences","Programme-linked construction animations."),("scan-line","As-built models","Record models from point clouds."),("archive","Handover data","COBie and asset information for FM.")], 4)}
</div></section>
{cta("Want your project here next?", "Tell us what you're working on. We'll show you relevant examples on a call.", ("contact.html#proposal", "Request Project Proposal", "file-text"), ("hire-bim-engineers.html", "Hire BIM Engineers", "users"))}'''
emit("projects.html", "BIM Projects & Case Studies | Portfolio | BIM Ally",
     "BIM Ally project portfolio, case studies and BIM deliverables across commercial, residential, infrastructure, healthcare and industrial projects in the UAE and GCC.", "projects", body, three=True)


# =====================================================================
# RESOURCES
# =====================================================================
POSTS = [("plans2", "STAFFING", "Onsite vs remote BIM engineers: how to choose", "A practical look at when each model works, and when hybrid beats both."),
         ("siteteam", "COORDINATION", "Why your clash report has 4,000 items (and what to do about it)", "Clash rules, grouping and tolerances that turn noise into decisions."),
         ("meeting", "BIM MANAGEMENT", "Writing a BEP your team will actually follow", "Keep it short, specific and checked. Here's the structure we use."),
         ("office", "SCAN-TO-BIM", "What to ask your scanning provider before a Scan-to-BIM job", "Coverage, registration accuracy and formats: get these right first."),
         ("mep", "MEP", "Ceiling void coordination in UAE high-rise: common traps", "Where MEP coordination usually goes wrong, and how to catch it early."),
         ("rebar", "STRUCTURAL", "When is full 3D rebar modeling worth it?", "Congested zones, precast and fabrication: a decision guide.")]
body = hero([(None, "Resources")], "BIM insights, FAQs &amp; <em>software expertise.</em>",
            "Practical notes from our team on staffing, coordination and delivery, plus straight answers to the questions buyers ask most.",
            [("#insights", "Read insights", "book-open"), ("#faq", "Jump to FAQs", "help-circle")], "plans2", "library", ["Insights", "FAQs", "Software"], ("drag to rotate", "notes from the team"), "")
body += f'''
<section class="s" id="insights"><div class="wrap">
  {sec_head("BIM insights.", "Written by people who do the work. <span class='sample'>ARTICLE TOPICS · DRAFTS TO BE WRITTEN</span>")}
  <div class="grid-3">{"".join(f'<article class="post rv"><div class="img"><img src="{img(im, 700)}" alt="" loading="lazy"></div><div class="t"><span class="meta">{tag}</span><h3>{t}</h3><p>{p}</p></div></article>' for im, tag, t, p in POSTS)}</div>
</div></section>
<section class="s bg-sand" id="software"><div class="wrap">
  {sec_head("Software expertise.", "Only competencies our team can demonstrate through its people, workflows or project outputs.")}
  <div class="rv" style="overflow-x:auto"><table class="tbl"><thead><tr><th>Discipline</th><th>Software / technology</th></tr></thead><tbody>
  {"".join(f"<tr><td><b>{a}</b></td><td>{b}</td></tr>" for a, b in [("Architectural BIM","Autodesk Revit, AutoCAD"),("Structural BIM","Revit, Tekla Structures"),("MEP BIM","Revit MEP, Navisworks"),("Infrastructure BIM","Civil 3D, InfraWorks"),("BIM Coordination","Navisworks Manage, Autodesk Construction Cloud"),("Point Cloud / Scan-to-BIM","Autodesk ReCap, Revit"),("BIM Automation","Dynamo, Python, Revit API"),("Visualization","Enscape, Twinmotion"),("BIM Management","ACC, IFC workflows, ISO 19650-aligned information management")])}
  </tbody></table></div>
</div></section>
{faq([("What is BIM staffing?", "Supplying BIM professionals (engineers, coordinators, managers) who work as part of your team, onsite or remotely, while we handle employment."),
      ("What's the difference between BIM staffing and BIM outsourcing?", "Staffing gives you people to direct; outsourcing (project delivery) gives you a defined result that we manage and are accountable for."),
      ("Which BIM software do you use?", "Revit, Navisworks, Tekla, Civil 3D, AutoCAD, ACC, ReCap, Dynamo and more. See the table above."),
      ("What LOD can you model to?", "Typically LOD 200–400 depending on stage and purpose, as defined in your BEP."),
      ("Do you work across the GCC?", "Yes: UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait."),
      ("Is my project data secure?", "We work under NDA, inside your CDE or VPN where required, and follow your information security policy."),
      ("How do I get a quote?", "Use the Hire BIM Professionals or Request Project Proposal forms. We reply within one working day.")], "Frequently asked questions.")}
{cta()}'''
emit("resources.html", "BIM Resources | Insights, FAQs & Software Expertise | BIM Ally",
     "BIM insights, frequently asked questions about BIM staffing and outsourcing, and BIM Ally's software expertise across Revit, Navisworks, Tekla and Civil 3D.", "resources", body, three=True)


# =====================================================================
# CAREERS
# =====================================================================
JOBS = [("MEP BIM Coordinator", "mep", "Dubai · Onsite", "6+ years"), ("Structural BIM Engineer", "str", "Dubai · Hybrid", "4+ years"),
        ("Revit Technician (Architecture)", "arch", "Remote · GCC hours", "3+ years"), ("Civil 3D Modeler", "civil", "Abu Dhabi · Onsite", "4+ years"),
        ("BIM Manager", "mgmt", "Riyadh · Onsite", "10+ years"), ("Rebar Detailer (Tekla)", "str", "Remote", "3+ years")]
body = hero([(None, "Careers")], "Do good BIM work, <em>on projects you can point at.</em>",
            "Join a team that places BIM professionals on some of the region's most interesting projects, with the support of a BIM company behind you.",
            [("#positions", "Open positions", "briefcase"), ("#cv", "Submit your CV", "upload")], "scaffold", "ladder", ["Onsite", "Remote", "UAE & GCC"], ("drag to rotate", "one step at a time"), "")
body += f'''
<section class="s"><div class="wrap">
  {sec_head("Why engineers join BIM Ally.", "Short version: varied projects, real support, and people who understand what you do.")}
  {cards([("building-2","Varied projects","Towers, hospitals, infrastructure, fit-outs: build a portfolio fast."),("graduation-cap","Keep learning","Software training and certification support."),("users","A team behind you","Even onsite, you're part of the BIM Ally team, not on your own."),("map","Across the GCC","Opportunities in the UAE and across the region.")], 4)}
</div></section>
<section class="s bg-sand" id="positions"><div class="wrap">
  {sec_head("Open positions.", "<span class='sample'>EXAMPLE LISTINGS · CONNECT TO ATS / CMS</span>")}
  <div class="filters rv" data-filter=".job">{"".join(f'<button data-v="{v}" class="{"on" if v=="all" else ""}">{t}</button>' for v, t in [("all","All"),("arch","Architecture"),("str","Structural"),("mep","MEP"),("civil","Infrastructure"),("mgmt","Management")])}</div>
  <div style="border-top:1.5px solid var(--ink)">{"".join(f'<div class="job rv" data-cat="{c}"><h3>{t}</h3><span>{i("map-pin")} {loc}</span><span>{exp}</span><a class="btn btn-ghost" href="#cv" style="padding:.6rem 1rem;font-size:.88rem">Apply {i("arrow-right")}</a></div>' for t, c, loc, exp in JOBS)}</div>
</div></section>
<section class="s" id="cv"><div class="wrap split">
  <div class="prose"><h2 class="h2 rv">Submit your CV.</h2><p class="rv">No matching role right now? Send your CV anyway. We match engineers to client requirements every week.</p>
    <p class="rv">We only share anonymized profiles with clients, and only with your agreement.</p><span class="hand rv">portfolio samples help a lot</span></div>
  <div class="form rv"><form><h3>Your details</h3><p>Takes two minutes.</p><div class="fgrid">
    <div><label>Full name</label><input required></div><div><label>Email</label><input type="email" required></div>
    <div><label>Phone</label><input type="tel"></div><div><label>Current location</label><input placeholder="City, country"></div>
    <div><label>Discipline</label><select>{"".join(f"<option>{d}</option>" for d in DISCIPLINES)}</select></div>
    <div><label>Years of experience</label><select><option>0–2</option><option>3–5</option><option>6–9</option><option>10+</option></select></div>
    <div class="full"><label>Software</label>{_checks("sw", SOFTWARE)}</div>
    <div class="full"><label>Preferred arrangement</label><div class="seg"><button type="button" class="on">Onsite</button><button type="button">Remote</button><button type="button">Either</button></div><input type="hidden" value="Onsite"></div>
    <div class="full"><label>CV (PDF or Word)</label><input type="file" accept=".pdf,.doc,.docx" required></div>
    <div class="full"><label>Portfolio link (optional)</label><input type="url" placeholder="https://"></div>
  </div>{CONSENT}<button class="btn btn-primary" type="submit">Submit CV {i("upload")}</button></form>{OK}</div>
</div></section>'''
emit("careers.html", "BIM Careers UAE | BIM Engineer Jobs Dubai | BIM Ally",
     "BIM jobs in Dubai and the GCC: BIM coordinators, Revit technicians, structural and MEP BIM engineers. View open positions or submit your CV to BIM Ally.", "careers", body, three=True)


# =====================================================================
# CONTACT
# =====================================================================
general = f'''<div class="form rv"><form><h3>Send us a message</h3><p>General questions, partnerships or anything else.</p><div class="fgrid">
  <div><label>Name</label><input required></div><div><label>Email</label><input type="email" required></div>
  <div><label>Company</label><input></div><div><label>Phone</label><input type="tel"></div>
  <div class="full"><label>Message</label><textarea required></textarea></div></div>{CONSENT}
  <button class="btn btn-primary" type="submit">Send message {i("send")}</button></form>{OK}</div>'''
body = hero([(None, "Contact")], "Let's talk about <em>your project.</em>",
            "Request BIM resources, ask for a project proposal or just send a question. A person in our Dubai team replies within one working day.",
            [("#resources", "Request BIM resources", "users"), ("#proposal", "Request a proposal", "file-text")], "skyline", "pin", ["Dubai", "UAE", "GCC"], ("you are here", ""), legend([("Dubai", "#e0562b"), ("GCC", "#f4efe6")]))
body += f'''
<section class="s"><div class="wrap">
  <div class="grid-4" style="margin-bottom:4rem">
    <div class="card rv">{i("map-pin")}<h3>Office</h3><p>Dubai, United Arab Emirates<br><span class="sample" style="margin-top:.4rem">ADD VERIFIED ADDRESS</span></p></div>
    <div class="card rv">{i("mail")}<h3>Email</h3><p><a href="mailto:info@bim-ally.com">info@bim-ally.com</a></p></div>
    <div class="card rv">{i("message-circle")}<h3>WhatsApp</h3><p><a href="https://wa.me/">Chat with the team</a><br><span class="sample" style="margin-top:.4rem">ADD NUMBER</span></p></div>
    <div class="card rv">{i("clock")}<h3>Right now</h3><p class="mono"><b data-live="clocks">--:--:--</b> GST<br><span data-live="office">…</span><br><span data-live="weather">…</span></p></div>
  </div>
  <div data-tabs>
    <div class="tabs rv"><button data-t="resources" class="on">{i("users")} Request BIM Resources</button><button data-t="team">{i("users-round")} Build a Dedicated Team</button><button data-t="proposal">{i("file-text")} Request Project Proposal</button><button data-t="general">{i("message-square")} Contact Us</button></div>
    <div class="split">
      <div>
        <div class="tabpane on" id="resources">{staffing_form()}</div>
        <div class="tabpane" id="team">{team_form()}</div>
        <div class="tabpane" id="proposal">{project_form()}</div>
        <div class="tabpane" id="general">{general}</div>
      </div>
      <div class="prose">
        <h2 class="h2 rv">Not sure which form?</h2>
        <p class="rv"><b>Request BIM Resources</b> if you want people to join your team and you'll direct the work.</p>
        <p class="rv"><b>Build a Dedicated Team</b> if you need several people, or capacity that lasts the whole project.</p>
        <p class="rv"><b>Request Project Proposal</b> if you want us to deliver a defined scope and own the outcome.</p>
        <p class="rv"><b>Contact Us</b> for anything else. We'll point it to the right person.</p>
        <span class="hand rv">or just WhatsApp us. honestly, it's quicker.</span>
        <div class="photo tilt rv" style="height:300px;margin-top:2rem"><span class="tape"></span><img src="{img("meeting", 900)}" alt="" loading="lazy"></div>
        <a class="btn btn-ghost rv" style="margin-top:2rem" href="assets/BIM-Ally-Company-Profile.pdf" download>{i("download")} Download company profile (PDF)</a>
      </div>
    </div>
  </div>
</div></section>
<section class="s tight bg-sand"><div class="wrap">
  <div class="photo rv" style="height:380px;border-radius:18px">
    <iframe title="BIM Ally location, Dubai" src="https://www.openstreetmap.org/export/embed.html?bbox=55.20%2C25.15%2C55.34%2C25.24&amp;layer=mapnik" style="border:0;width:100%;height:100%" loading="lazy"></iframe>
  </div>
  <p class="stat-note rv">Map shows central Dubai. Replace with the office pin once the address is confirmed.</p>
</div></section>'''
emit("contact.html", "Contact BIM Ally | Request BIM Resources or a Project Proposal | Dubai",
     "Contact BIM Ally in Dubai to request BIM resources, a BIM project proposal, or general information. We reply within one working day.", "contact", body, no_paths=True, three=True)



# =====================================================================
# LEGAL + 404  (launch checklist §12)
# =====================================================================
def legal(slug, title, h1, sections):
    body = hero([(None, h1)], h1, "Draft for review. Have the final wording approved by BIM Ally's legal advisor before launch.", [("contact.html", "Questions? Contact us", "mail")], "office")
    body += '<section class="s"><div class="wrap legal">' + '<p><span class="sample">DRAFT · LEGAL REVIEW REQUIRED</span></p>' + "".join(f"<h2>{h}</h2>{b}" for h, b in sections) + "<p><em>Last updated: [date]</em></p></div></section>"
    emit(slug, f"{title} | BIM Ally", f"BIM Ally {title.lower()}.", "", body)

legal("privacy.html", "Privacy Policy", "Privacy Policy", [
  ("Who we are", "<p>BIM Ally ([legal entity name, licence number]) is based in Dubai, United Arab Emirates. This policy explains how we handle personal data submitted through bim-ally.com.</p>"),
  ("What we collect", "<ul><li>Enquiry details you submit: name, company, email, phone, country and project information.</li><li>Files you upload, such as job descriptions, drawings or CVs.</li><li>Basic analytics data (pages visited, device type) via Google Analytics 4, where you consent.</li></ul>"),
  ("Why we use it", "<p>To respond to your enquiry, prepare proposals, match BIM professionals to requirements, process job applications and improve the website. We do not sell personal data.</p>"),
  ("Candidate data", "<p>CVs are used only for recruitment. Clients see anonymized profiles only; personal details are shared only with the candidate's agreement.</p>"),
  ("Retention & security", "<p>Enquiries are kept for [x] months and CVs for [x] months unless you ask us to delete them sooner. Uploaded files are stored securely with restricted access.</p>"),
  ("Your rights", "<p>You can ask to access, correct or delete your data at any time by emailing <a href=\"mailto:privacy@bim-ally.com\">privacy@bim-ally.com</a>. We handle requests in line with UAE Federal Decree-Law No. 45 of 2021 on personal data protection and other applicable law.</p>")])
legal("terms.html", "Terms of Use", "Terms of Use", [
  ("Using this website", "<p>The content on bim-ally.com is provided for general information about BIM Ally's services. It does not form an offer or contract.</p>"),
  ("Proposals & engagements", "<p>All services are provided under a separate written agreement, proposal or contract, which takes precedence over anything on this website.</p>"),
  ("Intellectual property", "<p>Website content, branding and graphics belong to BIM Ally or its licensors. Project images are shown with permission of their owners.</p>"),
  ("Uploads", "<p>By uploading files you confirm you have the right to share them. Do not upload confidential information beyond what is needed for your enquiry.</p>"),
  ("Liability", "<p>We take care to keep information accurate but don't guarantee it is complete or current. To the extent permitted by law, BIM Ally is not liable for losses from use of this website.</p>"),
  ("Governing law", "<p>These terms are governed by the laws of the Emirate of Dubai and the federal laws of the UAE.</p>")])

body = f'''<header class="phero short" style="min-height:80vh;display:flex;align-items:center"><div class="phero-grid"></div><div class="wrap phero-inner">
  <div><p class="mono hero-in" style="color:var(--clay)">ERROR 404 · ELEMENT NOT FOUND IN MODEL</p><h1 class="hero-in">This page has <em>clashed</em> with nothing.</h1>
  <p class="lead hero-in">The link may be old, or the page has moved. Try one of these instead.</p>
  <div class="ctas hero-in"><a class="btn btn-primary" href="index.html">Back to home {i("home")}</a><a class="btn btn-ghost" href="bim-services.html">BIM services {i("box")}</a><a class="btn btn-ghost" href="contact.html">Contact {i("mail")}</a></div>
  <p class="hand hero-in" style="font-size:1.6rem;margin-top:2rem">we'd have caught this in coordination.</p></div></div></header>'''
emit("404.html", "Page not found | BIM Ally", "The page you were looking for could not be found.", "", body, no_paths=True)

# =====================================================================
# SEO / server files
# =====================================================================
def clean(slug): return "" if slug == "index.html" else slug.replace(".html", "/")
PRIORITY = {"index.html": "1.0", "bim-staffing-services.html": ".9", "hire-bim-engineers.html": ".9", "dedicated-bim-team.html": ".9", "remote-bim-engineers.html": ".9",
            "onsite-bim-staffing.html": ".9", "bim-team-augmentation.html": ".9", "bim-services.html": ".8", "bim-modeling-services.html": ".8", "mep-bim-services.html": ".8",
            "bim-coordination.html": ".8", "bim-project-delivery.html": ".8"}
urls = ["index.html"] + sorted(k for k in PAGES if k != "404.html")
SITEMAP = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(
    f"  <url><loc>https://bim-ally.com/{clean(u)}</loc><priority>{PRIORITY.get(u, '.6')}</priority></url>\n" for u in urls) + "</urlset>\n"
ROBOTS = "User-agent: *\nAllow: /\nDisallow: /_build/\n\nSitemap: https://bim-ally.com/sitemap.xml\n"
HTACCESS = """# Apache: serve clean URLs (/bim-services/ -> bim-services.html) and redirect .html to clean URLs
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
RewriteEngine On
RewriteRule ^_build/ - [F,L]
RewriteCond %{THE_REQUEST} \\s/+([a-z0-9-]+)\\.html[\\s?] [NC]
RewriteCond %1 !^(index|404)$
RewriteRule ^ /%1/ [R=301,L]
RewriteRule ^([a-z0-9-]+)/?$ $1.html [L]
"""
NGINX = """# nginx: clean URLs for the static BIM Ally site (place inside your server { } block)
root /var/www/bim-ally;
index index.html;
error_page 404 /404.html;
location /_build/ { deny all; }
location ~ ^/(?!index|404)([a-z0-9-]+)\\.html$ { return 301 /$1/; }
location / { try_files $uri $uri.html $uri/ =404; }
location ~ ^/([a-z0-9-]+)/$ { try_files /$1.html =404; }
location /assets/ { expires 30d; add_header Cache-Control "public"; }
"""

# ---------- write ----------
for slug, html in PAGES.items():
    with open(os.path.join(OUT, slug), "w", encoding="utf-8") as f:
        f.write(html)
for name, txt in [("sitemap.xml", SITEMAP), ("robots.txt", ROBOTS), (".htaccess", HTACCESS), ("nginx.conf.example", NGINX)]:
    open(os.path.join(OUT, name), "w").write(txt)
print(f"wrote {len(PAGES)} pages:", ", ".join(sorted(PAGES)))
