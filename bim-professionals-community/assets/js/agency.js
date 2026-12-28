/* BIM Professionals Community: the agency side. BIM services delivered by vetted members of the community.
   Services, process, engagement models and sectors describe how the service works (not examples).
   Case studies carry ex:true: they are example projects for design review and hide with the other examples. */
window.BPC_AGENCY = (function () {
  const groups = [
    { id: 'model', name: 'Model', line: 'Accurate BIM models and content, from any starting point.' },
    { id: 'coordinate', name: 'Coordinate and plan', line: 'Clash-free models, construction sequences, quantities and walkthroughs.' },
    { id: 'enable', name: 'Advise and enable', line: 'Standards, people and skills so your own team can run BIM.' }
  ];

  const services = [
    { id: 'bim-modelling', group: 'model', art: 'model', name: 'BIM modelling', short: 'Architecture, structure and MEP models in Revit, from concept to construction.',
      intro: 'We build discipline models to your BIM Execution Plan, at the level of information each stage needs. Models arrive worksharing-ready, named to your standard and checked before every issue.',
      for: ['Architects and engineers who need extra modelling capacity', 'Contractors who need construction-stage models', 'Developers who want a single coordinated model'],
      deliverables: ['Native Revit models per discipline, with worksets and view templates', 'IFC exports checked in a free viewer', 'Sheets, schedules and tags to your title block', 'A model health report with every issue'],
      inputs: ['Design drawings (DWG or PDF) or an existing model', 'Your BEP, EIR or office standard, if you have one', 'Target LOD per element and stage', 'Issue dates'],
      lod: 'LOD 200 to 400', software: ['Revit', 'AutoCAD', 'Navisworks', 'Dynamo'], stages: ['Concept', 'Design development', 'Tender', 'Construction'],
      roles: ['modeller', 'specialist'], tools: [['tool-lod.html', 'LOD reference'], ['tool-model-health.html', 'Model health guide'], ['tool-naming.html', 'Naming helper']],
      price: ['Floor area and number of disciplines', 'Target LOD and how many sheets you need', 'How complete the design inputs are', 'Number of revisions and issue dates'],
      faq: [['Can you work in our template?', 'Yes. Send your template and we model in it. Without one we use a clean template set to ISO 19650 naming.'], ['Do you work on our servers or ours?', 'Either. Most clients share a folder in their CDE; we can also work in BIM Collaborate Pro or your own cloud.']] },
    { id: 'scan-to-bim', group: 'model', art: 'cloud', name: 'Scan to BIM', short: 'As-built models from point clouds, for refurbishment, fit-out and facilities.',
      intro: 'We turn registered point clouds into parametric as-built models and 2D drawings. Every model comes with a deviation check, so you know how closely it follows the scan.',
      for: ['Refurbishment and heritage projects', 'Fit-out contractors who need existing conditions', 'Owners who need models of buildings without drawings'],
      deliverables: ['As-built Revit model of walls, slabs, roofs, structure, facades and services', 'Plans, sections and elevations from the model', 'A deviation report against the point cloud', 'Optional floor area schedule'],
      inputs: ['Registered point cloud (RCP, RCS, E57 or LAS), or site access for scanning', 'Which areas and systems to model', 'Required tolerance', 'Target LOD'],
      lod: 'LOD 200 to 300 (as-built)', software: ['Revit', 'ReCap', 'Navisworks', 'CloudCompare'], stages: ['Survey', 'Design', 'Operation'],
      roles: ['modeller', 'specialist'], tools: [['tool-lod.html', 'LOD reference'], ['tool-ifc-export.html', 'IFC export checklist']],
      price: ['Area and number of floors', 'Which systems are modelled (architecture only, or MEP too)', 'Tolerance and LOD', 'Whether we arrange the scan'],
      faq: [['Can you do the laser scan?', 'Through members near your site, in some regions. Tell us the address in the brief and we confirm if a scan is possible.'], ['What tolerance can you model to?', 'It depends on the scan. We agree a tolerance per element type before we start and report against it.']] },
    { id: 'cad-to-bim', group: 'model', art: 'sheets', name: 'CAD and PDF to BIM', short: 'Intelligent models from 2D DWG, PDF, SketchUp or paper drawings.',
      intro: 'We convert legacy and design drawings into data-rich BIM models. Anything the drawings do not answer is logged as a question for you, never guessed.',
      for: ['Owners digitising existing buildings', 'Designers moving projects from CAD to BIM', 'Contractors who received 2D-only design'],
      deliverables: ['Revit model built from the drawings', 'A register of drawing conflicts and our questions', 'Sheets matching the source set, if needed'],
      inputs: ['2D DWG, PDF, 3D DWG or SketchUp files', 'Scale and level references', 'Target LOD'],
      lod: 'LOD 200 to 300', software: ['Revit', 'AutoCAD', 'SketchUp'], stages: ['Design', 'Tender', 'Operation'],
      roles: ['cad', 'modeller'], tools: [['tool-naming.html', 'Naming helper'], ['tool-lod.html', 'LOD reference']],
      price: ['Number and quality of drawings', 'Area and disciplines', 'Target LOD'],
      faq: [['What if the drawings disagree?', 'We log every conflict with a screenshot and a proposed answer, and wait for you on anything that changes the design.']] },
    { id: 'content', group: 'model', art: 'family', name: 'BIM content and Revit families', short: 'Parametric families and object libraries to your standard or a manufacturer\'s data.',
      intro: 'We build families that behave: correct categories, shared parameters, sensible type catalogues and nested components. Each family is tested in a sample project before it ships.',
      for: ['Manufacturers who want their products in BIM', 'Practices building an office library', 'Projects with special equipment'],
      deliverables: ['Revit families (RFA) with type catalogues', 'Shared parameter file and a data sheet per family', 'A test project showing each family in plan, section and 3D'],
      inputs: ['Product drawings or data sheets', 'Your family standard, if you have one', 'Required parameters and IFC classes'],
      lod: 'LOD 200 to 400', software: ['Revit', 'Dynamo'], stages: ['Any'],
      roles: ['specialist', 'computational'], tools: [['tool-families.html', 'Family standards'], ['tool-dictionary.html', 'BIM dictionary']],
      price: ['Number of families and how many types each', 'Geometry complexity and nesting', 'Parameters and IFC mapping'],
      faq: [['Do families come with IFC mapping?', 'Yes, when you ask for it: we map each family to an IFC class and predefined type and test the export.']] },
    { id: 'shop-drawings', group: 'model', art: 'shop', name: 'Fabrication and shop drawings', short: 'Fabrication-ready models and shop drawings for MEP, steel and precast.',
      intro: 'We take coordinated models to fabrication detail: hangers, spools, connections and assemblies, with shop drawings your fabricator can build from.',
      for: ['MEP subcontractors', 'Steel and precast fabricators', 'Contractors planning prefabrication'],
      deliverables: ['Fabrication-level model (LOD 400)', 'Shop drawings and spool or assembly sheets', 'Bills of materials and cut lists', 'Coordination sign-off record'],
      inputs: ['Coordinated design model', 'Fabricator standards and part catalogues', 'Site constraints and install sequence'],
      lod: 'LOD 400', software: ['Revit', 'Navisworks', 'Tekla', 'Fabrication CADmep'], stages: ['Construction'],
      roles: ['specialist', 'vdc'], tools: [['tool-coordination.html', 'Coordination checklist'], ['tool-quantity.html', 'Quantity calculator']],
      price: ['System lengths and number of assemblies', 'Fabricator standards to follow', 'Drawing count'],
      faq: [['Do you sign off clashes before detailing?', 'Yes. Detailing starts only on zones signed off in coordination, and the sign-off record ships with the drawings.']] },
    { id: 'coordination', group: 'coordinate', art: 'clash', name: 'BIM coordination and clash detection', short: 'Federated models, clash tests and issue tracking until the model is clean.',
      intro: 'We federate every discipline, run agreed clash tests, group the results into real issues and run the coordination meeting with your team. Issues are tracked to closure, not just reported.',
      for: ['Contractors and design teams in coordination stage', 'Clients who want an independent coordinator', 'Projects with dense ceilings and plant rooms'],
      deliverables: ['Federated Navisworks model per cycle', 'Clash matrix and tolerances agreed up front', 'Grouped issue reports with owners and due dates', 'Meeting minutes and a closure log'],
      inputs: ['Discipline models (RVT, NWC, IFC)', 'BEP or coordination procedure', 'Meeting cadence and attendees'],
      lod: 'LOD 300 to 350', software: ['Navisworks', 'Revit', 'BIM Collaborate Pro', 'Solibri'], stages: ['Design development', 'Construction'],
      roles: ['coordinator', 'manager'], tools: [['tool-clash.html', 'Clash triage'], ['tool-coordination.html', 'Coordination checklist'], ['tool-raci.html', 'RACI matrix']],
      price: ['Number of disciplines and zones', 'Coordination cycle length', 'Whether we attend meetings on site'],
      faq: [['Do you just send clash reports?', 'No. Raw clash counts are grouped into issues, assigned to owners and followed up until they close.'], ['Can you join our meetings?', 'Yes, online in any time zone, or on site through members in the region.']] },
    { id: '4d', group: 'coordinate', art: 'gantt', name: '4D construction sequencing', short: 'Construction simulations that link the model to your programme.',
      intro: 'We link the model to your schedule to show the build order week by week. Logistics, crane coverage and access problems show up on screen instead of on site.',
      for: ['Contractors planning logistics and phasing', 'Bid teams who need a clear method statement', 'Projects working next to live operations'],
      deliverables: ['Navisworks TimeLiner or Synchro sequence', 'Rendered sequence videos for key phases', 'A register of sequencing and logistics risks'],
      inputs: ['Model at LOD 300 or above', 'Programme (Primavera P6 or MS Project)', 'Site logistics plan'],
      lod: 'LOD 300', software: ['Navisworks', 'Synchro', 'Primavera P6'], stages: ['Tender', 'Construction'],
      roles: ['vdc'], tools: [['tool-deliverables.html', 'Deliverables tracker']],
      price: ['Programme activities to link', 'Model split needed for phasing', 'Number of videos'],
      faq: [['Do you need a detailed programme?', 'A level 3 programme is enough to start. We flag where the model needs splitting to match it.']] },
    { id: '5d', group: 'coordinate', art: 'cost', name: '5D quantities and cost', short: 'Model-based quantity take-off and cost plans you can trace back to elements.',
      intro: 'We extract quantities from the model, map them to your cost codes and show which elements make up each line, so estimators can check the numbers.',
      for: ['Quantity surveyors and estimators', 'Contractors at tender', 'Clients tracking cost against design changes'],
      deliverables: ['Quantity schedules mapped to your cost breakdown', 'Element-to-line traceability in the model', 'Change reports between model versions'],
      inputs: ['Model with the agreed classification', 'Cost breakdown structure or rates', 'Measurement rules (for example NRM or CESMM)'],
      lod: 'LOD 300 to 350', software: ['Revit', 'Navisworks', 'Excel', 'Power BI'], stages: ['Design development', 'Tender', 'Construction'],
      roles: ['vdc', 'modeller'], tools: [['tool-quantity.html', 'Quantity calculator']],
      price: ['Number of cost lines and trades', 'Model quality and classification', 'Change reports per month'],
      faq: [['Do you price the work?', 'We produce traceable quantities and apply your rates. Pricing judgement stays with your estimators.']] },
    { id: 'visualisation', group: 'coordinate', art: 'vr', name: 'Visualisation, VR and digital twins', short: 'Walkthroughs, VR reviews and model data connected to operations.',
      intro: 'We turn models into immersive reviews for clients and site teams, and connect handover data to the dashboards facilities teams actually use.',
      for: ['Clients signing off design', 'Sales and marketing teams', 'Owners preparing for operations'],
      deliverables: ['Real-time walkthroughs and VR review sessions', 'Rendered stills and fly-throughs', 'COBie and asset data checked for handover', 'Dashboards linking assets to model views'],
      inputs: ['Coordinated model', 'Material and finish selections', 'Asset information requirements (for twins)'],
      lod: 'LOD 300 to 500', software: ['Twinmotion', 'Enscape', 'Unreal Engine', 'Power BI'], stages: ['Design', 'Handover', 'Operation'],
      roles: ['asset', 'specialist'], tools: [['tool-lod.html', 'LOD reference'], ['tool-dictionary.html', 'BIM dictionary']],
      price: ['Number of views, videos or sessions', 'Model clean-up needed', 'Data sources for twins'],
      faq: [['Do we need VR headsets?', 'No. Reviews also run in a browser or on a big screen; headsets are optional.']] },
    { id: 'consulting', group: 'enable', art: 'iso', name: 'BIM consulting and ISO 19650', short: 'EIRs, BEPs, CDE setup and audits so BIM works across the project.',
      intro: 'We set up information management to ISO 19650: requirements, execution plans, naming, the CDE and the checks that keep it working. Then we audit and hand over to your team.',
      for: ['Clients writing information requirements', 'Lead appointed parties preparing a BEP', 'Firms adopting ISO 19650'],
      deliverables: ['EIR or BEP documents', 'Naming convention, folder structure and CDE workflow', 'Responsibility matrix (RACI)', 'Model and process audit reports'],
      inputs: ['Project or organisation scope', 'Current standards and contracts', 'Who needs to be involved'],
      lod: 'Not applicable', software: ['ACC or BIM 360', 'Revit', 'Solibri'], stages: ['Pre-appointment', 'Design', 'Construction', 'Operation'],
      roles: ['manager'], tools: [['tool-bep.html', 'BEP template'], ['tool-standards.html', 'Standards comparison'], ['tool-raci.html', 'RACI matrix'], ['tool-naming.html', 'Naming helper']],
      price: ['Project or organisation size', 'Documents needed', 'Workshops and audits'],
      faq: [['Can you audit an existing project?', 'Yes. We review models, the CDE and the BEP against ISO 19650 and give a prioritised list of fixes.']] },
    { id: 'staffing', group: 'enable', art: 'team', name: 'BIM staffing and secondment', short: 'Assessed BIM modellers, coordinators and managers for your team, remote or on site.',
      intro: 'Add people to your own team for a project or a season. Candidates come from members who passed community assessments and have evidence on their profiles.',
      for: ['Practices with a peak in workload', 'Contractors staffing a site BIM office', 'Clients who need an embedded BIM manager'],
      deliverables: ['Shortlist of assessed candidates with profiles and results', 'Interviews within your process', 'Monthly or project-based contracts', 'A replacement if someone is not the right fit'],
      inputs: ['Role, level and software', 'Remote, hybrid or on site', 'Start date and duration'],
      lod: 'Not applicable', software: ['Revit', 'Navisworks', 'Civil 3D', 'Tekla'], stages: ['Any'],
      roles: ['modeller', 'coordinator', 'manager'], tools: [['employers.html', 'For employers'], ['professionals.html', 'Explore professionals']],
      price: ['Role and seniority', 'Duration and hours', 'Location and travel'],
      faq: [['How do you vet people?', 'Only members who completed their profile, passed at least one assessment and have approved project evidence can be put forward.']] },
    { id: 'training', group: 'enable', art: 'learn', name: 'BIM training for teams', short: 'Practical courses for your team, built on the community learning hub.',
      intro: 'Cohort training for your staff: Revit, Navisworks, Dynamo and ISO 19650, using your own projects as exercises. Progress is tracked with community assessments.',
      for: ['Firms moving from CAD to BIM', 'Teams adopting ISO 19650', 'Graduates joining your office'],
      deliverables: ['A course plan agreed with you', 'Live online or on-site sessions', 'Exercises on your own models', 'Assessment results per person'],
      inputs: ['Number of people and their level', 'Software and standards in use', 'Preferred schedule'],
      lod: 'Not applicable', software: ['Revit', 'Navisworks', 'Dynamo', 'ACC'], stages: ['Any'],
      roles: ['manager', 'computational'], tools: [['learning.html', 'Learning hub'], ['assessments.html', 'Assessments']],
      price: ['Number of people and sessions', 'Online or on site', 'Custom exercises'],
      faq: [['Can people keep learning afterwards?', 'Yes. Every trainee keeps a free community account with the learning paths, tutorials and assessments.']] }
  ];

  const models = [
    { id: 'project', name: 'Fixed-scope project', line: 'A defined scope, price and set of issue dates.', best: 'Modelling, Scan to BIM, families, audits' },
    { id: 'team', name: 'Dedicated team', line: 'A named team working on your projects every month.', best: 'Ongoing modelling, coordination, documentation' },
    { id: 'secondment', name: 'Staffing and secondment', line: 'People who join your team, remote or on site.', best: 'Site BIM offices, peaks in workload' },
    { id: 'training', name: 'Training cohort', line: 'A course for your staff, with assessments.', best: 'CAD to BIM moves, ISO 19650 adoption' }
  ];

  const process = [
    ['Brief', 'Tell us the project, the inputs you have and the dates. A form or a call, whichever is easier.'],
    ['Scope and proposal', 'We reply with a scope, a named team, the standards we will follow and a price. Questions are listed, not assumed.'],
    ['Team from the network', 'People are matched from members who passed the assessments for this kind of work and have evidence on their profiles.'],
    ['Delivery with checks', 'Work goes through the same checklists we publish free: model health, naming, LOD and clash. You see each check.'],
    ['Handover and review', 'Native files, exports and reports. Lessons learned go back to the community as tutorials and answers.']
  ];

  const why = [
    ['A bench you can look up', 'Delivery partners have public profiles, assessment results and project evidence. You can read them before the team starts.'],
    ['Our checklists are public', 'The QA, naming, LOD and coordination checklists we deliver against are free tools on this site. Nothing is hidden in a method statement.'],
    ['Across time zones', 'Members work from the Gulf to Manila, London and New York, so a model can move forward while your office sleeps.'],
    ['Your team gets stronger', 'Every project can include training, and your staff keep free access to the learning hub and assessments.']
  ];

  const sectors = ['Commercial and mixed use', 'Healthcare', 'Residential', 'Hospitality', 'Education', 'Transport and infrastructure', 'Industrial and energy', 'Data centres'];

  const inputs = ['2D DWG', 'PDF drawings', '3D DWG or SketchUp', 'Revit or IFC model', 'Point cloud', 'Site access for a laser scan', 'Paper drawings only', 'Nothing yet'];

  const faq = [
    ['Who actually does the work?', 'Members of this community who applied to the delivery network and were approved. Each one has passed assessments and has evidence on their profile. A BIM manager from the network leads every project.'],
    ['Is our data safe?', 'Work happens in your CDE or a project space we set up for you. We sign an NDA on request, and members see only the projects they are assigned to.'],
    ['Which standards do you follow?', 'Yours, if you have them. Otherwise ISO 19650 for information management, with naming, LOD and QA as in our published checklists.'],
    ['How is the price set?', 'From the scope: area, disciplines, LOD, inputs and dates. Each service page lists what affects its price. The proposal shows the breakdown.'],
    ['Can I hire someone directly instead?', 'Yes. Post a job or search professionals who opted in to employer search. The agency route adds a lead, QA and a replacement guarantee.']
  ];

  const partnerNeeds = [
    ['profile', 'Profile at least 80% complete', 'profile.html?id=me'],
    ['assessment', 'Passed at least one assessment', 'assessments.html'],
    ['evidence', 'One project or portfolio item with evidence', 'portfolio-builder.html'],
    ['public', 'Public profile switched on', 'profile.html#sec-visibility']
  ];

  /* example projects for design review: invented clients, badged and hidden with the other examples */
  const cases = [
    { id: 'cs-hospital', art: 'clash', title: 'MEP coordination for a 400-bed hospital', client: 'A main contractor (example)', sector: 'Healthcare', city: 'Riyadh', country: 'Saudi Arabia', year: 2026, services: ['coordination', 'bim-modelling'],
      summary: 'Weekly coordination across seven disciplines in plant rooms and corridor ceilings, from design development to construction.',
      challenge: 'Ceiling voids of 900 mm carried ductwork, medical gases, sprinklers and cable trays. Each design consultant modelled to a different standard, and the contractor needed clash-free zones in a fixed order to release prefabrication.',
      approach: ['Agreed a clash matrix and tolerances with every consultant in week one', 'Federated models twice a week and grouped raw clashes into issues by zone', 'Ran the weekly coordination meeting online across three time zones', 'Signed off zones in the order of the installation programme'],
      deliverables: ['Federated Navisworks models per cycle', 'Zone sign-off sheets', 'Issue log with owners and closure dates', 'Coordinated MEP Revit models at LOD 350'],
      team: [['BIM Manager', 1], ['BIM Coordinator', 2], ['Senior BIM Modeller', 3]], software: ['Navisworks', 'Revit', 'BIM Collaborate Pro'], lod: 'LOD 350',
      outcome: ['Zones released to prefabrication in programme order', 'One issue log replaced four separate trackers', 'The contractor\'s own coordinators took over the meeting in month five'] },
    { id: 'cs-heritage', art: 'cloud', title: 'Scan to BIM for a listed school building', client: 'A refurbishment architect (example)', sector: 'Education', city: 'London', country: 'United Kingdom', year: 2026, services: ['scan-to-bim'],
      summary: 'An as-built model of a 1900s school with uneven walls and vaulted roofs, for a refurbishment design.',
      challenge: 'No reliable drawings existed. Walls leaned, floors were not level and the roof structure was hidden. The architect needed a model they could design in, with known accuracy.',
      approach: ['Registered the point cloud supplied by the surveyor and split it by floor', 'Agreed tolerances per element type before modelling', 'Modelled walls, floors, roof and openings as editable Revit elements', 'Checked every floor against the cloud and reported deviations'],
      deliverables: ['As-built Revit model at LOD 300', 'Plans, sections and elevations', 'Deviation report per floor'],
      team: [['Senior BIM Modeller', 2], ['BIM Modeller', 2]], software: ['ReCap', 'Revit', 'CloudCompare'], lod: 'LOD 300 (as-built)',
      outcome: ['The design team started from a model instead of a survey drawing', 'Deviations were known before design decisions were made'] },
    { id: 'cs-metro', art: 'gantt', title: '4D sequencing for a metro station box', client: 'A civil contractor (example)', sector: 'Transport and infrastructure', city: 'Doha', country: 'Qatar', year: 2025, services: ['4d', '5d'],
      summary: 'A week-by-week construction simulation of excavation, propping and the station structure, linked to quantities.',
      challenge: 'The site sat between a live road and existing utilities. Crane coverage, temporary works and excavation stages had to be shown clearly to the client and the authorities.',
      approach: ['Split the structural model to match the programme activities', 'Linked the model to the Primavera programme in Navisworks TimeLiner', 'Added temporary works and crane positions as separate model elements', 'Produced quantities per stage for the commercial team'],
      deliverables: ['4D sequence and rendered videos for key stages', 'Logistics risk register', 'Quantities by construction stage'],
      team: [['VDC Engineer', 2], ['Infrastructure BIM Engineer', 1]], software: ['Navisworks', 'Primavera P6', 'Civil 3D', 'Revit'], lod: 'LOD 300',
      outcome: ['The method was approved in fewer review rounds', 'Two crane position conflicts were found before mobilisation'] },
    { id: 'cs-hotel', art: 'sheets', title: 'CAD to BIM and families for a hotel fit-out', client: 'A fit-out contractor (example)', sector: 'Hospitality', city: 'Dubai', country: 'United Arab Emirates', year: 2026, services: ['cad-to-bim', 'content'],
      summary: 'Typical guest room and public area models from 2D drawings, with a library of joinery and furniture families.',
      challenge: 'The interior design arrived as 2D PDFs and DWGs, with 14 room types and bespoke joinery. The contractor needed models for coordination and quantities.',
      approach: ['Logged drawing conflicts and questions before modelling', 'Built parametric joinery and furniture families with type catalogues', 'Modelled typical rooms once and placed them as groups', 'Scheduled finishes and furniture for procurement'],
      deliverables: ['Revit model of rooms and public areas', 'Family library with type catalogues and data sheets', 'Finish and furniture schedules'],
      team: [['BIM Modeller', 3], ['Senior BIM Modeller', 1]], software: ['Revit', 'AutoCAD'], lod: 'LOD 300 to 350',
      outcome: ['Procurement schedules came straight from the model', 'The family library was reused on the contractor\'s next hotel'] },
    { id: 'cs-datacentre', art: 'shop', title: 'Prefabricated MEP racks for a data centre', client: 'An MEP subcontractor (example)', sector: 'Data centres', city: 'Mumbai', country: 'India', year: 2025, services: ['shop-drawings', 'coordination'],
      summary: 'Fabrication models and spool drawings for corridor service racks built off site.',
      challenge: 'Services corridors had to be installed as prefabricated racks in a short window. Every hanger, spool and connection needed to fit first time.',
      approach: ['Coordinated corridor zones and signed them off with the design team', 'Detailed racks, hangers and spools at LOD 400', 'Produced assembly drawings and cut lists per rack', 'Checked installed racks against the model with the site team'],
      deliverables: ['LOD 400 fabrication model', 'Rack assembly and spool drawings', 'Bills of materials and cut lists'],
      team: [['VDC Engineer', 1], ['Senior BIM Modeller', 3]], software: ['Revit', 'Navisworks', 'Fabrication CADmep'], lod: 'LOD 400',
      outcome: ['Racks were assembled off site from the drawings', 'Site rework was limited to a few field-routed connections'] },
    { id: 'cs-iso', art: 'iso', title: 'ISO 19650 rollout and training for a contractor', client: 'A regional contractor (example)', sector: 'Commercial and mixed use', city: 'Abu Dhabi', country: 'United Arab Emirates', year: 2026, services: ['consulting', 'training'],
      summary: 'Information management set up across live projects, with training for 30 staff.',
      challenge: 'Each project used its own folders, names and checks. The contractor wanted one way of working that met ISO 19650 and that their own people could run.',
      approach: ['Audited three live projects against ISO 19650', 'Wrote a company BEP template, naming convention and CDE workflow', 'Trained staff in cohorts using their own project models', 'Re-audited after three months'],
      deliverables: ['Audit reports and a prioritised fix list', 'BEP template, naming convention and RACI', 'Training plan and assessment results'],
      team: [['BIM Manager', 2]], software: ['ACC', 'Revit', 'Solibri'], lod: 'Not applicable',
      outcome: ['One naming convention and CDE workflow across all projects', 'Staff progress tracked with community assessments'] }
  ].map(c => Object.assign({ ex: true }, c));

  return { groups, services, models, process, why, sectors, inputs, faq, partnerNeeds, cases };
})();

