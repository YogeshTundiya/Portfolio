export interface CaseStudyProject {
  slug: string;
  index: string;
  title: string;
  clientOrContext: string;
  year: string;
  projectType: "SaaS Web Application" | "Studio Platform" | "Client Platform";
  role: string;
  summary: string;
  problem: string;
  objectives: string[];
  contributions: string[];
  architecture: {
    layers: { label: string; detail: string }[];
    flowSummary: string;
  };
  technicalDecisions: { title: string; detail: string }[];
  challenges: string[];
  outcomes: string[];
  tags: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ArchiveProject {
  id: string;
  title: string;
  year: string;
  kind: "engineering" | "client";
  kindLabel: string;
  summary: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  alt?: string;
}

export interface PrototypeNote {
  title: string;
  year: string;
  domain: string;
  stack: string[];
  summary: string;
}

export interface ExpertiseDomain {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  skills: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  focus: string;
  items: string[];
}

export interface ExperienceItem {
  dateRange: string;
  role: string;
  company: string;
  location: string;
  badge: string;
  description: string;
}

export interface EducationItem {
  dateRange: string;
  degree: string;
  school: string;
  note: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    language: string;
    snippet: string;
  };
}

export interface WritingPost {
  slug: string;
  category: "backend" | "frontend" | "ai-ml" | "web3";
  categoryLabel: string;
  publishedDate: string;
  publishedIso: string;
  readingTime: string;
  title: string;
  excerpt: string;
  tech: string[];
  sections: ArticleSection[];
}

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/yogesh-tundiya-776195270/",
  github: "https://github.com/YogeshTundiya",
  twitter: "https://x.com/YTundiya",
  email: "yogeshtundiya945@gmail.com",
  codexInfotech: "https://www.codexinfo.tech/",
  resumePdf: "/assets/Yogesh_Tundiya_Resume.pdf",
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Archive", href: "/#archive" },
  { label: "Tools I Use", href: "/#skills" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/writing" },
] as const;

