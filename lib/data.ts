// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Dharmi Chand",
  firstName: "Dharmi",
  title: "Full Stack & DevOps Engineer",
  roles: [
    "Full Stack Developer",
    "DevOps Engineer",
    "Cloud Engineer · Azure & AWS",
    "System Architect",
    "Engineering Team Lead",
  ],
  tagline:
    "I build scalable web & mobile products, ship them to the cloud with Docker, and keep production stable, secure and fast.",
  email: "dharmicsinga@gmail.com",
  linkedin: "https://www.linkedin.com/in/dharmi-chand-a90b25257/",
  github: "https://github.com/RAWS1N",
  resume: "/Dharmi_Chand_Resume.pdf",
  location: "Beawar, Rajasthan, India",
  available: true,
};

export const stats = [
  { value: 3, suffix: "+", label: "Years building production software" },
  { value: 10, suffix: "", label: "Engineers led on one team" },
  { value: 4, suffix: "", label: "Companies shipped for" },
  { value: 1000, suffix: "+", label: "Daily active users served" },
];

export const about = [
  "I'm a results-driven Full Stack Developer with 3+ years of experience taking products from architecture diagram to stable production. My day-to-day spans the whole lifecycle: designing systems, writing the code, reviewing the team's code, and deploying it to Azure and AWS with Docker.",
  "I've led a team of 10 engineers across several projects at once, set up code review and branching practices, and been the person who steadies production when releases go wrong. I care about secure servers, fast queries and releases that don't wake anyone up at 3 a.m.",
  "I also use AI-assisted development (Claude, Cursor) to move faster without trading away code quality.",
];

export type Expertise = {
  icon:
    | "Container"
    | "Cloud"
    | "ShieldCheck"
    | "Activity"
    | "Network"
    | "Database"
    | "GitPullRequest"
    | "Users"
    | "Sparkles";
  title: string;
  description: string;
  points: string[];
};

export const expertise: Expertise[] = [
  {
    icon: "Container",
    title: "DevOps & Deployments",
    description:
      "Containerized services with Docker and repeatable build-and-release pipelines.",
    points: ["Docker & Compose", "CI/CD pipelines", "Vercel hosting", "Zero-downtime releases"],
  },
  {
    icon: "Cloud",
    title: "Cloud Infrastructure",
    description:
      "Running Azure and AWS infrastructure, including a full migration from AWS VMs to Azure Container Apps.",
    points: ["Azure Container Apps", "AWS → Azure migration", "AWS EC2 & S3", "Cloudflare", "Scaling & cost control"],
  },
  {
    icon: "ShieldCheck",
    title: "Server & Cloud Security",
    description:
      "Hardening Linux servers and cloud resources so production stays locked down.",
    points: ["Multi-layer RBAC", "Ubuntu hardening", "SSH & firewall rules", "SSL/TLS", "Secrets management"],
  },
  {
    icon: "Activity",
    title: "Production Stability",
    description:
      "Shipping stable releases and stabilizing production when things go sideways.",
    points: ["Release management", "Incident triage", "Root-cause analysis", "Rollback strategy"],
  },
  {
    icon: "Network",
    title: "System Design",
    description:
      "Designing scalable architectures for web and mobile apps end to end, from the database schema up.",
    points: ["End-to-end architecture", "Database schema design", "REST & GraphQL APIs", "Caching & performance"],
  },
  {
    icon: "Database",
    title: "Query Building & Optimization",
    description:
      "Writing complex SQL and tuning slow queries in PostgreSQL and MongoDB.",
    points: ["Complex joins & CTEs", "Indexing strategy", "Query plan analysis", "Schema design"],
  },
  {
    icon: "GitPullRequest",
    title: "Code Review & Management",
    description:
      "Keeping codebases healthy with clear standards, branching models and thorough reviews.",
    points: ["PR reviews", "Git branching strategy", "Coding standards", "Release tagging"],
  },
  {
    icon: "Users",
    title: "Team Leadership",
    description:
      "Led a team of 10 engineers across parallel projects and mentored them on how to architect and build features end to end.",
    points: ["Architecture mentoring", "Schema design guidance", "Sprint planning", "Task breakdown"],
  },
  {
    icon: "Sparkles",
    title: "Integrations & AI Tooling",
    description:
      "Payments, KYC, messaging and telephony integrations, plus AI-assisted development.",
    points: ["Razorpay", "Signzy KYC & e-agreements", "Interakt · MSG91 · Twilio", "Exotel · Kommuno · Mapbox", "Claude & Cursor"],
  },
];

