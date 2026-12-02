// Single source of truth for site copy, generated from CV.md.
// Update CV.md and mirror changes here — page components stay presentational.

export type NavLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  monogram: string;
  eyebrow: string;
  taglines: string[];
  positioning: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
};

export type AboutContent = {
  whoIAm: string;
  whatIBuild: string;
};

export type EducationEntry = {
  institution: string;
  location: string;
  credential: string;
  dates: string;
  honors: string[];
};

export type ContinuingEducationEntry = {
  title: string;
  provider: string;
};

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: ImageAsset;
};

export type ExperienceEntry = {
  title: string;
  org: string;
  dateLine: string;
  bullets: string[];
  stack?: string[];
  image?: ImageAsset;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type RecognitionStat = {
  value: string;
  label: string;
};

export type ListItem = {
  title: string;
  detail: string;
};

export const navLinks: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
];

export const profile: Profile = {
  name: "Malama Masheke",
  monogram: "MM",
  eyebrow: "Software Engineer",
  taglines: [
    "I build to solve problems",
    "I build data-driven products",
    "I build for fun",
    "I lead projects",
    "I work in teams",
    "I am hardworking, goal oriented and resilient",
  ],
  positioning: "Software Development, Product Management, and Data Analysis.",
  location: "Salisbury, North Carolina, USA",
  phone: "(+1) 704-223-7645",
  email: "gabrielmasheke@gmail.com",
  github: "https://github.com/malgmash",
  linkedin: "https://www.linkedin.com/in/malama-masheke",
};

export const about: AboutContent = {
  whoIAm:
    "Undergraduate at Livingstone College, Presidential Scholar with a 4.0 GPA. I use my hardwork, determination and resilience to analyze, design, lead and build projects. I solve problems and have fun while doing it. From front-end to back-end to interpreting data, I do it all and do not limit myself.",
  whatIBuild:
    "From full-stack applications to AI agents, I design security into the schema rather than adding it later, and I build for the cases where correctness matters: who can access what, whether the data holds up, and what happens when the system is asked something it can't answer. I also work alongside AI coding agents, scoping the tasks, reviewing the output, and owning the design decisions myself.",
};

export const education: EducationEntry[] = [
  {
    institution: "Livingstone College",
    location: "Salisbury, NC",
    credential: "Undergraduate, Computer Information Systems",
    dates: "January 2026 to May 2029 (expected)",
    honors: ["Presidential Scholar", "GPA: 4.0", "Honors Student"],
  },
];

export const continuingEducation: ContinuingEducationEntry = {
  title: "Python Programming: Machine Learning and Deep Learning",
  provider: "Oak Academy via Udemy",
};

