import type { IconName } from "@/components/ui/Icon";
import type { QA } from "./modules";

/* ------------------------------------------------------------------ FAQ */

export const homeFaq: QA[] = [
  { q: "What is CareerFlix?", a: "CareerFlix is hiring software that brings one-way video interviews, skills assessments, application forms, bulk resume analysis and a resume editor into one account. Every interview, assessment and resume is scored automatically and lands on one candidate record, so a team without a hiring department can run the whole process in one place." },
  { q: "How does the Free plan work?", a: "The Free plan never expires. Its interviews and assessments are a one-time allowance; when they run out we simply stop new creations — your interviews, candidates and data stay untouched, and everything keeps working the moment you upgrade." },
  { q: "Does the AI decide who gets hired?", a: "No. CareerFlix scores interview answers, assessments and resumes and shows the reason behind every score, then your team reviews the ranking, comments, shortlists and decides. Nothing moves without you." },
  { q: "Do candidates need an account or an app to record an interview?", a: "Candidates get one link and record their interview or sit their assessment whenever suits them, in the browser — there’s nothing to install and no call to book." },
  { q: "Can candidates see our branding instead of yours?", a: "Yes. Paid plans put your logo, colours and email templates on every screen a candidate sees — from the invite email and the interview intro and farewell videos to the CVs you send out." },
  { q: "How many resumes can I analyse at once?", a: "Up to 50 resumes per batch. Each one is parsed, scored against your actual job description and ranked, with the reasoning shown next to the score and the extracted skills, experience and contact details ready to sort, filter and export." },
  { q: "Can I message candidates on WhatsApp?", a: "Yes. WhatsApp is built in — message candidates, run broadcasts and manage conversations from the candidate’s record. WhatsApp campaigns and AI agents are part of the Premium AI and Enterprise plans." },
  { q: "Can we get our data out?", a: "Export interview, assessment and resume data whenever you need it, or have events pushed to your own endpoint the moment they happen with webhooks. API keys are included from the Professional plan." },
];

export const faqGroups: { title: string; items: QA[] }[] = [
  {
    title: "General",
    items: [
      { q: "What is CareerFlix?", a: "Hiring software with video interviews, skills assessments, job forms, resume screening, WhatsApp outreach, LinkedIn outreach automation and an AI hiring workflow." },
      { q: "Who is it for?", a: "Recruitment agencies, HR teams and hiring managers." },
      { q: "Can I try it free?", a: "Yes, with the Free Starter plan." },
    ],
  },
  {
    title: "Candidates",
    items: [
      { q: "Do candidates need an account?", a: "No. They use the invitation link." },
      { q: "What devices work?", a: "A modern browser with a camera and microphone for interviews and assessments." },
      { q: "Can a candidate re-record an answer?", a: "If you allow retakes (0 to 5)." },
      { q: "What if a candidate loses connection?", a: "Interview answers are saved as the candidate goes, so they can resume." },
    ],
  },
  {
    title: "Plans and billing",
    items: [
      { q: "How do limits work?", a: "Each plan has monthly limits for interviews, assessments and invitations, and a number of active job forms. See the pricing page." },
      { q: "Can I change plan?", a: "Upgrade any time. Downgrades take effect at renewal." },
      { q: "Where can I find invoices?", a: "In your account billing area." },
    ],
  },
  {
    title: "AI and scoring",
    items: [
      { q: "How does AI scoring work?", a: "Interview answers are transcribed and scored by AI; resumes are scored against your job description. Your team can always add its own ratings and decisions." },
      { q: "Does AI make hiring decisions?", a: "No. AI drafts, scores and explains. People decide, and approvals always need a person." },
      { q: "Where is data processed?", a: "AI features use an external AI service to process content such as transcripts and CVs." },
    ],
  },
  {
    title: "WhatsApp",
    items: [
      { q: "How do I connect WhatsApp?", a: "Through Meta’s Cloud API, or by scanning a QR code." },
      { q: "Can candidates opt out?", a: "Yes. Replying STOP adds them to the opt-out list and stops further messages." },
    ],
  },
  {
    title: "Data and security",
    items: [
      { q: "Who can see candidate data?", a: "Only people in your account, based on the roles and permissions you set." },
      { q: "How are share links protected?", a: "Share links are signed and expire, and shared views record who viewed." },
      { q: "How long do you keep data?", a: "See our Privacy Policy. Some data has set retention periods, such as deleted resume analyses (30 days by default)." },
    ],
  },
];