export type Project = {
  name: string;
  url?: string;
  icon: "House" | "Truck" | "Landmark";
  role: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    name: "Flatmint",
    url: "https://www.flatmint.in",
    icon: "House",
    role: "Solo project · built & deployed end to end",
    tagline: "Find a room, PG or roommate — and see who you'd live with.",
    description:
      "A rental platform for rooms in shared flats, PG beds and whole flats. Every listing shows the people already living there, so renters can pick a place and its flatmates. I built it solo, from system design, frontend and backend to the database, and deployed it to the cloud.",
    features: [
      "Listings for rooms, PG beds and whole flats",
      "Current-resident profiles on every listing",
      "Search and property discovery",
      "Owner login to post a property",
      "Cloud deployment, run by me",
    ],
    stack: ["Next.js", "Express.js", "Node.js", "PostgreSQL", "Drizzle ORM", "Cloud"],
  },
  {
    name: "Loan Management System",
    icon: "Landmark",
    role: "Product build · Ascend Capital",
    tagline: "Digital lending, from KYC to signed agreement.",
    description:
      "A lending platform that takes a borrower from onboarding to a signed loan agreement. It has multi-layer role-based access for internal teams, a React Native app for customers, and a tele-dashboard for the calling team.",
    features: [
      "Multi-layer role-based access control",
      "Aadhaar & PAN verification, CIBIL score checks",
      "Signzy digital agreements stored in S3",
      "Tele-dashboard with Exotel calling",
      "WhatsApp campaigns via Interakt",
    ],
    stack: ["React", "React Native", "Node.js", "Express.js", "PostgreSQL", "AWS S3", "Signzy", "Exotel"],
  },
  {
    name: "Food Delivery Platform",
    icon: "Truck",
    role: "Client project · Plusone Technologies",
    tagline: "A full food-delivery platform for a restaurant chain: apps, website and dashboards.",
    description:
      "An end-to-end food ordering and delivery system with customer and driver mobile apps, a customer website, an admin dashboard and a staff-management dashboard, all running on AWS.",
    features: [
      "Customer app & website for ordering",
      "Driver app for deliveries (Ionic)",
      "Admin dashboard for orders & operations",
      "Staff dashboard: assign, schedule & track tasks",
    ],
    stack: ["Angular", "Ionic", "NestJS", "TypeScript", "MySQL", "AWS"],
  },
];

export const pipeline = [
  { icon: "GitCommitHorizontal", label: "Commit", detail: "Feature branch" },
  { icon: "GitPullRequest", label: "Code Review", detail: "PR approved" },
  { icon: "Package", label: "Build", detail: "Docker image" },
  { icon: "ShieldCheck", label: "Secure", detail: "Scan & secrets" },
  { icon: "Cloud", label: "Deploy", detail: "Azure / AWS" },
  { icon: "Activity", label: "Monitor", detail: "Prod stable" },
] as const;

