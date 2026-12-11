// All portfolio content lives here so it can be kept in sync with the resume.

export const profile = {
    name: "Ben Fawthrop",
    tagline: "Software Engineer · RPI CS '26 · AI & ML",
    location: "Merrimac, MA",
    email: "benjamin.fawthrop@gmail.com",
    phone: "(860) 436-8766",
    phoneHref: "tel:8604368766",
    github: "https://github.com/benfawthrop",
    linkedin: "https://www.linkedin.com/in/ben-fawthrop-798322271/",
    resume: "/resume.pdf",
};

export const about = [
    "I'm a software engineer and a Computer Science graduate of Rensselaer Polytechnic Institute, where I concentrated in Artificial Intelligence & Machine Learning and minored in Economics.",
    "I build full-stack web applications (Next.js, MERN), write systems code in C and C++, and work on applied ML. Most recently I've been building Bloom, a studio management platform for a floral design business, and Job Bot, a multi-agent pipeline that automates my job search.",
    "I contributed to open source through RCOS (the Rensselaer Center for Open Source), and I care about clean architecture and software that makes a measurable difference for the people using it.",
];

export const education = {
    school: "Rensselaer Polytechnic Institute (RPI)",
    location: "Troy, NY",
    degree: "B.S. Computer Science, AI & Machine Learning Concentration",
    minor: "Minor in Economics",
    date: "May 2026",
    coursework: [
        "Data Structures",
        "Algorithms",
        "Operating Systems",
        "Database Systems",
        "Computational Vision",
        "Programming Languages",
        "Principles of Software",
        "Linear Algebra",
    ],
};

export const skills = {
    Languages: ["Python", "C++", "C", "Java", "JavaScript", "TypeScript", "HTML/CSS"],
    Frameworks: ["React", "Next.js", "Express.js", "PyTorch", "Tailwind CSS", "Bootstrap", "Vite"],
    Tools: [
        "PostgreSQL", "MongoDB", "DynamoDB", "Firestore",
        "AWS (Lambda, CloudFront, S3, Bedrock, CloudFormation)",
        "GCP (Cloud Run, Cloud Storage)",
        "Docker", "Git", "GitHub", "Playwright", "cron", "Claude Code", "PyBaMM", "SolidWorks",
    ],
};

export const experience = [
    {
        role: "Freelance Software Developer",
        org: "The Dirt Empress Floral Designs",
        date: "2026 – Present",
        tech: ["Next.js", "TypeScript", "Firestore", "React Query", "Tailwind CSS", "Docker", "GCP"],
        points: [
            "Contracted to architect and deliver Bloom, a proprietary full-stack studio management platform covering event lifecycle tracking, flower order management, and hardgoods inventory for a two-studio floral design business.",
            "Built a fully GCP-native serverless stack: Next.js App Router REST API, Cloud Firestore, Cloud Storage with Sharp WebP/thumbnail processing, Google OAuth 2.0 with domain restriction, Docker/Cloud Run deployment, and a 63-test Vitest integration suite.",
        ],
    },
];

export const openSource = [
    {
        role: "Edureka Event Management Platform",
        org: "RCOS · RPI President's Office",
        link: "https://github.com/EdurekaRPI",
        linkLabel: "github.com/EdurekaRPI",
        tech: ["React", "TypeScript", "Express.js", "MongoDB", "Bootstrap"],
        points: [
            "Built an Express.js REST API and React/TypeScript admin interface consolidating campus event feeds from multiple platforms into a unified MongoDB database, serving RPI's President's Office display systems with full CRUD functionality.",
        ],
    },
    {
        role: "Battery Model & LapSim",
        org: "RCOS · Rensselaer Motorsport (FSAE)",
        link: "https://github.com/RensselaerMotorsport",
        linkLabel: "github.com/RensselaerMotorsport",
        tech: ["Python", "PyBaMM"],
        points: [
            "Modeled battery thermal behavior, voltage, and discharge time as functions of ambient temperature and drive current using the PyBaMM API; designed a data pipeline for real-time integration into a lap-simulation tool.",
        ],
    },
];