export const FEATURED_PROJECTS: CaseStudyProject[] = [
  {
    slug: "fitzone",
    index: "01",
    title: "Fitzone — Gym Management & Member Portal",
    clientOrContext: "Product Web Application",
    year: "2026",
    projectType: "SaaS Web Application",
    role: "Solo Full-Stack Developer",
    summary:
      "Multi-role fitness facility platform uniting public membership onboarding, digital waiver capture, member workout portals, and admin analytics.",
    problem:
      "Regional fitness centers often juggle disconnected spreadsheets, paper liability forms, and manual membership renewals, creating friction during front-desk check-ins and hiding churn trends from owners.",
    objectives: [
      "Provide a single web platform serving prospective members, active trainees, and gym administrators.",
      "Replace paper intake forms with browser-based digital waiver signatures and structured package selection.",
      "Surface attendance, active plans, and revenue metrics through clear interactive charts.",
    ],
    contributions: [
      "Architected the Next.js and React 19 application structure with strict TypeScript models across public marketing views, member portals, and admin dashboards.",
      "Integrated Recharts analytics panels for membership trends and revenue tracking alongside digital signature capture via canvas.",
      "Designed a responsive component system with Tailwind CSS 4 that stays legible across desktop front-desk monitors and mobile devices.",
    ],
    architecture: {
      layers: [
        {
          label: "Public Acquisition Layer",
          detail: "Facility tour flows, membership tier comparison, and trial registration views.",
        },
        {
          label: "Portal & Intake Layer",
          detail: "Role-separated Admin and Member views with digital waiver signature capture.",
        },
        {
          label: "Analytics & State Layer",
          detail: "Typed TypeScript domain state feeding Recharts operational visualizations.",
        },
      ],
      flowSummary:
        "Visitor Onboarding -> Package & Waiver Capture -> Role-Based Portal -> Recharts Admin Telemetry",
    },
    technicalDecisions: [
      {
        title: "Unified Next.js Codebase for Marketing & Portals",
        detail:
          "Keeping the public acquisition funnel and authenticated portal views inside one typed Next.js repository eliminated duplicate design tokens and simplified deployment on Vercel.",
      },
      {
        title: "Composable Recharts Modules & Signature Canvas",
        detail:
          "Encapsulated chart primitives and touch-friendly canvas signing into isolated client components so heavy interactive widgets never block initial route rendering.",
      },
    ],
    challenges: [
      "Keeping dense tabular member records, package cards, and interactive charts usable on 375px mobile screens without horizontal overflow.",
      "Normalizing pointer and touch events on the digital waiver signature canvas across desktop mice and mobile touchscreens.",
    ],
    outcomes: [
      "Shipped live production deployment on Vercel alongside full public TypeScript source code on GitHub.",
      "Consolidated public trial signups, member portal login, and operational reporting into one cohesive interface.",
    ],
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Recharts"],
    image: "/assets/fitzone.png",
    imageWidth: 1903,
    imageHeight: 1079,
    alt: "Fitzone gym management platform homepage showing trial onboarding and member portal access",
    liveUrl: "https://gym-managment-system-taupe.vercel.app/",
    githubUrl: "https://github.com/YogeshTundiya/Gym_managment_system",
  },
  {
    slug: "codex-infotech",
    index: "02",
    title: "CodeX Infotech — Digital Engineering Studio",
    clientOrContext: "CodeX Infotech (Independent Studio)",
    year: "2026",
    projectType: "Studio Platform",
    role: "Founder & Lead Full-Stack Engineer",
    summary:
      "Official web platform for CodeX Infotech showcasing custom web engineering, automation services, and client delivery workflows.",
    problem:
      "Prospective studio clients evaluating a technical partner need immediate clarity on engineering capabilities, past deliveries, and project inquiry paths without wading through slow template clutter.",
    objectives: [
      "Present CodeX Infotech's core engineering and automation offerings with high visual contrast and fast load times.",
      "Structure clear conversion paths from service exploration directly to scoped project inquiries.",
      "Maintain clean Next.js App Router architecture and technical SEO fundamentals on a custom production domain.",
    ],
    contributions: [
      "Designed and engineered the complete Next.js App Router application in TypeScript from visual concept through custom domain deployment.",
      "Built modular sections for services, studio background, selected work, and lead capture with hardware-accelerated motion.",
      "Configured production DNS, SSL, metadata, and responsive grid breakpoints across mobile, tablet, and widescreen displays.",
    ],
    architecture: {
      layers: [
        {
          label: "Presentation Layer",
          detail: "Next.js App Router server and client components styled with Tailwind CSS.",
        },
        {
          label: "Interaction Layer",
          detail: "GPU-composited scroll transitions and section navigation anchored to inquiry CTAs.",
        },
        {
          label: "Edge Delivery",
          detail: "Static and server-rendered routes served globally behind codexinfo.tech.",
        },
      ],
      flowSummary:
        "Custom Domain Edge -> Next.js Server Layouts -> Interactive Service Showcases -> Client Lead Capture",
    },
    technicalDecisions: [
      {
        title: "Server-First App Router Structure",
        detail:
          "Kept structural copy and metadata in server components while isolating interactive navigation and motion wrappers to leaf client boundaries.",
      },
      {
        title: "High-Contrast Dark Editorial Direction",
        detail:
          "Paired crisp white display typography against a dark studio canvas and dimensional focal imagery to differentiate the studio from generic agency templates.",
      },
    ],
    challenges: [
      "Balancing rich hero visual assets with fast initial paint and smooth scrolling on mid-range mobile hardware.",
      "Distilling broad technical capabilities (web apps, automation, data pipelines) into concise, client-readable offerings.",
    ],
    outcomes: [
      "Deployed live at www.codexinfo.tech as the primary client acquisition platform for CodeX Infotech.",
      "Backed by clean, inspectable Next.js + TypeScript source code on GitHub.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Technical SEO"],
    image: "/assets/codexinfotech.png",
    imageWidth: 1906,
    imageHeight: 1079,
    alt: "CodeX Infotech dark studio hero reading Built for What's Next",
    liveUrl: "https://www.codexinfo.tech/",
    githubUrl: "https://github.com/YogeshTundiya/Codex",
  },
  {
    slug: "shree-ram-infotech",
    index: "03",
    title: "Shree Ram Infotech — IT Consultancy Platform",
    clientOrContext: "Shree Ram Infotech (Bhavnagar, IN)",
    year: "2025",
    projectType: "Client Platform",
    role: "Lead Full-Stack Web Developer",
    summary:
      "Commercial agency and IT consultancy website engineered for Shree Ram Infotech on a production .co.in domain.",
    problem:
      "An established regional IT consultancy needed a modern, authoritative web presence that communicated multi-year client credibility, service breadth, and selected deliveries clearly to business decision-makers.",
    objectives: [
      "Replace dated corporate web conventions with an editorial typographic layout that builds immediate B2B trust.",
      "Highlight agency track record, client partnerships, and core web engineering offerings clearly.",
      "Deliver fast page loads, responsive mobile navigation, and clean search engine indexability on shreeraminfotech.co.in.",
    ],
    contributions: [
      "Engineered the frontend and route architecture using Next.js App Router and Tailwind CSS.",
      "Crafted the serif-meets-sans editorial hierarchy, geometric brand framing, and responsive portfolio layouts.",
      "Handled production deployment, domain routing redirects, and on-page SEO metadata for regional and commercial search visibility.",
    ],
    architecture: {
      layers: [
        {
          label: "Editorial Layout Engine",
          detail: "Asymmetric CSS Grid sections pairing high-contrast serif headlines with clean sans body copy.",
        },
        {
          label: "Route & Template Transitions",
          detail: "Next.js App Router template boundaries coordinating smooth page and section transitions.",
        },
        {
          label: "Production Hosting",
          detail: "Canonical www.shreeraminfotech.co.in domain configuration with SSL and optimized static assets.",
        },
      ],
      flowSummary:
        "Canonical .co.in Edge -> Next.js App Router -> Service & Credibility Proof -> Business Inquiry",
    },
    technicalDecisions: [
      {
        title: "Warm Paper Palette & Editorial Serif Hierarchy",
        detail:
          "Chose a light editorial canvas with sharp geometric orange brand accents so long-form B2B service descriptions remain comfortable to read.",
      },
      {
        title: "Zero-Bloat Asset Footprint",
        detail:
          "Used crisp vector brand geometry in the hero rather than heavy autoplay background videos, keeping first-load payload light.",
      },
    ],
    challenges: [
      "Maintaining crisp alignment between large multi-line serif headlines and right-hand geometric artwork across intermediate laptop and tablet viewports.",
      "Structuring dense agency service and partner information without cluttering the primary reading flow.",
    ],
    outcomes: [
      "Live in production at shreeraminfotech.co.in serving commercial clients and partner inquiries.",
      "Delivers sub-second visual stability with clean typographic hierarchy across desktop and mobile.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Editorial UI", "SEO"],
    image: "/assets/shreeraminfotech.png",
    imageWidth: 1904,
    imageHeight: 1079,
    alt: "Shree Ram Infotech website hero reading We design and develop websites. Made today for tomorrow.",
    liveUrl: "https://shreeraminfotech.co.in/",
  },
  {
    slug: "whyfox-production",
    index: "04",
    title: "WhyFox Production — Creative Studio & Showreel",
    clientOrContext: "WhyFox Entertainment (Gujarat, IN)",
    year: "2025",
    projectType: "Client Platform",
    role: "Lead Web Developer",
    summary:
      "Commercial production and branding studio website featuring interactive showreel playback, discipline breakdowns, and visual portfolio showcases.",
    problem:
      "A film, photography, and brand direction studio needed a digital flagship capable of presenting motion showreels and high-resolution photography without sacrificing editorial structure or mobile usability.",
    objectives: [
      "Put the studio showreel and photography front-and-center within the first viewport alongside clear playback controls.",
      "Organize five creative disciplines (Film, Photography, Social, Brand Identity, Motion) into a scannable process and portfolio flow.",
      "Optimize heavy visual media through Next.js image pipelines so galleries stay responsive.",
    ],
    contributions: [
      "Built the responsive Next.js App Router frontend with custom showreel play/pause controls and structured portfolio sections.",
      "Implemented Next.js Image optimization across photography cards and studio portraits to prevent layout shifts.",
      "Designed a bold Swiss-inspired grid pairing uppercase display typography with warm international orange CTAs.",
    ],
    architecture: {
      layers: [
        {
          label: "Media Showcase Layer",
          detail: "Inline studio showreel player with accessible playback state toggles and optimized still frames.",
        },
        {
          label: "Portfolio & Process Grid",
          detail: "Structured Next.js sections covering Selected Work, Creative Services, and 3-step studio workflow.",
        },
        {
          label: "Image Optimization",
          detail: "Responsive next/image delivery serving modern WebP/AVIF formats per viewport width.",
        },
      ],
      flowSummary:
        "Hero & Inline Showreel -> Selected Commercial Works -> 3-Stage Process -> Studio Booking CTA",
    },
    technicalDecisions: [
      {
        title: "Inline Showreel Control Over Autoplay Popups",
        detail:
          "Embedded the studio reel directly inside the structured hero grid with explicit Pause/Play controls rather than forcing visitors into a blocking lightbox modal.",
      },
      {
        title: "Strict Aspect-Ratio Framing",
        detail:
          "Locked media containers to deterministic aspect ratios so mixed landscape film stills and vertical photography align cleanly.",
      },
    ],
    challenges: [
      "Coordinating heavy video and photography assets on the landing view without degrading scroll smoothness.",
      "Keeping six top-level navigation anchors and dual CTAs clean and touch-friendly on narrow mobile viewports.",
    ],
    outcomes: [
      "Shipped live for WhyFox Entertainment with responsive showreel playback, service breakdowns, and booking flows.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Next/Image", "Media UI"],
    image: "/assets/whyfoxproduction.png",
    imageWidth: 1915,
    imageHeight: 1079,
    alt: "WhyFox Entertainment website hero showing bold headline and studio showreel video player",
    liveUrl: "https://whyfox-production.vercel.app/",
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "educrm",
    title: "EduCRM — Student & Course CRM",
    year: "2026",
    kind: "engineering",
    kindLabel: "Full-Stack System",
    summary:
      "Typed student enrollment, inquiry pipeline, and course management CRM built with a React + Vite frontend and a Node.js, Express, and Prisma ORM relational backend.",
    tags: ["TypeScript", "React", "Node.js", "Express", "Prisma"],
    githubUrl: "https://github.com/YogeshTundiya/EduCRM",
  },
  {
    id: "decentralized-voting",
    title: "Decentralized Voting System",
    year: "2026",
    kind: "engineering",
    kindLabel: "Web3 + Python API",
    summary:
      "Hybrid on-chain ballot platform pairing Solidity smart contracts (Hardhat & Ethers.js) with a JWT-authenticated Python FastAPI backend for voter verification.",
    tags: ["Solidity", "Hardhat", "Python", "FastAPI", "JWT"],
    githubUrl: "https://github.com/YogeshTundiya/decentralized_voting_system",
  },
  {
    id: "buildspace",
    title: "BuildSpace — Construction & Facility Platform",
    year: "2026",
    kind: "client",
    kindLabel: "Commercial Web",
    summary:
      "B2B construction and facility management web showcase engineered with Next.js 15 App Router, TypeScript, Tailwind CSS, and interactive project indices.",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Motion"],
    liveUrl: "https://buildspace-puce-three.vercel.app/",
    githubUrl: "https://github.com/YogeshTundiya/buildspace",
    image: "/assets/buildspace.png",
    imageWidth: 1919,
    imageHeight: 1079,
    alt: "BuildSpace commercial construction website hero",
  },
  {
    id: "ar-jewel",
    title: "AR Jewel — WebAR Try-On Catalog",
    year: "2026",
    kind: "engineering",
    kindLabel: "Computer Vision & 3D",
    summary:
      "Browser-based augmented reality jewelry try-on application combining real-time MediaPipe landmark tracking with Three.js 3D rendering in Next.js.",
    tags: ["Next.js", "TypeScript", "Three.js", "MediaPipe"],
    githubUrl: "https://github.com/YogeshTundiya/AR_jewel",
  },
  {
    id: "digivault",
    title: "DigiVault — Zero-Knowledge Legacy Vault",
    year: "2025",
    kind: "engineering",
    kindLabel: "Applied Cryptography",
    summary:
      "Client-side encrypted inheritance vault implementing PBKDF2 key derivation, AES-256-GCM payload encryption, and automated inactivity check-in triggers.",
    tags: ["JavaScript", "AES-256-GCM", "PBKDF2", "Node.js"],
    githubUrl: "https://github.com/YogeshTundiya/Digivualt",
  },
  {
    id: "pixelpulse",
    title: "PixelPulse — Motion & Production Studio",
    year: "2025",
    kind: "client",
    kindLabel: "Commercial Web",
    summary:
      "Digital marketing and video production studio website built with Next.js App Router, featuring multi-project showcases and smooth editorial transitions.",
    tags: ["Next.js", "Tailwind CSS", "Motion"],
    liveUrl: "https://pixelpulse-pi.vercel.app/",
    image: "/assets/pixelpulse.png",
    imageWidth: 1913,
    imageHeight: 1079,
    alt: "PixelPulse creative studio dark hero reading We Make Brands Remember",
  },
  {
    id: "kinjal-goswami",
    title: "Kinjal Goswami — Graphic Designer Portfolio",
    year: "2025",
    kind: "client",
    kindLabel: "Client Portfolio",
    summary:
      "Editorial portfolio engineered for a graphic designer to present brand identity, packaging, and print case studies with fast client-side filtering.",
    tags: ["React", "Vite", "Tailwind CSS", "Motion"],
    liveUrl: "https://kinjal-goswami-portfolio.vercel.app/",
    image: "/assets/kinjalgoswami_portfolio.png",
    imageWidth: 1919,
    imageHeight: 1079,
    alt: "Kinjal Goswami graphic designer portfolio hero",
  },
  {
    id: "lifeconnect",
    title: "LifeConnect — Organ & Blood Registry",
    year: "2025",
    kind: "engineering",
    kindLabel: "Full-Stack Web App",
    summary:
      "Hospital donor and blood inventory coordination application built with a React dashboard and a structured Node.js, Express, and MongoDB REST API.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/YogeshTundiya/Lifeconnect",
  },
];

