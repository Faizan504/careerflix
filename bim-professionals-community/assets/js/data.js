/* BIM Professionals Community: data for the design-approval build.
   LIVE: copied from bimprofessionals.community on the snapshot date. These are the real counts and taxonomies.
   Everything with ex:true is example content for design review. The "Hide examples" switch removes it. */
window.BPC_DATA = (function () {
  const LIVE = {
    snapshot: '2026-12-14',
    source: 'https://bimprofessionals.community/',
    counts: { questions: 0, challenges: 0, paths: 0, assessments: 0, resources: 0, publicProfiles: 1 },
    disciplines: [
      { id: 'arc', name: 'Architecture', code: 'ARC', tint: 't-arc' },
      { id: 'str', name: 'Structural', code: 'STR', tint: 't-str' },
      { id: 'mep', name: 'MEP', code: 'MEP', tint: 't-mep' },
      { id: 'inf', name: 'Civil / Infrastructure', code: 'INF', tint: 't-inf' },
      { id: 'crd', name: 'Coordination', code: 'CRD', tint: 't-crd' },
      { id: 'mgr', name: 'BIM Management', code: 'MGR', tint: 't-crd' },
      { id: 'vdc', name: 'Construction / VDC', code: 'VDC', tint: 't-inf' },
      { id: 'fm', name: 'Facilities / Operations', code: 'FM', tint: 't-str' },
      { id: 'cmp', name: 'Computational Design', code: 'CMP', tint: 't-mep' }
    ],
    qaCategories: ['Revit', 'Navisworks', 'AutoCAD', 'Civil 3D', 'Dynamo', 'Tekla', 'MEP BIM', 'Architecture BIM', 'Structural BIM', 'BIM Coordination', 'ISO 19650', 'IFC/OpenBIM'],
    levels: ['Beginner', 'Intermediate', 'Advanced'],
    qaStatus: ['All', 'Unanswered', 'Answered', 'Has accepted answer'],
    qaSort: ['Newest', 'Recent activity', 'Trending', 'Most helpful', 'Most viewed'],
    challengeCategories: ['Revit Family Creation', 'Dynamo Automation', 'Navisworks Clash Detection', 'MEP Modeling', 'BIM Coordination', 'Architectural Modeling', 'Structural Modeling', 'Civil & Infrastructure', 'Digital Twin & Data', 'Visualization', 'Other'],
    learningCats: [
      { id: 'revit-fundamentals', name: 'Revit Fundamentals', desc: 'Interface, views, families, sheets and the model essentials.' },
      { id: 'advanced-revit', name: 'Advanced Revit', desc: 'Parametric families, worksets, phasing, schedules and performance.' },
      { id: 'navisworks', name: 'Navisworks Coordination', desc: 'Federated models, clash detection and coordination workflows.' },
      { id: 'dynamo', name: 'Dynamo Automation', desc: 'Visual scripting and Python to automate repetitive BIM tasks.' },
      { id: 'civil3d', name: 'Civil 3D', desc: 'Surfaces, alignments, corridors and civil BIM deliverables.' },
      { id: 'mep', name: 'BIM for MEP', desc: 'Mechanical, electrical and plumbing modelling and coordination.' },
      { id: 'architecture', name: 'BIM for Architecture', desc: 'Architectural modelling, documentation and design coordination.' },
      { id: 'structural', name: 'BIM for Structural Engineering', desc: 'Structural modelling, analysis links and reinforcement detailing.' },
      { id: 'management', name: 'BIM Management', desc: 'Execution plans, standards, model quality and team leadership.' },
      { id: 'iso19650', name: 'ISO 19650', desc: 'Information management with the ISO 19650 series and a CDE.' },
      { id: 'openbim', name: 'IFC and OpenBIM', desc: 'IFC schemas, model exchange and open standards.' }
    ],
    resourceCats: ['Revit families', 'Dynamo scripts', 'BIM templates', 'BEP templates', 'QA/QC checklists', 'Excel automation tools', 'Project documentation templates', 'IFC sample models'],
    resourceSort: ['Newest', 'Most downloaded', 'Best rated', 'Title A to Z'],
    templateFilters: ['ATS Friendly', 'Modern', 'Sidebar', 'Technical', 'Executive'],
    rubric: [
      { id: 'exp', label: 'BIM Experience', w: 27, hint: 'Years in BIM roles, project scale and the coordination you led.' },
      { id: 'ats', label: 'ATS & Structure', w: 16, hint: 'Standard headings, dates, contact line and a readable single flow.' },
      { id: 'sw', label: 'Software Evidence', w: 13, hint: 'Named tools tied to what you did with them.' },
      { id: 'proj', label: 'Project Evidence', w: 11, hint: 'Project types, sizes, stages and your role on each.' },
      { id: 'ach', label: 'Achievements', w: 10, hint: 'Outcomes with numbers: hours saved, clashes resolved, rework cut.' },
      { id: 'term', label: 'BIM Terminology', w: 8, hint: 'BEP, CDE, LOD, IFC, federated model, clash detection.' },
      { id: 'cert', label: 'Certifications & Education', w: 8, hint: 'Degrees, certifications and recent courses.' },
      { id: 'port', label: 'Portfolio', w: 7, hint: 'A link to work: portfolio site, drive folder or repository.' }
    ],
    publicProfiles: [
      { id: 'akshay-anand', name: 'Akshay Anand', mono: 'AA', disc: 'arc', role: 'Architecture', exp: 0, skills: ['Python'], software: [], city: '', real: true }
    ],
    nav: ['Home', 'Professionals', 'Resume builder', 'Discover', 'Check resume score', 'About us']
  };

  /* ---------- examples ---------- */
  const people = [
    { id: 'ex-mep-riyadh', name: 'MEP BIM coordinator', city: 'Riyadh', country: 'Saudi Arabia', disc: 'mep', exp: 7, open: false, software: ['Revit', 'Navisworks', 'AutoCAD'], skills: ['Clash detection', 'MEP coordination', 'Shop drawings', 'Builders work openings'], bio: 'Coordinates hospital and data-centre services models. Runs the weekly clash meeting and keeps the issue log honest.', stage: 'Mid career' },
    { id: 'ex-str-doha', name: 'Structural BIM modeller', city: 'Doha', country: 'Qatar', disc: 'str', exp: 4, open: true, software: ['Revit', 'Tekla Structures', 'Robot'], skills: ['Reinforcement detailing', 'Steel connections', 'IFC export'], bio: 'Models concrete and steel frames for mid-rise residential towers. Learning Dynamo for rebar schedules.', stage: 'Early career' },
    { id: 'ex-mgr-dubai', name: 'BIM manager', city: 'Dubai', country: 'UAE', disc: 'mgr', exp: 12, open: false, software: ['Revit', 'Navisworks', 'ACC', 'Solibri'], skills: ['BEP authoring', 'ISO 19650', 'CDE setup', 'Team leadership'], bio: 'Leads information management for a design consultancy. Writes the BEP before anyone opens Revit.', stage: 'Lead' },
    { id: 'ex-arc-london', name: 'Architectural BIM lead', city: 'London', country: 'UK', disc: 'arc', exp: 9, open: false, software: ['Revit', 'Rhino', 'Enscape'], skills: ['Design coordination', 'Family standards', 'Sheet setup'], bio: 'Looks after Revit standards for a residential practice and mentors part 1 students.', stage: 'Lead' },
    { id: 'ex-inf-mumbai', name: 'Infrastructure BIM engineer', city: 'Mumbai', country: 'India', disc: 'inf', exp: 5, open: true, software: ['Civil 3D', 'InfraWorks', 'Navisworks'], skills: ['Corridors', 'Alignments', 'Quantity take-off'], bio: 'Works on metro and highway packages. Interested in moving to the Gulf for rail work.', stage: 'Mid career' },
    { id: 'ex-cmp-manila', name: 'Computational designer', city: 'Manila', country: 'Philippines', disc: 'cmp', exp: 3, open: true, software: ['Dynamo', 'Grasshopper', 'Python'], skills: ['Automation', 'Data extraction', 'pyRevit'], bio: 'Builds the scripts the rest of the office uses. Happy to review your graph if you post it.', stage: 'Early career' },
    { id: 'ex-vdc-newyork', name: 'VDC engineer', city: 'New York', country: 'US', disc: 'vdc', exp: 6, open: false, software: ['Navisworks', 'Synchro', 'Revit'], skills: ['4D sequencing', 'Site logistics', 'Clash detection'], bio: 'Turns design models into construction sequences for a general contractor.', stage: 'Mid career' },
    { id: 'ex-fam-karachi', name: 'Revit family creator', city: 'Karachi', country: 'Pakistan', disc: 'arc', exp: 4, open: true, software: ['Revit', 'AutoCAD'], skills: ['Parametric families', 'Shared parameters', 'Type catalogues'], bio: 'Builds manufacturer families for a content studio. Strict about nested families and naming.', stage: 'Early career' },
    { id: 'ex-grad-cairo', name: 'Graduate architect', city: 'Cairo', country: 'Egypt', disc: 'arc', exp: 1, open: true, software: ['Revit', 'SketchUp'], skills: ['Modelling', 'Documentation'], bio: 'First year after graduation. Looking for a junior BIM modeller role and a mentor.', stage: 'Student or graduate' },
    { id: 'ex-fm-manama', name: 'Facilities BIM specialist', city: 'Manama', country: 'Bahrain', disc: 'fm', exp: 8, open: false, software: ['Revit', 'COBie tools', 'Power BI'], skills: ['COBie', 'Asset data', 'Digital twins'], bio: 'Hands over asset data to operators and checks that it survives the first year.', stage: 'Mid career' },
    { id: 'ex-crd-abudhabi', name: 'Navisworks coordinator', city: 'Abu Dhabi', country: 'UAE', disc: 'crd', exp: 6, open: true, software: ['Navisworks', 'Revit', 'BIM Collaborate Pro'], skills: ['Clash tests', 'Search sets', 'Coordination reports'], bio: 'Runs federated models for airport and mall projects.', stage: 'Mid career' },
    { id: 'ex-dt-sydney', name: 'Digital engineering lead', city: 'Sydney', country: 'Australia', disc: 'inf', exp: 14, open: false, software: ['Civil 3D', 'Revit', 'FME'], skills: ['Digital engineering', 'Data standards', 'Asset information requirements'], bio: 'Writes digital engineering requirements for transport clients.', stage: 'Lead' }
  ].map(p => Object.assign({ ex: true }, p));

  const companies = [
    { id: 'sample-engineering', name: 'Sample Engineering Ltd', mono: 'SE', type: 'MEP consultancy', city: 'Dubai', country: 'UAE', size: '200 to 500', about: 'Building services design for healthcare, data centres and hospitality across the GCC.', disc: 'mep' },
    { id: 'example-consultants', name: 'Example Consultants', mono: 'EC', type: 'Architecture and engineering', city: 'London', country: 'UK', size: '500 to 1,000', about: 'Multidisciplinary design consultancy working to ISO 19650 on public sector projects.', disc: 'arc' },
    { id: 'northfield-design', name: 'Northfield Design', mono: 'ND', type: 'Architecture practice', city: 'Doha', country: 'Qatar', size: '50 to 200', about: 'Residential and mixed-use architecture with an in-house BIM team.', disc: 'arc' },
    { id: 'sample-contracting', name: 'Sample Contracting Co', mono: 'SC', type: 'Main contractor', city: 'Riyadh', country: 'Saudi Arabia', size: '1,000 plus', about: 'Design and build contractor with a VDC department for giga-project packages.', disc: 'vdc' },
    { id: 'example-infra', name: 'Example Infrastructure Group', mono: 'EI', type: 'Infrastructure engineering', city: 'Mumbai', country: 'India', size: '1,000 plus', about: 'Rail, metro and highway design with a digital engineering practice.', disc: 'inf' },
    { id: 'demo-facilities', name: 'Demo Facilities Services', mono: 'DF', type: 'Facilities management', city: 'Manama', country: 'Bahrain', size: '200 to 500', about: 'Operates hospitals and campuses and wants better asset data at handover.', disc: 'fm' }
  ].map(c => Object.assign({ ex: true }, c));

  const jobs = [
    { id: 'j-mep-coord', title: 'MEP BIM Coordinator', co: 'sample-engineering', city: 'Dubai', country: 'UAE', type: 'Full-time', mode: 'On-site', level: 'Mid', disc: 'mep', days: 1, skills: ['Revit', 'Navisworks', 'Clash detection', 'MEP coordination', 'ISO 19650'], about: 'Coordinate mechanical, electrical and plumbing models for a 400-bed hospital. Run clash tests, chair the weekly coordination meeting and issue clash reports to trade leads.', duties: ['Federate discipline models weekly in Navisworks', 'Run and group clash tests by level and system', 'Track issues to closure in the coordination log', 'Check models against the BEP before each submission'] },
    { id: 'j-bim-manager', title: 'BIM Manager', co: 'example-consultants', city: 'London', country: 'UK', type: 'Full-time', mode: 'Hybrid', level: 'Lead', disc: 'mgr', days: 3, skills: ['ISO 19650', 'BEP authoring', 'CDE setup', 'Revit', 'Team leadership'], about: 'Own information management across three public sector projects. Write and maintain BEPs, set up the CDE and lead a team of six.', duties: ['Author pre- and post-appointment BEPs', 'Configure CDE workflows and naming', 'Audit models monthly', 'Mentor coordinators and modellers'] },
    { id: 'j-str-modeller', title: 'Structural BIM Modeller', co: 'northfield-design', city: 'Doha', country: 'Qatar', type: 'Full-time', mode: 'On-site', level: 'Junior', disc: 'str', days: 2, skills: ['Revit', 'Tekla Structures', 'Reinforcement detailing', 'IFC export'], about: 'Model concrete frames and produce reinforcement drawings for residential towers.', duties: ['Model structure from engineer sketches', 'Produce GA and reinforcement drawings', 'Export IFC for coordination'] },
    { id: 'j-vdc-engineer', title: 'VDC Engineer', co: 'sample-contracting', city: 'Riyadh', country: 'Saudi Arabia', type: 'Full-time', mode: 'On-site', level: 'Mid', disc: 'vdc', days: 4, skills: ['Navisworks', 'Synchro', '4D sequencing', 'Clash detection', 'Revit'], about: 'Build 4D sequences and site logistics models for a mixed-use package.', duties: ['Link programme activities to model elements', 'Produce weekly look-ahead visuals', 'Support constructability reviews'] },
    { id: 'j-civil-bim', title: 'Civil 3D BIM Engineer', co: 'example-infra', city: 'Mumbai', country: 'India', type: 'Full-time', mode: 'Hybrid', level: 'Mid', disc: 'inf', days: 6, skills: ['Civil 3D', 'Corridors', 'Alignments', 'Navisworks', 'Quantity take-off'], about: 'Deliver corridor models and drawings for a metro viaduct package.', duties: ['Build alignments, profiles and corridors', 'Extract quantities', 'Coordinate utilities with the MEP team'] },
    { id: 'j-family', title: 'Revit Family Creator (contract)', co: 'example-consultants', city: 'Remote', country: 'Any', type: 'Contract', mode: 'Remote', level: 'Mid', disc: 'arc', days: 5, skills: ['Revit', 'Parametric families', 'Shared parameters', 'Type catalogues'], about: 'Six-month contract to rebuild the practice family library to a new standard.', duties: ['Rebuild 150 families to the content standard', 'Write type catalogues', 'Test families in project templates'] },
    { id: 'j-dynamo', title: 'Computational BIM Specialist', co: 'sample-engineering', city: 'Dubai', country: 'UAE', type: 'Full-time', mode: 'Hybrid', level: 'Mid', disc: 'cmp', days: 8, skills: ['Dynamo', 'Python', 'Revit API', 'pyRevit', 'Revit'], about: 'Automate repetitive MEP documentation tasks and maintain the office script library.', duties: ['Build and document Dynamo graphs', 'Write pyRevit tools', 'Train modellers on automation'] },
    { id: 'j-fm-data', title: 'Asset Information Specialist', co: 'demo-facilities', city: 'Manama', country: 'Bahrain', type: 'Full-time', mode: 'On-site', level: 'Senior', disc: 'fm', days: 9, skills: ['COBie', 'Asset data', 'Revit', 'Power BI'], about: 'Check handover data from contractors and load it into the CAFM system.', duties: ['Validate COBie deliveries', 'Map asset data to the CAFM', 'Report data quality to the client'] },
    { id: 'j-junior-arc', title: 'Junior BIM Modeller (Architecture)', co: 'northfield-design', city: 'Doha', country: 'Qatar', type: 'Full-time', mode: 'On-site', level: 'Junior', disc: 'arc', days: 11, skills: ['Revit', 'Documentation', 'AutoCAD'], about: 'A first BIM role for a recent graduate, with a structured training plan.', duties: ['Model and document residential units', 'Maintain views and sheets', 'Learn the office standards'] },
    { id: 'j-crd-airport', title: 'Senior BIM Coordinator', co: 'sample-contracting', city: 'Abu Dhabi', country: 'UAE', type: 'Contract', mode: 'On-site', level: 'Senior', disc: 'crd', days: 13, skills: ['Navisworks', 'Revit', 'Clash detection', 'BIM Collaborate Pro', 'Search sets'], about: 'Lead coordination of a terminal fit-out across six trade contractors.', duties: ['Run federated clash tests', 'Chair coordination meetings', 'Sign off zones for fabrication'] }
  ].map(j => Object.assign({ ex: true }, j));

  const groups = [
    { id: 'revit', name: 'Revit users', kind: 'Software', desc: 'Families, templates, views and everything that makes Revit behave.', members: ['ex-arc-london', 'ex-fam-karachi', 'ex-grad-cairo', 'ex-str-doha', 'ex-mep-riyadh'], rules: 'Post the Revit version with your question. Share files without client data.' },
    { id: 'navisworks', name: 'Navisworks and clash coordination', kind: 'Software', desc: 'Clash tests, search sets, viewpoints and coordination reports.', members: ['ex-crd-abudhabi', 'ex-mep-riyadh', 'ex-vdc-newyork'], rules: 'Screenshots over descriptions. Strip project names from shared reports.' },
    { id: 'dynamo', name: 'Dynamo and Python', kind: 'Software', desc: 'Graphs, packages, pyRevit and the Revit API.', members: ['ex-cmp-manila', 'ex-str-doha'], rules: 'Post your graph or code with the error message. Name the packages you use.' },
    { id: 'civil3d', name: 'Civil 3D and infrastructure', kind: 'Software', desc: 'Surfaces, corridors, pipe networks and civil deliverables.', members: ['ex-inf-mumbai', 'ex-dt-sydney'], rules: 'Say which country standard you design to.' },
    { id: 'mep', name: 'MEP BIM', kind: 'Discipline', desc: 'Services modelling, coordination, builders work and shop drawings.', members: ['ex-mep-riyadh', 'ex-crd-abudhabi'], rules: 'Tag the system: HVAC, plumbing, electrical, fire.' },
    { id: 'structural', name: 'Structural BIM', kind: 'Discipline', desc: 'Concrete, steel, rebar and links to analysis.', members: ['ex-str-doha'], rules: 'Say whether you model in Revit or Tekla.' },
    { id: 'iso19650', name: 'ISO 19650 and information management', kind: 'Topic', desc: 'BEPs, CDEs, naming, status codes and appointments.', members: ['ex-mgr-dubai', 'ex-dt-sydney', 'ex-arc-london'], rules: 'Quote the clause when you can. National annexes differ: say which one.' },
    { id: 'openbim', name: 'IFC and OpenBIM', kind: 'Topic', desc: 'IFC export settings, schemas, IDS and open exchange.', members: ['ex-dt-sydney', 'ex-cmp-manila'], rules: 'Name the IFC version and the exporting software.' },
    { id: 'digital-twins', name: 'Digital twins and facilities', kind: 'Topic', desc: 'COBie, asset data, handover and operations.', members: ['ex-fm-manama'], rules: 'Keep client asset data out of posts.' },
    { id: 'gcc', name: 'GCC BIM network', kind: 'Region', desc: 'UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait: projects, standards and hiring.', members: ['ex-mep-riyadh', 'ex-mgr-dubai', 'ex-str-doha', 'ex-crd-abudhabi', 'ex-fm-manama'], rules: 'Hiring posts must name the company and the city.' },
    { id: 'south-asia', name: 'South Asia BIM network', kind: 'Region', desc: 'India, Pakistan, Bangladesh and Sri Lanka: work, study and moving abroad.', members: ['ex-inf-mumbai', 'ex-fam-karachi'], rules: 'No paid visa or agency offers.' },
    { id: 'first-jobs', name: 'Students and first jobs', kind: 'Career stage', desc: 'Portfolios, interviews, first BIM roles and finding a mentor.', members: ['ex-grad-cairo', 'ex-str-doha'], rules: 'Every question is welcome here. Be kind to people starting out.' },
    { id: 'leads', name: 'BIM managers and leads', kind: 'Career stage', desc: 'Running teams, writing standards and talking to clients.', members: ['ex-mgr-dubai', 'ex-arc-london', 'ex-dt-sydney'], rules: 'Share the approach, not the client.' }
  ];

  /* times are Gulf Standard Time (UTC+4); day is relative to today */
  const events = [
    { id: 'e-clash-clinic', title: 'Clash test clinic: bring your Navisworks file', kind: 'Clinic', group: 'navisworks', day: 2, h: 19, m: 0, mins: 60, where: 'Online', host: 'ex-crd-abudhabi', about: 'Share a federated model (or a screenshot of your test setup) and get live feedback on search sets, tolerances and grouping.', seats: 40 },
    { id: 'e-iso-webinar', title: 'Writing a BEP your client will actually read', kind: 'Webinar', group: 'iso19650', day: 5, h: 18, m: 0, mins: 75, where: 'Online', host: 'ex-mgr-dubai', about: 'A walk through a pre-appointment BEP, section by section, with the parts that get skipped and why they matter.', seats: 300 },
    { id: 'e-dynamo-workshop', title: 'Dynamo for documentation: three graphs in ninety minutes', kind: 'Workshop', group: 'dynamo', day: 9, h: 17, m: 30, mins: 90, where: 'Online', host: 'ex-cmp-manila', about: 'Build graphs that renumber sheets, rename views from Excel and place tags. Bring Revit and Dynamo installed.', seats: 60 },
    { id: 'e-dubai-meetup', title: 'Dubai BIM meetup: coordination stories', kind: 'Meetup', group: 'gcc', day: 12, h: 19, m: 0, mins: 120, where: 'Dubai, venue shared with registered members', host: 'ex-mgr-dubai', about: 'Three short talks from coordinators, then time to meet people who do the same job across the street.', seats: 80 },
    { id: 'e-portfolio-review', title: 'Portfolio review for first BIM jobs', kind: 'Clinic', group: 'first-jobs', day: 16, h: 16, m: 0, mins: 60, where: 'Online', host: 'ex-arc-london', about: 'Send your portfolio link and get honest notes on what hiring managers look for in a junior modeller.', seats: 25 },
    { id: 'e-ifc-webinar', title: 'IFC export settings that survive the round trip', kind: 'Webinar', group: 'openbim', day: 20, h: 13, m: 0, mins: 60, where: 'Online', host: 'ex-dt-sydney', about: 'Property sets, coordinates and classification mapping from Revit and Tekla to IFC 4.', seats: 300 },
    { id: 'e-riyadh-site', title: 'Riyadh site visit: VDC on a live project', kind: 'Meetup', group: 'gcc', day: 27, h: 9, m: 30, mins: 180, where: 'Riyadh, site address shared with registered members', host: 'ex-mep-riyadh', about: 'A guided look at how a contractor uses models on site. PPE required.', seats: 20 },
    { id: 'e-revit-families', title: 'Nested families without the pain', kind: 'Workshop', group: 'revit', day: -6, h: 18, m: 0, mins: 90, where: 'Online', host: 'ex-fam-karachi', about: 'Shared versus non-shared nesting, parameter association and type catalogues.', seats: 60 }
  ].map(e => Object.assign({ ex: true }, e));

  const questions = [
    { id: 'q-shared-coords', title: 'Architectural and structural models land 3 m apart when linked. How do I fix shared coordinates?', cat: 'Revit', level: 'Intermediate', by: 'ex-grad-cairo', ago: 180, views: 214, votes: 12, body: 'Both models were started from different templates. When I link the structure into the architecture with Auto, Origin to Origin the grids line up, but with By Shared Coordinates they are 3 m apart and rotated. Which file should own the coordinates?', tags: ['Revit', 'Coordinates', 'Linking'] },
    { id: 'q-clash-group', title: 'Best way to group Navisworks clashes by level for the weekly report?', cat: 'Navisworks', level: 'Intermediate', by: 'ex-mep-riyadh', ago: 420, views: 166, votes: 9, body: 'Our duct versus beam test returns around 900 clashes and most are the same problem repeated. The client wants a report grouped by level. What do you do before exporting?', tags: ['Navisworks', 'Clash detection', 'Reports'] },
    { id: 'q-iso-fields', title: 'ISO 19650 naming: what goes in Volume/System and what goes in Level/Location?', cat: 'ISO 19650', level: 'Beginner', by: 'ex-str-doha', ago: 1300, views: 402, votes: 15, body: 'Our project uses the UK National Annex naming. I keep mixing up the volume and the level fields. What are ZZ and XX for?', tags: ['ISO 19650', 'Naming', 'CDE'] },
    { id: 'q-dynamo-rename', title: 'Rename 300 views from an Excel list with Dynamo', cat: 'Dynamo', level: 'Intermediate', by: 'ex-arc-london', ago: 2600, views: 131, votes: 6, body: 'I have the old and new names in two Excel columns. What is the simplest graph to rename the views in Revit?', tags: ['Dynamo', 'Excel', 'Views'] },
    { id: 'q-civil-ifc', title: 'Civil 3D corridor to IFC for coordination in Revit: what keeps the solids?', cat: 'Civil 3D', level: 'Advanced', by: 'ex-inf-mumbai', ago: 95, views: 38, votes: 2, body: 'Exporting the corridor to IFC loses most of the solids. Should I extract corridor solids first, and which IFC version works best for linking into Revit?', tags: ['Civil 3D', 'IFC', 'Corridors'] },
    { id: 'q-lod-tender', title: 'What LOD should MEP models reach at tender stage?', cat: 'MEP BIM', level: 'Beginner', by: 'ex-grad-cairo', ago: 3900, views: 289, votes: 8, body: 'The employer requirements say "LOD 300 at tender" but the engineer says sizes are still changing. Is that normal?', tags: ['LOD', 'MEP', 'Tender'] },
    { id: 'q-borrowed', title: '"Can\'t edit the element until another user relinquishes it" when nobody is in the model', cat: 'Revit', level: 'Intermediate', by: 'ex-str-doha', ago: 5200, views: 177, votes: 7, body: 'A colleague left for the day and I cannot move walls she touched. She is not in the file. How do I get the elements back?', tags: ['Revit', 'Worksharing'] },
    { id: 'q-tekla-ifc', title: 'Tekla IFC lands at the wrong elevation in Navisworks', cat: 'Tekla', level: 'Advanced', by: 'ex-crd-abudhabi', ago: 60, views: 21, votes: 1, body: 'The steel model sits 120 m below everything else after IFC export. Which location setting in the IFC export dialog should I use?', tags: ['Tekla', 'IFC', 'Coordinates'] },
    { id: 'q-interview', title: 'How should I prepare for a BIM coordinator interview in the GCC?', cat: 'BIM Coordination', level: 'Beginner', by: 'ex-inf-mumbai', ago: 7000, views: 512, votes: 18, body: 'I have five years in Civil 3D in India and an interview next week for a coordinator role in Dubai. What will they ask?', tags: ['Career', 'Interviews', 'GCC'] },
    { id: 'q-xref', title: 'AutoCAD XREFs break every time we move the project folder', cat: 'AutoCAD', level: 'Beginner', by: 'ex-fam-karachi', ago: 8800, views: 143, votes: 4, body: 'All references show "Not found" after we copy the folder to the server.', tags: ['AutoCAD', 'XREF'] }
  ].map(q => Object.assign({ ex: true }, q));

  const answers = [
    { id: 'a1', q: 'q-shared-coords', by: 'ex-mgr-dubai', ago: 150, votes: 14, accepted: true, body: 'Pick one model to own the site position, usually the architectural model or a separate site model. In that model place the survey point where the survey says it is.\n\nThen open the structural model and use Manage > Coordinates > Acquire Coordinates and pick the architectural link (linked Origin to Origin so the geometry already lines up). Save, and when asked, save the new position back.\n\nFrom then on link every model with Auto, By Shared Coordinates. Write the owner of the coordinates into the BEP so nobody publishes a second set.' },
    { id: 'a2', q: 'q-shared-coords', by: 'ex-arc-london', ago: 120, votes: 3, body: 'One more check: make sure nobody unclipped and moved the survey point in the structural file before you acquire. If they did, the acquire will look right and the next link will drift again.' },
    { id: 'a3', q: 'q-clash-group', by: 'ex-crd-abudhabi', ago: 380, votes: 10, accepted: true, body: 'Tighten the test before you group: use search sets per system instead of whole files, and set a tolerance so touching insulation is not reported.\n\nThen in Clash Detective > Results, show the Grid Location column. It gives the nearest grid intersection and the level. Sort by it, select the rows for one level and choose Group. Name groups by level and system.\n\nIn the Report tab pick HTML (Tabular) and include group headers. The client gets one line per real problem with the clashes under it.' },
    { id: 'a4', q: 'q-iso-fields', by: 'ex-mgr-dubai', ago: 1200, votes: 16, accepted: true, body: 'In the UK National Annex the fields run Project, Originator, Volume or System, Level or Location, Type, Role, Number.\n\nVolume or System is the spatial or functional break-up of the project: a building, a zone, a system. Level or Location is the floor or location inside it.\n\nZZ means the file covers several of them. XX means none applies. For a whole-building model that is not split by floor you would use ZZ in the level field.' },
    { id: 'a5', q: 'q-dynamo-rename', by: 'ex-cmp-manila', ago: 2400, votes: 7, accepted: true, body: 'Read the sheet with Data.ImportExcel (or Data.OpenXMLImportExcel in newer versions), take the two columns, then get all views with Categories > Views and Element.Name.\n\nMatch old names to the list with List.IndexOf, filter out views not on the list, and use Element.SetParameterByName with the parameter "View Name" and the new names.\n\nRun it on a copy first: view names must be unique or the set fails for that view.' },
    { id: 'a6', q: 'q-lod-tender', by: 'ex-mep-riyadh', ago: 3500, votes: 9, accepted: true, body: 'Yes, it is common. LOD is a contract definition, so the BEP and the model element table should say what each element needs at each stage. At tender, main routes and plant are usually sized and placed (close to LOD 300) while final hangers, fittings and builders work are not.\n\nAsk for the element table and agree it in writing. "LOD 300 for everything" rarely matches what the design team can deliver.' },
    { id: 'a7', q: 'q-borrowed', by: 'ex-arc-london', ago: 5000, votes: 8, accepted: true, body: 'Elements stay borrowed until the borrower synchronises with Relinquish All Mine checked, even if they closed the file. Ask her to open it, Synchronise with Central and relinquish, or to use Relinquish All Mine from the Collaborate tab.\n\nIf she cannot get to her computer, nobody else can release them for her. The fallback is to open the central with Detach from Central, save it as a new central and have everyone make fresh local copies.\n\nPrevent it by keeping the relinquish options ticked in the Synchronise with Central dialog.' },
    { id: 'a8', q: 'q-interview', by: 'ex-mgr-dubai', ago: 6500, votes: 12, body: 'Expect three things: a walk through a federated model you coordinated, how you run a clash meeting, and the standards you have worked to. Prepare one story with numbers.\n\nRead the client standard most used in the city you are applying to and say how your Civil 3D work maps to it. Coordinators who understand infrastructure are rare in building teams.' },
    { id: 'a9', q: 'q-interview', by: 'ex-crd-abudhabi', ago: 6100, votes: 6, accepted: true, body: 'They will probably give you a Navisworks file and ask you to set up a test. Practise building search sets and a clash matrix before the day. Know the difference between hard, clearance and duplicate clashes.' },
    { id: 'a10', q: 'q-xref', by: 'ex-arc-london', ago: 8600, votes: 5, accepted: true, body: 'Your references use full paths. Open the External References palette, select the references, right-click and choose Change Path Type > Make Relative. New references default to relative paths when the host drawing is saved first.' }
  ].map(a => Object.assign({ ex: true }, a));

  const posts = [
    { id: 'p1', by: 'ex-mgr-dubai', kind: 'Resource', ago: 35, group: 'iso19650', body: 'Shared our pre-appointment BEP outline in the resource library. It is the one we send with every bid. Section 6 (information protocol) is where most teams cut corners.', file: 'pre-appointment-BEP-outline.docx', likes: 24 },
    { id: 'p2', by: 'ex-cmp-manila', kind: 'Win', ago: 140, group: 'dynamo', body: 'Our sheet renumbering graph is now used on every project in the office. It took two weekends and saved the documentation team a full day per issue.', likes: 41 },
    { id: 'p3', by: 'ex-crd-abudhabi', kind: 'Hiring', ago: 300, group: 'gcc', body: 'We are looking for two Navisworks coordinators for an airport fit-out in Abu Dhabi. Contract, on site. The role is in the jobs board with the full description.', link: 'job.html?id=j-crd-airport', likes: 15 },
    { id: 'p4', by: 'ex-grad-cairo', kind: 'Ask', ago: 520, group: 'first-jobs', body: 'Is it better to show five small projects or one complete building in a junior BIM portfolio? Getting mixed advice.', likes: 9 },
    { id: 'p5', by: 'ex-fm-manama', kind: 'Insight', ago: 1440, group: 'digital-twins', body: 'Half the COBie we receive fails on the same three fields: serial number, warranty start and installation date. If you deliver handover data, check those first.', likes: 33 },
    { id: 'p6', by: 'ex-inf-mumbai', kind: 'Referral', ago: 2100, group: 'south-asia', body: 'Moving to rail projects in the Gulf next year. If anyone has worked with a corridor-heavy BIM team there, I would love a short call.', likes: 7 },
    { id: 'p7', by: 'ex-arc-london', kind: 'Insight', ago: 2900, group: 'revit', body: 'Small habit that saves us every week: we add the Revit version to every family file name in the library. No more surprise upgrades on open.', likes: 28 }
  ].map(p => Object.assign({ ex: true }, p));

  const comments = [
    { id: 'c1', post: 'p1', by: 'ex-arc-london', ago: 20, body: 'Thank you. Section 6 is exactly where our last audit failed.' },
    { id: 'c2', post: 'p2', by: 'ex-str-doha', ago: 120, body: 'Would you share the graph in the Dynamo group?' },
    { id: 'c3', post: 'p4', by: 'ex-arc-london', ago: 480, body: 'One complete building. Show the sheets, the families you made and one problem you solved.' },
    { id: 'c4', post: 'p5', by: 'ex-mgr-dubai', ago: 1300, body: 'Adding this to our QA checklist.' }
  ].map(c => Object.assign({ ex: true }, c));

  const challenges = [
    { id: 'ch-family', title: 'Parametric window family in a day', cat: 'Revit Family Creation', level: 'Intermediate', software: 'Revit', start: -10, end: 4, brief: 'Build a casement window family with width, height, sill and number of panes driven by parameters and a type catalogue. Judged on flexibility, file size and naming.', rules: ['One .rfa file, Revit 2024 or later', 'No imported CAD geometry', 'Include at least three types'], prize: 'Badge and 300 points', entries: [ { by: 'ex-fam-karachi', title: 'Four-pane casement with nested sash', votes: 21 }, { by: 'ex-grad-cairo', title: 'Simple casement with type catalogue', votes: 12 }, { by: 'ex-arc-london', title: 'Window with flexible mullions', votes: 17 } ] },
    { id: 'ch-clash', title: 'Find the real clashes', cat: 'Navisworks Clash Detection', level: 'Advanced', software: 'Navisworks', start: -3, end: 11, brief: 'A federated model with 1,200 reported clashes. Set up tests and groups so the report shows only the problems that need a decision.', rules: ['Submit the NWF and an HTML report', 'Explain your tolerances', 'Maximum 40 groups'], prize: 'Badge and 400 points', entries: [ { by: 'ex-crd-abudhabi', title: '31 groups by level and system', votes: 14 }, { by: 'ex-mep-riyadh', title: 'Search-set matrix with clearance tests', votes: 11 } ] },
    { id: 'ch-dynamo', title: 'Automate room data sheets', cat: 'Dynamo Automation', level: 'Intermediate', software: 'Dynamo', start: 8, end: 22, brief: 'Write a graph that exports room parameters and their contents to a formatted Excel sheet per room.', rules: ['Dynamo 2.x, document every package', 'Must run on the provided sample model'], prize: 'Badge and 300 points', entries: [] },
    { id: 'ch-ifc', title: 'Clean IFC export', cat: 'Digital Twin & Data', level: 'Beginner', software: 'Any', start: -40, end: -26, brief: 'Export a small building to IFC 4 with correct classification and property sets.', rules: ['IFC 4 Reference View', 'Uniclass classification'], prize: 'Badge and 200 points', entries: [ { by: 'ex-dt-sydney', title: 'Uniclass mapped with custom property sets', votes: 19 }, { by: 'ex-str-doha', title: 'Tekla and Revit merged export', votes: 8 } ] },
    { id: 'ch-mep', title: 'Plant room in 3 hours', cat: 'MEP Modeling', level: 'Advanced', software: 'Revit', start: -70, end: -56, brief: 'Model a chilled water plant room from a schematic, coordinated and ready for shop drawings.', rules: ['Revit MEP systems must be connected', 'Include access zones'], prize: 'Badge and 400 points', entries: [ { by: 'ex-mep-riyadh', title: 'Plant room with maintenance zones', votes: 23 } ] }
  ].map(c => Object.assign({ ex: true }, c));

  const paths = [
    { id: 'lp-revit-start', cat: 'revit-fundamentals', title: 'Revit from the first view to the first sheet', level: 'Beginner', hours: 6, lessons: ['Interface, project browser and properties', 'Levels, grids and views', 'Walls, floors, roofs and openings', 'Loadable and system families', 'Annotation, tags and schedules', 'Sheets, title blocks and printing'] },
    { id: 'lp-worksharing', cat: 'advanced-revit', title: 'Worksharing that does not break on Friday', level: 'Intermediate', hours: 4, lessons: ['Central and local models', 'Worksets and element borrowing', 'Synchronise and relinquish habits', 'Detach, audit and compact'] },
    { id: 'lp-navis', cat: 'navisworks', title: 'Running a coordination cycle in Navisworks', level: 'Intermediate', hours: 5, lessons: ['Appending and federating models', 'Selection and search sets', 'Clash tests, rules and tolerances', 'Grouping, assigning and statuses', 'Reports and the coordination meeting'] },
    { id: 'lp-dynamo', cat: 'dynamo', title: 'Dynamo for people who hate repetition', level: 'Beginner', hours: 5, lessons: ['Nodes, wires and lists', 'Selecting Revit elements', 'Reading and writing Excel', 'Setting parameters in bulk', 'Packages and Python nodes'] },
    { id: 'lp-civil', cat: 'civil3d', title: 'Corridors and quantities in Civil 3D', level: 'Intermediate', hours: 6, lessons: ['Surfaces from survey data', 'Alignments and profiles', 'Assemblies and subassemblies', 'Corridor modelling', 'Quantity take-off and IFC'] },
    { id: 'lp-mep', cat: 'mep', title: 'MEP coordination for modellers', level: 'Intermediate', hours: 5, lessons: ['Systems and connectors', 'Routing preferences', 'Space for maintenance and access', 'Builders work openings', 'Shop drawing preparation'] },
    { id: 'lp-iso', cat: 'iso19650', title: 'ISO 19650 in plain words', level: 'Beginner', hours: 3, lessons: ['Why the series exists', 'Appointing and appointed parties', 'Information requirements: OIR, AIR, PIR, EIR', 'The CDE: WIP, shared, published, archived', 'Naming and status codes'] },
    { id: 'lp-ifc', cat: 'openbim', title: 'IFC exports that other teams can use', level: 'Intermediate', hours: 3, lessons: ['IFC schemas and model view definitions', 'Mapping categories to IFC classes', 'Property sets and classification', 'Coordinates and checking the export'] },
    { id: 'lp-manager', cat: 'management', title: 'From coordinator to BIM manager', level: 'Advanced', hours: 4, lessons: ['Writing a BEP', 'Model audits and KPIs', 'Running the information team', 'Talking to clients about information'] }
  ].map(p => Object.assign({ ex: true }, p));

  const assessments = [
    { id: 'as-revit', title: 'Revit essentials check', cat: 'revit-fundamentals', minutes: 8, qs: [
      { q: 'Which family type is created and edited only inside a project, such as walls and floors?', o: ['Loadable family', 'System family', 'In-place family template', 'Nested family'], a: 1 },
      { q: 'Which command fixes a linked model to the host using shared coordinates?', o: ['Acquire Coordinates', 'Specify Coordinates at Point', 'Rotate Project North', 'Relocate Project'], a: 0 },
      { q: 'What does the keyboard shortcut VV open?', o: ['View Range', 'Visibility/Graphic Overrides', 'View Templates', 'Visual Style'], a: 1 },
      { q: 'In worksharing, what returns borrowed elements to the central model?', o: ['Save As', 'Reload Latest', 'Synchronise with Relinquish', 'Audit'], a: 2 },
      { q: 'Which file extension is a Revit family?', o: ['.rvt', '.rte', '.rfa', '.rft'], a: 2 },
      { q: 'Where do you control the cut plane of a plan view?', o: ['View Range', 'Crop Region', 'Scope Box', 'Underlay'], a: 0 }
    ] },
    { id: 'as-iso', title: 'ISO 19650 essentials', cat: 'iso19650', minutes: 8, qs: [
      { q: 'In the CDE, which state holds information the task team is still developing?', o: ['Shared', 'Work in progress', 'Published', 'Archived'], a: 1 },
      { q: 'Which document sets out how the delivery team will manage information on an appointment?', o: ['AIR', 'BEP', 'OIR', 'MIDP only'], a: 1 },
      { q: 'Which requirement is about information needed to operate the asset?', o: ['AIR', 'EIR', 'PIR', 'TIDP'], a: 0 },
      { q: 'ISO 19650-2 covers which phase?', o: ['Operation', 'Delivery', 'Security', 'Health and safety'], a: 1 },
      { q: 'What is the MIDP?', o: ['A model audit report', 'The master information delivery plan', 'A clash matrix', 'A file naming field'], a: 1 }
    ] },
    { id: 'as-navis', title: 'Coordination with Navisworks', cat: 'navisworks', minutes: 6, qs: [
      { q: 'Which clash type checks that objects keep a minimum distance apart?', o: ['Hard', 'Clearance', 'Duplicates', 'Hard (Conservative)'], a: 1 },
      { q: 'Which file type keeps links to the source models so it updates when they change?', o: ['NWD', 'NWC', 'NWF', 'IFC'], a: 2 },
      { q: 'What lets a clash test use the same objects every week even when models change?', o: ['Viewpoints', 'Search sets', 'Redlines', 'Animations'], a: 1 },
      { q: 'Which clash type finds the same object modelled twice?', o: ['Duplicates', 'Clearance', 'Hard', 'Compound'], a: 0 },
      { q: 'Which tool links model elements to a programme for 4D?', o: ['TimeLiner', 'Quantification', 'Clash Detective', 'Animator'], a: 0 }
    ] }
  ].map(a => Object.assign({ ex: true }, a));

  const resources = [
    { id: 'r-bep', title: 'Pre-appointment BEP outline', cat: 'BEP templates', software: 'Any', ftype: 'DOCX', size: '84 KB', by: 'ex-mgr-dubai', days: 1, downloads: 312, rating: 4.7, ratings: 38, desc: 'Section headings and prompts for a pre-appointment BEP aligned with ISO 19650-2.' },
    { id: 'r-qaqc', title: 'Model QA checklist before each submission', cat: 'QA/QC checklists', software: 'Revit', ftype: 'XLSX', size: '46 KB', by: 'ex-arc-london', days: 4, downloads: 268, rating: 4.5, ratings: 29, desc: 'Forty checks for warnings, naming, worksets, levels and views before a model leaves the team.' },
    { id: 'r-rename', title: 'Rename views from Excel', cat: 'Dynamo scripts', software: 'Dynamo', ftype: 'DYN', size: '38 KB', by: 'ex-cmp-manila', days: 6, downloads: 190, rating: 4.8, ratings: 22, desc: 'The graph from the Q&A answer, documented, with a sample spreadsheet.' },
    { id: 'r-window', title: 'Parametric casement window', cat: 'Revit families', software: 'Revit', ftype: 'RFA', size: '420 KB', by: 'ex-fam-karachi', days: 9, downloads: 401, rating: 4.6, ratings: 51, desc: 'Width, height, sill and panes driven by parameters with a type catalogue.' },
    { id: 'r-template', title: 'MEP project template starter', cat: 'BIM templates', software: 'Revit', ftype: 'RTE', size: '6.2 MB', by: 'ex-mep-riyadh', days: 12, downloads: 155, rating: 4.2, ratings: 17, desc: 'Systems, filters and view templates for HVAC, plumbing and electrical.' },
    { id: 'r-clashlog', title: 'Clash issue log with status tracking', cat: 'Excel automation tools', software: 'Excel', ftype: 'XLSM', size: '120 KB', by: 'ex-crd-abudhabi', days: 15, downloads: 233, rating: 4.4, ratings: 26, desc: 'Imports Navisworks HTML reports and tracks each issue to closure.' },
    { id: 'r-transmittal', title: 'Drawing transmittal and register', cat: 'Project documentation templates', software: 'Excel', ftype: 'XLSX', size: '58 KB', by: 'ex-mgr-dubai', days: 20, downloads: 98, rating: 4.1, ratings: 9, desc: 'Register with revisions, status codes and a printable transmittal.' },
    { id: 'r-ifc-house', title: 'Two-storey house, IFC 4 sample', cat: 'IFC sample models', software: 'Any', ftype: 'IFC', size: '3.4 MB', by: 'ex-dt-sydney', days: 26, downloads: 176, rating: 4.3, ratings: 14, desc: 'Small model with classification and property sets for testing viewers and checkers.' }
  ].map(r => Object.assign({ ex: true }, r));

  const threads = [
    { id: 't1', with: 'ex-arc-london', msgs: [ { me: false, ago: 2900, body: 'Saw your question about portfolios. Happy to look at yours before the review session if you send the link.' } ] },
    { id: 't2', with: 'ex-crd-abudhabi', msgs: [ { me: false, ago: 300, body: 'The airport role is still open. Send me your Navisworks experience if you are interested.' } ] }
  ].map(t => Object.assign({ ex: true }, t));

  /* ---------- reference data used by the tools (real, not examples) ---------- */
  const terms = [
    ['BIM', 'Building Information Modelling', 'Process', 'Creating and managing information about a built asset through its life, using shared digital models.', ['CDE', 'Federated model']],
    ['BEP', 'BIM Execution Plan', 'Process', 'The plan that explains how a delivery team will manage information on an appointment: roles, standards, software, exchanges and checks.', ['EIR', 'MIDP']],
    ['EIR', 'Exchange Information Requirements', 'ISO 19650', 'What the appointing party needs from an appointed party, and when, on a specific appointment.', ['BEP', 'AIR']],
    ['OIR', 'Organisational Information Requirements', 'ISO 19650', 'Information an organisation needs for its own business goals.', ['AIR', 'PIR']],
    ['AIR', 'Asset Information Requirements', 'ISO 19650', 'Information needed to operate and maintain an asset.', ['OIR', 'COBie']],
    ['PIR', 'Project Information Requirements', 'ISO 19650', 'Information needed to answer the client\'s key decisions during a project.', ['EIR']],
    ['MIDP', 'Master Information Delivery Plan', 'ISO 19650', 'The combined plan of every information container the delivery team will produce, with dates and responsibilities.', ['TIDP', 'BEP']],
    ['TIDP', 'Task Information Delivery Plan', 'ISO 19650', 'One task team\'s schedule of information containers. TIDPs roll up into the MIDP.', ['MIDP']],
    ['CDE', 'Common Data Environment', 'ISO 19650', 'The agreed source of information for a project, with states for work in progress, shared, published and archived.', ['Status code', 'Information container']],
    ['Status code', 'Suitability code', 'ISO 19650', 'A code on an information container that says what it may be used for, such as S2 suitable for information.', ['CDE']],
    ['Information container', 'Information container', 'ISO 19650', 'Any named set of information you can retrieve: a model, a drawing, a schedule or a document.', ['CDE']],
    ['LOD', 'Level of Development', 'Modelling', 'How far an element\'s geometry and information can be relied on, usually set out per element and stage in an element table.', ['LOI', 'LOIN']],
    ['LOI', 'Level of Information', 'Modelling', 'The non-graphical data attached to a model element.', ['LOD', 'LOIN']],
    ['LOIN', 'Level of Information Need', 'Modelling', 'A framework (EN 17412-1) for defining exactly the geometry, information and documentation needed for a purpose.', ['LOD', 'LOI']],
    ['Federated model', 'Federated model', 'Coordination', 'Several discipline models combined, without merging, to review and coordinate them together.', ['Clash detection', 'NWF']],
    ['Clash detection', 'Clash detection', 'Coordination', 'Automatic checking of a federated model for objects that intersect or come too close.', ['Hard clash', 'Soft clash']],
    ['Hard clash', 'Hard clash', 'Coordination', 'Two objects occupy the same space, such as a duct through a beam.', ['Soft clash']],
    ['Soft clash', 'Clearance clash', 'Coordination', 'An object sits inside another\'s required clearance, such as maintenance space around plant.', ['Hard clash']],
    ['Workflow clash', '4D clash', 'Coordination', 'A clash in time: work scheduled that conflicts with another activity or delivery.', ['4D']],
    ['4D', '4D BIM', 'Construction', 'Linking model elements to the construction programme to simulate the sequence.', ['5D']],
    ['5D', '5D BIM', 'Construction', 'Linking model elements to cost to support estimating and cost control.', ['4D', 'QTO']],
    ['QTO', 'Quantity take-off', 'Construction', 'Measuring quantities from a model for estimating and procurement.', ['5D']],
    ['IFC', 'Industry Foundation Classes', 'OpenBIM', 'The open schema (ISO 16739) for exchanging building and infrastructure models between software.', ['IDS', 'MVD']],
    ['IDS', 'Information Delivery Specification', 'OpenBIM', 'A computer-readable way to state which IFC entities and properties a model must contain.', ['IFC']],
    ['MVD', 'Model View Definition', 'OpenBIM', 'A subset of the IFC schema for a particular exchange, such as Reference View.', ['IFC']],
    ['BCF', 'BIM Collaboration Format', 'OpenBIM', 'An open format for exchanging issues and viewpoints between BIM tools without sending the model.', ['IFC']],
    ['COBie', 'Construction Operations Building information exchange', 'Operations', 'A structured spreadsheet format for handing over asset data to operators.', ['AIR']],
    ['Digital twin', 'Digital twin', 'Operations', 'A digital representation of an asset kept up to date with data from the real one.', ['COBie']],
    ['Shared coordinates', 'Shared coordinates', 'Modelling', 'A coordinate system common to all linked models so they share a real-world position.', ['Survey point']],
    ['Survey point', 'Survey point', 'Modelling', 'The Revit point that ties the model to a real-world coordinate system.', ['Shared coordinates']],
    ['Workset', 'Workset', 'Modelling', 'A collection of elements in a workshared Revit model that can be loaded, hidden or owned separately.', ['Central model']],
    ['Central model', 'Central model', 'Modelling', 'The master Revit file in worksharing. Users edit local copies and synchronise to it.', ['Workset']],
    ['RACI', 'Responsible, Accountable, Consulted, Informed', 'Process', 'A matrix that sets out who does, owns, advises on and is told about each task.', ['BEP']],
    ['VDC', 'Virtual Design and Construction', 'Construction', 'Using models and process together to plan and manage construction.', ['4D']]
  ].map(t => ({ id: t[0], abbr: t[0], name: t[1], cat: t[2], def: t[3], related: t[4] }));

  const lod = [
    { v: '100', name: 'Conceptual', def: 'The element may be shown with a symbol or generic shape. Area, height, volume or location may be estimated from it, but nothing else can be relied on.', eg: 'A mass for the building envelope; an approximate plant room area.' },
    { v: '200', name: 'Approximate geometry', def: 'The element is a generic placeholder with approximate size, shape, location and orientation.', eg: 'A generic wall of approximate thickness; a duct with a provisional size.' },
    { v: '300', name: 'Precise geometry', def: 'Size, shape, location, quantity and orientation can be measured from the model without notes.', eg: 'Walls with the specified build-up; ducts at their design size and route.' },
    { v: '350', name: 'Coordination ready', def: 'As 300, plus the parts needed to coordinate with nearby elements: supports, connections and clearances.', eg: 'Ductwork with hangers and access zones; steel with connection envelopes.' },
    { v: '400', name: 'Fabrication', def: 'Detail, fabrication, assembly and installation information is modelled.', eg: 'Spooled pipework; steel with bolts, plates and welds.' },
    { v: '500', name: 'As-built (field verified)', def: 'The element has been checked on site for size, shape, location and orientation. Not a step of geometry, a statement of verification.', eg: 'Installed plant with verified position and asset tags.' }
  ];

  const shortcuts = [
    ['WA', 'Wall', 'Architecture'], ['DR', 'Door', 'Architecture'], ['WN', 'Window', 'Architecture'], ['CM', 'Place a component', 'Architecture'], ['GR', 'Grid', 'Datum'], ['LL', 'Level', 'Datum'], ['RP', 'Reference plane', 'Datum'], ['RM', 'Room', 'Architecture'],
    ['DI', 'Aligned dimension', 'Annotation'], ['TX', 'Text', 'Annotation'], ['TG', 'Tag by category', 'Annotation'],
    ['AL', 'Align', 'Modify'], ['MV', 'Move', 'Modify'], ['CO', 'Copy', 'Modify'], ['RO', 'Rotate', 'Modify'], ['MM', 'Mirror (pick axis)', 'Modify'], ['DM', 'Mirror (draw axis)', 'Modify'], ['TR', 'Trim/extend to corner', 'Modify'], ['SL', 'Split element', 'Modify'], ['OF', 'Offset', 'Modify'], ['PN', 'Pin', 'Modify'], ['CS', 'Create similar', 'Modify'], ['MA', 'Match type properties', 'Modify'],
    ['VV', 'Visibility/Graphic Overrides', 'View'], ['HH', 'Hide element temporarily', 'View'], ['HI', 'Isolate element temporarily', 'View'], ['HR', 'Reset temporary hide/isolate', 'View'], ['TL', 'Thin lines', 'View'], ['WF', 'Wireframe', 'View'], ['HL', 'Hidden line', 'View'], ['ZF', 'Zoom to fit', 'View']
  ].map(s => ({ k: s[0], cmd: s[1], cat: s[2] }));

  const clocks = [
    ['Dubai', 'UAE', 'Asia/Dubai'], ['Riyadh', 'Saudi Arabia', 'Asia/Riyadh'], ['Doha', 'Qatar', 'Asia/Qatar'], ['Manama', 'Bahrain', 'Asia/Bahrain'], ['Mumbai', 'India', 'Asia/Kolkata'], ['Karachi', 'Pakistan', 'Asia/Karachi'], ['Cairo', 'Egypt', 'Africa/Cairo'], ['Manila', 'Philippines', 'Asia/Manila'], ['London', 'UK', 'Europe/London'], ['New York', 'US', 'America/New_York'], ['Sydney', 'Australia', 'Australia/Sydney']
  ];

  return { LIVE, people, companies, jobs, groups, events, questions, answers, posts, comments, challenges, paths, assessments, resources, threads, terms, lod, shortcuts, clocks };
})();
