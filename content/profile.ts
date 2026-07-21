export const profile = {
  name: "Terry Martin",
  role: "Senior Software Engineer",
  tagline: "React / Next.js",
  headline:
    "10+ years architecting high-stakes production platforms across Healthcare, Financial Services (Private Equity), and IT Advisory — specializing in scalable, SEO-aware, high-performance SaaS.",
  location: "Charlotte, NC",
  openTo: "Open to US remote roles",
  email: "mr.terry.martin2@gmail.com",
  phone: "(743) 565-0164",
  linkedin: "https://www.linkedin.com/in/terry-martin-25558877",
  github: "https://github.com/wr0110",
  resumeUrl: "https://flowcv.com/resume/3aj7trsh3m89",
  about: [
    "Frontend-heavy full-stack expert with 10+ years of React and 8+ years of Next.js mastery. Proven track record of stabilizing complex enterprise systems and executing legacy-to-modern migrations using Node.js, C#/.NET, and Python.",
    "High-agency engineer with deep expertise in HIPAA-compliant cloud architectures, leveraging Terraform, Kubernetes, and GitHub Actions to drive delivery excellence and operational reliability.",
  ],
  education: {
    school: "University of North Carolina at Charlotte",
    degree: "Bachelor of Science in Computer Science",
    years: "08/2011 – 06/2014",
  },
} as const;

export const capabilityGroups = [
  {
    title: "Frontend architecture",
    items: [
      "React, Next.js, Angular, Vue.js",
      "TypeScript & JavaScript",
      "Redux Toolkit, Tailwind, Material UI",
      "SSR / SSG / ISR & Core Web Vitals",
      "Storybook, Framer Motion, A11y",
      "Micro-frontends & responsive design",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "Node.js (Next.js APIs, NestJS), Express",
      "C# / .NET Core, Python, Django",
      "PHP / Laravel",
      "REST, GraphQL (Apollo), gRPC",
      "OAuth2, JWT, Webhooks, RBAC",
      "Microservices & circuit breakers",
    ],
  },
  {
    title: "Cloud & data",
    items: [
      "AWS (EC2, S3, RDS, Lambda, VPC)",
      "Azure & Google Cloud",
      "Docker, Kubernetes (EKS), Helm",
      "Terraform, GitHub Actions, GitOps",
      "MySQL, PostgreSQL, Redis, Kafka",
      "HIPAA compliance & data auditing",
    ],
  },
  {
    title: "Delivery & product",
    items: [
      "Agile / Scrum (Jira)",
      "Mentorship & code review standards",
      "Legacy-to-modern migrations",
      "Technical roadmap & SDLC acceleration",
      "Clean Architecture, SOLID, DDD",
      "Cursor, Claude, GitHub Copilot",
    ],
  },
] as const;
