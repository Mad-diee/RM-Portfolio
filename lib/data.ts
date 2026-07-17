export const siteConfig = {
  name: "Rohini",
  title: "Rohini | MBA Candidate · Business Analytics · Product Management",
  description:
    "PGDM candidate at Great Lakes Institute of Management combining technology expertise with business strategy. Passionate about product management, business analytics, and technology leadership.",
  url: "https://rohini-portfolio.vercel.app",
  ogImage: "/og-image.svg",
  links: {
    linkedin: "https://linkedin.com/in/rohinimenon/",
    github: "https://github.com/Mad-diee",
    email: "https://mail.google.com/mail/u/0/#inbox?compose=VpCqJKjnLhgZxdvVjRGQqVMPMtnTSpxWpwHbrHZrGkmPDxbkMPPlHdjnbWDfhSXqGGQXZxV",
  },
  resumeUrl: "lib\Rohini Resume new.pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const heroRotatingText = [
  "MBA Candidate",
  "Business Analyst",
  "Product Enthusiast",
  "Former QA Engineer",
  "Technology + Business",
];

export const aboutContent = {
  summary:
    "I bridge the gap between technology and business strategy. With a B.Tech in Computer Science and hands-on experience in observability and quality assurance, I bring a unique perspective to product management and business analytics. Currently pursuing my PGDM at Great Lakes Institute of Management, I'm focused on leveraging data-driven insights to build products that solve real business problems.",
  highlights: [
    {
      title: "MBA Journey",
      description:
        "Pursuing PGDM at Great Lakes Institute of Management, Chennai — developing strategic thinking, leadership, and business acumen.",
    },
    {
      title: "Engineering Foundation",
      description:
        "B.Tech in Computer Science from SRM with strong fundamentals in software development, testing, and cloud technologies.",
    },
    {
      title: "Business + Tech Mindset",
      description:
        "Combining technical expertise with business strategy to drive product decisions, operational efficiency, and data-informed outcomes.",
    },
  ],
  cards: [
    {
      title: "Education",
      items: ["PGDM — Great Lakes Institute of Management", "B.Tech CSE (Specialisation in Cyber Security)  — SRM Institute of Science and Technology"],
    },
    {
      title: "Career Interests",
      items: [
        "Business Analytics",
        "Product Management",
        "Operations",
        "AI & Technology Strategy",
      ],
    },
    {
      title: "Current Focus",
      items: [
        "MBA coursework & case studies",
        "Product strategy frameworks",
        "Data analytics & visualization",
        "Building portfolio projects",
      ],
    },
  ],
};

export const experiences = [
  {
    company: "CISOGenie",
    role: "Observability & QA Intern",
    duration: "August 2025 - March 2026 (8 months)",
    description:
      "Developed and maintained automated test suites using Playwright and PyTest. Built observability dashboards to monitor application health and performance. Collaborated with cross-functional teams to identify bottlenecks and improve release quality.",
    technologies: ["Playwright", "PyTest", "Python", "AWS", "Docker", "Git"],
  },
];

export const education = [
  {
    institution: "Great Lakes Institute of Management",
    degree: "PGDM (MBA)",
    location: "Chennai, India",
    duration: "July 2026 — Present",
    achievements: [
      "Focus on Business Analytics & Product Management",
      "Active participation in case competitions",
      "Leadership development programs",
    ],
  },
  {
    institution: "SRM Institute of Science and Technology",
    degree: "B.Tech — Computer Science",
    location: "Chennai, India",
    duration: "June 2022 — June 2026",
    achievements: [
      "Strong foundation in software engineering",
      "Projects in web development and automation",
      "Gained hands-on experience with Python, SQL, cloud technologies, and automation"
    ],
  },
];