// Order: Demos, AuditX, Dental Time Machine, Tri-Ask-Me, Last Call.
export const projects: Project[] = [
  {
    slug: "demos",
    title: "demos, Full-Stack Voting Platform",
    subtitle: "2-person team, backend and system design owner (July 2026)",
    description:
      "Built and deployed a workspace-scoped voting platform supporting single-choice, multiple-choice, and ranked-choice voting, roughly 11,700 lines across the codebase.",
    details: [
      "Authored the system design document and relational data model from scratch, then implemented 17 migrations totaling about 2,000 lines of SQL",
      "Designed the authorization layer as 40 Row-Level Security policies across 12 tables, backed by 30 security-definer functions with search_path pinned on every one",
      "Implemented Instant-Runoff Voting tabulation in full, including exhausted ballots dropped from both the round count and the majority denominator, and ties for lowest where all tied candidates are eliminated in the same round behind an all-tied guard",
      "Enforced vote integrity with three structural database constraints: unique(session_id, user_id), unique(vote_id, option_id), and a unique index on (vote_id, rank)",
      "Found and closed a real ballot-secrecy vulnerability where vote_selections could be joined back to votes through vote_id, replacing the linkage with a dense_rank() anonymized ballot_ref in migration 014",
      "Shipped the departments feature that the original design document had scoped as phase two",
      "Directed an AI coding agent as an engineering partner: scoped tasks, reviewed every diff, and retained architecture and security decisions",
      "Current work: adding test coverage and CI, which the project does not yet have",
    ],
    stack: [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "Supabase Auth",
      "Supabase Realtime",
      "SQL",
      "TypeScript",
    ],
    repoUrl: "https://github.com/malgmash/Demos",
    liveUrl: "https://demos-rust-eight.vercel.app/",
    image: {
      src: "/demos-screenshot.png",
      width: 1919,
      height: 942,
      alt: "Dēmos workspace dashboard showing sessions, total votes cast, and turnout",
    },
  },
  {
    slug: "auditx",
    title: "AuditX, Financial Auditing Platform for Companies",
    subtitle: "24-hour hackathon, product and backend lead (September 2026)",
    description:
      "Built a full-stack web app that audits employee expenses, receipts, and timesheets at 20 to 100 person companies, groups suspicious patterns into investigation cases, and leaves every final decision to a human admin.",
    details: [
      "Designed two services sharing one PostgreSQL database: a Next.js 15 app owning auth, pages, uploads, and notifications, and a Python FastAPI analysis service owning extraction, detection, scoring, and the investigator",
      "Built three fraud checks: exact and near-duplicate receipts through SHA-256 and perceptual image hashing, unusual spending, and impossible or overlapping timesheet hours",
      "Scored spending risk against each employee's and department's own history using median-based baselines, so a flag reflects that company's normal rather than a fixed threshold",
      "Added a cross-signal rule that flags hours logged at one location while a receipt places the same employee in another city that day",
      "Grouped related findings into investigation cases, with an NVIDIA NIM model writing a brief for each: what was found, the supporting evidence, review steps, questions to ask, and plausible innocent explanations",
      "Kept confidence scores rule-based rather than model-generated, and removed personal data before any AI call",
      "Enforced roles with Auth.js, re-checked server side on every protected route, scoped employee queries to their own records at the database layer, and wrote every admin action to an audit log",
      "Pushed live notifications for holds and case decisions over Server-Sent Events",
    ],
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "pgvector",
      "Python",
      "FastAPI",
      "NVIDIA NIM",
      "Auth.js",
      "Server-Sent Events",
      "Recharts",
      "Vercel",
    ],
    repoUrl: "https://github.com/malgmash/AuditX",
    liveUrl: "https://audit-x-three.vercel.app",
    image: {
      src: "/auditx-screenshot.png",
      width: 1888,
      height: 859,
      alt: "AuditX admin Employees view listing 49 people with department, risk score, open cases, and amount at risk, sorted by amount at risk",
    },
  },
  {
    slug: "dental-time-machine",
    title: "Dental Time Machine, AI Dental Cost Planner",
    subtitle: "codeLinc 11 20-hour hackathon, five-person team lead (October 2026)",
    description:
      "Led a five-person team to ship a six-step web app that turns confusing dental treatment plans into plain answers on what insurance likely pays, what the patient likely pays, and how changing when care happens across the plan year can lower the final bill.",
    details: [
      "Architected the Python FastAPI backend around one rule, the AI talks and the engine counts: every dollar figure shown or spoken comes from a deterministic cost engine backed by 1,000+ automated tests",
      "The engine applies the deductible, coverage by category, and the remaining annual maximum per plan year, and a timing optimizer tries every allowed schedule to find the cheapest, cutting the demo patient's bill from $2,500 to $1,975",
      "Built the conversational assistant on Claude through Amazon Bedrock, taking intake by voice or text in English, Spanish, French, and Portuguese, proposing procedures and plan details for the user to confirm, and writing a recap of the results at the end",
      "Wrote the shared dollar guard that checks every money amount in AI output, across each language's number formats, against the engine's results, regenerating or falling back to fixed text if the AI states a figure the engine did not produce",
      "Detected the language each message is actually written in, so the assistant answers in the language the user typed or spoke even when it differs from their setting",
      "Added natural voice playback with ElevenLabs, falling back to Amazon Polly and then to text, with an 8-second timeout per call and clips cached in memory only",
      "Extended the dentist search so the assistant asks for the patient's ZIP code and shows the closest dentists farther out when none are within the chosen distance",
      "Kept medical safety rules throughout: the app never diagnoses or decides whether care can wait, and symptom questions are redirected to a dentist",
      "Kept the app private by design, with no login, no database, and session-only state, and set up the deployment on Vercel",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Amazon Bedrock",
      "Claude",
      "Amazon Polly",
      "ElevenLabs",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "pytest",
      "Vercel",
    ],
    repoUrl: "https://github.com/gbemilekeadesiyan-a11y/Dental-Time-Machine",
    liveUrl: "https://dental-time-machine-965s.vercel.app/",
    image: {
      src: "/dental-time-machine-screenshot.png",
      width: 1891,
      height: 865,
      alt: "Dental Time Machine step 1 of 6, \"Tell us about your care\", with a chat assistant asking what the dentist recommended, a language picker set to English, and Talk and Send buttons",
    },
  },
  {
    slug: "tri-ask-me",
    title: "Tri-Ask-Me, AI-Powered Support Triage Agent",
    subtitle: "HackerRank Orchestrate 24-hour hackathon (May 2026)",
    description:
      "Built a terminal-based AI agent that triages real support tickets across three product ecosystems: HackerRank, Claude, and Visa.",
    details: [
      "Architected a modular pipeline of retriever, classifier, responder, and orchestrator components",
      "Implemented TF-IDF retrieval over a local support corpus for retrieval-augmented generation, with inference through Amazon Bedrock at temperature 0.3",
      "Designed an escalation decision matrix with 30+ keyword triggers routing security, financial, legal, data privacy and compliance, and account access cases to specialist human review",
      "Built anti-hallucination guarantees: grounding checks that refuse to answer when retrieval returns nothing, plus constrained system prompts",
      "Emitted structured output with status, product_area, response, justification, and request_type fields",
      "Placed in the top 10% globally",
    ],
    stack: ["Python", "Amazon Bedrock", "TF-IDF retrieval", "RAG", "prompt engineering"],
    repoUrl: "https://github.com/malgmash/Tri-Ask-Me",
    image: {
      src: "/tri-ask-me-diagram.png",
      width: 1004,
      height: 507,
      alt: "Tri-Ask-Me pipeline diagram: tickets flow through an orchestrator to a retriever, classifier, and responder, ending in a reply or an escalation",
    },
  },
  {
    slug: "last-call",
    title: "Last Call, AI Group-Payment App for Clubs",
    subtitle: "PayPal AI Hackathon, 3-person team, AI reader, money math and database owner (November 2026)",
    description:
      "Built with two teammates a group-payment app where friends pledge toward a club goal, PayPal holds each pledge without charging it, and only if the group reaches its goal is everyone charged once for their fair share. If the goal is missed, every hold is cancelled and nobody pays. Runs in PayPal's sandbox; hackathon results are pending.",
    details: [
      "Owned the AI pledge reader: a large language model (openai/gpt-oss-20b on Groq) turns a friend's own words, like \"down if Jay goes, max 40\", into a suggested amount, cap and condition, and the friend confirms or fixes it before anything is saved",
      "Kept the AI away from the money: plain Python validates every model answer, drops unknown fields, rejects wrong types, refuses NaN and Infinity, and parses decimals as text so no float is ever made",
      "Wrote the money math in whole cents with unit tests: PayPal fee estimates, a goal raised just enough that the club still receives the full amount, fair shares, and the goal check",
      "Wrote the circle rule for conditional pledges, so a pledge like \"in if Ana is\" only counts when the people it depends on are in",
      "Designed the PostgreSQL schema and database layer on Neon, and deployed the Flask app to Render with a health check that confirms the database connection",
      "Built an honest AI accuracy test: 50 made-up messages locked with a SHA-256 hash before any prompt tuning, scoring 43 of 50 on the first run, with 4 of the 7 misses being amounts written as words, which the app refuses on purpose",
      "Reviewed teammates' pull requests on the payment capture code, with every change reaching main through a pull request and pytest",
    ],
    stack: [
      "Python",
      "Flask",
      "PostgreSQL",
      "Neon",
      "PayPal Orders and Payments APIs",
      "Groq",
      "LLM",
      "pytest",
      "Render",
    ],
    repoUrl: "https://github.com/Optimistic-max/Last-Call",
    liveUrl: "https://last-call-cr7n.onrender.com",
    image: {
      src: "/last-call-screenshot.png",
      width: 1887,
      height: 828,
      alt: "Last Call organizer dashboard for a \"Night out\" event: share link, $0.00 held so far, people counted, and a goal of $41.07 so the club gets a full $40.00 after fees",
    },
  },
];