export const pricingFaq: QA[] = [
  { q: "Is there a free plan?", a: "Yes. Free Starter includes 5 interviews, 5 assessments (and 5 invitations each) and 3 active job forms. These are one-time allowances." },
  { q: "What counts towards my limits?", a: "Creating an interview or assessment, and each invitation sent, count towards your monthly limits. Job forms are counted as active forms." },
  { q: "Are team members included?", a: "Team members are added on top of the account owner: 1 on Basic, 4 on Professional and 9 on Premium AI." },
  { q: "Can I change plan?", a: "Yes. Upgrade whenever you like; downgrades apply at the next renewal." },
  { q: "What happens if my plan expires?", a: "You can still open and review existing results, but starting new interviews, analyses and batches is paused until you renew." },
  { q: "Do you offer a discount for yearly billing?", a: "Yearly plans cost ten times the monthly price." },
  { q: "Which currency do you charge in?", a: "Prices are shown in US dollars." },
];

export const demoFaq: QA[] = [
  { q: "Do I need to prepare anything?", a: "No. Bring a role you are hiring for, if you like." },
  { q: "Is there a free option?", a: "Yes. You can also start free without a demo." },
];

/* ------------------------------------------------------------ Solutions */

export type Solution = {
  id: string;
  title: string;
  short: string;
  text: string;
  bullets: string[];
  icon: IconName;
  modules: string[];
};

export const solutions: Solution[] = [
  {
    id: "recruitment-agencies",
    title: "Recruitment agencies",
    short: "Shortlist faster for every client. Rank CVs, send consistent resumes, interview by video and share candidates securely.",
    text: "Agencies live on speed and presentation. CareerFlix helps you screen large volumes of CVs, present every candidate in a consistent branded format and let clients view shortlists without email attachments.",
    bullets: [
      "Bulk Resume Analyzer to rank applicants",
      "Bulk Resume Editor for consistent, branded CVs",
      "Talent Pool to share shortlists and approve interview requests",
      "WhatsApp inbox to keep candidates warm",
    ],
    icon: "building",
    modules: ["ai-resume-screening-software", "recruitment-resume-editor", "talent-pool-software"],
  },
  {
    id: "hr-teams",
    title: "HR teams",
    short: "One structured process from requirement to joining, with approvals, offers and a joining checklist.",
    text: "HR teams need a repeatable process that managers actually follow. CareerFlix keeps requirements, candidates, approvals and offers together.",
    bullets: [
      "AI Hiring Flow: requirements, pipeline and approval gates",
      "Assessments and video interviews for fair, consistent screening",
      "Roles and permissions per team member",
      "Reports for interviews and assessments",
    ],
    icon: "users",
    modules: ["ai-recruitment-software", "skills-assessment-software", "one-way-video-interview-software"],
  },
  {
    id: "hiring-managers",
    title: "Hiring managers",
    short: "Review ranked candidates, watch short answers and decide with context, without a pile of CVs.",
    text: "Hiring managers want the strongest few candidates, fast.",
    bullets: [
      "Ranked candidates with AI scores and summaries",
      "Short video answers instead of long CVs",
      "Share links and client access to a talent pool",
      "Clear approvals when it is time to decide",
    ],
    icon: "user-round-check",
    modules: ["one-way-video-interview-software", "talent-pool-software", "ai-recruitment-software"],
  },
  {
    id: "high-volume-hiring",
    title: "High-volume hiring",
    short: "Hundreds of applicants, one structured funnel: forms, ranking, bulk invites and reminders.",
    text: "When hundreds apply, manual screening does not scale.",
    bullets: [
      "Job forms with share link, QR code and embed",
      "Resume ranking in batches of 50",
      "Bulk invitations for up to 1,000 candidates by Excel or CSV",
      "Automatic reminders",
    ],
    icon: "trending-up",
    modules: ["job-application-form-software", "ai-resume-screening-software", "skills-assessment-software"],
  },
];