export const PROTOTYPE_NOTES: PrototypeNote[] = [
  {
    title: "Aerosens — Predictive Engine Telemetry",
    year: "2026",
    domain: "Python ML + Next.js Prototype (Offline)",
    stack: ["Next.js", "Python", "Scikit-Learn"],
    summary:
      "Local R&D build preprocessing multi-sensor turbofan telemetry windows in Python to train Random Forest degradation classifiers paired with a Next.js diagnostics view.",
  },
  {
    title: "NetGuard — Packet Intrusion Classifier",
    year: "2025",
    domain: "Applied ML Prototype (Offline)",
    stack: ["Python", "Scikit-Learn", "Streamlit"],
    summary:
      "Supervised network traffic classification prototype trained to flag brute-force spikes and anomalous packet signatures inside a local Streamlit inspection dashboard.",
  },
  {
    title: "IDocx — Mobile Document OCR",
    year: "2025",
    domain: "Mobile + OCR Prototype (Offline)",
    stack: ["React Native", "Python", "OCR"],
    summary:
      "Cross-platform React Native document scanner prototype connected to a local Python OCR service for extracting agreement dates, parties, and structured metadata.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    category: "Frontend",
    focus: "UI architecture, styling & motion",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "GSAP",
    ],
  },
  {
    id: "backend-data",
    category: "Backend & Databases",
    focus: "APIs, server runtimes & data stores",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "MySQL",
      "MongoDB",
      "Prisma",
    ],
  },
  {
    id: "ai-web3",
    category: "AI & Smart Contracts",
    focus: "Machine learning & Ethereum Web3",
    items: ["Scikit-Learn", "Solidity", "Hardhat", "Ethers.js"],
  },
  {
    id: "tools",
    category: "Tools & Deployment",
    focus: "Version control, containers & design",
    items: ["Git & GitHub", "Docker", "Figma", "Vercel"],
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: "frontend",
    title: "Frontend & UI Engineering",
    summary:
      "Responsive React and Next.js applications built with strict TypeScript contracts, accessible semantic markup, and compositor-friendly motion.",
    deliverables: [
      "Next.js App Router & React 19 Architectures",
      "Responsive Design Systems in Tailwind CSS & CSS Grid",
      "WCAG AA Accessible Components & Interactive Dashboards",
    ],
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "GSAP & Motion",
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & Databases",
    summary:
      "Node.js and Python services handling authentication, relational and document persistence, stream processing, and clean REST contracts.",
    deliverables: [
      "Node.js, Express & FastAPI REST / WebSocket Services",
      "Schema Modeling with Prisma, PostgreSQL/MySQL & MongoDB",
      "JWT Authentication, Rate Limiting & Docker Packaging",
    ],
    skills: [
      "Node.js",
      "Express.js",
      "Python (FastAPI)",
      "Prisma ORM",
      "MySQL & SQL",
      "MongoDB",
      "REST & WebSockets",
      "Docker & Git",
    ],
  },
  {
    id: "applied-ai-web3",
    title: "Applied AI, Vision & Web3",
    summary:
      "Practical machine learning pipelines, browser computer vision, client-side cryptography, and Solidity smart contracts integrated into real web products.",
    deliverables: [
      "Scikit-Learn Feature Engineering & Classification Pipelines",
      "OCR Extraction & MediaPipe / Three.js WebAR",
      "Solidity Smart Contracts, Hardhat Testing & Ethers.js",
    ],
    skills: [
      "Python ML",
      "Scikit-Learn",
      "OCR Pipelines",
      "MediaPipe & Three.js",
      "Solidity",
      "Hardhat & Ethers.js",
      "Web Crypto (AES-GCM)",
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    dateRange: "Jan 2026 – Present",
    role: "Founder & Lead Full-Stack Engineer",
    company: "CodeX Infotech",
    location: "Bhavnagar, Gujarat",
    badge: "Independent Studio",
    description:
      "Founded CodeX Infotech to design and ship custom Next.js, React, TypeScript, and Node.js web platforms for regional businesses and studios. Refactored a synchronous Node.js socket payload parser to stream logs directly, cutting event-loop lag from 120ms to 4ms.",
  },
  {
    dateRange: "Jul 2026 – Present",
    role: "Technical Instructor — Software & Applied AI",
    company: "Technoglobe Institute",
    location: "Bhavnagar Center",
    badge: "Teaching & Mentorship",
    description:
      "Delivering hands-on technical courses and lab workshops in full-stack software architecture, Python machine learning, and cybersecurity fundamentals for students.",
  },
  {
    dateRange: "Feb 2026 – Apr 2026",
    role: "Full-Stack Developer",
    company: "Aksharraj Infotech",
    location: "Gujarat, India",
    badge: "Short-Term Role",
    description:
      "Built modular React frontend views integrated with JWT-authenticated Node.js/Express REST APIs and tuned MySQL indexes on high-traffic relational queries.",
  },
  {
    dateRange: "Jul 2025 – Jan 2026",
    role: "Junior AI/ML Developer",
    company: "Maxgen Technology Pvt. Ltd.",
    location: "Gujarat, India",
    badge: "Trainee / Internship",
    description:
      "Developed Python and Scikit-Learn classification workflows covering dataset cleaning, rolling-window feature scaling, model training, and holdout evaluation.",
  },
  {
    dateRange: "Dec 2024 – Jan 2026",
    role: "Researcher & Full-Stack Web Developer",
    company: "R&D Team, GMIU",
    location: "Bhavnagar, Gujarat",
    badge: "Part-Time Academic R&D",
    description:
      "Shipped internal university web tools, standardized reusable UI components across student R&D projects, and optimized backend API endpoints and page load performance.",
  },
  {
    dateRange: "Jun 2025",
    role: "Web Designer",
    company: "IT Hub Software Solution",
    location: "Gujarat, India",
    badge: "Internship",
    description:
      "Prototyped responsive Figma wireframes and translated approved layouts into accessible HTML5, SCSS, and JavaScript interface components.",
  },
  {
    dateRange: "Jun 2024 – Jul 2024",
    role: "Web Developer",
    company: "Devxdigi",
    location: "Gujarat, India",
    badge: "Internship",
    description:
      "Implemented responsive frontend pages from design specs, fixed cross-browser layout bugs, and collaborated on sprint deliverables across client web builds.",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    dateRange: "Jul 2023 – Jun 2026",
    degree: "Bachelor of Technology in Information Technology",
    school: "Gyanmanjari Innovative University (GMIU), Gujarat",
    note: "Focus on Software Engineering, Web Systems, and Applied Machine Learning",
  },
  {
    dateRange: "Jul 2020 – Jun 2023",
    degree: "Diploma in Computer Engineering",
    school: "Gujarat Technological University (GTU), Gujarat",
    note: "Foundation in Data Structures, Relational Databases, and Computer Networks",
  },
];

