import {
  AchievementItem,
  FlagshipProject,
  LabProject,
  SkillDomain,
  TimelineEntry,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Krish Parikh',
  firstName: 'Krish',
  lastName: 'Parikh',
  role: 'Full-Stack Engineer & M.Sc. CS Student',
  shortRole: 'Full-Stack Developer (MERN · Next.js)',
  university: 'Paderborn University, Germany',
  location: 'Paderborn, Germany',
  origin: 'Ahmedabad, India',
  email: 'krishparikhingermany@gmail.com',
  phone: '+49 163 6182181',
  phoneHref: 'tel:+491636182181',
  workPermit: 'Student Residence Permit · Up to 20 h/week (Full-time in breaks)',
  availability: 'Available Immediately · Werkstudent / Part-Time / Full-Time',
  githubPrimary: 'https://github.com/krish-0510',
  githubSecondary: 'https://github.com/coder-phoder',
  linkedin: 'https://www.linkedin.com/in/krish2004parikh',
  portfolioUrl: 'https://krishparikh-portfolio.onrender.com',
  cvEnglish: '/assets/docs/Krish_Parikh_CV.pdf',
  cvGerman: '/assets/docs/Krish_Parikh_Lebenslauf.pdf',
  portrait: '/assets/images/krish-portrait.jpg',
  bioShort:
    'M.Sc. Computer Science student at Paderborn University building production web platforms, developer tooling, and AI-accelerated full-stack systems.',
  bioExtended:
    'I engineer fast, reliable software with real daily users — from student housing marketplaces in Germany and payment-powered storefronts to an institute-wide in-browser IDE used daily by 50+ students. Backed by a 9.11/10 B.E. CGPA, #1 national DSA ranking on CodeChef, and 3+ years mentoring 100+ developers.',
};

export const HERO_METRICS = [
  { value: '3', suffix: '', label: 'Live Web Platforms', detail: 'Production · Cloudflare & Render' },
  { value: '100', suffix: '+', label: 'Peak Daily Users', detail: 'Real users & 50+ daily students' },
  { value: '#1', suffix: '', label: 'National DSA Rank', detail: 'CodeChef Monday Munch' },
  { value: '9.11', suffix: '/10', label: 'B.E. Comp. Eng. CGPA', detail: 'Now M.Sc. CS @ Paderborn' },
];

