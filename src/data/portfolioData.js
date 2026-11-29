export const personalInfo = {
  name: "Sham R",
  title: "Software Developer & Team Leader",
  roleHeadline: "Full-Stack Web, Android & Computer Vision Engineer",
  intro:
    "I build full-stack web applications, native Android apps, and real-time computer vision systems, with a focus on clean architecture and reliable production delivery.",
  phone: "+91 9940846749",
  email: "shamamal622@gmail.com",
  location: "Coimbatore, Tamil Nadu, India",
  timezone: "IST (UTC+5:30)",
  github: "https://github.com/Sham-Developer",
  linkedin: "https://www.linkedin.com/in/sham-r-0bb370295/",
  portfolioUrl: "https://www.sham-portfolio.vercel.app",
  aboutSummary:
    "Over the past 3 years, I progressed from Project Associate and Junior Software Developer to Software Team Leader. My daily work balances hands-on engineering with technical leadership—gathering client requirements, designing database schemas, reviewing pull requests, and guiding sprint delivery for web and mobile products.",
  aboutBio:
    "Software Developer with 3+ years of experience designing, developing, deploying, and maintaining web and Android applications. Currently serving as Software Team Leader, overseeing project delivery, client requirements, architecture, code reviews, and team coordination across full-stack web, native Android, and OpenCV systems."
};

export const snapshotItems = [
  {
    value: "3+ Years",
    label: "Engineering Experience",
    detail: "Full-stack web, Android & OpenCV"
  },
  {
    value: "Team Lead",
    label: "Current Engineering Role",
    detail: "Architecture, sprints & code reviews"
  },
  {
    value: "15+ Projects",
    label: "Client Systems Delivered",
    detail: "From requirements to release"
  },
  {
    value: "8+ Apps",
    label: "Production Deployments",
    detail: "CI/CD & cloud infrastructure"
  }
];

export const experience = [
  {
    company: "Fisto Tech Private Limited",
    location: "Coimbatore, Tamil Nadu",
    role: "Software Team Leader",
    period: "Mar 2025 – Present",
    current: true,
    highlights: [
      "Lead a team of 5+ developers across sprint planning, code reviews, and architectural decisions.",
      "Delivered 15+ client projects and deployed 8+ production web applications with CI/CD.",
      "Partner directly with clients on requirement discovery, technical demos, and delivery timelines."
    ],
    technologies: ["React.js", "Node.js", "Android (Java/Kotlin)", "MySQL", "AWS", "CI/CD"]
  },
  {
    company: "Fisto Tech Private Limited",
    location: "Coimbatore, Tamil Nadu",
    role: "Junior Software Developer",
    period: "Nov 2023 – Mar 2025",
    current: false,
    highlights: [
      "Built responsive web applications and RESTful APIs using React.js, Node.js, Express.js, and PHP.",
      "Designed and optimized relational schemas in MySQL and MS SQL Server across 12+ business apps."
    ],
    technologies: ["React.js", "JavaScript", "Node.js", "PHP", "MySQL", "MS SQL Server"]
  },
  {
    company: "Appin Technology",
    location: "Coimbatore, Tamil Nadu",
    role: "Project Associate (Internship)",
    period: "Jul 2023 – Oct 2023",
    current: false,
    highlights: [
      "Completed hands-on full-stack training in Python, Django, React, and PostgreSQL."
    ],
    technologies: ["Python", "Django", "React", "PostgreSQL", "Git"]
  }
];