/* ------------------------------------------------------------- Security */

export const securityStats = [
  { value: "30", label: "Days until deleted resume analyses are permanently removed, by default" },
  { value: "90", label: "Days until job form submitter IP addresses are removed, by default" },
  { value: "15", label: "Minutes: candidate documents are served through short-lived links" },
];

export const securityFeatures: { title: string; body: string; icon: IconName }[] = [
  { icon: "users", title: "Role-based access", body: "Give each team member only the access they need, per module and action (create, read, update, delete). Restrict people to specific interviews, assessments or forms. Team management, API keys and billing stay with the account owner." },
  { icon: "lock", title: "Protected sign-in", body: "Sign in with your password and a one-time code sent by email. Codes expire quickly and allow only a few attempts, and repeated failures lock the account or address for a period. Password rules require upper and lower case letters, a number and a special character." },
  { icon: "log-out", title: "Session control", body: "Signing out ends a session on the server, and changing your password invalidates earlier sessions." },
  { icon: "link", title: "Expiring, signed links", body: "Share links for CVs, interviews, assessments and talent pool candidates are signed and expire. Candidate documents are served through short-lived links (15 minutes)." },
  { icon: "key-round", title: "Encrypted secrets", body: "Sensitive credentials, such as connected WhatsApp and outreach workspace keys, are stored encrypted, and only a masked value is shown back to you." },
  { icon: "webhook", title: "API and webhook protection", body: "API keys are shown only after a one-time code, can be revoked, and webhooks are sent over HTTPS with a signature so you can verify them." },
];

export const securityHandling: { title: string; body: string; icon: IconName }[] = [
  { icon: "file-check", title: "Upload checks", body: "File type, size and count are checked, and spreadsheet formulas in imported or exported files are neutralised." },
  { icon: "database", title: "Separate customer data", body: "Every record belongs to one account, and team access is limited to what each person is allowed to see." },
  { icon: "history", title: "Audit trail", body: "Important account events, such as password changes and role changes, are recorded." },
];

export const retention = [
  { label: "Deleted resume analyses", value: "Permanently removed after 30 days by default" },
  { label: "Job form submitter IP addresses", value: "Removed after 90 days by default" },
  { label: "WhatsApp messages", value: "Optional automatic deletion, set by your administrator" },
  { label: "Temporary files used for CV processing", value: "Deleted after processing" },
];

/* --------------------------------------------------------- Integrations */

export const integrations: { title: string; body: string; icon: IconName }[] = [
  { icon: "code", title: "REST API", body: "Create and manage interviews, interview invitations, assessments and assessment invitations from your own systems, using an API key." },
  { icon: "webhook", title: "Webhooks", body: "Get notified when an interview is completed or an assessment is completed. Deliveries are sent over HTTPS and signed so you can verify them." },
  { icon: "message-circle", title: "WhatsApp", body: "Connect a number through Meta’s Cloud API, or a QR session, to message candidates from CareerFlix." },
  { icon: "mail", title: "Email templates", body: "Edit the emails candidates receive for invitations, reminders, completion and decisions." },
  { icon: "credit-card", title: "Billing", body: "Manage subscriptions and invoices through a secure billing portal." },
];

export const webhookSteps = [
  { title: "Create an endpoint", body: "Create an HTTPS endpoint on your side." },
  { title: "Add it in CareerFlix", body: "Add the URL under Settings > Webhooks and choose the event." },
  { title: "Verify signatures", body: "Check the signature and timestamp on each delivery." },
  { title: "Rotate when needed", body: "Rotate the secret at any time." },
];

