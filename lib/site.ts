export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://careerflix.com").replace(/\/$/, "");
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://hire.careerflix.com").replace(/\/$/, "");
export const CANDIDATE_URL = (process.env.NEXT_PUBLIC_CANDIDATE_URL || "https://candidate.careerflix.com").replace(/\/$/, "");

export const site = {
  name: "CareerFlix",
  tagline: "Hiring, powered by AI",
  description:
    "Video interviews, skills assessments, job forms, resume screening and WhatsApp messaging — one platform for the whole hiring process.",
  supportEmail: "support@careerflix.com",
  links: {
    login: `${APP_URL}/login/client`,
    signup: `${APP_URL}/signup/client`,
    candidateLogin: `${CANDIDATE_URL}/login`,
    demo: "/request-demo/",
    contact: "/contact/",
    pricing: "/plans-and-pricing/",
  },
};

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href?: string; items?: NavLink[] };

export const mainNav: NavGroup[] = [
  {
    label: "Product",
    items: [
      { label: "Platform overview", href: "/platform/", description: "Eight modules, one candidate record" },
      { label: "Video Interviews", href: "/one-way-video-interview-software/", description: "One-way interviews, AI-scored" },
      { label: "Assessments", href: "/skills-assessment-software/", description: "Timed, auto-graded skills tests" },
      { label: "Job Forms", href: "/job-application-form-software/", description: "Branded application forms" },
      { label: "Talent Pool", href: "/talent-pool-software/", description: "Share shortlists with clients" },
      { label: "WhatsApp", href: "/whatsapp-recruitment/", description: "Inbox, broadcasts and AI agent" },
      { label: "AI Resume Screening", href: "/ai-resume-screening-software/", description: "Rank 50 CVs per batch" },
      { label: "Resume Editor", href: "/recruitment-resume-editor/", description: "Clean, branded CVs" },
      { label: "AI Hiring Flow", href: "/ai-recruitment-software/", description: "Requirement to joining" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { label: "Recruitment agencies", href: "/hiring-solutions/#recruitment-agencies" },
      { label: "HR teams", href: "/hiring-solutions/#hr-teams" },
      { label: "Hiring managers", href: "/hiring-solutions/#hiring-managers" },
      { label: "High-volume hiring", href: "/hiring-solutions/#high-volume-hiring" },
    ],
  },
  { label: "Pricing", href: "/plans-and-pricing/" },
  {
    label: "Resources",
    items: [
      { label: "FAQ", href: "/faq/" },
      { label: "Integrations and API", href: "/recruitment-integrations-webhooks/" },
      { label: "Security", href: "/security/" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about-careerflix/" },
      { label: "Contact", href: "/contact/" },
      { label: "Request a demo", href: "/request-demo/" },
    ],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/platform/" },
      { label: "Video Interviews", href: "/one-way-video-interview-software/" },
      { label: "Assessments", href: "/skills-assessment-software/" },
      { label: "Talent Pool", href: "/talent-pool-software/" },
      { label: "WhatsApp", href: "/whatsapp-recruitment/" },
      { label: "AI Resume Screening", href: "/ai-resume-screening-software/" },
      { label: "Resume Editor", href: "/recruitment-resume-editor/" },
      { label: "AI Hiring Flow", href: "/ai-recruitment-software/" },
      { label: "Job Forms", href: "/job-application-form-software/" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Recruitment agencies", href: "/hiring-solutions/#recruitment-agencies" },
      { label: "HR teams", href: "/hiring-solutions/#hr-teams" },
      { label: "Hiring managers", href: "/hiring-solutions/#hiring-managers" },
      { label: "High-volume hiring", href: "/hiring-solutions/#high-volume-hiring" },
      { label: "Pricing", href: "/plans-and-pricing/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about-careerflix/" },
      { label: "Contact", href: "/contact/" },
      { label: "Request a demo", href: "/request-demo/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Integrations and API", href: "/recruitment-integrations-webhooks/" },
    ],
  },
  {
    title: "Legal and trust",
    links: [
      { label: "Security", href: "/security/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms of Service", href: "/terms-and-conditions/" },
    ],
  },
];