export const skillCategories = [
  {
    category: "Business",
    skills: ["Product Strategy", "Business Analysis", "Operations", "Agile/Scrum"],
  },
  {
    category: "Analytics",
    skills: ["Power BI", "Tableau", "Excel", "SQL", "Data Visualization"],
  },
  {
    category: "Programming",
    skills: ["Python", "Java", "JavaScript", "SQL", "Flask"],
  },
  {
    category: "Cloud",
    skills: ["AWS", "Docker", "PostgreSQL", "Cloud Architecture"],
  },
  {
    category: "Testing",
    skills: ["Playwright", "PyTest", "Test Automation", "QA Strategy"],
  },
  {
    category: "Tools",
    skills: ["Git", "Jira", "Confluence", "Postman", "VS Code"],
  },
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "April 2025",
    credentialId: "AWS-CCP",
    description:
      "Foundational certification demonstrating cloud literacy and understanding of AWS core services, security, and pricing.",
  },
  {
    name: "Professional Scrum Product Owner I (PSPO I)",
    issuer: "Scrum.org",
    year: "April 2026",
    credentialId: "PSPO-I",
    description:
      "Certification validating knowledge of the Scrum framework and ability to maximize product value as a Product Owner.",
  },
];

export type ProjectCategory = "All" | "Analytics" | "Automation" | "Business" | "Web";

export const projectCategories: ProjectCategory[] = [
  "All",
  "Analytics",
  "Automation",
  "Business",
  "Web",
];

export const projects = [
  {
    title: "Sales Performance Dashboard",
    description:
      "Interactive Power BI dashboard analyzing sales trends, regional performance, and KPI tracking for strategic business decisions.",
    techStack: ["Power BI", "SQL", "Excel", "DAX"],
    category: "Analytics" as ProjectCategory,
    github: "https://github.com/rohini/sales-dashboard",
    live: "#",
    image: "/projects/analytics-dashboard.png",
  },
  {
    title: "E-Commerce QA Automation Suite",
    description:
      "End-to-end test automation framework for e-commerce workflows using Playwright, reducing manual testing effort by 70%.",
    techStack: ["Playwright", "Python", "PyTest", "CI/CD"],
    category: "Automation" as ProjectCategory,
    github: "https://github.com/rohini/qa-automation",
    live: "#",
    image: "/projects/qa-automation.png",
  },
  {
    title: "Market Entry Strategy Analysis",
    description:
      "Comprehensive business case study evaluating market entry strategies for a tech product in the Indian market.",
    techStack: ["Excel", "PowerPoint", "Market Research", "Financial Modeling"],
    category: "Business" as ProjectCategory,
    github: "#",
    live: "#",
    image: "/projects/business-case.png",
  },
  {
    title: "Customer Churn Prediction",
    description:
      "Machine learning model to predict customer churn with feature analysis and actionable retention recommendations.",
    techStack: ["Python", "Pandas", "Scikit-learn", "Tableau"],
    category: "Analytics" as ProjectCategory,
    github: "https://github.com/rohini/churn-prediction",
    live: "#",
    image: "/projects/churn-model.png",
  },
  {
    title: "Product Portfolio Tracker",
    description:
      "Full-stack web application for tracking product metrics, roadmap items, and stakeholder feedback in one place.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    category: "Web" as ProjectCategory,
    github: "https://github.com/rohini/product-tracker",
    live: "#",
    image: "/projects/product-tracker.png",
  },
  {
    title: "API Monitoring Dashboard",
    description:
      "Real-time observability dashboard for monitoring API health, latency metrics, and alerting on anomalies.",
    techStack: ["Python", "Flask", "AWS", "Docker", "Grafana"],
    category: "Automation" as ProjectCategory,
    github: "https://github.com/rohini/api-monitor",
    live: "#",
    image: "/projects/api-monitor.png",
  },
];

export const achievements = [
  { value: "2+", label: "Certifications" },
  { value: "10+", label: "Projects" },
  { value: "1", label: "Internship" },
  { value: "MBA", label: "Journey in Progress" },
];