export const integrationAvailability = [
  { label: "API keys", value: "Professional, Premium AI and Enterprise" },
  { label: "Webhooks", value: "Account setting; see your plan" },
  { label: "WhatsApp connection", value: "All plans can connect; broadcasts and AI agent need Premium AI or Enterprise" },
];

export const integrationFaq: QA[] = [
  { q: "Which events are available as webhooks?", a: "Interview completed and assessment completed." },
  { q: "Who can create API keys?", a: "The account owner, on plans that include API access. Revealing a key requires a one-time code." },
  { q: "Do you have ready-made integrations with applicant tracking systems?", a: "Not at this time. Use the API and webhooks to connect your own systems." },
];

/* --------------------------------------------------------------- About */

export const values: { title: string; body: string; icon: IconName }[] = [
  { icon: "eye", title: "Clarity", body: "Everyone should know where a candidate is in the process and what happens next." },
  { icon: "scale", title: "Fairness", body: "Every candidate should get the same questions, the same time and a consistent review." },
  { icon: "zap", title: "Speed with care", body: "Automation should save time on the routine, and leave decisions to people." },
];

export const howWeWork: { title: string; body: string; icon: IconName }[] = [
  { icon: "user-round-check", title: "Candidate-friendly", body: "No account needed to interview or take a test, and a simple, clear experience." },
  { icon: "sparkles", title: "Practical AI", body: "AI drafts, scores and explains. People approve and decide." },
  { icon: "shield-check", title: "Respect for data", body: "Candidate data is protected with access controls and secure sign-in. See our Security page." },
];

/* --------------------------------------------------------------- Legal */

export type LegalSection = { title: string; intro?: string; groups?: { label?: string; items: string[] }[]; outro?: string[] };
export type LegalDoc = { title: string; effective: string; intro: string[]; sections: LegalSection[] };

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  effective: "April 2, 2026",
  intro: ["CareerFlix is committed to protecting your privacy and ensuring secure handling of your data."],
  sections: [
    {
      title: "Information We Collect",
      groups: [
        { label: "Personal Information", items: ["Name, email address, phone number", "Account login credentials", "Candidate information submitted by recruiters"] },
        { label: "Usage Data", items: ["IP address", "Device and browser type", "Platform activity and interaction logs"] },
        { label: "Video & Assessment Data", items: ["Recorded interview responses", "Evaluation scores and feedback"] },
      ],
    },
    {
      title: "How We Use Information",
      intro: "We use your data to:",
      groups: [{ items: ["Facilitate interview workflows", "Enable communication between recruiters and candidates", "Send transactional notifications and alerts", "Improve platform functionality and performance", "Maintain security and prevent misuse"] }],
    },
    {
      title: "Email Communications",
      intro: "CareerFlix sends only transactional emails, such as:",
      groups: [{ items: ["Interview invitations", "Reminders and notifications", "Account-related updates"] }],
      outro: ["We do not send unsolicited promotional emails."],
    },
    {
      title: "Data Sharing",
      intro: "We do not sell or rent personal data. We may share data with:",
      groups: [{ items: ["Authorized users within the platform (e.g., recruiters reviewing candidates)", "Trusted service providers (hosting, email, analytics)", "Legal authorities if required by law"] }],
    },
    {
      title: "Data Security",
      intro: "We implement industry-standard security measures, including:",
      groups: [{ items: ["Encryption", "Secure cloud infrastructure", "Access control mechanisms"] }],
    },
    {
      title: "Data Retention",
      intro: "We retain data only for as long as necessary to:",
      groups: [{ items: ["Provide services", "Meet legal and compliance obligations", "Support operational requirements"] }],
    },
    {
      title: "User Rights",
      intro: "Depending on your jurisdiction, you may have rights to:",
      groups: [{ items: ["Access your data", "Request correction or deletion", "Withdraw consent"] }],
    },
    {
      title: "Cookies & Tracking",
      intro: "We use cookies and similar technologies to:",
      groups: [{ items: ["Improve user experience", "Analyze platform usage", "Enhance performance"] }],
    },
    {
      title: "Third-Party Services",
      intro: "CareerFlix may use third-party services to operate efficiently, including:",
      groups: [{ items: ["Cloud hosting providers", "Email delivery services", "Analytics tools"] }],
    },
    { title: "International Data Transfers", outro: ["Your data may be processed in different countries depending on infrastructure and service providers, with appropriate safeguards in place."] },
    { title: "Updates to Privacy Policy", outro: ["We may update this Privacy Policy periodically. Continued use of the platform constitutes acceptance of any updates."] },
    { title: "Contact", outro: ["For privacy-related inquiries: support@careerflix.com"] },
  ],
};