export const projects = [
  {
    id: "crm-system",
    scope: "company",
    title: "Customer Relationship Management (CRM) System",
    category: "Full Stack Web & Mobile",
    badge: "Featured",
    featured: true,
    image: "/assets/crm_system.png",
    technologies: ["React.js", "Node.js", "PHP", "MySQL", "Android (Java)"],
    summary:
      "Multi-tenant web and Android CRM platform built for sales and field service teams to manage leads, onboarding, and live field tracking.",
    problem:
      "Sales and field teams needed a unified system to track leads from first contact to onboarding while monitoring field agent visits in real time.",
    description:
      "Architected an end-to-end web and mobile CRM platform with Kanban lead pipelines, automated follow-up workflows, role-based access control, and live employee GPS tracking for field agents.",
    keyPoints: [
      "Multi-stage Kanban lead pipeline with automated status alerts and follow-ups",
      "Live GPS field employee tracking with location breadcrumbs and RBAC"
    ],
    demoType: "crm-pipeline"
  },
  {
    id: "alloy-wheel-inspection",
    scope: "company",
    title: "Real-Time Alloy Wheel Inspection System",
    category: "Computer Vision / Python",
    badge: "Automation",
    featured: true,
    image: "/assets/alloy_inspection.png",
    technologies: ["Python", "OpenCV", "Image Processing", "Real-Time Video"],
    summary:
      "Automated optical inspection system that detects dust, burrs, and obstructions in rotating alloy wheel spoke gaps from a live camera feed.",
    problem:
      "Manual visual inspection on rotating test rigs was slow and inconsistent for spotting small spoke-gap debris.",
    description:
      "Built a Python and OpenCV computer vision pipeline that segments live video frames during rotation, measures spoke-gap clearance, and displays a color-coded operator status (Clear, Marginal, Obstructed) with snapshot logging.",
    keyPoints: [
      "Real-time frame segmentation and contour filtering on rotating wheels",
      "Color-coded operator QC interface with automated snapshot logging"
    ],
    demoType: "cv-simulator"
  },
  {
    id: "smart-irrigation",
    scope: "company",
    title: "Smart Irrigation Design Platform",
    category: "Native Android",
    badge: "Mobile",
    featured: true,
    image: "/assets/smart_irrigation.png",
    technologies: ["Android Studio", "Kotlin", "Java", "SQLite", "XML"],
    summary:
      "Offline-first Android application enabling agricultural engineers and farmers to blueprint field irrigation layouts and calculate water flow.",
    problem:
      "Field engineers needed an offline mobile tool to map farm boundaries, place sprinklers, and generate client proposals on-site.",
    description:
      "Engineered a native Android blueprint canvas supporting drag-and-drop pipe and sprinkler placement, pinch-to-zoom alignment, flow calculations based on nozzle radius and pipe diameter, and PDF proposal export.",
    keyPoints: [
      "Custom Android canvas for drag-and-drop pipe and sprinkler layout",
      "Offline-first SQLite storage with flow calculation and PDF report export"
    ],
    demoType: "irrigation-demo"
  },
  {
    id: "3d-mockup-platform",
    scope: "company",
    title: "3D Website with Mockup Pattern Application",
    category: "Full Stack / 3D Web",
    badge: "3D Visualization",
    featured: false,
    image: "/assets/mockup_3d.png",
    technologies: ["React.js", "JavaScript", "WebGL / Canvas", "HTML5", "CSS3"],
    summary:
      "Interactive 3D product visualization platform for applying custom patterns, scaling textures, and previewing mockups in the browser.",
    problem:
      "Designers and clients needed a fast browser-based way to preview custom patterns on 3D apparel and device mockups without desktop 3D tools.",
    description:
      "Developed an interactive 3D mockup configurator with multi-axis orbit controls, live pattern layering, opacity/scale/tint controls, and reusable React UI components.",
    keyPoints: [
      "Real-time 3D model rotation, zoom, and dynamic texture mapping",
      "Pattern layering with opacity, scale, and color tint controls"
    ],
    demoType: "3d-simulator"
  },
  {
    id: "product-distribution",
    scope: "company",
    title: "Product Distribution Management System",
    category: "Android & Backend",
    badge: "Supply Chain",
    featured: false,
    image: "/assets/distribution_logistics.png",
    technologies: ["Android", "Java", "MySQL", "REST APIs", "PDF Generation"],
    summary:
      "Wholesale distribution application for managing warehouse inventory, dealer ledgers, tax-compliant PDF invoicing, and sales tracking.",
    problem:
      "Wholesale distributors needed mobile-ready stock validation and instant GST invoice generation during field deliveries.",
    description:
      "Built a distribution platform with on-device PDF invoice and dispatch slip generation, multi-dealer ledger tracking with credit limit checks, and an admin sales dashboard.",
    keyPoints: [
      "On-device dynamic PDF invoice and dispatch slip generation",
      "Multi-dealer ledger tracking and warehouse inventory monitoring"
    ],
    demoType: "distribution-demo"
  }
];

export const personalProjects = [];

export const skillCategories = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", "Bootstrap", "WebGL / Canvas"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "PHP", "RESTful APIs", "Python", "Django (Basic)", "JWT Auth"]
  },
  {
    title: "Mobile Development",
    skills: ["Android Studio", "Java", "Kotlin", "Android XML", "SQLite / Room", "GPS & Location Services", "Flutter (Basic)"]
  },
  {
    title: "Database",
    skills: ["MySQL", "PostgreSQL", "MS SQL Server", "MongoDB (Basic)", "Schema Design & Indexing"]
  },
  {
    title: "Tools & Deployment",
    skills: ["Git & GitHub", "AWS Fundamentals", "CI/CD Pipelines", "Linux", "cPanel / DirectAdmin", "Vercel / Netlify", "Postman", "OpenCV"]
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Bharathiar University (Distance Education)",
    period: "2025 – Present",
    status: "Pursuing"
  },
  {
    degree: "B.Com with Computer Applications",
    institution: "Bishop Appasamy College of Arts and Science",
    period: "2020 – 2023",
    status: "Graduated"
  }
];

export const certifications = [
  {
    name: "Full Stack Python Developer",
    issuer: "Appin Technology"
  }
];