export const WRITING_POSTS: WritingPost[] = [
  {
    slug: "eliminating-nodejs-socket-event-loop-lag",
    category: "backend",
    categoryLabel: "Backend & Performance",
    publishedDate: "May 15, 2026",
    publishedIso: "2026-05-15",
    readingTime: "5 min read",
    title: "Cutting Node.js Socket Event-Loop Lag from 120ms to 4ms",
    excerpt:
      "How synchronous JSON.parse calls on large telemetry batches stalled our Node.js event loop, and how switching to chunked stream processing removed the bottleneck.",
    tech: ["Node.js", "Streams", "Event Loop", "WebSockets"],
    sections: [
      {
        heading: "Diagnosing the 120ms Stall",
        paragraphs: [
          "Under concurrent WebSocket connections, heartbeat pings began timing out whenever clients uploaded multi-megabyte diagnostic batches. CPU usage spiked in short bursts while unrelated HTTP endpoints queued behind the same single-threaded event loop.",
          "Capturing clinic/perf flamegraphs pointed directly to synchronous JSON.parse and JSON.stringify operations running on complete buffered payloads on the main thread.",
        ],
      },
      {
        heading: "Streaming Payloads Instead of Buffering Whole Batches",
        paragraphs: [
          "Rather than concatenating every incoming chunk into a single giant string before validation, we switched the ingestion path to process newline-delimited JSON (NDJSON) records incrementally via Node.js Transform streams with backpressure:",
        ],
        code: {
          language: "ts",
          snippet: `import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

function createNdjsonTransform() {
  let carry = "";
  return new Transform({
    readableObjectMode: true,
    transform(chunk: Buffer, _enc, callback) {
      const lines = (carry + chunk.toString("utf8")).split("\\n");
      carry = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.trim()) continue;
        this.push(JSON.parse(line));
      }
      callback();
    },
  });
}

await pipeline(socketStream, createNdjsonTransform(), storageWriter);`,
        },
      },
      {
        heading: "Measured Impact",
        paragraphs: [
          "Breaking parsing into small per-line ticks allowed I/O callbacks and socket heartbeats to interleave between batches without starving the event loop.",
        ],
        bullets: [
          "P99 event-loop lag dropped from ~120ms to 4ms under concurrent batch uploads.",
          "Heap spikes flattened because full raw buffers were no longer duplicated alongside parsed objects.",
          "Downstream database writes respected stream backpressure automatically via pipeline().",
        ],
      },
    ],
  },
  {
    slug: "predictive-sensor-diagnostics-python-ml",
    category: "ai-ml",
    categoryLabel: "Applied AI & Python",
    publishedDate: "Apr 12, 2026",
    publishedIso: "2026-04-12",
    readingTime: "6 min read",
    title: "Preprocessing Multi-Sensor Telemetry for Random Forest Diagnostics",
    excerpt:
      "Practical feature engineering lessons from building Aerosens: handling sensor dropouts, rolling-window statistics, and avoiding data leakage on time-series splits.",
    tech: ["Python", "Scikit-Learn", "Time-Series", "Feature Engineering"],
    sections: [
      {
        heading: "Why Raw Sensor Streams Fail Naive Classifiers",
        paragraphs: [
          "Hardware telemetry logs (exhaust gas temperature, shaft speed, oil pressure, and vibration amplitude) rarely fail at a single isolated timestamp. Mechanical wear shows up as gradual drift and rising variance across time windows, mixed with occasional sensor dropouts.",
          "Feeding single-row instantaneous readings directly into a tree classifier ignores trend slope and overfits to baseline operating differences between units.",
        ],
      },
      {
        heading: "Rolling-Window Feature Extraction & Group Splits",
        paragraphs: [
          "To capture degradation trajectory without leaking future cycles into training rows, preprocessing must group strictly by engine unit ID before computing trailing window statistics:",
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import GroupShuffleSplit
from sklearn.preprocessing import StandardScaler

def build_window_features(df: pd.DataFrame, sensors: list[str], window: int = 15) -> pd.DataFrame:
    out = df.copy()
    grouped = out.groupby("unit_id")
    for col in sensors:
        filled = grouped[col].transform(lambda s: s.ffill().bfill())
        out[f"{col}_mean"] = grouped[col].transform(lambda s: s.rolling(window, min_periods=1).mean())
        out[f"{col}_std"] = grouped[col].transform(lambda s: s.rolling(window, min_periods=1).std().fillna(0.0))
        out[col] = filled
    return out

gss = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(gss.split(X, y, groups=df["unit_id"]))`,
        },
      },
      {
        heading: "Key Takeaways",
        paragraphs: [
          "Splitting by engine unit ID (GroupShuffleSplit) rather than random row shuffling lowered apparent accuracy from an inflated 96% down to an honest 84% on unseen units, catching a classic time-series leakage bug before evaluation.",
        ],
        bullets: [
          "Always split time-series hardware logs by physical asset or session ID.",
          "Rolling standard deviation and short-window deltas carry stronger early-warning signal than raw sensor magnitudes alone.",
        ],
      },
    ],
  },
  {
    slug: "solidity-reentrancy-locks-and-slot-packing",
    category: "web3",
    categoryLabel: "Smart Contracts",
    publishedDate: "Mar 22, 2026",
    publishedIso: "2026-03-22",
    readingTime: "5 min read",
    title: "Solidity Smart Contract Security: Reentrancy Guards & Slot Packing",
    excerpt:
      "Enforcing Checks-Effects-Interactions ordering, lightweight uint256 mutex guards, and 256-bit EVM storage slot packing on Ethereum.",
    tech: ["Solidity", "EVM Gas", "Security", "Hardhat"],
    sections: [
      {
        heading: "Closing External Call Reentrancy Windows",
        paragraphs: [
          "On the EVM, transferring ETH via call forwards execution control to the recipient's fallback function. If contract storage updates happen after that external call, a malicious contract can re-enter the function and drain balances repeatedly.",
          "Combining strict Checks-Effects-Interactions ordering with an explicit nonReentrant state mutex eliminates both single-function and cross-function reentrancy:",
        ],
        code: {
          language: "solidity",
          snippet: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

abstract contract ReentrancyLock {
    uint256 private constant UNLOCKED = 1;
    uint256 private constant LOCKED = 2;
    uint256 private _lock = UNLOCKED;

    error ReentrantCall();

    modifier nonReentrant() {
        if (_lock == LOCKED) revert ReentrantCall();
        _lock = LOCKED;
        _;
        _lock = UNLOCKED;
    }
}`,
        },
      },
      {
        heading: "Why 1 and 2 Beat 0 and 1 for Mutex Locks",
        paragraphs: [
          "Initializing the lock variable to non-zero (1) avoids the expensive zero-to-non-zero SSTORE gas surcharge on every transaction, and custom errors save deployment and runtime bytecode compared to long revert strings.",
        ],
        bullets: [
          "Update all internal balances and state mappings before any external value transfer or untrusted contract call.",
          "Pack smaller struct fields (such as uint128 timestamp + uint96 amount + bool claimed) into a single 32-byte storage slot to cut SLOAD/SSTORE operations.",
          "Prefer calldata over memory for read-only array parameters on external functions.",
        ],
      },
    ],
  },
  {
    slug: "compositor-safe-motion-in-nextjs",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    publishedDate: "May 20, 2026",
    publishedIso: "2026-05-20",
    readingTime: "4 min read",
    title: "Keeping Editorial Motion Inside a 16.6ms Frame Budget in Next.js",
    excerpt:
      "Practical rules for pairing GSAP and CSS transitions with Next.js App Router without causing layout thrashing, accessibility regressions, or hydration flashes.",
    tech: ["Next.js", "GSAP", "Performance", "Accessibility"],
    sections: [
      {
        heading: "Never Block First Paint Behind Fake Preloaders",
        paragraphs: [
          "A portfolio or product landing page should be readable immediately on server render. Delaying hero visibility behind multi-second counter curtains hurts Largest Contentful Paint (LCP) and frustrates repeat visitors.",
          "Instead, render semantic HTML visible by default and layer subtle entrance motion only when prefers-reduced-motion allows it.",
        ],
      },
      {
        heading: "Stick to Compositor-Friendly Properties",
        paragraphs: [
          "Animating layout properties like top, left, width, or height triggers style recalculation and layout on every frame. Restricting continuous motion to transform and opacity keeps work on the GPU compositor thread:",
        ],
        code: {
          language: "ts",
          snippet: `const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.fromTo(
    "[data-reveal-card]",
    { y: 18, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.55,
      stagger: 0.07,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "[data-reveal-grid]",
        start: "top 85%",
        once: true,
      },
    }
  );
});`,
        },
      },
      {
        heading: "Cleanup & Reduced-Motion Discipline",
        paragraphs: [
          "In Next.js App Router, client navigations mount and unmount route trees without full page reloads. Wrapping ScrollTrigger instances inside gsap.matchMedia() guarantees clean teardown on route change and honors OS reduced-motion preferences automatically.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudyProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}

export function getPostBySlug(slug: string): WritingPost | undefined {
  return WRITING_POSTS.find((p) => p.slug === slug);
}
