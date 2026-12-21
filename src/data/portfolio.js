export const PROFILE = {
  brand: "JHONY-X",
  name: "Ermias Dereje",
  eyebrow: "SOFTWARE ENGINEERING / WEB SECURITY",
  headline: "Engineering Digital Experiences. Exploring Web Security.",
  tagline: "BUILDING DIGITAL EXCELLENCE.",
  description:
    "I'm Ermias Dereje, a Software Engineering student focused on building modern applications, understanding web vulnerabilities, and developing secure digital solutions.",
  location: "Addis Ababa, Ethiopia",
  email: "ermiasdereje24@gmail.com",
  phone: "+251 987 124 990",
  github: "https://github.com/JHONY-X",
  githubUsername: "JHONY-X",
  githubApiUrl: "https://api.github.com/users/JHONY-X",
  linkedin: "https://www.linkedin.com/in/ermias-dereje-258266356/",
  resumePath: "/Ermias_Dereje_CV.pdf",
  portraitPath: "/avatar.jpg",
  siteUrl: "https://johny-x-site.vercel.app",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "research", label: "Research", href: "#research" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const ABOUT = {
  paragraphs: [
    "I'm Ermias Dereje, a BSc Software Engineering student at Addis Ababa University (expected 2028) and a trainee in the IBT-Qiyas Full-Stack Software Development Program. I enjoy turning practical ideas into dependable mobile and web applications using Flutter, Python/Flask, Firebase, and modern JavaScript.",
    "Alongside software engineering, I am actively studying web application security, networking fundamentals, and Linux security environments. Passing the Geez Tech Security Tester v2 (GTST v2) exam with distinction strengthened my focus on building software with clear access control, validation, and security awareness from the ground up.",
    "My goal is to grow into a strong software engineer and web penetration tester—contributing to resilient products while continuously sharpening my understanding of how web systems work and how they can be defended.",
  ],
  quote: "Discipline today, freedom tomorrow.",
  highlights: [
    { label: "Education", value: "AAU · BSc Software Eng (2028)" },
    { label: "Security Cert", value: "GTST v2 · Passed w/ Distinction" },
    { label: "Core Focus", value: "Flutter, Python & Web Security" },
  ],
  focusAreas: [
    "Cross-Platform Mobile Apps (Flutter & Dart)",
    "Backend & REST APIs (Python, Flask, JSON)",
    "Cloud & Offline Storage (Firebase, Firestore, Hive)",
    "Role-Based Access Control & Secure Coding Basics",
    "Responsive Web Interfaces (React & Next.js)",
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "software-dev",
    title: "Software Development",
    icon: "code",
    note: "Languages & application frameworks used in coursework and projects.",
    skills: [
      { name: "HTML5 & CSS3", level: "Applied" },
      { name: "JavaScript", level: "Applied" },
      { name: "React", level: "Applied" },
      { name: "Next.js", level: "Applied" },
      { name: "Flutter & Dart", level: "Primary" },
      { name: "Python & Flask", level: "Primary" },
      { name: "Java", level: "Coursework" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: "shield",
    note: "Foundational security skills and ongoing authorized lab practice.",
    skills: [
      { name: "Kali Linux", level: "Lab Env" },
      { name: "Parrot Security OS", level: "Lab Env" },
      { name: "Web Security Fundamentals", level: "Learning" },
      { name: "Networking Fundamentals", level: "Learning" },
      { name: "Role-Based Access Control", level: "Applied" },
      { name: "Web Penetration Testing", level: "Learning" },
    ],
  },
  {
    id: "backend-data",
    title: "Backend & Data",
    icon: "database",
    note: "Data layers, authentication flows, and offline-first storage.",
    skills: [
      { name: "REST APIs & JSON", level: "Applied" },
      { name: "Firebase Authentication", level: "Applied" },
      { name: "Cloud Firestore", level: "Applied" },
      { name: "Hive (Local Cache)", level: "Applied" },
      { name: "State Mgmt (Provider)", level: "Applied" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Infrastructure",
    icon: "terminal",
    note: "Daily engineering, API inspection, and version-control tooling.",
    skills: [
      { name: "Git & GitHub", level: "Applied" },
      { name: "Linux", level: "Applied" },
      { name: "Docker", level: "Learning" },
      { name: "Postman", level: "Applied" },
      { name: "VS Code", level: "Primary" },
    ],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Software Engineering",
  "Cybersecurity",
  "Web Applications",
  "Mobile Applications",
];

export const PROJECTS = [
  {
    slug: "smart-expense-tracker",
    title: "Smart Expense Tracker",
    subtitle: "Cross-Platform Expense & RBAC Admin App",
    role: "Team Leader · 3 Members",
    category: "Mobile Applications",
    categories: ["Mobile Applications", "Software Engineering", "Cybersecurity"],
    status: "Completed",
    image: "/project-expense.svg",
    summary:
      "Led a 3-member team to build a Flutter expense app for Android and web featuring Google Sign-In, real-time Firestore sync, offline-first Hive caching, and a role-based admin panel.",
    stack: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Hive",
      "RBAC",
    ],
    githubUrl: "https://github.com/JHONY-X/MY_EXPENSE_TRACKER",
    demoUrl: null,
    overview:
      "Smart Expense Tracker was built by a 3-member team to help users track daily spending reliably across Android and web—even with intermittent connectivity. As team leader, I coordinated tasks, designed core architecture, and implemented security-minded access control.",
    problem:
      "Many lightweight expense trackers either lose functionality offline or lack clear administrative oversight when managing multi-user accounts and activity.",
    solution:
      "We combined Firebase Authentication and Cloud Firestore for real-time sync with Hive local caching for offline-first reliability, and added an admin dashboard backed by Role-Based Access Control (admin / user).",
    architecture:
      "Flutter UI with Provider state management -> Service layer handling Google Sign-In & Firestore queries -> Local Hive cache + secure storage fallback -> Role-checked admin controls with per-user activity logs.",
    features: [
      "Google Sign-In authentication via Firebase Auth",
      "Real-time expense synchronization with Cloud Firestore",
      "Admin panel with Role-Based Access Control (admin / user)",
      "Per-user activity logs and block / unblock account controls",
      "Offline-first local caching using Hive and secure storage",
      "Expense visualization charts and dark / light theme support",
    ],
    challenges: [
      "Keeping offline Hive cache consistent with Cloud Firestore state after reconnects",
      "Designing clean role separation between standard users and admin actions",
      "Coordinating pull requests and feature integration across a 3-member team",
    ],
    lessonsLearned: [
      "Plan Firestore document structure and role rules before building UI screens",
      "Offline-first design requires deliberate conflict handling and clear sync states",
      "Clear task ownership keeps small engineering teams moving smoothly",
    ],
  },
  {
    slug: "intelligent-traffic-management",
    title: "Intelligent Traffic Management",
    subtitle: "AI Rule-Based Traffic Signal Simulation",
    role: "Developer · AI Simulation",
    category: "Software Engineering",
    categories: ["Software Engineering", "Web Applications"],
    status: "Completed",
    image: "/project-traffic.svg",
    summary:
      "Replaced fixed-time signals with a forward-chaining Python/Flask inference engine (rules.json) and a real-time HTML5 Canvas intersection simulation with emergency priority overrides.",
    stack: [
      "Python",
      "Flask",
      "JavaScript",
      "Canvas API",
      "Rule-Based Engine",
      "JSON",
    ],
    githubUrl: "https://github.com/JHONY-X/SMART_TRAFFIC_INTELLIGENCE",
    demoUrl: null,
    overview:
      "Intelligent Traffic Management is a simulation system exploring adaptive traffic signal control. Instead of static timers, signal phases dynamically respond to live lane density using a forward-chaining inference engine.",
    problem:
      "Fixed-time traffic lights waste green-light duration on empty lanes while heavily congested lanes and emergency vehicles wait unnecessarily.",
    solution:
      "Built a Flask backend driven by declarative rules (rules.json) that evaluates live lane density, supports emergency-vehicle priority overrides, and exposes manual admin override controls from a web dashboard.",
    architecture:
      "HTML5 Canvas frontend (vehicle physics & density telemetry) <-> Flask REST endpoints <-> Forward-chaining rule engine reading rules.json.",
    features: [
      "Forward-chaining inference engine driven by configurable rules.json",
      "Dynamic signal phase adjustment based on real-time lane density",
      "Emergency-vehicle priority override logic",
      "Manual admin override controls from the dashboard",
      "Collision-avoiding vehicle physics on HTML5 Canvas",
      "Adjustable traffic intensity for testing different congestion scenarios",
    ],
    challenges: [
      "Tuning vehicle collision-avoidance physics so intersections remain smooth at high density",
      "Preventing signal thrashing when two opposing lanes fluctuate rapidly",
      "Keeping emergency overrides predictable without breaking normal cycle recovery",
    ],
    lessonsLearned: [
      "Externalizing business logic into JSON rules makes iteration far cleaner",
      "Real-time visual simulations surface edge cases immediately compared to unit outputs alone",
    ],
  },
  {
    slug: "recipe-browser-app",
    title: "Recipe Browser App",
    subtitle: "Flutter Meal Discovery Client",
    role: "Developer · Personal Project",
    category: "Mobile Applications",
    categories: ["Mobile Applications", "Software Engineering"],
    status: "Completed",
    image: "/project-recipe.svg",
    summary:
      "Flutter mobile application consuming 3 REST endpoints from TheMealDB to browse meal categories, filter dishes, inspect ingredients, and launch step-by-step video tutorials.",
    stack: ["Flutter", "Dart", "REST API", "TheMealDB", "url_launcher"],
    githubUrl: "https://github.com/JHONY-X/Recipe-Browser-App",
    demoUrl: null,
    overview:
      "Recipe Browser App is a personal Flutter project focused on clean REST API consumption, typed data models, and resilient network error handling.",
    problem:
      "Many demo API apps crash or hang indefinitely when users lose connectivity or when upstream APIs respond slowly.",
    solution:
      "Implemented a dedicated service layer with typed Dart model classes, explicit 10-second request timeouts, and user-friendly error states for no-internet and API failures.",
    architecture:
      "Flutter Screens -> Typed Dart Models -> Service Layer (TheMealDB 3 REST endpoints + timeout & error handling) -> External tutorial launch via url_launcher.",
    features: [
      "Browse meal categories and filter meals cleanly",
      "Detailed ingredients, instructions, and video tutorial links",
      "Typed Dart model classes parsed from 3 REST endpoints",
      "Resilient handling for offline state, 10s timeouts, and API failures",
    ],
    challenges: [
      "Normalizing inconsistent ingredient/measure fields returned by TheMealDB",
      "Handling edge cases when external video links are missing or malformed",
    ],
    lessonsLearned: [
      "Strong typing at the API boundary prevents cascading runtime UI bugs",
      "Explicit timeouts and fallback states make mobile apps feel trustworthy",
    ],
  },
  {
    slug: "jhony-x-portfolio",
    title: "JHONY-X Portfolio & Command Center",
    subtitle: "Next.js Security-Minded Personal Site",
    role: "Designer & Developer",
    category: "Web Applications",
    categories: ["Web Applications", "Software Engineering", "Cybersecurity"],
    status: "Ongoing",
    image: "/project-portfolio.svg",
    summary:
      "Personal portfolio and command center rebuilt on Next.js App Router with Tailwind CSS v4, interactive terminal, Ctrl+K command palette, live GitHub public API integration, and security headers.",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "GitHub API",
      "SEO / JSON-LD",
      "Security Headers",
    ],
    githubUrl: "https://github.com/JHONY-X",
    demoUrl: "https://johny-x-site.vercel.app/",
    overview:
      "JHONY-X is my personal engineering hub designed to showcase verified projects, technical growth, and cybersecurity learning in a fast, accessible, minimalist interface.",
    problem:
      "The original iteration embedded raw static HTML inside a Next.js page via dangerouslySetInnerHTML, limiting interactivity, maintainability, and strict CSP readiness.",
    solution:
      "Refactored into modular React components using Next.js App Router, Tailwind CSS v4 design tokens, dynamic project detail routes, accessible keyboard navigation, and hardened HTTP headers.",
    architecture:
      "Next.js App Router -> Centralized verified data module -> Modular Server & Client Components -> Client-side GitHub API fetcher with sessionStorage caching.",
    features: [
      "Interactive command-center terminal with history & autocomplete",
      "Global Ctrl+K / Cmd+K command palette & content search",
      "Live GitHub public API integration with caching & graceful fallback",
      "Individual project case study routes (/projects/[slug])",
      "HTTP security headers, sitemap, robots.txt, and JSON-LD metadata",
    ],
    challenges: [
      "Eliminating dangerouslySetInnerHTML while preserving all verified content",
      "Balancing a distinctive cyberpunk-minimal identity with strict readability and contrast",
      "Handling GitHub API rate limits gracefully without exposing private tokens",
    ],
    lessonsLearned: [
      "Security hygiene starts with safe rendering, honest data handling, and proper headers",
      "Command-center features only add value when they aid real navigation and usability",
    ],
  },
];

export const RESEARCH_TOPICS = [
  "Web Application Security",
  "OWASP Top 10",
  "Authentication & Authorization",
  "SQL Injection",
  "Cross-Site Scripting (XSS)",
  "Security Misconfiguration",
  "Linux Security",
  "Networking Fundamentals",
  "Penetration Testing Methodology",
];

// Only publish actual completed writeups here.
// Keep empty until verified lab writeups are authored.
export const RESEARCH_WRITEUPS = [];

export const EXPERIENCE = [
  {
    organization: "Rohobot Home Based Health Care Service P.L.C.",
    role: "Mobile App Developer · UI/UX Designer · Team Leader",
    period: "Present",
    location: "Addis Ababa, Ethiopia",
    type: "work",
    description:
      "Internship and team leadership role contributing to the company's home-based healthcare mobile application.",
    points: [
      "Develop and maintain features of the company's mobile application using Flutter and Dart.",
      "Design the app's user interface and user flows (UI/UX) focused on a clear, accessible experience.",
      "Lead and coordinate the development team, assigning tasks and keeping delivery on track.",
    ],
  },
  {
    organization: "Addis Ababa University (AAU)",
    role: "B.Sc. in Software Engineering",
    period: "Expected 2028",
    location: "Addis Ababa, Ethiopia",
    type: "education",
    description:
      "Undergraduate degree covering software engineering foundations, data structures, algorithms, Java, system design, and secure software development.",
    points: [],
  },
  {
    organization: "IBT-Qiyas Full-Stack Software Development",
    role: "Full-Stack Software Development Trainee",
    period: "2026 – Present",
    location: "Addis Ababa, Ethiopia",
    type: "training",
    description:
      "Six-month intensive training program covering frontend development, backend concepts, REST APIs, Git workflows, and practical software projects.",
    points: [],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Geez Tech Security Tester v2 (GTST v2)",
    issuer: "Geez Security",
    date: "Jul 2025",
    badge: "Passed with Distinction",
    description:
      "Completed all assignments and practical evaluations, passing the final security testing examination with distinction.",
    credentialUrl: null,
  },
  {
    title: "Ethical Hacking 101: Beginners Guide to Ethical Hacking",
    issuer: "Simplilearn SkillUP",
    date: "Oct 2025",
    badge: "SkillUP",
    description:
      "Covers ethical hacking fundamentals, penetration testing methodology, footprinting, network sniffing, and defensive countermeasures.",
    credentialUrl: null,
  },
  {
    title: "Introduction to Cyber Security",
    issuer: "Simplilearn SkillUP",
    date: "Oct 2025",
    badge: "SkillUP",
    description:
      "Foundational understanding of cybersecurity frameworks, confidentiality and integrity principles, authentication controls, and threat awareness.",
    credentialUrl: null,
  },
];

export const LEARNING_JOURNEY = [
  {
    category: "Cybersecurity",
    title: "Geez Tech Security Tester v2 (GTST v2)",
    status: "Completed",
    timeframe: "Jul 2025",
    description:
      "Completed security testing assignments, evaluations, and passed the final exam with distinction.",
    link: "#certifications",
  },
  {
    category: "Cybersecurity",
    title: "Foundations in Ethical Hacking & Cyber Security",
    status: "Completed",
    timeframe: "Oct 2025",
    description:
      "Built core knowledge in threat landscapes, authentication controls, and pentesting methodology.",
    link: "#certifications",
  },
  {
    category: "Software Engineering",
    title: "Cross-Platform Flutter & AI Rule-Based Projects",
    status: "Completed",
    timeframe: "2025 – 2026",
    description:
      "Shipped Smart Expense Tracker (with RBAC & offline Hive sync), Intelligent Traffic Management, and Recipe Browser App.",
    link: "#projects",
  },
  {
    category: "Web Development",
    title: "IBT-Qiyas Full-Stack Software Development",
    status: "Ongoing",
    timeframe: "2026 – Present",
    description:
      "Advancing full-stack architecture, REST API engineering, and collaborative Git workflows.",
    link: "#experience",
  },
  {
    category: "Linux & Networking",
    title: "Web Penetration Testing & Authorized Security Labs",
    status: "Ongoing",
    timeframe: "2026 – Present",
    description:
      "Practicing OWASP Top 10 concepts, HTTP analysis, and Linux security fundamentals in Kali Linux and Parrot Security OS.",
    link: "#research",
  },
  {
    category: "Software Engineering",
    title: "B.Sc. Software Engineering & Future Security Writeups",
    status: "Goal",
    timeframe: "Expected 2028",
    description:
      "Completing undergraduate studies at AAU while publishing original, authorized lab writeups under JHONY-X Research.",
    link: "#research",
  },
];
