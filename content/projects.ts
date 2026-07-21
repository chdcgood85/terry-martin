export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  outcome: string;
  sector: string;
  year: string;
  stack: string[];
  image: string;
  heroImage: string;
  overview: string;
  challenges: string[];
  contributions: string[];
  results: string[];
};

export const projects: Project[] = [
  {
    slug: "healthcare-clinical-platform",
    title: "Clinical care platform",
    subtitle: "Enterprise healthcare portals for care programs and case management",
    outcome: "SSR/ISR delivery +20% performance · HIPAA-ready AWS",
    sector: "Healthcare",
    year: "2021 – Present",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "C# / .NET",
      "AWS",
      "Terraform",
      "Redis",
    ],
    image: "/projects/healthcare-clinical-platform.jpg",
    heroImage: "/projects/healthcare-clinical-platform.jpg",
    overview:
      "An enterprise platform supporting clinical workflows, authenticated admin portals, and reporting dashboards for health and human services programs. The system needed to stay fast under complex data loads while meeting strict HIPAA controls.",
    challenges: [
      "Complex clinical data integration across multiple backend services.",
      "Strict encryption, auditing, and access-control requirements.",
      "Need for reliable data delivery without sacrificing developer velocity.",
    ],
    contributions: [
      "Architected Next.js frontends with SSR and ISR for reliable, performant data delivery.",
      "Partnered on C#/.NET services, Redis caching, circuit breakers, and async message processing.",
      "Hardened AWS with Terraform, encryption, auditing, and environment parity.",
      "Built TypeScript/Node admin and reporting portals with granular access control.",
    ],
    results: [
      "Application performance improved by 20% through SSR/ISR.",
      "Deployment frequency increased by 30% via GitHub Actions quality gates.",
      "Search and analytics dashboards improved decision-making efficiency by 15%.",
    ],
  },
  {
    slug: "private-equity-analytics",
    title: "Portfolio analytics suite",
    subtitle: "Internal analytics for private equity reporting and monitoring",
    outcome: "Reporting turnaround −30% · near-real-time Kafka feeds",
    sector: "Financial Services",
    year: "2019 – 2021",
    stack: [
      "React",
      "Next.js",
      "Angular",
      "C# / .NET",
      "Node.js",
      "Kafka",
      "MySQL",
    ],
    image: "/projects/private-equity-analytics.jpg",
    heroImage: "/projects/private-equity-analytics.jpg",
    overview:
      "Internal analytics platforms that helped investment and operations teams make data-centric portfolio decisions. The work balanced legacy Angular stability with incremental Next.js modernization.",
    challenges: [
      "High-stakes financial reporting requiring accurate multi-source ETL.",
      "Protecting sensitive portfolio data with strong RBAC.",
      "Modernizing UI without disrupting day-to-day investment workflows.",
    ],
    contributions: [
      "Delivered React/Next features alongside maintained Angular dashboards.",
      "Designed secure .NET and Node reporting APIs with multi-source integration.",
      "Built Kafka event pipelines for near-real-time monitoring dashboards.",
      "Implemented automated testing and GitHub Actions CI/CD.",
    ],
    results: [
      "Reduced reporting turnaround time by 30% for investment and operations teams.",
      "Improved maintainability through incremental Angular-to-Next.js modernization.",
      "Stabilized operational platforms via rigorous debugging and system analysis.",
    ],
  },
  {
    slug: "vendor-saas-platform",
    title: "Vendor evaluation SaaS",
    subtitle: "Cloud-native tools for infrastructure and vendor performance insights",
    outcome: "Kubernetes HA · Terraform-standardized environments",
    sector: "IT Advisory",
    year: "2014 – 2018",
    stack: [
      "React",
      "Node.js",
      "Laravel",
      "Docker",
      "Kubernetes",
      "Terraform",
      "AWS",
    ],
    image: "/projects/vendor-saas-platform.jpg",
    heroImage: "/projects/vendor-saas-platform.jpg",
    overview:
      "A cloud-native SaaS product that helped enterprise clients evaluate vendor ecosystems and infrastructure performance — from cost efficiency to operational health.",
    challenges: [
      "Large-scale data ingestion and third-party system integrations.",
      "Need for high availability across containerized client-facing services.",
      "Environment drift slowing delivery across the SDLC.",
    ],
    contributions: [
      "Built React administrative applications for cost and operational analysis.",
      "Introduced React components into legacy Angular surfaces for gradual modernization.",
      "Deployed Docker/Kubernetes on AWS and standardized environments with Terraform.",
      "Integrated Salesforce, ServiceNow, and SharePoint to automate enterprise workflows.",
    ],
    results: [
      "Reduced environment setup time and configuration errors via Terraform parity.",
      "Improved visibility through centralized logging and alerting.",
      "Delivered infrastructure-centric decision tools for enterprise stakeholders.",
    ],
  },
  {
    slug: "legacy-to-modern-migration",
    title: "Legacy-to-modern migration",
    subtitle: "Incremental Angular-to-React/Next modernization across product surfaces",
    outcome: "Safer refactors · shared design patterns · higher maintainability",
    sector: "Cross-industry",
    year: "2018 – Present",
    stack: [
      "Angular",
      "React",
      "Next.js",
      "TypeScript",
      "Design systems",
      "CI/CD",
    ],
    image: "/projects/legacy-to-modern-migration.jpg",
    heroImage: "/projects/legacy-to-modern-migration.jpg",
    overview:
      "A recurring theme across roles: keep critical legacy systems stable while introducing React and Next.js where they create the most leverage — without big-bang rewrites.",
    challenges: [
      "Legacy dashboards that were costly to extend but still business-critical.",
      "Teams needing shared patterns, Clean Architecture, and SOLID practices.",
      "Balancing feature delivery with long-term platform resilience.",
    ],
    contributions: [
      "Led incremental migration strategies from Angular toward React/Next.",
      "Refactored core components for scalability and resilience.",
      "Mentored engineers on reusable patterns and code quality standards.",
      "Used AI-assisted tooling to accelerate test scaffolding and boilerplate services.",
    ],
    results: [
      "Improved maintainability without interrupting production workflows.",
      "Established clearer architecture boundaries for future feature work.",
      "Raised team velocity on scaffolding and service implementation.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
