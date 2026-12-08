import type { PortfolioData } from "@/types/portfolio";

/**
 * Single source of truth populated strictly from Devireddy Venkata Naga Kaivalya's
 * resume and existing portfolio. Update profile URLs or live demo links below.
 */
export const portfolioData: PortfolioData = {
  personal: {
    greeting: "Hello, I'm Kaivalya.",
    fullName: "Devireddy Venkata Naga Kaivalya",
    displayName: "Kaivalya Devireddy",
    initials: "DK",
    roleHeadline: "Computer Science Engineer | Aspiring Software Developer",
    shortIntro:
      "I am a Computer Science Engineering graduate (2026) focused on software development, structured problem-solving, normalized relational databases, and practical full-stack and AI/ML applications.",
    location: "Hyderabad, India",
    email: "dkaivalyareddy135@gmail.com",
    phone: "+91 8919978387",
    resumeUrl: "/Devireddy_Kaivalya_Resume.pdf",
    resumeFilename: "Devireddy_Venkata_Naga_Kaivalya_Resume.pdf",
    tagline:
      "Computer Science Engineer building thoughtful, data-reliable software.",
    socials: {
      // Update with your exact handles before deploying
      github: "https://github.com/kaivalya-devireddy",
      linkedin: "https://www.linkedin.com/in/kaivalya-devireddy",
      email: "mailto:dkaivalyareddy135@gmail.com",
    },
    profileHighlights: [
      { label: "Degree", value: "B.E. CSE (2026) • CGPA 8.4/10" },
      { label: "Certification", value: "Oracle AI Vector Search Certified" },
      { label: "Focus", value: "Full-Stack Web, MySQL & Applied AI" },
      { label: "Location", value: "Hyderabad, India" },
    ],
  },

  about: {
    headline:
      "Grounded in computer science fundamentals, structured data design, and practical software delivery.",
    paragraphs: [
      "I am a Computer Science Engineering graduate (2026) from Saveetha School of Engineering, Chennai, with a strong foundation in Python, SQL, and modern web development.",
      "Across my internships and academic projects, I have worked on normalized relational database schemas, role-based access controls, responsive web workflows, and machine learning classification pipelines.",
      "I approach software problems methodically—auditing edge cases, writing clear technical documentation, and building maintainable applications that perform reliably.",
    ],
    highlights: [
      {
        title: "Engineering Foundation",
        description:
          "B.E. in Computer Science Engineering (CGPA: 8.4/10) with practical coursework in DBMS, OOP, and applied machine learning.",
      },
      {
        title: "Technical Interests",
        description:
          "Full-stack web development, relational schema architecture, data integrity controls, and Generative AI integrations.",
      },
      {
        title: "Problem-Solving Mindset",
        description:
          "Experienced in diagnosing functional defects, reconciling datasource inconsistencies, and benchmarking ML models.",
      },
      {
        title: "Professional Goal",
        description:
          "Contributing to software engineering and technology consulting teams where clean code and dependable data matter.",
      },
    ],
  },

  skillCategories: [
    {
      id: "programming",
      title: "Programming",
      subtitle: "Core languages & object-oriented fundamentals",
      skills: [
        "Python (OOP)",
        "SQL (Core & Advanced)",
        "JavaScript",
        "TypeScript",
      ],
    },
    {
      id: "web-development",
      title: "Web Development",
      subtitle: "Responsive interfaces & application workflows",
      skills: [
        "HTML5",
        "CSS3",
        "React.js",
        "Next.js",
        "Vite",
        "Tailwind CSS",
        "REST APIs",
      ],
    },
    {
      id: "database",
      title: "Database & Data Controls",
      subtitle: "Schema design, auditing & relational integrity",
      skills: [
        "MySQL",
        "MySQL Workbench",
        "Schema Design & ER Modeling",
        "DDL / DML / DQL / DCL / TCL",
        "Joins, Window Functions & Triggers",
        "Indexes & Normalization",
        "RBAC & Data Auditing",
      ],
    },
    {
      id: "ai-ml",
      title: "AI, Machine Learning & GenAI",
      subtitle: "Classification pipelines & applied models",
      skills: [
        "Supervised ML (XGBoost, SVM)",
        "Random Forest & Naive Bayes",
        "Data Preprocessing & Feature Extraction",
        "Generative AI (Gemini API)",
        "YOLO & Fast R-CNN",
      ],
    },
    {
      id: "tools",
      title: "Tools & Documentation",
      subtitle: "Version control, diagnostics & technical writing",
      skills: [
        "VS Code",
        "Git",
        "GitHub",
        "Google Colab",
        "MS Excel",
        "Technical Documentation",
      ],
    },
  ],

  experiences: [
    {
      id: "conzura-2026",
      role: "Database & Full Stack Contributor",
      organization: "CONZURA Sign Management System",
      location: "Hyderabad, India",
      duration: "Jun 2026 – Aug 2026",
      summary:
        "Designed relational database architecture, audited application datasources for integrity, and contributed React/Vite front-end workflows.",
      responsibilities: [
        "Designed and implemented a normalized 15-table MySQL schema using DDL, establishing primary/foreign key constraints, role-based access controls (RBAC), and audit tracking across user workflows.",
        "Audited database tables against application datasources, identified schema inconsistencies and missing entity controls, and reconciled data models to enforce end-to-end data integrity.",
        "Authored structured database schema and system documentation while collaborating across teams via Git and GitHub.",
      ],
      contributionHighlight:
        "Delivered a reconciled 15-table relational model with RBAC and front-end workflow integration in React/Vite.",
      technologies: [
        "MySQL",
        "DDL & ER Modeling",
        "RBAC & Data Auditing",
        "React",
        "Vite",
        "Git / GitHub",
      ],
    },
    {
      id: "edu-tantr-2025",
      role: "Full Stack Web Development Intern",
      organization: "Edu Tantr",
      location: "Remote",
      duration: "Jul 2025 – Sep 2025",
      summary:
        "Built a Hotel Management System handling room reservations, customer records, and structured reporting in a remote team.",
      responsibilities: [
        "Developed a Hotel Management System handling room reservations, customer records, and structured reporting using HTML, CSS, and JavaScript.",
        "Diagnosed functional defects, maintained version control, and delivered project milestones on schedule in a remote collaborative workflow.",
      ],
      contributionHighlight:
        "Owned core reservation and reporting modules while strengthening Git-based remote delivery discipline.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub"],
    },
  ],

  projects: [
    {
      id: "resume-screening-ai",
      title: "AI-Powered Resume Screening System",
      year: "2025",
      category: "Machine Learning & NLP",
      badge: "2025 Project",
      tagline:
        "End-to-end ML classification pipeline benchmarking four algorithms to evaluate and rank candidate profiles.",
      description:
        "Built an automated resume screening workflow that preprocesses unstructured resume text, extracts structured features, and evaluates candidate profiles against defined criteria.",
      keyFeatures: [
        "End-to-end ML classification pipeline with automated text preprocessing and feature extraction.",
        "Comparative benchmarking across XGBoost, SVM, Random Forest, and Naive Bayes classifiers.",
        "Consistent, data-driven candidate ranking outputs against structured screening criteria.",
      ],
      contribution:
        "Designed the preprocessing and feature extraction workflow, trained four supervised classifiers, and benchmarked model consistency across evaluation runs.",
      technologies: [
        "Python",
        "XGBoost",
        "SVM",
        "Random Forest",
        "Naive Bayes",
      ],
      githubUrl: "https://github.com/kaivalya-devireddy",
    },
    {
      id: "accident-prevention-cv",
      title: "Automatic Accident Prevention System",
      year: "2024",
      category: "Computer Vision & Risk Modeling",
      badge: "Best Poster Award 2024",
      tagline:
        "Predictive risk-identification model extracting environmental and situational risk factors to flag hazards.",
      description:
        "Developed a predictive hazard-identification system combining computer vision detection models with environmental risk factor extraction to surface high-risk road conditions.",
      keyFeatures: [
        "Extracts environmental and situational risk indicators including visibility, incident type, and location patterns.",
        "Integrates YOLO and Fast R-CNN object detection architectures to identify potential road hazards.",
        "Flags elevated risk scenarios early to support proactive accident prevention.",
      ],
      contribution:
        "Built the risk-factor extraction logic and integrated YOLO / Fast R-CNN detection pipelines; presented the work to earn the Best Poster Award (2024).",
      technologies: ["Python", "Machine Learning", "YOLO", "Fast R-CNN"],
      githubUrl: "https://github.com/kaivalya-devireddy",
    },
    {
      id: "conzura-sign-management",
      title: "CONZURA Sign Management System",
      year: "2026",
      category: "Database Architecture & Full Stack",
      badge: "2026 Contributor",
      tagline:
        "Normalized 15-table MySQL relational schema with RBAC, audit tracking, and React/Vite user workflows.",
      description:
        "Relational database governance and full-stack workflow implementation ensuring strict referential integrity, datasource reconciliation, and role-based user access.",
      keyFeatures: [
        "Normalized 15-table MySQL schema with primary/foreign key constraints and audit logging.",
        "Role-based access control (RBAC) enforcement across application workflows.",
        "Datasource audit process reconciling schema inconsistencies and missing entity controls.",
      ],
      contribution:
        "Designed the 15-table DDL schema, audited live tables against datasources, authored system documentation, and implemented front-end workflows in React/Vite.",
      technologies: ["MySQL", "DDL", "RBAC", "React", "Vite", "GitHub"],
      githubUrl: "https://github.com/kaivalya-devireddy",
    },
    {
      id: "hotel-management-system",
      title: "Hotel Management System",
      year: "2025",
      category: "Web Application",
      badge: "Internship Project",
      tagline:
        "Full-stack reservation, customer record, and structured reporting web application built at Edu Tantr.",
      description:
        "Developed an operational web interface for managing room bookings, guest records, and structured daily reporting using clean web standards.",
      keyFeatures: [
        "Room reservation scheduling and availability tracking.",
        "Structured customer record management and operational reporting views.",
        "Responsive layout built with semantic HTML, CSS, and vanilla JavaScript.",
      ],
      contribution:
        "Implemented core front-end and application logic, diagnosed functional defects, and delivered milestones on schedule using Git version control.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub"],
      githubUrl: "https://github.com/kaivalya-devireddy",
    },
  ],

  education: [
    {
      id: "saveetha-be-cse",
      degree: "Bachelor of Engineering (B.E.)",
      branch: "Computer Science Engineering",
      institution: "Saveetha School of Engineering",
      location: "Chennai, India",
      period: "Aug 2022 – Jul 2026",
      graduationYear: "2026",
      score: "CGPA: 8.4 / 10",
      highlights: [
        "Focused on relational database management systems, Python programming, and applied machine learning.",
        "Honored with the Best Poster Award (Best Achiever Award) for project excellence in 2024.",
      ],
    },
  ],

  certifications: [
    {
      id: "oracle-ai-vector",
      title: "Oracle AI Vector Search Certified Professional",
      issuer: "Oracle",
      credentialNote:
        "Certified in AI vector search concepts, vector embeddings, similarity queries, and modern Oracle data capabilities.",
    },
  ],

  achievements: [
    {
      id: "best-poster-2024",
      title: "Best Poster Award — Best Achiever Award",
      organization: "Saveetha School of Engineering",
      year: "2024",
      explanation:
        "Recognized for Outstanding Performance on the Automatic Accident Prevention System project built with Python, YOLO, and Fast R-CNN.",
    },
  ],
};