export const experience: ExperienceEntry[] = [
  {
    title: "Physics and Programming Tutor",
    org: "Livingstone College",
    dateLine: "Fall 2026 to Present",
    bullets: [
      "Tutor college students in physics and beginner programming for 8 hours each week",
      "Break problems into smaller steps and adjust explanations so students can understand their errors and debug their own code",
    ],
  },
  {
    title: "NSF-Funded Spectrum Sizzle Workshop, SMART Hub",
    org: "Baylor University",
    dateLine: "June 2026",
    bullets: [
      "Selected as one of 40 undergraduates nationwide for an NSF-funded RF and spectrum research workshop",
      "Worked directly with engineers and researchers from Google and Keysight Technologies",
      "Implemented signal processing and numerical computing exercises in MATLAB",
    ],
    stack: ["MATLAB", "signal processing", "RF spectrum fundamentals"],
    image: {
      src: "/spectrum-sizzle.jpeg",
      width: 1538,
      height: 2048,
      alt: "Working at a signal-analysis workstation during the NSF-Funded Spectrum Sizzle Workshop",
    },
  },
  {
    title: "Cato University 2026, Summer Term I",
    org: "Cato Institute",
    dateLine: "August 2026",
    bullets: [
      "Selected for the Cato Institute's residential student program on political economy and public policy",
      "Focused sessions on technology and finance policy, and on public speaking and argumentation",
    ],
    image: {
      src: "/cato-university.jpeg",
      width: 4284,
      height: 5712,
      alt: "Wearing a Cato University conference badge at Cato University 2026",
    },
  },
  {
    title: "Adobe Student Ambassador",
    org: "Adobe",
    dateLine: "",
    bullets: [
      "Selected to represent Adobe on campus at Livingstone College",
      "Ran peer education sessions and live technical demonstrations for the student community",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "SQL", "MATLAB"],
  },
  {
    category: "Foundations",
    items: [
      "API design",
      "client-server architecture",
      "system design",
      "query design",
      "automated testing",
      "machine learning and deep learning",
    ],
  },
  {
    category: "Web and Full-Stack",
    items: [
      "Next.js",
      "React",
      "App Router",
      "React 19",
      "Tailwind CSS",
      "Framer Motion",
      "Server-Sent Events",
      "responsive UI",
    ],
  },
  {
    category: "Data and Backend",
    items: [
      "FastAPI",
      "PostgreSQL",
      "Prisma",
      "pgvector",
      "Supabase",
      "relational data modeling",
      "database migrations",
      "SQL query design",
      "pytest",
    ],
  },
  {
    category: "Security and Authorization",
    items: [
      "Row-Level Security",
      "security-definer functions with pinned search_path",
      "authorization design",
      "role-based access control",
      "audit logging",
      "auth and session handling",
      "threat modeling",
      "structural data integrity constraints",
    ],
  },
  {
    category: "AI and ML",
    items: [
      "Retrieval-augmented generation",
      "Amazon Bedrock",
      "Claude",
      "NVIDIA NIM",
      "Amazon Polly",
      "ElevenLabs",
      "TF-IDF retrieval",
      "prompt engineering",
      "AI agent orchestration",
      "guardrails on AI output",
      "machine learning and deep learning fundamentals",
      "AI-assisted development workflows",
    ],
  },
  {
    category: "Deployment and Tooling",
    items: [
      "Vercel",
      "Git",
      "GitHub",
      "Linux",
      "Bash",
      "VS Code",
      "Cursor",
      "Claude Code",
      "Codex",
      "Jupyter Notebook",
      "Google Colab",
      "Turbopack",
    ],
  },
  {
    category: "Creative",
    items: ["Adobe Photoshop", "Adobe Premiere Pro"],
  },
];

