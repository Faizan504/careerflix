import type { IconName } from "@/components/ui/Icon";

export type ModuleSlug =
  | "one-way-video-interview-software"
  | "skills-assessment-software"
  | "talent-pool-software"
  | "whatsapp-recruitment"
  | "ai-resume-screening-software"
  | "recruitment-resume-editor"
  | "ai-recruitment-software"
  | "job-application-form-software";

export type MockKind =
  | "interviews"
  | "assessments"
  | "talent-pool"
  | "whatsapp"
  | "resume-analyzer"
  | "resume-editor"
  | "hiring-flow"
  | "job-forms";

export type Feature = { title: string; body: string; icon: IconName };
export type Step = { title: string; body: string };
export type QA = { q: string; a: string };
export type PlanTable = {
  title: string;
  note?: string;
  columns: string[];
  rows: { label: string; values: (string | boolean)[] }[];
};

export type Media = { kind: "image" | "video"; src: string; poster?: string; alt: string };

export type Module = {
  slug: ModuleSlug;
  media: Media;
  name: string;
  navLabel: string;
  eyebrow: string;
  summary: string; // card copy used across the site
  short: string; // one-liner used on platform / about pages
  icon: IconName;
  mock: MockKind;
  meta: { title: string; description: string };
  title: [string, string];
  lead: string;
  stats: { value: string; label: string }[];
  problem: { title: string; body: string[] };
  featuresTitle: string;
  features: Feature[];
  steps: Step[];
  extra?: { title: string; items: Feature[] };
  planTable: PlanTable;
  faq: QA[];
  related: ModuleSlug[];
  cta: { title: string; body: string; secondary: "signup" | "contact" | "pricing" };
};

const PLAN_COLS = ["Free Starter", "Basic", "Professional", "Premium AI", "Enterprise"];

