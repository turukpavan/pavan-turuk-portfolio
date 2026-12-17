import type { PortfolioConfig } from "../types/portfolio";

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  meta: {
    siteTitle: "Pavan Turuk | Full-Stack & Mobile Developer",
    siteDescription:
      "Full-Stack & Cross-Platform Mobile Developer with 2+ years of experience building scalable React 19 web apps, offline-first React Native mobile apps, Python (FastAPI) & Node.js APIs, and Dockerized cloud deployments.",
    resumeUrl: "/resume/Pavan%20Turuk%20-%20Resume.pdf",
    resumeFileName: "Pavan Turuk - Resume.pdf",
  },
  navigation: {
    brandLogoText: "pavan",
    brandAccentSuffix: ".dev",
    links: [
      { id: "services", label: "Services", href: "#services" },
      { id: "projects", label: "Projects", href: "#projects" },
      { id: "skills", label: "Skills", href: "#skills" },
      { id: "experience", label: "Experience", href: "#experience" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],
    ctaLabel: "Hire Me",
    ctaHref: "#contact",
    mobileMenuOpenLabel: "Open navigation menu",
    mobileMenuCloseLabel: "Close navigation menu",
  },
  sections: {
    services: {
      eyebrow: "What I Deliver",
      title: "Services & Engineering Capabilities",
      subtitle:
        "From early-stage architecture to containerized production deployments, built for reliability, speed, and maintainability.",
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Featured Projects & Case Studies",
      subtitle:
        "Explore production systems, offline-first mobile apps, and multi-tenant SaaS architectures. Click any card for full technical case studies.",
      allFilterLabel: "All",
      featuredFilterLabel: "Featured",
    },
    skills: {
      eyebrow: "Technical Arsenal",
      title: "Skills & Production Stack",
      subtitle:
        "Battle-tested technologies used across web portals, cross-platform mobile apps, real-time APIs, and Linux VPS infrastructure.",
    },
    experience: {
      eyebrow: "Career Trajectory",
      title: "Work Experience & Education",
      subtitle:
        "Over 2 years of shipping production React, React Native, Python, and Node.js systems across startup and enterprise environments.",
      educationHeading: "Education",
    },
    contact: {
      eyebrow: "Let's Build Together",
      title: "Start a Project or Contract",
      subtitle:
        "Looking for a reliable Full-Stack or React Native engineer? Reach out directly via email, WhatsApp, or compose a quick project brief.",
    },
  },
  ui: {
    projects: {
      featuredBadge: "Featured",
      privateBadge: "NDA / Private",
      caseStudyButton: "Case Study",
      liveDemoButton: "Live Demo",
      githubButton: "GitHub",
      moreTechSuffix: "more",
      emptyStateText: "No projects match the selected filter.",
      modal: {
        closeAriaLabel: "Close case study modal",
        problemHeading: "Problem Statement",
        architectureHeading: "System Architecture",
        decisionsHeading: "Key Engineering Decisions",
        metricsHeading: "Verified Outcomes & Metrics",
        stackHeading: "Technology Stack",
        privateNotice:
          "Source code and live environment are under client NDA. Architecture details and verified metrics are shared above.",
      },
    },
    skills: {
      countSuffix: "technologies",
      totalLabel: "Total Verified Skills",
      allTagsHeading: "Complete Stack Index",
    },
    experience: {
      currentBadge: "Current",
    },
    contact: {
      directHeading: "Direct Channels",
      copyEmailLabel: "Copy Email",
      copiedEmailToast: "Email address copied to clipboard!",
      copiedEmailButton: "Copied!",
      sendEmailLabel: "Send Email",
      callLabel: "Phone",
      whatsappLabel: "WhatsApp",
      whatsappDefaultMessage: "Hi Pavan, I saw your portfolio and would like to discuss a project.",
      locationLabel: "Location",
      timezoneLabel: "Timezone",
      socialsHeading: "Profiles",
      briefHeading: "Quick Project Brief",
      briefDescription:
        "Fill in your project details below to open a pre-formatted email draft directly in your mail client.",
      form: {
        nameLabel: "Your Name",
        namePlaceholder: "Alex Morgan",
        emailLabel: "Your Email",
        emailPlaceholder: "alex@company.com",
        projectTypeLabel: "Engagement Type",
        projectTypes: [
          "Full-Stack SaaS / Web Portal",
          "React Native Mobile App",
          "FastAPI / Node.js API & Docker DevOps",
          "Long-Term Remote Contract",
        ],
        messageLabel: "Project Overview",
        messagePlaceholder: "Share timeline, goals, and key features...",
        submitLabel: "Compose Email Brief",
        submittedToast: "Opening your email client with the pre-filled brief.",
      },
    },
    footer: {
      builtWithText: "Engineered with React 19, TypeScript, Tailwind CSS & Framer Motion",
      copyrightPrefix: "©",
      rightsReservedText: "All rights reserved.",
      backToTopLabel: "Back to top",
    },
  },
  profile: {
    name: "Pavan Turuk",
    shortName: "Pavan",
    role: "Full-Stack & Cross-Platform Mobile Developer",
    experienceBadge: "2+ Years Experience",
    location: "Bhopal, Madhya Pradesh, India",
    timezone: "IST (UTC+5:30) — Flexible Overlap with US/EU",
    availability: {
      isAvailable: true,
      statusText: "Available for Freelance & Remote Contract Projects",
      unavailableText: "Currently Booked — Open for Upcoming Inquiries",
    },
    hero: {
      greeting: "Hi, I'm Pavan Turuk",
      headline: "Building Scalable Web Portals, Offline-First Mobile Apps & Production APIs.",
      subheadline:
        "Full-Stack Engineer with 2+ years of industry experience specializing in React 19, React Native, Python (FastAPI), Node.js, and Dockerized Linux deployments.",
      primaryCta: { label: "View Projects", href: "#projects" },
      secondaryCta: { label: "Hire Me / Contact", href: "#contact" },
      resumeCtaLabel: "Download Resume",
      terminalWindowTitle: "pavan.config.ts — production",
      terminalCommand: "npx inspect --profile pavan-turuk",
      terminalKeys: {
        name: "engineer",
        role: "specialty",
        stack: "coreStack",
        rto: "verifiedDR",
        status: "availability",
        openToWork: "OPEN_FOR_CONTRACTS",
        booked: "LIMITED_AVAILABILITY",
      },
    },
    about: {
      heading: "Engineering Reliable Products from MVP to Production",
      paragraphs: [
        "I am a Full-Stack & Cross-Platform Mobile Developer with 2+ years of production experience helping teams and founders architect, deploy, and scale web and mobile applications.",
        "From building responsive React 19 command dashboards and offline-first React Native (iOS/Android) apps to designing versioned FastAPI & Node.js backends and managing containerized Docker deployments on Linux VPS servers, I take full ownership of the product lifecycle.",
      ],
      highlights: [
        { label: "Production Experience", value: "2+ Years" },
        { label: "Core Stack", value: "React • RN • FastAPI • Node" },
        { label: "Disaster Recovery RTO", value: "~4.5 Hours Verified" },
        { label: "Architecture", value: "Multi-Tenant & Offline-First" },
      ],
    },
    contact: {
      email: "turukpavan@gmail.com",
      phone: "+91 7038915651",
      whatsappNumber: "917038915651",
      socials: [
        { name: "GitHub", url: "https://github.com/turukpavan", handle: "@turukpavan" },
        {
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/pavan-turuk-2377122ba/",
          handle: "Pavan Turuk",
        },
      ],
    },
  },
  services: [
    {
      id: "fullstack-web",
      title: "Full-Stack SaaS & Web Portals",
      description:
        "End-to-end multi-tenant web applications with React 19, TypeScript, Tailwind CSS, FastAPI/Node.js APIs, real-time WebSockets, and role-based access control.",
      deliverables: ["Admin & Client Dashboards", "REST API & DB Architecture", "JWT / RBAC Auth"],
    },
    {
      id: "mobile-apps",
      title: "Cross-Platform React Native Apps",
      description:
        "Production iOS & Android mobile applications with offline-first sync queues, secure Keychain storage, native maps integration, and TestFlight/Play Store builds.",
      deliverables: ["iOS & Android Builds", "Offline-First Data Sync", "Maps & Push Notifications"],
    },
    {
      id: "backend-devops",
      title: "API Engineering & Docker Deployment",
      description:
        "High-performance Python (FastAPI) and Node.js backend services containerized with Docker Compose, automated health checks, and Linux VPS cloud deployment.",
      deliverables: ["Docker & Docker Compose", "Database Optimization", "VPS Setup & Backups"],
    },
  ],
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "React 19", level: "Core", years: "2+ yrs" },
        { name: "TypeScript", level: "Core", years: "1+ yr" },
        { name: "JavaScript (ES6+)", level: "Core", years: "2+ yrs" },
        { name: "Redux Toolkit", level: "Core", years: "2+ yrs" },
        { name: "Tailwind CSS", level: "Core", years: "1.5+ yrs" },
        { name: "Radix UI / MUI", level: "Proficient", years: "1+ yr" },
        { name: "HTML5 & CSS3", level: "Core", years: "2+ yrs" },
      ],
    },
    {
      category: "Mobile",
      items: [
        { name: "React Native", level: "Core", years: "1+ yr" },
        { name: "Offline-First Sync", level: "Core", years: "1+ yr" },
        { name: "iOS TestFlight & Xcode", level: "Proficient", years: "1+ yr" },
        { name: "React Native Maps", level: "Proficient", years: "1+ yr" },
        { name: "Keychain / Secure Storage", level: "Proficient", years: "1+ yr" },
      ],
    },
    {
      category: "Backend & Real-Time",
      items: [
        { name: "Python", level: "Core", years: "1 yr" },
        { name: "FastAPI", level: "Core", years: "1 yr" },
        { name: "Node.js", level: "Core", years: "2+ yrs" },
        { name: "Express.js", level: "Core", years: "2+ yrs" },
        { name: "Socket.IO / WebSockets", level: "Core", years: "1.5+ yrs" },
        { name: "RESTful APIs (v1)", level: "Core", years: "2+ yrs" },
        { name: "JWT & RBAC Security", level: "Core", years: "2+ yrs" },
      ],
    },
    {
      category: "Databases & DevOps",
      items: [
        { name: "PostgreSQL", level: "Core", years: "1.5+ yrs" },
        { name: "MongoDB", level: "Core", years: "1.5+ yrs" },
        { name: "MySQL", level: "Proficient", years: "1.5+ yrs" },
        { name: "Docker & Compose", level: "Core", years: "1 yr" },
        { name: "Linux VPS & SSH", level: "Proficient", years: "1 yr" },
        { name: "Cloud Object Storage", level: "Proficient", years: "1.5+ yrs" },
        { name: "Git & GitHub", level: "Core", years: "2+ yrs" },
      ],
    },
  ],
  projects: [
    {
      id: "disasterms",
      title: "DisasterMS — Real-Time Emergency Response & Disaster Simulation Platform",
      category: "Full-Stack & Mobile",
      featured: true,
      badge: "Production Enterprise System",
      shortDescription:
        "Multi-tenant web command portal and offline-first React Native responder mobile app for real-time emergency dispatch, live GPS mapping, and automated IoT alerts.",
      techStack: [
        "React 19",
        "React Native",
        "TypeScript",
        "Redux Toolkit",
        "Python (FastAPI)",
        "Node.js",
        "Socket.IO",
        "Google Maps API",
        "Docker Compose",
      ],
      links: {
        liveUrl: "",
        githubUrl: "",
        isPrivateCaseStudy: true,
      },
      caseStudy: {
        problem:
          "Emergency responders needed a unified real-time web command center and mobile field app capable of operating reliably during connectivity blackouts.",
        architecture:
          "Multi-tenant React 19 portal + React Native (iOS/Android) app backed by versioned FastAPI & Node.js services, Socket.IO event rooms, and Dockerized Linux VPS nodes.",
        keyDecisions: [
          "Engineered an encrypted offline-first outbox queue with 30-day retention rules so field reports sync automatically once connectivity returns.",
          "Secured sessions using HttpOnly cookie JWTs on web, Keychain persistence on mobile, and granular Role-Based Access Control (RBAC).",
          "Validated full-system production backup and disaster recovery drills achieving a ~4.5-hour Recovery Time Objective (RTO).",
        ],
        metrics: ["Offline-First Mobile Sync", "Real-Time Socket.IO Dispatch", "~4.5-Hr Verified DR RTO"],
      },
    },
    {
      id: "opsflow-ai",
      title: "OpsFlow AI — Multi-Tenant AI Operations & Client Support Portal",
      category: "Full-Stack SaaS",
      featured: true,
      badge: "Open-Source SaaS Flagship",
      shortDescription:
        "B2B SaaS operations portal featuring isolated company workspaces, RBAC, HttpOnly cookie auth with One-Click Demo Login, AI ticket triage, and real-time Kanban updates.",
      techStack: [
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Python (FastAPI)",
        "PostgreSQL",
        "WebSockets",
        "Docker",
      ],
      links: {
        liveUrl: "",
        githubUrl: "https://github.com/turukpavan",
        isPrivateCaseStudy: false,
      },
      caseStudy: {
        problem:
          "Small operations and support teams lose hours manually categorizing incoming client requests, drafting responses, and switching between disconnected tools.",
        architecture:
          "React 19 + TypeScript SPA communicating with an async Python FastAPI backend, PostgreSQL database, WebSocket broadcaster, and structured AI extraction pipeline.",
        keyDecisions: [
          "Built multi-tenant workspace isolation with Admin, Agent, and Viewer RBAC permissions.",
          "Added an AI triage pipeline that auto-extracts priority, category, executive summary, and suggested reply drafts.",
          "Included a One-Click Demo Admin login and seeded sample data for frictionless client evaluation.",
        ],
        metrics: ["Multi-Tenant RBAC", "AI Auto-Triage & Drafts", "Docker Compose Ready"],
      },
    },
    {
      id: "riderreach",
      title: "RiderReach — In-Cab Digital Advertising & Fleet Management Platform",
      category: "Web & Real-Time",
      featured: false,
      badge: "Production Web App",
      shortDescription:
        "Interactive Admin and Advertiser web portals with real-time campaign analytics, driver tracking dashboards, payment verification, and cloud object storage media workflows.",
      techStack: [
        "React.js",
        "JavaScript",
        "Custom Hooks",
        "Axios",
        "REST APIs",
        "WebSockets",
        "Cloud Object Storage",
      ],
      links: {
        liveUrl: "",
        githubUrl: "",
        isPrivateCaseStudy: true,
      },
      caseStudy: {
        problem:
          "Advertisers and fleet operators needed real-time visibility into in-cab ad impressions, driver activity, and campaign media approvals.",
        architecture:
          "Modular React.js frontend powered by custom data-fetching hooks, RESTful APIs, WebSocket status feeds, and direct cloud media uploads.",
        keyDecisions: [
          "Built reusable form modules, route guards, and real-time analytics dashboards for advertisers and admins.",
          "Implemented secure image/video asset upload pipelines backed by Cloud Object Storage.",
        ],
        metrics: ["Real-Time Ad Tracking", "Modular Hook Architecture", "Secure Media Pipelines"],
      },
    },
  ],
  experience: [
    {
      id: "hackerkernel",
      role: "SDE-1 (Full-Stack & Mobile Developer)",
      company: "HackerKernel (Compile Technologies Pvt. Ltd.)",
      period: "May 2026 – Present",
      location: "Bhopal, India",
      current: true,
      bullets: [
        "Engineered reusable React 19 components, custom hooks, and route protection guards using Tailwind CSS and Radix UI / MUI for mission-critical incident dispatch and SaaS tenant dashboards.",
        "Developed cross-platform React Native (iOS/Android) features including offline-first outbox sync, Keychain session persistence, react-native-maps integration, and TestFlight release pipelines.",
        "Designed versioned (v1) RESTful APIs in Python (FastAPI) and Node.js with Pydantic/HTTP 422 validation, Socket.IO real-time streaming, HttpOnly cookie JWTs, and RBAC.",
        "Managed containerized staging and production deployments via Docker & Docker Compose on Linux VPS servers, running load tests and disaster recovery drills (~4.5-hour RTO).",
      ],
      tags: ["React 19", "React Native", "Python", "FastAPI", "Node.js", "Socket.IO", "Docker"],
    },
    {
      id: "sdk-infotech",
      role: "Software Developer",
      company: "SDK Infotech Pvt. Ltd.",
      period: "Dec 2024 – Apr 2026",
      location: "Pune, India",
      current: false,
      bullets: [
        "Built modular React components, custom services, and route guards with optimized client-side form validation and rendering performance.",
        "Integrated complex REST APIs via custom React Hooks and Axios for real-time ad tracking and data synchronization.",
        "Implemented JWT authentication, RBAC permissions, WebSocket live updates, and secure Cloud Object Storage media workflows.",
      ],
      tags: ["React.js", "JavaScript", "Node.js", "REST APIs", "WebSockets", "JWT"],
    },
    {
      id: "codemind",
      role: "React Developer Intern",
      company: "CODEMIND Technology",
      period: "Feb 2024 – Jul 2024",
      location: "Pune, India",
      current: false,
      bullets: [
        "Developed validated login and sign-up workflows using React hooks and built high-performance JSON dataset search filters.",
        "Designed a responsive Admin Dashboard with reusable UI components, Bootstrap, and real-time REST API data updates.",
      ],
      tags: ["React.js", "JavaScript", "Bootstrap", "REST APIs"],
    },
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Shree H.V.P.M. (P.G. Dept. of Computer Science), Amravati",
      period: "2022 – 2024",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Shri Shivaji Science College, Amravati",
      period: "2019 – 2022",
    },
  ],
};