/* Technical illustrations for services and projects, drawn in the site colours (no photos needed). */
window.BPC_ART = (function () {
  const L = 'class="art__l"', A = 'class="art__a"', F = 'class="art__f"', D = 'class="art__d"';
  /* a small deterministic random, so drawings are the same on every load */
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const iso = (x, y, z) => [160 + (x - y) * 0.87, 150 + (x + y) * 0.5 - z];
  const poly = (pts, cls) => '<polygon ' + cls + ' points="' + pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ') + '"/>';
  const slab = (z, s, cls) => poly([iso(-s, -s, z), iso(s, -s, z), iso(s, s, z), iso(-s, s, z)], cls);
  const draw = {
    model() {
      let o = '';
      for (let i = 0; i < 4; i++) { const z = i * 26; o += slab(z, 62, i === 2 ? A + ' fill-opacity=".18"' : F); [[-62, -62], [62, -62], [62, 62], [-62, 62], [0, 0]].forEach(([x, y]) => { if (i < 3) { const a = iso(x, y, z), b = iso(x, y, z + 26); o += '<line ' + L + ' x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; } }); }
      return o + slab(104, 62, L + ' fill="none"');
    },
    cloud() {
      const r = rnd(7); let o = '';
      for (let i = 0; i < 230; i++) { const t = r() * Math.PI, rad = 70 + (r() - 0.5) * 10, x = 160 + Math.cos(t) * rad * 1.5, y = 175 - Math.sin(t) * rad; if (r() > 0.25) o += '<circle ' + D + ' cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.3"/>'; }
      for (let i = 0; i < 70; i++) { const x = 40 + r() * 240; o += '<circle ' + D + ' cx="' + x.toFixed(1) + '" cy="' + (175 + (r() - 0.5) * 4).toFixed(1) + '" r="1.3"/>'; }
      return o + '<path ' + A + ' fill="none" d="M55 175 A105 70 0 0 1 265 175"/><line ' + A + ' x1="40" y1="175" x2="280" y2="175"/>';
    },
    sheets() {
      return '<rect ' + F + ' x="28" y="40" width="120" height="120" rx="4"/><path ' + L + ' fill="none" d="M44 60h88v80H44zM44 100h50v40M94 60v40M110 100h22"/><path ' + A + ' fill="none" d="M162 100h26m-8-7 8 7-8 7"/>' +
        poly([iso(10, -40, 60), iso(70, -40, 60), iso(70, 20, 60), iso(10, 20, 60)].map(p => [p[0] + 40, p[1] - 10]), F) + poly([iso(10, -40, 0), iso(70, -40, 0), iso(70, -40, 60), iso(10, -40, 60)].map(p => [p[0] + 40, p[1] - 10]), A + ' fill-opacity=".18"') + poly([iso(70, -40, 0), iso(70, 20, 0), iso(70, 20, 60), iso(70, -40, 60)].map(p => [p[0] + 40, p[1] - 10]), L + ' fill="none"');
    },
    family() {
      return '<rect ' + F + ' x="110" y="30" width="100" height="150"/><rect ' + L + ' fill="none" x="122" y="42" width="76" height="138"/><circle ' + A + ' cx="186" cy="114" r="4"/>' +
        '<path ' + A + ' fill="none" d="M110 192h100M110 187v10M210 187v10M226 30v150M221 30h10M221 180h10"/><text class="art__t" x="160" y="210" text-anchor="middle">Width</text><text class="art__t" x="240" y="109">Height</text>' +
        '<path ' + L + ' fill="none" d="M40 60h48M40 80h40M40 100h44"/><text class="art__t" x="40" y="50">Type parameters</text>';
    },
    shop() {
      let o = '';
      [70, 110, 150].forEach((y, i) => { o += '<rect ' + (i === 1 ? A + ' fill-opacity=".18"' : F) + ' x="30" y="' + (y - 9) + '" width="260" height="18" rx="9"/>'; });
      [70, 160, 250].forEach(x => { o += '<path ' + L + ' fill="none" d="M' + x + ' 30v140M' + (x - 14) + ' 30h28"/>'; });
      return o + '<path ' + A + ' fill="none" d="M30 190h130M30 185v10M160 185v10"/><text class="art__t" x="95" y="210" text-anchor="middle">Spool 03</text>';
    },
    clash() {
      return '<rect ' + F + ' x="20" y="80" width="280" height="44" rx="4"/><path ' + L + ' fill="none" d="M20 102h280"/><rect ' + L + ' fill="none" x="138" y="20" width="26" height="170" rx="13"/>' +
        '<circle class="art__ring" cx="151" cy="102" r="30"/><circle ' + A + ' cx="151" cy="102" r="9"/><text class="art__t" x="200" y="62">Clash 0142</text><path ' + A + ' fill="none" d="M164 92l30-24"/>';
    },
    gantt() {
      const bars = [[30, 70], [70, 90], [120, 80], [150, 110], [200, 80]]; let o = '';
      bars.forEach(([x, w], i) => { o += '<rect ' + (i === 3 ? A : F) + ' x="' + x + '" y="' + (40 + i * 26) + '" width="' + w + '" height="14" rx="7"/>'; });
      return o + '<path ' + L + ' fill="none" d="M20 30v150h280M180 30v150" stroke-dasharray="4 4"/><text class="art__t" x="186" y="26">Week 18</text>';
    },
    cost() {
      let o = '';
      for (let i = 0; i < 5; i++) { const y = 46 + i * 30; o += '<rect ' + F + ' x="150" y="' + (y - 10) + '" width="140" height="20" rx="4"/><rect ' + (i === 1 ? A : L + ' fill="none"') + ' x="160" y="' + (y - 4) + '" width="' + [90, 60, 110, 40, 75][i] + '" height="8" rx="4"/>'; }
      return o + slab(0, 34, F).replace(/points="([^"]+)"/, (m, p) => 'points="' + p.split(' ').map(q => q.split(',').map((n, k) => (+n + (k ? -40 : -90)).toFixed(1)).join(',')).join(' ') + '"') + '<path ' + A + ' fill="none" d="M100 106C125 106 125 76 150 76"/>';
    },
    vr() {
      return '<rect ' + F + ' x="20" y="20" width="280" height="170" rx="6"/><path ' + L + ' fill="none" d="M20 20l110 60M300 20l-110 60M20 190l110-60M300 190l-110-60"/><rect ' + L + ' fill="none" x="130" y="80" width="60" height="50"/>' +
        '<path ' + L + ' fill="none" d="M60 42v126M95 62v86M260 42v126M225 62v86"/><circle ' + A + ' cx="160" cy="150" r="7"/><path ' + A + ' fill="none" d="M160 150l-24-34M160 150l24-34" stroke-dasharray="3 4"/>';
    },
    iso() {
      const st = ['Work in progress', 'Shared', 'Published', 'Archived']; let o = '';
      st.forEach((s, i) => { const x = 20 + i * 74; o += '<rect ' + (i === 1 ? A + ' fill-opacity=".18"' : F) + ' x="' + x + '" y="80" width="64" height="50" rx="6"/><text class="art__t" x="' + (x + 32) + '" y="150" text-anchor="middle">' + s.split(' ')[0] + '</text>' + (i < 3 ? '<path ' + L + ' fill="none" d="M' + (x + 64) + ' 105h10"/>' : ''); });
      return o + '<path ' + A + ' fill="none" d="M126 75c0-30 64-30 64 0"/><text class="art__t" x="158" y="40" text-anchor="middle">Check, review, approve</text>';
    },
    team() {
      const r = rnd(3), pts = []; let o = '';
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; pts.push([160 + Math.cos(a) * (78 + r() * 18), 105 + Math.sin(a) * (60 + r() * 14)]); }
      pts.forEach(p => { o += '<line ' + L + ' x1="160" y1="105" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>'; });
      pts.forEach(p => { o += '<circle ' + F + ' cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="12"/>'; });
      return o + '<circle ' + A + ' cx="160" cy="105" r="18"/>';
    },
    learn() {
      let o = '<path ' + L + ' fill="none" d="M40 170C90 170 80 110 140 110S200 50 280 50"/>';
      [[40, 170], [110, 128], [175, 92], [280, 50]].forEach(([x, y], i) => { o += '<circle ' + (i < 3 ? A : F) + ' cx="' + x + '" cy="' + y + '" r="11"/>' + (i < 3 ? '<path class="art__k" d="M' + (x - 5) + ' ' + y + 'l3.5 3.5 6.5-7"/>' : ''); });
      return o + '<text class="art__t" x="280" y="80" text-anchor="middle">Assessed</text>';
    }
  };
  draw.hub = function () {
    const p = iso(30, -20, 52), q = iso(62, -62, 130);
    return draw.model() + '<circle class="art__ring" style="transform-origin:' + p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="22"/><circle ' + A + ' cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="6"/>' +
      '<path ' + A + ' fill="none" d="M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + (p[0] + 40).toFixed(1) + ' ' + (p[1] - 50).toFixed(1) + 'h12"/><text class="art__t" x="' + (p[0] + 56).toFixed(1) + '" y="' + (p[1] - 46).toFixed(1) + '">Level 03</text>';
  };
  return function (kind, label) { const f = draw[kind] || draw.model; return '<svg class="art" viewBox="0 0 320 220" role="img" aria-label="' + (label || 'Illustration') + '">' + f() + '</svg>'; };
})();