// `icon` picks the desktop icon drawn in the Projects window.
export const projects = [
    {
        title: "Bloom",
        subtitle: "Floral Studio Management System",
        org: "Proprietary · The Dirt Empress Floral Designs",
        icon: "app",
        content: [
            { type: "text", value: "A full-stack studio management platform built for a two-studio floral design business, covering the whole life of an event from first inquiry to cleanup." },
            {
                type: "list",
                items: [
                    "Event lifecycle tracking and flower order management",
                    "Dirty/clean hardgoods inventory reconciliation",
                    "Sharp WebP photo and thumbnail processing on Cloud Storage",
                    "Google OAuth 2.0 restricted to the studio's domain",
                    "63-test Vitest integration suite",
                ],
            },
            { type: "text", value: "GCP-native serverless architecture: Next.js App Router REST API on Cloud Run, Cloud Firestore, and Cloud Storage, shipped as a Docker image." },
        ],
        tech: ["Next.js", "TypeScript", "Firestore", "React Query", "Tailwind CSS", "Docker", "Cloud Run", "Cloud Storage"],
        links: [{ label: "Visit Site", href: "https://app.thedirtempress.com" }],
    },
    {
        title: "Job Bot",
        subtitle: "Autonomous Job Application Pipeline",
        org: "Personal",
        icon: "robot",
        content: [
            { type: "text", value: "A fully autonomous, two-stage job application pipeline that runs on cron." },
            {
                type: "list",
                items: [
                    "8 AM: a Python/Playwright job scrapes job boards, filters for qualified software engineering roles, and ranks postings by compensation, location, and other criteria into an application queue.",
                    "9 AM: a Claude Sonnet head agent starts with fresh context, runs a startup routine, and spawns worker agents in waves of three to submit the queued applications.",
                    "Reports jobs applied, skipped, and flagged for manual completion at the end of each run.",
                ],
            },
            { type: "text", value: "Sustains 25 autonomous applications per day (175 per week)." },
        ],
        tech: ["Python", "Playwright", "cron", "Claude Sonnet", "Multi-Agent Orchestration"],
        links: [{ label: "Open GitHub", href: "https://github.com/benfawthrop/jobbot" }],
    },
    {
        title: "dinnerparty",
        subtitle: "Open-Source Recipe Platform",
        org: "Team of 6 · Open Source",
        icon: "recipe",
        content: [
            { type: "text", value: "Co-developed a free, open-source recipe platform with PDF export, cook timers, and Google OAuth." },
            { type: "text", value: "Deployed as a single Docker image on AWS Lambda behind CloudFront, with DynamoDB and S3 for storage. The team held to a mobile-first, accessibility-oriented design." },
        ],
        tech: ["TypeScript", "React", "Express.js", "DynamoDB", "AWS Lambda", "CloudFront", "S3", "Docker", "Tailwind CSS"],
        links: [
            { label: "Visit Site", href: "https://dinnerparty.us" },
            { label: "Open GitHub", href: "https://github.com/SDDSixGuys/dinnerparty" },
        ],
    },
    {
        title: "Edureka",
        subtitle: "Event Management Platform",
        org: "RCOS · RPI President's Office",
        icon: "calendar",
        content: [
            { type: "text", value: "The ground-truth event system for RPI, feeding the President's Office and campus display tools." },
            { type: "text", value: "Built an Express.js REST API and a React/TypeScript admin interface that consolidate campus event feeds from multiple platforms into a unified MongoDB database, with full CRUD functionality for admins." },
        ],
        tech: ["React", "TypeScript", "Express.js", "MongoDB", "Bootstrap"],
        links: [{ label: "Open GitHub", href: "https://github.com/EdurekaRPI" }],
    },
    {
        title: "Battery Model",
        subtitle: "Battery Model & LapSim",
        org: "RCOS · Rensselaer Motorsport (FSAE)",
        icon: "battery",
        content: [
            { type: "text", value: "Modeled battery thermal behavior, voltage, and discharge time as functions of ambient temperature and drive current using the PyBaMM API." },
            { type: "text", value: "Designed a data pipeline for real-time integration of the model into Rensselaer Motorsport's lap-simulation tool." },
        ],
        tech: ["Python", "PyBaMM"],
        links: [{ label: "Open GitHub", href: "https://github.com/RensselaerMotorsport" }],
    },
    {
        title: "This Website",
        subtitle: "Personal Portfolio",
        org: "Personal",
        icon: "computer",
        content: [
            { type: "text", value: "The site you're looking at: a personal portfolio with a retro Windows 95-inspired look." },
            { type: "text", value: "Built with React and hand-written CSS, with GoatCounter for lightweight, privacy-respecting visitor analytics." },
        ],
        tech: ["React", "JSX", "CSS", "GoatCounter"],
        links: [
            { label: "Visit Site", href: "https://benfawthrop.com" },
            { label: "Open GitHub", href: "https://github.com/benfawthrop/benfawthrop.github.io" },
        ],
    },
];