export const termsOfService: LegalDoc = {
  title: "Terms of Service",
  effective: "April 2, 2026",
  intro: [
    "Welcome to CareerFlix. CareerFlix is a modern SaaS platform that enables employers and recruiters to conduct one-way video interviews and manage candidate evaluations digitally.",
    "By accessing or using our platform, you agree to be bound by these Terms of Service.",
  ],
  sections: [
    { title: "Platform Overview", intro: "CareerFlix provides tools for:", groups: [{ items: ["Sending interview invitations", "Recording candidate video responses", "Evaluating and managing hiring workflows"] }], outro: ["Our platform operates similarly to other industry solutions such as Hireflix."] },
    { title: "Eligibility", intro: "By using CareerFlix, you confirm that:", groups: [{ items: ["You are at least 18 years old", "You have the authority to enter into this agreement", "You comply with all applicable laws and regulations"] }] },
    { title: "Account Registration & Security", groups: [{ items: ["You must provide accurate and complete information", "You are responsible for maintaining the confidentiality of your account credentials", "You are responsible for all activities under your account"] }] },
    { title: "Acceptable Use", intro: "You agree NOT to:", groups: [{ items: ["Use the platform for illegal, fraudulent, or unethical purposes", "Upload or share abusive, misleading, or harmful content", "Attempt to gain unauthorized access to the system", "Misuse candidate data or violate privacy regulations"] }] },
    { title: "Candidate Data Responsibility", groups: [{ items: ["All candidate data is uploaded by employers or users", "You confirm that you have obtained proper consent from candidates", "CareerFlix acts only as a processor/facilitator and does not own candidate data"] }] },
    { title: "Email Communications", intro: "By using CareerFlix, you agree to receive transactional emails, including:", groups: [{ items: ["Interview invitations", "Notifications and reminders", "Evaluation updates", "Account and system alerts"] }], outro: ["CareerFlix does not send unsolicited marketing emails through the platform."] },
    { title: "Intellectual Property", outro: ["All content, software, design, and technology associated with CareerFlix are the exclusive property of CareerFlix.", "You may not copy, distribute, or reproduce any part of the platform without prior written consent."] },
    { title: "Service Availability", outro: ["We strive to maintain high availability but do not guarantee uninterrupted or error-free operation at all times."] },
    { title: "Third-Party Services", outro: ["CareerFlix may use or integrate with third-party services (such as cloud hosting, analytics, and email providers) to deliver its functionality."] },
    { title: "Limitation of Liability", intro: "CareerFlix shall not be liable for:", groups: [{ items: ["Any indirect, incidental, or consequential damages", "Loss of data due to user actions or third-party integrations"] }] },
    { title: "Account Suspension & Termination", intro: "We reserve the right to suspend or terminate accounts if:", groups: [{ items: ["These terms are violated", "The platform is misused", "Required legal or compliance actions arise"] }] },
    { title: "Changes to Terms", outro: ["We may update these Terms of Service at any time. Continued use of the platform constitutes acceptance of updated terms."] },
    { title: "Governing Law", outro: ["These Terms shall be governed by applicable laws of the jurisdiction in which CareerFlix operates."] },
    { title: "Contact", outro: ["For any questions regarding these Terms: support@careerflix.com"] },
  ],
};