export const experience = [
  {
    company: "My Two Bigha Pvt. Ltd.",
    location: "Gurugram, Haryana",
    role: "Full Stack Developer · Team Lead",
    period: "08/2025 – 10/2026",
    summary:
      "Led a team of 10 engineers while managing multiple projects at once, owning architecture, delivery and production, including a full cloud migration from AWS to Azure.",
    highlights: [
      "Migrated the website, dashboard and other projects from AWS VMs to a split setup: backends as Docker containers on Azure Container Apps, frontends on Vercel.",
      "Designed scalable system architecture for web and mobile apps (Next.js, Node.js, GraphQL, PostgreSQL, Redis, Expo).",
      "Managed cloud infrastructure across Azure and AWS, with Cloudflare in front for DNS and edge.",
      "Integrated Razorpay payments, messaging via Interakt, MSG91 and Twilio, plus Kommuno and Mapbox.",
      "Mentored the team on technical architecture: how each feature should be built end to end, how tables should be structured, and how to design schemas for them.",
      "Ran code reviews to keep releases stable and quality high.",
    ],
    stack: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL", "Redis", "Azure Container Apps", "Docker", "Vercel", "Cloudflare", "AWS", "Expo"],
  },
  {
    company: "Plusone Technologies",
    location: "Gurugram, Haryana",
    role: "Full Stack Engineer",
    period: "11/2024 – 06/2025",
    summary:
      "Built a food-delivery platform for a restaurant-chain client, plus other web apps with Angular, NestJS and Node.js on Ubuntu, backed by AWS.",
    highlights: [
      "Built a client's food-delivery platform: customer and driver mobile apps (Ionic), a customer website, an admin dashboard and a staff-management dashboard for assigning, scheduling and tracking tasks.",
      "Used AWS EC2 and S3 for scalable infrastructure and storage.",
      "Wrote complex SQL queries for fast, efficient data retrieval and management.",
      "Optimized backend and frontend architecture with cross-functional teams.",
      "Helped launch several features that improved user engagement.",
    ],
    stack: ["Angular", "Ionic", "NestJS", "TypeScript", "MySQL", "AWS EC2", "AWS S3", "Ubuntu"],
  },
  {
    company: "Ascend Capital",
    location: "Rajasthan",
    role: "Full Stack Developer",
    period: "03/2024 – 11/2024",
    summary:
      "Built a loan management system end to end on the PERN stack, covering customer onboarding, KYC, credit checks, digital loan agreements, and the tele-calling and WhatsApp channels.",
    highlights: [
      "Designed complex multi-layer role-based access control (RBAC) across the loan management system.",
      "Integrated Signzy for digital loan agreements, with signed documents stored in S3 and records saved across multiple related tables.",
      "Built digital KYC with Aadhaar and PAN verification, plus automated CIBIL credit-score checks.",
      "Built a React Native mobile app alongside the React web front-end.",
      "Built a tele-dashboard for the calling team, integrated with Exotel's telephony API.",
      "Ran WhatsApp campaigns through the Interakt API.",
      "Wrote and optimized complex PostgreSQL queries for data-heavy loan workflows.",
    ],
    stack: ["PostgreSQL", "Express.js", "React", "React Native", "Node.js", "AWS S3", "Signzy", "Exotel", "Interakt"],
  },
  {
    company: "EBO Solutions Pvt. Ltd.",
    location: "Maharashtra · Remote",
    role: "Full Stack Developer · Intern",
    period: "03/2023 – 08/2023",
    summary:
      "Key contributor to an e-commerce platform serving 1,000+ daily active users.",
    highlights: [
      "Managed complex application state with the Context API.",
      "Developed APIs on MongoDB, Node.js and Express.js.",
      "Built responsive front-end interfaces in React.",
    ],
    stack: ["React", "MongoDB", "Node.js", "Express.js", "Context API"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["Next.js", "React", "Angular", "TypeScript", "JavaScript", "Expo / React Native", "Ionic", "HTML & CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "NestJS", "GraphQL", "REST APIs", "Python"],
  },
  {
    title: "Data",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQL", "Supabase", "Drizzle ORM", "Sequelize", "Mongoose"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["Azure Container Apps", "Azure", "AWS (EC2, S3)", "Docker", "Vercel", "Cloudflare", "Ubuntu / Linux", "Git & GitHub"],
  },
  {
    title: "Integrations",
    skills: ["Razorpay", "Signzy", "Interakt", "MSG91", "Twilio", "Exotel", "Kommuno", "Mapbox", "Notion"],
  },
  {
    title: "Ways of working",
    skills: ["Code Review", "System Design", "Team Leadership", "Claude", "Cursor"],
  },
];

export const marquee = [
  "Next.js", "React", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "MongoDB",
  "Redis", "Docker", "Azure", "AWS", "Cloudflare", "Angular", "NestJS", "Expo", "Supabase", "Razorpay", "Mapbox", "Vercel", "Linux",
];