export const modules: Module[] = [
  {
    slug: "one-way-video-interview-software",
    media: { kind: "video", src: "/media/lian-answer.mp4", poster: "/media/lian-answer.jpg", alt: "A candidate’s recorded video answer playing back" },
    name: "Video Interviews",
    navLabel: "Video Interviews",
    eyebrow: "Video interviews",
    summary:
      "Send a one-way video interview, let candidates answer when it suits them, and review transcripts, AI scores and summaries in one place.",
    short: "Send one-way video interviews and review transcripts and AI scores.",
    icon: "video",
    mock: "interviews",
    meta: {
      title: "One Way Video Interview Software | CareerFlix",
      description:
        "One way video interview software for hiring teams. Send interviews asynchronously, get transcripts and AI scores, and review answers together.",
    },
    title: ["Interview more candidates,", "without the scheduling"],
    lead: "Send a one-way video interview, let candidates answer when it suits them, and review transcripts, AI scores and summaries in one place.",
    stats: [
      { value: "50", label: "Questions per interview" },
      { value: "1,000", label: "Candidates per Excel or CSV invite list" },
      { value: "5", label: "Retakes you can allow per question" },
    ],
    problem: {
      title: "Stop losing days to phone screens",
      body: [
        "Phone screens and live first rounds take hours of your team’s time and depend on everyone being free at once. With CareerFlix video interviews, every candidate gets the same questions, answers on their own time, and your team reviews the recordings when it suits them.",
        "Each completed interview is transcribed automatically and scored by AI, so you can sort candidates by score and spend your time on the people who matter.",
      ],
    },
    featuresTitle: "Everything you need to run video interviews",
    features: [
      { icon: "list-checks", title: "Question builder", body: "Add up to 50 questions. Each question can have a title, a description and an optional prompt video that you record in the browser or upload." },
      { icon: "timer", title: "Time limits and retakes", body: "Set thinking time (30 seconds to 5 minutes) and a maximum answer length (1 to 5 minutes). Allow 0 to 5 retakes, for the whole interview or per question." },
      { icon: "layout-template", title: "Ready-made templates", body: "Start from templates for BIM, Software Engineer, Full Stack Developer and CAD Engineer roles, and pick the questions you want." },
      { icon: "palette", title: "Your branding", body: "Show your logo, brand colour and company name on the candidate experience." },
      { icon: "clapperboard", title: "Intro and farewell", body: "Welcome candidates with an optional intro video and close with a farewell message or video." },
      { icon: "mail", title: "Email notifications", body: "Choose when candidates and your team are emailed: invitation, reminder, completion, shortlist and rejection, using your own email templates." },
    ],
    steps: [
      { title: "Create the interview", body: "Choose the type, add your questions or a template, set timings and branding, and publish." },
      { title: "Invite candidates", body: "Invite one person, upload an Excel or CSV list (up to 1,000), or upload CVs and let CareerFlix pre-fill the invites." },
      { title: "Candidates answer on camera", body: "Candidates open the link, test their camera and microphone, and record each answer after a short thinking countdown." },
      { title: "AI transcribes and scores", body: "Transcripts, a score for each answer, an overall score and a short summary are created automatically." },
      { title: "Review, shortlist and share", body: "Watch answers, rate and comment as a team, shortlist or discard, and share a candidate with a hiring manager by link." },
    ],
    extra: {
      title: "A smooth experience for candidates",
      items: [
        { icon: "user-round-check", title: "No account needed", body: "Candidates open the link and confirm their email to start." },
        { icon: "mic", title: "Device check first", body: "A short camera, microphone and speaker test before the interview starts." },
        { icon: "refresh-ccw", title: "Resume where they left off", body: "Answers are saved as candidates go, so a closed tab or lost connection does not mean starting again." },
      ],
    },
    planTable: {
      title: "Interview limits by plan",
      note: "Interview and invitation limits per plan.",
      columns: ["Interviews", "Interview invitations", "Monthly price (USD)"],
      rows: [
        { label: "Free Starter", values: ["5 (one-time)", "5 (one-time)", "$0"] },
        { label: "Basic", values: ["25 per month", "25 per month", "$19"] },
        { label: "Professional", values: ["100 per month", "100 per month", "$79"] },
        { label: "Premium AI", values: ["250 per month", "250 per month", "$199"] },
        { label: "Enterprise", values: ["Unlimited", "Unlimited", "Contact sales"] },
      ],
    },
    faq: [
      { q: "What is a one-way video interview?", a: "Candidates record answers to your questions on their own time. There is no live call, so you can review every interview when it suits you." },
      { q: "Do candidates need an account?", a: "No. Candidates open their invitation link and confirm their email address." },
      { q: "Can candidates re-record an answer?", a: "Yes, if you allow it. You choose how many retakes (0 to 5) for the interview, and can override it per question." },
      { q: "How are answers scored?", a: "CareerFlix transcribes each answer and uses AI to score every answer and give an overall score, a summary and feedback. Your team can add its own ratings and notes alongside the AI score." },
      { q: "Can I send interviews over WhatsApp?", a: "Yes. Invitations are emailed, and also sent by WhatsApp when your account has a WhatsApp number connected and the candidate’s number is valid." },
      { q: "Can I connect interview results to my own systems?", a: "Yes. An “interview completed” webhook can notify your system when a candidate finishes." },
    ],
    related: ["skills-assessment-software", "talent-pool-software", "whatsapp-recruitment"],
    cta: { title: "See video interviews in action", body: "Book a short demo and we will walk you through a complete interview, from invitation to AI-scored review.", secondary: "signup" },
  },
  {
    slug: "skills-assessment-software",
    media: { kind: "image", src: "/images/dev-pair.jpg", alt: "Two colleagues working through a problem together at a computer" },
    name: "Assessments",
    navLabel: "Assessments",
    eyebrow: "Assessments",
    summary:
      "Build timed, auto-graded assessments, invite candidates in bulk and review scores, answers and session recordings in one place.",
    short: "Auto-graded skills tests with webcam and screen recording.",
    icon: "clipboard-check",
    mock: "assessments",
    meta: {
      title: "Skills Assessment Software for Hiring | CareerFlix",
      description: "Skills assessment software for hiring teams. Build auto-graded tests, invite candidates in bulk, and see scores before you interview.",
    },
    title: ["Know who can do the job", "before the interview"],
    lead: "Build timed, auto-graded assessments, invite candidates in bulk and review scores, answers and session recordings in one place.",
    stats: [
      { value: "1,000", label: "Candidates per invite list" },
      { value: "18h", label: "Until an automatic reminder is sent" },
      { value: "100%", label: "Pass mark you control, from 1 to 100" },
    ],
    problem: {
      title: "Move beyond the CV",
      body: [
        "A CV tells you what someone says they can do. An assessment shows what they can actually do. With CareerFlix you create a test once, send it to every shortlisted candidate and compare results on the same scale.",
        "Multiple-choice and image questions are graded automatically against your passing score, so the first result is ready the moment a candidate finishes.",
      ],
    },
    featuresTitle: "What you can build",
    features: [
      { icon: "list-checks", title: "Multiple-choice questions", body: "Four options and one correct answer, graded automatically." },
      { icon: "image", title: "Image-based questions", body: "Add an image to the question and ask candidates to choose the right answer." },
      { icon: "file-up", title: "File-based tasks", body: "Give candidates a file to work from and let them upload their answer for manual review." },
      { icon: "timer", title: "Duration and pass mark", body: "Set the time limit in minutes and a passing score from 1 to 100%." },
      { icon: "layout-template", title: "Professional templates", body: "Start from ready-made questions grouped by category, or write your own." },
      { icon: "pencil", title: "Edit any time", body: "Edit or remove questions later as your hiring needs change." },
    ],
    steps: [
      { title: "Create the assessment", body: "Name it, set the duration and pass mark, and add questions from templates or your own." },
      { title: "Invite candidates", body: "Send invitations one by one or upload an Excel or CSV list of up to 1,000. Invitations can also go out by WhatsApp when your account has it connected." },
      { title: "Candidates take the test", body: "Candidates read the instructions and consent screen, then complete the timed test on their device." },
      { title: "Results appear instantly", body: "Scores, pass or fail and every answer are ready to review. Webcam and screen recordings are kept with the attempt." },
      { title: "Shortlist or share", body: "Shortlist or discard candidates, or share a result with a hiring manager by link." },
    ],
    extra: {
      title: "Built for fair, consistent hiring",
      items: [
        { icon: "scale", title: "Same test for everyone", body: "Every candidate gets the same questions and the same time." },
        { icon: "bell", title: "Automatic reminders", body: "A reminder is sent after 18 hours if a candidate has not started." },
        { icon: "calendar-clock", title: "Expiry you control", body: "Invitations expire two days after they are sent if the candidate has not started." },
      ],
    },
    planTable: {
      title: "Assessment limits by plan",
      columns: ["Assessments", "Assessment invitations", "Monthly price (USD)"],
      rows: [
        { label: "Free Starter", values: ["5 (one-time)", "5 (one-time)", "$0"] },
        { label: "Basic", values: ["25 per month", "25 per month", "$19"] },
        { label: "Professional", values: ["100 per month", "100 per month", "$79"] },
        { label: "Premium AI", values: ["250 per month", "250 per month", "$199"] },
        { label: "Enterprise", values: ["Unlimited", "Unlimited", "Contact sales"] },
      ],
    },
    faq: [
      { q: "Which questions are graded automatically?", a: "Multiple-choice and image-based questions are graded automatically. File-based tasks are reviewed manually." },
      { q: "Can a candidate retake the assessment?", a: "Each invitation allows one attempt." },
      { q: "What happens if time runs out?", a: "The test is submitted automatically with the answers saved so far." },
      { q: "Do candidates need to install anything?", a: "No. The assessment runs in the browser. Candidates are asked for camera access and screen sharing, and see a consent screen before they begin." },
      { q: "Can I connect results to my own systems?", a: "Yes. An “assessment completed” webhook can notify your system when a candidate finishes." },
    ],
    related: ["talent-pool-software", "whatsapp-recruitment", "ai-resume-screening-software"],
    cta: { title: "Test skills before you interview", body: "Book a demo and see an assessment from invitation to scored result.", secondary: "signup" },
  },
  {
    slug: "talent-pool-software",
    media: { kind: "image", src: "/images/studio-talk.jpg", alt: "A team meeting in a bright open-plan office" },
    name: "Talent Pool",
    navLabel: "Talent Pool",
    eyebrow: "Talent pool",
    summary:
      "Keep your best candidates in one place, share them securely with clients and hiring managers, and approve interview requests in one click.",
    short: "Keep and share your best candidates, and approve interview requests.",
    icon: "users",
    mock: "talent-pool",
    meta: {
      title: "Talent Pool Software for Recruitment | CareerFlix",
      description: "Talent pool software that keeps strong candidates ready for the next role. Tag, search and re-engage people you already interviewed.",
    },
    title: ["Turn great interviews into", "a talent pool you can reuse"],
    lead: "Keep your best candidates in one place, share them securely with clients and hiring managers, and approve interview requests in one click.",
    stats: [
      { value: "1", label: "Click to approve an interview request" },
      { value: "0", label: "CVs and videos sent by email" },
      { value: "∞", label: "Roles a great candidate can be reused for" },
    ],
    problem: {
      title: "Do not lose good candidates when the role closes",
      body: [
        "Great candidates often miss out because of timing. With the CareerFlix Talent Pool, you add strong candidates from any interview and keep them ready for the next role or the next client.",
        "Recruiters and HR teams can then share the shortlist with decision makers without sending CVs and videos by email.",
      ],
    },
    featuresTitle: "What the Talent Pool does",
    features: [
      { icon: "user-plus", title: "Add from any interview", body: "Add a candidate to the pool from the interview review page, and remove them at any time." },
      { icon: "search", title: "Search and preview", body: "Search the pool, preview video answers and open full candidate profiles." },
      { icon: "eye", title: "Control what is shared", body: "Choose which candidates appear on the shared pool, and share a single candidate by link." },
      { icon: "key-round", title: "Client and guest access", body: "Add the email addresses allowed to view the pool. Each email gets its own access details." },
      { icon: "calendar-check", title: "Shortlist and request interviews", body: "Clients can browse, shortlist candidates and request an interview slot." },
      { icon: "check-circle", title: "Approve with one click", body: "Review scheduling requests and approve or reject them; the candidate and client are notified by email." },
    ],
    steps: [
      { title: "Shortlist in your interview", body: "Review candidates and add the best ones to the Talent Pool." },
      { title: "Choose who can view", body: "Add the email addresses of clients or hiring managers who should see the pool." },
      { title: "Share the pool", body: "Send the pool link. People sign in with their email and access password." },
      { title: "Clients shortlist and request interviews", body: "They browse profiles and answer videos, shortlist candidates and pick a date and time." },
      { title: "You approve the request", body: "Approve or reject from Scheduling Requests. Approvals are blocked if the slot clashes with one already approved." },
    ],
    planTable: {
      title: "Talent Pool by plan",
      columns: ["Talent Pool sharing", "Monthly price (USD)"],
      rows: [
        { label: "Free Starter", values: [false, "$0"] },
        { label: "Basic", values: [false, "$19"] },
        { label: "Professional", values: [true, "$79"] },
        { label: "Premium AI", values: [true, "$199"] },
        { label: "Enterprise", values: [true, "Contact sales"] },
      ],
    },
    faq: [
      { q: "Where do candidates in the pool come from?", a: "From your interviews. You add a candidate to the pool from the interview review page." },
      { q: "Who can see the pool?", a: "Only the people whose email you add. They sign in with the access details created for them." },
      { q: "Can clients book interviews?", a: "Clients can request a date and time. You approve or reject each request, and the right people are emailed." },
      { q: "Does CareerFlix create the video meeting?", a: "The interview platform (for example Google Meet or Zoom) is recorded with the request. Meeting links are agreed by your team." },
    ],
    related: ["whatsapp-recruitment", "ai-resume-screening-software", "recruitment-resume-editor"],
    cta: { title: "Build a talent pool that works for you", body: "Book a demo and see how to share a shortlist with a client in minutes.", secondary: "contact" },
  },
  {
    slug: "whatsapp-recruitment",
    media: { kind: "image", src: "/images/manager-portrait.jpg", alt: "A smiling recruiter" },
    name: "WhatsApp",
    navLabel: "WhatsApp",
    eyebrow: "WhatsApp",
    summary: "A shared WhatsApp inbox, approved message templates, broadcasts and an AI agent, built for recruitment teams.",
    short: "Shared inbox, templates, broadcasts and an AI agent.",
    icon: "message-circle",
    mock: "whatsapp",
    meta: {
      title: "WhatsApp Recruitment Messaging | CareerFlix",
      description:
        "WhatsApp recruitment software for hiring teams. Message candidates where they reply, send invites and updates, and keep every conversation in one hiring record.",
    },
    title: ["Recruit where candidates", "actually reply"],
    lead: "A shared WhatsApp inbox, approved message templates, broadcasts and an AI agent, built for recruitment teams.",
    stats: [
      { value: "24h", label: "Reply window for candidate conversations" },
      { value: "30", label: "Days of delivery and reply analytics" },
      { value: "8", label: "Guided steps to a safe broadcast" },
    ],
    problem: {
      title: "Email gets ignored. WhatsApp gets answered.",
      body: [
        "Candidates read WhatsApp within minutes. CareerFlix brings WhatsApp into your hiring workflow, so your team can message candidates, send interview and assessment invitations and keep every conversation in one shared inbox.",
        "Connect through Meta’s official Cloud API, or link a number by scanning a QR code.",
      ],
    },
    featuresTitle: "Everything for WhatsApp recruiting",
    features: [
      { icon: "inbox", title: "Team inbox", body: "See every conversation in real time. Assign chats to teammates, pin and star messages, forward messages, and send text and attachments." },
      { icon: "file-text", title: "Message templates", body: "Create, submit to Meta for approval and reuse templates with variables such as the candidate’s name, job title and interview link." },
      { icon: "megaphone", title: "Broadcasts", body: "Send to hundreds of candidates in a guided 8-step wizard, now or scheduled, with a health check before you send." },
      { icon: "users", title: "Audiences", body: "Build audiences from interview candidates with filters, import a CSV or enter numbers. Opted-out numbers are excluded automatically." },
      { icon: "bot", title: "AI agent", body: "Create an AI agent with your own knowledge base, test it in the product and attach it to a number to answer inbound messages." },
      { icon: "bar-chart", title: "Analytics", body: "Track sent, delivered, read and failed rates, top templates and replies for the last 30 days." },
    ],
    steps: [
      { title: "Connect a number", body: "Use Meta’s Cloud API, or scan a QR code to link a WhatsApp number." },
      { title: "Create an audience", body: "Filter your candidates, import a CSV, or enter numbers." },
      { title: "Choose or create a template", body: "Templates are approved by Meta before they can be sent to candidates outside the 24-hour window." },
      { title: "Send or schedule", body: "Pick your audience and template, personalise, review the health check, then send now or schedule." },
      { title: "Reply in the inbox", body: "Replies land in the shared inbox for your team, or are answered by your AI agent." },
    ],
    extra: {
      title: "Responsible messaging, built in",
      items: [
        { icon: "ban", title: "Opt-out handling", body: "Candidates who reply STOP or UNSUBSCRIBE are added to the opt-out list and excluded from future sends." },
        { icon: "copy-x", title: "Duplicate protection", body: "The same number is messaged once per broadcast." },
        { icon: "timer", title: "24-hour reply window", body: "Meta’s reply window is enforced, with a clear timer, so free-form messages are only sent when allowed." },
      ],
    },
    planTable: {
      title: "WhatsApp by plan",
      columns: PLAN_COLS,
      rows: [
        { label: "Broadcasts and campaigns", values: [false, false, false, true, true] },
        { label: "AI agent", values: [false, false, false, true, true] },
        { label: "AI writing assist in the inbox", values: [false, false, false, true, true] },
      ],
    },
    faq: [
      { q: "Do I need a WhatsApp Business API account?", a: "You can connect through Meta’s official Cloud API, or link a number with a QR code. Templates are only available on Meta Cloud API accounts." },
      { q: "Is the QR connection safe for bulk sending?", a: "QR connections use an unofficial WhatsApp Web session, so WhatsApp can restrict numbers that send in bulk. CareerFlix applies pacing and daily limits and asks you to acknowledge the risk. For regular bulk sending, Meta’s Cloud API is the recommended option." },
      { q: "What stops me messaging people who do not want it?", a: "Opt-outs are detected automatically and checked before every send. You can also manage the exclusion list manually." },
      { q: "Can the AI agent answer candidates automatically?", a: "Yes. Attach a deployed AI agent to a number to reply to inbound messages. You can switch the AI off for a single chat at any time." },
      { q: "Can I send interview and assessment invitations on WhatsApp?", a: "Yes, when WhatsApp is connected to your account." },
    ],
    related: ["ai-resume-screening-software", "recruitment-resume-editor", "ai-recruitment-software"],
    cta: { title: "Message candidates where they reply", body: "Book a demo and see the shared inbox, templates and broadcasts in action.", secondary: "contact" },
  },
  {
    slug: "ai-resume-screening-software",
    media: { kind: "image", src: "/images/screening-laptop.jpg", alt: "Someone reviewing a list on a laptop" },
    name: "Bulk Resume Analyzer",
    navLabel: "AI Resume Screening",
    eyebrow: "Bulk resume analyzer",
    summary:
      "Upload up to 50 resumes at a time, add your job description and get every candidate scored, ranked and given a clear recommendation.",
    short: "Score and rank up to 50 CVs per batch.",
    icon: "scan-search",
    mock: "resume-analyzer",
    meta: {
      title: "AI Resume Screening Software | CareerFlix",
      description: "Screen up to 50 resumes at a time. CareerFlix scores and ranks each CV against your job description so you can shortlist the best faster.",
    },
    title: ["Shortlist from hundreds of CVs", "in minutes, not days"],
    lead: "Upload up to 50 resumes at a time, add your job description and get every candidate scored, ranked and given a clear recommendation.",
    stats: [
      { value: "50", label: "Resumes per batch" },
      { value: "10MB", label: "Per file, including scanned CVs" },
      { value: "30", label: "Days default retention for deleted analyses" },
    ],
    problem: {
      title: "Reading every CV takes too long",
      body: [
        "A single opening can attract hundreds of applications. Reading each CV the same careful way is slow, and the best candidates are easy to miss when you are tired at the end of a pile.",
        "The Bulk Resume Analyzer reads every CV against your job description and gives your team a ranked list to start from. People still make the decisions: the analyzer just makes sure you start with the strongest matches.",
      ],
    },
    featuresTitle: "What you get",
    features: [
      { icon: "upload", title: "Bulk upload", body: "Drop up to 50 resumes in one batch. PDF, JPG and PNG files up to 10 MB each are supported, including scanned CVs." },
      { icon: "gauge", title: "Score and recommendation", body: "Each candidate gets an overall score out of 100 and a recommendation: Strongly Recommend, Recommend, Consider or Not Recommended." },
      { icon: "list-ordered", title: "Ranked results", body: "Candidates are ranked from best to worst, with filters by recommendation and search by name or filename." },
      { icon: "pie-chart", title: "Match breakdown", body: "See skills, experience and education match for each candidate, plus a plain-language summary." },
      { icon: "message-square-warning", title: "Interview probe points", body: "Required skills missing from the CV are listed so you know what to ask." },
      { icon: "download", title: "Export", body: "Download the ranked list as CSV, or a single candidate’s report as JSON." },
    ],
    steps: [
      { title: "Describe the job", body: "Type the position and job description, pick a saved job, or start from an AI Hiring requirement. Add skills, experience and education if you want to be specific." },
      { title: "Upload resumes", body: "Add up to 50 CVs and start the analysis." },
      { title: "Watch results arrive", body: "CVs are processed in the background; results appear as each one finishes, and you are emailed when the batch is done." },
      { title: "Review the ranking", body: "Sort, filter and open any candidate’s report." },
      { title: "Export or move on", body: "Download the ranking as CSV, then invite the best candidates to an interview or assessment." },
    ],
    planTable: {
      title: "Resume Analyzer by plan",
      note: "One analysis counts as one batch of up to 50 resumes.",
      columns: ["Batches per month", "Monthly price (USD)"],
      rows: [
        { label: "Free Starter", values: [false, "$0"] },
        { label: "Basic", values: [false, "$19"] },
        { label: "Professional", values: ["500", "$79"] },
        { label: "Premium AI", values: ["2,000", "$199"] },
        { label: "Enterprise", values: ["Unlimited", "Contact sales"] },
      ],
    },
    faq: [
      { q: "How many resumes can I upload?", a: "Up to 50 in one batch. PDF, JPG and PNG files up to 10 MB each are accepted." },
      { q: "Does it work with scanned CVs?", a: "Yes. Image files (JPG and PNG) are accepted, so scanned CVs can be analyzed." },
      { q: "How is the score created?", a: "An AI service reads each CV and scores it against your job description. The skills, experience and education match percentages are calculated by CareerFlix from the CV and your criteria." },
      { q: "Will it make the hiring decision for me?", a: "No. It gives you a ranked starting point; your team makes the decision." },
      { q: "Where do the CVs go?", a: "CVs are sent to an AI service for analysis, and temporary files are deleted after processing. Deleted analyses are permanently removed after the retention period (30 days by default)." },
    ],
    related: ["recruitment-resume-editor", "ai-recruitment-software", "job-application-form-software"],
    cta: { title: "Screen your next pile of CVs in minutes", body: "Book a demo and we will analyze a sample batch with you.", secondary: "contact" },
  },
  {
    slug: "recruitment-resume-editor",
    media: { kind: "image", src: "/images/resume-clipboard.jpg", alt: "A printed résumé on a clipboard next to a laptop" },
    name: "Bulk Resume Editor",
    navLabel: "Resume Editor",
    eyebrow: "Bulk resume editor",
    summary:
      "Upload up to 50 CVs, let AI structure them, polish the details and apply one template with your logo, then download or share.",
    short: "Turn messy CVs into clean, branded resumes.",
    icon: "file-pen",
    mock: "resume-editor",
    meta: {
      title: "Resume Editor for Recruiters | CareerFlix",
      description: "Turn messy CVs into clean, consistent resumes. Upload up to 50 at once, edit with AI help, apply a template and your logo, and download.",
    },
    title: ["Send clients CVs that", "all look professional"],
    lead: "Upload up to 50 CVs, let AI structure them, polish the details and apply one template with your logo, then download or share.",
    stats: [
      { value: "50", label: "CVs per batch" },
      { value: "120", label: "Resume layouts" },
      { value: "9", label: "Accent colour palettes" },
    ],
    problem: {
      title: "Every CV in a different format?",
      body: [
        "Recruiters spend hours copying details from CVs into a standard format before sending them to a client. The Bulk Resume Editor does the heavy lifting: it reads each CV, organises the details into one structure and lets you apply a consistent, branded design.",
      ],
    },
    featuresTitle: "What you can do",
    features: [
      { icon: "upload", title: "Bulk upload", body: "Upload up to 50 CVs per batch (PDF, JPG or PNG). Extraction runs in the background and you are emailed when it is finished." },
      { icon: "sparkles", title: "AI structuring", body: "Details are organised into personal info, summary, experience, education, skills, languages, certifications, projects and more." },
      { icon: "pencil", title: "Full editor", body: "Edit any section, drag to reorder, use the rich-text editor and autosave. AI can suggest text, skills and software proficiencies." },
      { icon: "layout-template", title: "120 templates", body: "Choose from a library of 120 layouts and apply a colour from nine accent palettes." },
      { icon: "badge", title: "Your logo", body: "Add your company logo in one of seven positions, including a faint watermark." },
      { icon: "share", title: "Download and share", body: "Download as PDF, PNG or JPEG, or send a signed share link that you can revoke." },
    ],
    steps: [
      { title: "Upload CVs", body: "Drop up to 50 CVs and submit." },
      { title: "AI extracts the details", body: "Watch progress under Processing; finished CVs move to Ready to edit." },
      { title: "Edit and complete", body: "Fix details, fill gaps and check the completeness score." },
      { title: "Apply your design", body: "Pick a template, accent colour and logo and apply it to all finished CVs in one click." },
      { title: "Download, share or shortlist", body: "Download each CV, share a link, or mark it shortlisted or rejected." },
    ],
    planTable: {
      title: "Resume Editor by plan",
      note: "One upload batch counts as one unit.",
      columns: ["Batches per month", "Monthly price (USD)"],
      rows: [
        { label: "Free Starter", values: [false, "$0"] },
        { label: "Basic", values: [false, "$19"] },
        { label: "Professional", values: ["100", "$79"] },
        { label: "Premium AI", values: ["Unlimited", "$199"] },
        { label: "Enterprise", values: ["Unlimited", "Contact sales"] },
      ],
    },
    faq: [
      { q: "How many CVs can I upload at once?", a: "Up to 50 per batch. PDF, JPG and PNG files up to 5 MB each are accepted." },
      { q: "Can I add my company logo?", a: "Yes. Upload your logo and place it in one of seven positions." },
      { q: "What formats can I download?", a: "PDF, PNG and JPEG." },
      { q: "Can I share a CV without sending a file?", a: "Yes. Each CV can have a signed share link that expires (30 days by default) and can be revoked at any time." },
      { q: "Does it replace my review?", a: "No. AI extraction is a fast first pass. Always review the details before sending a CV to a client." },
    ],
    related: ["ai-recruitment-software", "job-application-form-software", "one-way-video-interview-software"],
    cta: { title: "Standardise your CVs in minutes", body: "Book a demo and we will format a sample batch with you.", secondary: "contact" },
  },
  {
    slug: "ai-recruitment-software",
    media: { kind: "image", src: "/images/workshop.jpg", alt: "A hiring team planning together at a whiteboard" },
    name: "AI Hiring Flow",
    navLabel: "AI Hiring Flow",
    eyebrow: "AI hiring flow",
    summary:
      "Create requirements, match and screen candidates with AI, get approvals at every gate and move people from shortlist to offer to joining.",
    short: "Requirements, approvals, pipeline, offers and joining.",
    icon: "workflow",
    mock: "hiring-flow",
    meta: {
      title: "AI Recruitment Software for Candidate Screening | CareerFlix",
      description: "Run your whole hiring process in one place: requirements, AI candidate matching, approvals, pipeline, offers and joining.",
    },
    title: ["One workflow from", "open role to first day"],
    lead: "Create requirements, match and screen candidates with AI, get approvals at every gate and move people from shortlist to offer to joining.",
    stats: [
      { value: "11", label: "Weighted scoring factors" },
      { value: "14", label: "Pipeline stages, from New to Hired" },
      { value: "1,000", label: "Rows per CSV or Excel import" },
    ],
    problem: {
      title: "Hiring that does not live in spreadsheets",
      body: [
        "Most teams track requirements in one file, candidates in another and approvals in email. Nothing connects, and nobody knows who is waiting on whom.",
        "The AI Hiring Flow gives every role one pipeline: the requirement, the candidates, the approvals, the offer and the joining checklist all sit together, with AI helping at the points where it saves time.",
      ],
    },
    featuresTitle: "Everything in one workflow",
    features: [
      { icon: "file-text", title: "Requirements", body: "Create from scratch, with AI, from a template or by copying a past role. Submit for approval and track who has signed off." },
      { icon: "user-plus", title: "Candidate sourcing", body: "Add candidates by quick add, full profile or AI CV upload, import CSV or Excel files, and search or save talent searches and shortlists." },
      { icon: "sparkles", title: "AI candidate matching", body: "Every candidate is scored against the requirement across 11 weighted factors, with strengths and gaps." },
      { icon: "kanban", title: "Pipeline tracker", body: "A board with 14 stages from New to Hired. Collapse stages, filter and move candidates with a drag." },
      { icon: "shield-check", title: "Approval gates", body: "Six gates (technical review, hiring manager review, salary, offer, documents and joining) stop a candidate moving forward without sign-off." },
      { icon: "badge-check", title: "Verification", body: "Ask candidates to confirm their own details through a secure link, or verify them yourself." },
      { icon: "handshake", title: "Offers", body: "Create offers from templates, send them, record acceptance or decline and handle negotiation." },
      { icon: "door-open", title: "Joining Center", body: "Track documents, checklists and joining dates, and convert a joined candidate to an employee." },
      { icon: "activity", title: "Action Center and Team Performance", body: "See what needs attention today, and how recruiters and teams are performing." },
    ],
    steps: [
      { title: "Open a requirement", body: "Define the role, skills and how candidates should be scored. Send it for approval." },
      { title: "Find candidates", body: "Add, import or search for candidates and link them to the requirement." },
      { title: "Match and verify", body: "Review match scores and ask candidates to confirm their details." },
      { title: "Move through the pipeline", body: "Progress candidates through 14 stages; approval gates ask for the right sign-off." },
      { title: "Offer and join", body: "Send the offer, collect documents and confirm the joining date." },
    ],
    extra: {
      title: "AI where it helps, people where it matters",
      items: [
        { icon: "pen-line", title: "AI drafting", body: "Draft a requirement from a short description, write job post copy and candidate outreach, and ask questions about your hiring data." },
        { icon: "message-square-text", title: "AI explanations", body: "Get a short written explanation of why a candidate does or does not match a role." },
        { icon: "user-round-check", title: "You decide", body: "The match score uses transparent, weighted rules. AI suggestions are drafts, and approvals always need a person." },
      ],
    },
    planTable: {
      title: "AI Hiring Flow by plan",
      columns: ["AI Hiring Flow", "Monthly price (USD)"],
      rows: [
        { label: "Free Starter", values: [false, "$0"] },
        { label: "Basic", values: [false, "$19"] },
        { label: "Professional", values: [false, "$79"] },
        { label: "Premium AI", values: [true, "$199"] },
        { label: "Enterprise", values: [true, "Contact sales"] },
      ],
    },
    faq: [
      { q: "Does the AI make hiring decisions?", a: "No. AI helps with drafting, summaries and explanations. Match scores follow transparent, weighted rules, and approvals always need a person." },
      { q: "How are candidates scored?", a: "Against 11 factors: position, skills, experience, industry, software and tools, location, availability, salary, education, certifications and language. You choose how much each counts." },
      { q: "Can candidates confirm their own details?", a: "Yes. A secure, single-use link lets a candidate verify their information." },
      { q: "Can I import candidates from a spreadsheet?", a: "Yes. Import CSV or Excel files (up to 1,000 rows each) with duplicate checks, and undo an import if needed." },
      { q: "Which plans include it?", a: "Premium AI and Enterprise." },
    ],
    related: ["job-application-form-software", "one-way-video-interview-software", "skills-assessment-software"],
    cta: { title: "See the whole hiring process in one place", body: "Book a demo and follow one role from requirement to joining.", secondary: "pricing" },
  },
  {
    slug: "job-application-form-software",
    media: { kind: "image", src: "/images/applicant.jpg", alt: "A smiling applicant in a café" },
    name: "Job Forms",
    navLabel: "Job Forms",
    eyebrow: "Job forms",
    summary: "Drag and drop a branded application form, share it anywhere and track every applicant from application to hire.",
    short: "Branded application forms with 15 hiring statuses.",
    icon: "clipboard-list",
    mock: "job-forms",
    meta: {
      title: "Job Application Form Software | CareerFlix",
      description:
        "Job application form software that collects complete applications. Build branded forms, capture the right details and start every hire with clean data.",
    },
    title: ["Collect better applications", "with forms you build in minutes"],
    lead: "Drag and drop a branded application form, share it anywhere and track every applicant from application to hire.",
    stats: [
      { value: "15", label: "Hiring statuses, from Application Received to Hired" },
      { value: "5", label: "Ready-made form templates" },
      { value: "5", label: "Themes, from Professional to Dark" },
    ],
    problem: {
      title: "Applications that arrive complete",
      body: [
        "Generic email applications arrive without the details you need. A CareerFlix job form asks for exactly what you want, in the order you want, and puts every response in one place.",
      ],
    },
    featuresTitle: "What you can build",
    features: [
      { icon: "grip", title: "Drag-and-drop builder", body: "Text, long text, email, number, phone, link, date, time, dropdown, radio, checkbox, rating and file upload fields, plus headings and dividers." },
      { icon: "list-checks", title: "Ready-made questions", body: "Start from recruitment questions for personal details, experience, skills, education, documents and screening." },
      { icon: "sparkles", title: "Templates and AI", body: "Start from five templates (Job Application, Quick Apply, Technical Screening, Internship / Fresher, Employee Referral) or describe a form and let AI draft it." },
      { icon: "layers", title: "Multi-step forms", body: "Group fields into sections with a progress bar, and use conditional logic to show or hide questions." },
      { icon: "palette", title: "Themes", body: "Choose from Professional, Modern, Minimal, Dark and Light themes." },
      { icon: "sheet", title: "Excel import and export", body: "Import form fields from Excel, export the form structure and export candidates." },
    ],
    steps: [
      { title: "Build the form", body: "Pick a template, use AI, or start blank, and add your fields." },
      { title: "Share it", body: "Publish a link, QR code or embed code, or share by email, WhatsApp and LinkedIn." },
      { title: "Candidates apply", body: "No account needed. They fill in the form and upload their documents." },
      { title: "Review and track", body: "Move applicants through 15 hiring statuses, add notes and tags and search the list." },
      { title: "Invite to the next step", body: "Invite a candidate to an interview or an assessment straight from the application." },
    ],
    planTable: {
      title: "Job Forms by plan",
      note: "Limit applies to active forms.",
      columns: ["Active forms", "Monthly price (USD)"],
      rows: [
        { label: "Free Starter", values: ["3", "$0"] },
        { label: "Basic", values: ["20", "$19"] },
        { label: "Professional", values: ["100", "$79"] },
        { label: "Premium AI", values: ["Unlimited (fair use)", "$199"] },
        { label: "Enterprise", values: ["Unlimited", "Contact sales"] },
      ],
    },
    faq: [
      { q: "Do applicants need an account?", a: "No. They open the link and apply." },
      { q: "Can applicants upload their CV?", a: "Yes. File upload fields let applicants attach CVs and other documents." },
      { q: "Can I see when someone applies again?", a: "Yes. Returning applicants are detected by email or phone and previous applications are shown." },
      { q: "Can I move an applicant to an interview?", a: "Yes. From the application you can invite the candidate to an existing interview or assessment." },
    ],
    related: ["one-way-video-interview-software", "skills-assessment-software", "talent-pool-software"],
    cta: { title: "Collect better applications today", body: "Book a demo and build a form with us.", secondary: "signup" },
  },
];

export const moduleBySlug = Object.fromEntries(modules.map((m) => [m.slug, m])) as Record<ModuleSlug, Module>;

/** LinkedIn Automation is enabled per account by an administrator and has no landing page yet. */
export const linkedInModule = {
  name: "LinkedIn Automation",
  short: "Outreach campaigns with AI-assisted replies.",
  icon: "linkedin" as IconName,
};