export const LANGUAGES_SPOKEN = [
  { name: 'English', level: 'C1 · Fluent (IELTS 8.0)', percent: 95 },
  { name: 'German', level: 'A2/B1 · Conversational & Growing', percent: 58 },
  { name: 'Hindi', level: 'Fluent', percent: 96 },
  { name: 'Gujarati', level: 'Native', percent: 100 },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'getsubmate',
    index: '01',
    title: 'GetSubMate',
    subtitle: 'Student Sublet Marketplace for Germany',
    period: '10/2026 — Present',
    status: 'LIVE IN PRODUCTION',
    role: 'Founder & Full-Stack Engineer',
    tagline: 'Solving student subletting across Germany with verified messaging & Anmeldung clarity.',
    description:
      'Built and launched a dedicated sublet platform tailored for university students in Germany, launching first in Paderborn. Eliminates stale listings and WhatsApp chaos with structured metadata, verified communication, and automated expiry.',
    metrics: [
      { label: 'Launch City', value: 'Paderborn, DE' },
      { label: 'Auto-Expiry', value: '30 Days' },
      { label: 'Runtime', value: 'Cloudflare Edge' },
    ],
    highlights: [
      'Shipped email-verified messaging connecting prospective student tenants and hosts safely.',
      'Engineered an explicit Anmeldung (city registration) flag per listing — solving Germany’s #1 student housing pain point.',
      'Automated 30-day listing lifecycle expiry to guarantee every visible room is genuinely active.',
    ],
    architecture: {
      challenge:
        'International and local students in Germany waste hours sifting through expired sublet posts without knowing whether Anmeldung is permitted or whether the host is genuine.',
      solution:
        'Architected a high-speed Next.js application deployed on Cloudflare with strict listing schemas, email-verified inquiry threads, and deterministic TTL expiration.',
      engineeringNotes: [
        'Next.js App Router with fast server-rendered listing discovery & SEO.',
        'Email-verified messaging pipeline preventing spam and anonymous scams.',
        'Scheduled lifecycle expiration clearing stale rooms automatically after 30 days.',
        'Filterable Paderborn & Germany-wide student housing attributes (Anmeldung, warm rent, semester dates).',
      ],
    },
    stack: ['Next.js', 'TypeScript', 'Cloudflare', 'Tailwind CSS', 'Email Verification'],
    liveUrl: 'https://getsubmate.com',
    liveLabel: 'getsubmate.com',
    githubUrl: 'https://github.com/krish-0510',
    previewKind: 'getsubmate',
  },
  {
    id: 'projectly',
    index: '02',
    title: 'Projectly',
    subtitle: 'Software Project Storefront & Live Demo Marketplace',
    period: '05/2026 — Present',
    status: '100+ PEAK DAILY USERS',
    role: 'Creator & Lead Engineer',
    tagline: 'Full-stack digital commerce with real-time Razorpay verification & instant source delivery.',
    description:
      'Designed and built an end-to-end software marketplace where students and developers browse live interactive demos, filter projects across multi-axis criteria, pay securely via Razorpay, and receive complete source code instantaneously.',
    metrics: [
      { label: 'Peak Traffic', value: '100+ / day' },
      { label: 'Checkout', value: 'Real-Time Razorpay' },
      { label: 'Edge Layer', value: 'Cloudflare Workers' },
    ],
    highlights: [
      'Integrated Razorpay end-to-end with cryptographic server-side payment verification and zero-delay digital delivery.',
      'Engineered multi-facet catalogue filtering by tech stack, category, difficulty tier, and budget.',
      'Scaled cleanly through peak class traffic reaching 100+ daily active users with zero downtime.',
    ],
    architecture: {
      challenge:
        'Selling complete software bundles requires rock-solid payment webhook verification, instant delivery unlocks, and ultra-responsive search across dozens of full-stack repositories.',
      solution:
        'Combined a MERN stack commerce core with Cloudflare Workers edge acceleration and real-time Razorpay order signature verification.',
      engineeringNotes: [
        'Atomic Razorpay order creation & HMAC signature confirmation prior to asset unlock.',
        'Indexed MongoDB query pipeline supporting combined stack, category, price, and difficulty filters.',
        'Public live-demo routing paired with secure instant source delivery.',
        'Cloudflare Workers edge proxy minimizing latency and handling burst student traffic.',
      ],
    },
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Razorpay', 'Cloudflare Workers'],
    liveUrl: 'https://projectly.cc',
    liveLabel: 'projectly.cc',
    githubUrl: 'https://github.com/coder-phoder',
    previewKind: 'projectly',
  },
  {
    id: 'jack-technologies',
    index: '03',
    title: 'Jack Technologies',
    subtitle: 'Institute Learning Portal & In-Browser Code IDE',
    period: '03/2026 — 04/2026',
    status: '50+ DAILY ACTIVE STUDENTS',
    role: 'Sole Architect & Full-Stack Developer',
    tagline: 'A complete digital operating system for a computer science institute — with a VS Code-like browser IDE.',
    description:
      'Engineered the production learning platform powering Jack Computer Infotech. Consolidates 51 hours of custom Python & SQL video lectures, structured notes, attendance tracking, multi-tier administration, and live code execution in one secure portal.',
    metrics: [
      { label: 'Daily Active Users', value: '50+ Students' },
      { label: 'Course Library', value: '51 Hours Video' },
      { label: 'Access Control', value: '3-Tier RBAC' },
    ],
    highlights: [
      'Built a VS Code-inspired in-browser IDE where students write, test, and run code without local setup friction.',
      'Architected strict role-based access control (Admin, Staff, Student) to manage batches, attendance, and permissions.',
      'Integrated an instant custom video player streaming 37h Python + 14h SQL curriculum alongside synced notes.',
    ],
    architecture: {
      challenge:
        'Running an institute with 50+ daily learners across multiple programming tracks caused environment setup bottlenecks, fragmented notes, and manual attendance overhead.',
      solution:
        'Built an all-in-one MERN learning operating system uniting secure RBAC administration, an interactive code workspace, and instantaneous curriculum playback.',
      engineeringNotes: [
        'JWT & role-scoped middleware cleanly separating Admin, Staff, and Student endpoints.',
        'Embedded multi-file browser code editor with syntax highlighting and instant execution flow.',
        'Unified attendance ledger + structured course notes tied to specific curriculum modules.',
        'Hardened production deployment on Render serving 50+ daily active learners reliably.',
      ],
    },
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'RBAC Auth', 'In-Browser IDE', 'Render'],
    liveUrl: 'https://jacktechnologies.onrender.com',
    liveLabel: 'jacktechnologies.onrender.com',
    githubUrl: 'https://github.com/krish-0510',
    previewKind: 'jacktech',
  },
  {
    id: 'developer-tooling',
    index: '04',
    title: 'Developer Tooling Suite',
    subtitle: 'VS Code Extension, npm Scaffolding Packages & Desktop Video Utility',
    period: '08/2025',
    status: 'OPEN SOURCE & PUBLISHED',
    role: 'Author & Maintainer',
    tagline: 'Eliminating repetitive boilerplate and production bottlenecks across web dev & creator workflows.',
    description:
      'Shipped a suite of developer productivity tools to the VS Code Marketplace and npm registry — plus cross-platform Python desktop apps built from scratch to automate multi-hour course video assembly for macOS and Windows.',
    metrics: [
      { label: 'VS Code Users', value: '30+ Devs' },
      { label: 'npm Registry', value: '3 Packages' },
      { label: 'Desktop Targets', value: 'macOS & Win' },
    ],
    highlights: [
      'Published "MERN Start" on the VS Code Marketplace — one-click MERN workspace boot adopted by 30+ developers.',
      'Published 3 npm packages automating file generation and clean React/Node project scaffolding.',
      'Engineered offline cross-platform Python video-merger desktop apps powering 150+ YouTube & institute lectures.',
    ],
    architecture: {
      challenge:
        'Repeatedly wiring dual client/server MERN processes and stitching hundreds of raw screen-recorded lectures manually wasted hours every week.',
      solution:
        'Automated the developer loop via VS Code APIs and Node CLI generators, and built a standalone offline Python desktop video pipeline for both macOS and Windows.',
      engineeringNotes: [
        'VS Code Extension API status-bar command orchestrating parallel frontend/backend dev lifecycles.',
        'Modular npm CLI generators enforcing repeatable folder architecture and zero-config setup.',
        'Cross-platform Python desktop packaging with offline high-speed lossless video concatenation.',
      ],
    },
    stack: ['JavaScript', 'Node.js', 'VS Code API', 'npm CLI', 'Python', 'Desktop Packaging'],
    githubUrl: 'https://github.com/krish-0510',
    liveUrl: 'https://github.com/krish-0510',
    liveLabel: 'github.com/krish-0510',
    previewKind: 'devtools',
  },
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'pricely',
    title: 'Pricely',
    category: 'Daily Expo Apps',
    badge: 'Paderborn Utility',
    summary:
      'Grocery price comparison app built for everyday life in Paderborn — tracks and compares item prices across local German supermarkets.',
    stack: ['React Native (Expo)', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/coder-phoder',
  },
  {
    id: 'gamely',
    title: 'Gamely',
    category: 'Daily Expo Apps',
    badge: 'Multiplayer & Offline',
    summary:
      'Game hub supporting offline classics (Tic-Tac-Toe, Snakes & Ladders, Dots & Dashes, Pong) plus a live room-based Poker experience.',
    stack: ['React Native (Expo)', 'Node.js', 'Socket Rooms', 'MongoDB'],
    githubUrl: 'https://github.com/coder-phoder',
  },
  {
    id: 'moneta',
    title: 'Moneta',
    category: 'Daily Expo Apps',
    badge: 'Personal Finance',
    summary:
      'Frictionless personal expense tracker engineered for fast daily cashflow logging, category breakdowns, and student budgeting.',
    stack: ['React Native (Expo)', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/coder-phoder',
  },
  {
    id: 'knotted',
    title: 'Knotted',
    category: 'Daily Expo Apps',
    badge: 'Productivity',
    summary:
      'Personal notes and action-list workspace designed for rapid capture, structured checklists, and instant cross-device sync.',
    stack: ['React Native (Expo)', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/coder-phoder',
  },
  {
    id: 'subzy',
    title: 'Subzy',
    category: 'Daily Expo Apps',
    badge: 'Academic Ops',
    summary:
      'University coursework and project-submission tracker keeping multi-subject deadlines, deliverables, and status cleanly organized.',
    stack: ['React Native (Expo)', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/coder-phoder',
  },
  {
    id: 'smart-shala',
    title: 'Smart-Shala',
    category: 'Hackathons',
    badge: 'SIH 2024 Top 5 National',
    summary:
      'Smart India Hackathon 2024 National Grand Finalist (New Delhi) — AI-assisted digital classroom platform modernizing interactive learning.',
    stack: ['MERN Stack', 'AI/ML', 'EdTech', 'REST APIs'],
    githubUrl: 'https://github.com/krish-0510',
  },
  {
    id: 'desichat',
    title: 'DesiChat',
    category: 'Full-Stack Archive',
    badge: 'Real-Time Messaging',
    summary:
      'Low-latency real-time messaging platform powered by Socket.IO, secure JWT authentication, and live presence indicators.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    liveUrl: 'https://desichat.onrender.com/',
    githubUrl: 'https://github.com/krish-0510/desi-chat',
    image: '/assets/images/desichat.png',
  },
  {
    id: 'uber-clone',
    title: 'Uber Clone',
    category: 'Full-Stack Archive',
    badge: 'Live Geo-Tracking',
    summary:
      'End-to-end ride-hailing platform implementing live driver-rider matching, WebSocket coordinate streaming, and integrated map routing.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'Maps API'],
    liveUrl: 'https://uberclonebykrish.onrender.com/',
    githubUrl: 'https://github.com/krish-0510/uber-clone',
    image: '/assets/images/uberclone.png',
  },
  {
    id: 'major-project',
    title: 'StaySphere (Airbnb Clone)',
    category: 'Full-Stack Archive',
    badge: 'Full-Stack Marketplace',
    summary:
      'Complete property discovery and review platform with server-rendered EJS views, authentication, interactive maps, and cloud media.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Maps'],
    liveUrl: 'https://majorprojectbykrish.onrender.com/',
    githubUrl: 'https://github.com/krish-0510/MajorProject',
    image: '/assets/images/airbnbclone.png',
  },
];

export const MARQUEE_ROW_ONE = [
  'TypeScript',
  'Next.js',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Cloudflare Workers',
  'Tailwind CSS',
  'Socket.IO',
  'FastAPI',
  'PostgreSQL / MySQL',
  'React Native (Expo)',
];

export const MARQUEE_ROW_TWO = [
  'Claude Code',
  'OpenAI Codex',
  'Google Antigravity',
  'C++ · Competitive DSA',
  'Python',
  'Java',
  'Razorpay Payments',
  'VS Code Extension API',
  'Linux',
  'REST Architecture',
  'ASP.NET',
  'Arduino & NodeMCU IoT',
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'languages',
    eyebrow: '01 / FOUNDATIONS',
    title: 'Languages & Algorithms',
    summary:
      'Deep algorithmic thinking honed across CodeChef, LeetCode, Codeforces & AtCoder — optimizing time and space complexity from first principles.',
    items: [
      { name: 'JavaScript (ES2024)', featured: true },
      { name: 'TypeScript', featured: true },
      { name: 'Python', featured: true },
      { name: 'C++', note: 'CP Primary', featured: true },
      { name: 'Java' },
      { name: 'C' },
      { name: 'SQL' },
      { name: 'PHP' },
      { name: 'DSA & OOP', note: 'Babbar & Striver ×2', featured: true },
    ],
  },
  {
    id: 'frontend',
    eyebrow: '02 / INTERFACE',
    title: 'Frontend & Cross-Platform',
    summary:
      'Crafting fluid, high-frame-rate web and mobile applications with modern component architecture, responsive precision, and tactile motion.',
    items: [
      { name: 'React.js', featured: true },
      { name: 'Next.js', featured: true },
      { name: 'React Native (Expo)', featured: true },
      { name: 'Tailwind CSS', featured: true },
      { name: 'HTML5 & CSS3' },
      { name: 'Framer Motion' },
      { name: 'Bootstrap' },
      { name: 'EJS Templating' },
    ],
  },
  {
    id: 'backend',
    eyebrow: '03 / SYSTEMS & DATA',
    title: 'Backend, Real-Time & Storage',
    summary:
      'Resilient APIs, multi-tenant role-based auth, real-time WebSocket channels, and payment-verified transaction pipelines.',
    items: [
      { name: 'Node.js', featured: true },
      { name: 'Express.js', featured: true },
      { name: 'MongoDB', featured: true },
      { name: 'MySQL', featured: true },
      { name: 'FastAPI' },
      { name: 'ASP.NET' },
      { name: 'REST APIs', featured: true },
      { name: 'Socket.IO', note: 'Real-time' },
      { name: 'Redis' },
    ],
  },
  {
    id: 'cloud',
    eyebrow: '04 / INFRASTRUCTURE',
    title: 'Cloud, Payments & Tooling',
    summary:
      'Shipping edge-deployed production sites, verified checkout flows, published npm/VS Code tooling, and clean Git workflows.',
    items: [
      { name: 'Cloudflare Workers', featured: true },
      { name: 'Render', featured: true },
      { name: 'Razorpay', note: 'Webhooks & Live Checkout', featured: true },
      { name: 'Linux' },
      { name: 'Git & GitHub', featured: true },
      { name: 'npm & VS Code API' },
      { name: 'Postman' },
    ],
  },
  {
    id: 'ai',
    eyebrow: '05 / MULTIPLIER',
    title: 'AI-Native Engineering Workflow',
    summary:
      'Daily agentic engineering combining frontier coding agents, custom plugins, and rigorous architectural review to ship 10× faster without sacrificing security.',
    items: [
      { name: 'Claude Code', note: 'Daily Driver', featured: true },
      { name: 'OpenAI Codex', featured: true },
      { name: 'Google Antigravity', featured: true },
      { name: 'Prompt Architecture', featured: true },
      { name: 'MCP & Agent Plugins' },
      { name: 'AI/ML Prototyping' },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'paderborn-msc',
    period: '10/2026 — Present',
    kind: 'Education',
    title: 'M.Sc. Computer Science',
    organization: 'Paderborn University',
    location: 'Paderborn, Germany',
    badge: 'Expected 09/2028 · Active',
    summary:
      'Advancing graduate research and systems engineering in Germany while actively seeking a Werkstudent or developer role.',
    bullets: [
      'Student residence permit permitting up to 20 h/week during semesters and full-time in breaks.',
      'Launched GetSubMate directly for the Paderborn student community within the first month in Germany.',
      'Actively strengthening conversational German (A2/B1) alongside fluent C1 English (IELTS 8.0).',
    ],
  },
  {
    id: 'jack-instructor',
    period: '07/2023 — 09/2026',
    kind: 'Experience',
    title: 'Computer Science Instructor (Part-time)',
    organization: 'Jack Computer Infotech',
    location: 'Ahmedabad, India',
    badge: '3+ Years · 100+ Students',
    summary:
      'Mentored 100+ aspiring developers end-to-end while engineering the institute’s complete web and student learning infrastructure.',
    bullets: [
      'Taught C, C++, Java, Python, Data Structures & Algorithms, and full-stack MERN development.',
      'Produced 51 hours of original video courses (37h Python + 14h SQL) watched daily by 50+ students.',
      'Authored all lecture notes, lab exercises, mock assessments, and capstone practice projects independently.',
      'Built and maintained Jack Technologies — an RBAC student portal featuring an in-browser code IDE.',
    ],
  },
  {
    id: 'gec-be',
    period: '06/2022 — 05/2026',
    kind: 'Education',
    title: 'B.E. Computer Engineering',
    organization: 'Government Engineering College Gandhinagar (GTU)',
    location: 'Gujarat, India',
    badge: 'CGPA 9.11 / 10',
    summary:
      'Graduated with top academic distinction while winning hackathons, competing nationally in DSA, and shipping multiple live platforms.',
    bullets: [
      'Finished with 9.11 / 10 CGPA across systems, algorithms, databases, and software engineering.',
      'Led teams to 1st Place at CodeCraft Hackathon 2026 and Top 5 National Grand Finalist at SIH 2024.',
      'Published the "MERN Start" VS Code extension, 3 npm packages, and multiple live Render/Cloudflare deployments.',
    ],
  },
  {
    id: 'training-cdac',
    period: '07/2022 — 05/2025',
    kind: 'Training',
    title: 'C-DAC Certification & Intensive DSA / AI Mastery',
    organization: 'C-DAC · Apna College · Love Babbar · Harkirat Singh',
    location: 'India & Online',
    badge: 'Completed 2× Full DSA Sheets',
    summary:
      'Relentless deliberate practice across low-level languages, web architecture, competitive algorithms, and modern AI/ML.',
    bullets: [
      'C-DAC Certificate Course (07/2022 – 05/2023) in C, C++, Java, and core web technologies.',
      'Completed both Love Babbar’s DSA Sheet (140 lectures) and Striver’s A2Z DSA Sheet twice each.',
      'Completed Apna College Delta (MERN/Redis/Tailwind) and Harkirat Singh’s AI/ML engineering track.',
    ],
  },
  {
    id: 'sakar-school',
    period: '06/2010 — 05/2022',
    kind: 'Education',
    title: 'Higher & Secondary School (HSC / SSC)',
    organization: 'Sakar English School',
    location: 'Ahmedabad, India',
    badge: '99.91 PR (10th GSEB)',
    summary:
      'Built strong analytical and mathematical foundations with top percentile state board performance.',
    bullets: [
      'Achieved 99.91 Percentile Rank in 10th Standard GSEB board examinations.',
      'Completed Higher Secondary Science stream (12th grade) in 2022.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'codecraft-2026',
    year: '2026',
    rank: '1st Place',
    title: 'CodeCraft Hackathon 2026 Winner',
    organization: 'Nirma University',
    detail: 'Claimed 1st place overall among competing engineering teams with rapid full-stack execution.',
    highlight: true,
  },
  {
    id: 'sih-2024',
    year: '2024',
    rank: 'Top 5 Nationally',
    title: 'Smart India Hackathon Grand Finalist',
    organization: 'New Delhi, India · Project "Smart-Shala"',
    detail: 'Selected among the top 5 teams nationwide for an AI-enhanced digital classroom platform; flew to New Delhi for the National Grand Finale.',
    highlight: true,
  },
  {
    id: 'codechef-1',
    year: '2024',
    rank: 'Rank #1 Nationally',
    title: 'CodeChef Monday Munch DSA Challenge',
    organization: 'CodeChef',
    detail: 'Secured national #1 position solving timed algorithmic optimization problems under pressure.',
    highlight: true,
  },
  {
    id: 'leetcode-939',
    year: '2024',
    rank: 'Global Rank 939',
    title: 'LeetCode Weekly Contest 412',
    organization: 'LeetCode (Worldwide)',
    detail: 'Top-tier global placement among tens of thousands of international competitive programmers.',
  },
  {
    id: 'devtools-2025',
    year: '2025',
    rank: '30+ Devs · 3 Packages',
    title: 'Published VS Code Extension & npm Ecosystem',
    organization: 'VS Code Marketplace & npm',
    detail: 'Authored "MERN Start" extension and three scaffolding packages streamlining MERN developer workflows.',
  },
  {
    id: 'ssip-2023',
    year: '2023',
    rank: 'State Finalist',
    title: 'SSIP Hackathon 2023 Finalist',
    organization: 'PDEU Gandhinagar · Gujarat State Level',
    detail: 'Recognized at Gujarat state level for practical student-built engineering innovation.',
  },
];

export const CREATOR_CHANNELS = [
  {
    handle: '@phoder',
    title: 'Competitive Programming Lab',
    metric: 'Weekly & Biweekly Contest Breakdowns',
    description:
      'Step-by-step optimal complexity walkthroughs for LeetCode, CodeChef, Codeforces, AtCoder & Coding Ninjas contests.',
  },
  {
    handle: '@GTU-Express',
    title: '100-Lecture C Programming Course',
    metric: '100 Complete Structured Lectures',
    description:
      'Full foundational university C programming curriculum recorded and edited end-to-end for computer engineering students.',
  },
  {
    handle: 'Jack Computer Portal',
    title: 'Python & SQL Video Academy',
    metric: '51 Hours · 50+ Daily Learners',
    description:
      '37-hour Python mastery course and 14-hour SQL curriculum streamed daily inside Jack Technologies.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Index' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'achievements', label: 'Honors' },
  { id: 'contact', label: 'Contact' },
];