export const recognitionStats: RecognitionStat[] = [
  { value: "4.0", label: "GPA, Presidential Scholar" },
  { value: "Top 10%", label: "Globally, HackerRank Orchestrate hackathon" },
  { value: "1 of 40", label: "Undergraduates nationwide, NSF Spectrum Sizzle Workshop" },
];

// Awards and Recognition, plus the ColorStack line from Leadership and Community
// (Adobe Student Ambassador already appears under Experience, so it isn't duplicated here).
export const awards: ListItem[] = [
  { title: "Presidential Scholar", detail: "Livingstone College, with a 4.0 GPA" },
  { title: "Top 10% globally", detail: "HackerRank Orchestrate hackathon, May 2026" },
  {
    title: "NSF-funded Spectrum Sizzle Workshop selectee",
    detail: "One of 40 undergraduates nationwide, Baylor University with Google and Keysight Technologies, June 2026",
  },
  { title: "Odessa J. Robinson Scholarship", detail: "Promise City Church" },
  { title: "Cato University 2026 selectee", detail: "Cato Institute" },
  { title: "ColorStack member", detail: "The national community for Black and Latinx students in computing" },
];

export const interests =
  "Security and privacy-conscious engineering, responsible human-directed AI development, and building tools that solve real problems at scale. Outside of engineering: video and photo editing in Photoshop and Premiere Pro, and competing in EAFC, ranked #1 in Zambia for 2 years running 4 national titles (2024 to 2026).";

export const currentYear = new Date().getFullYear();
