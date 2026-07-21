export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "RAIN, Inc.",
    role: "Senior Software Engineer",
    location: "Charlotte, NC",
    period: "04/2021 – Present",
    summary:
      "Large regional health & human services nonprofit delivering HIV care, clinical support, and case management programs.",
    highlights: [
      "Led end-to-end development of enterprise healthcare platforms using Next.js and React, supported by high-performance C#/.NET backend services for complex clinical data integration.",
      "Engineered secure AWS environments with encryption and auditing for 100% HIPAA compliance; standardized deployments with Terraform for environment parity and zero-drift configs.",
      "Implemented SSR and ISR in Next.js, improving data delivery reliability and application performance by 20%; accelerated delivery via GitHub Actions (+30% deployment frequency).",
      "Architected Redis caching, circuit breakers, and async message processing; built SQL/Python ETL pipelines for regulatory compliance and real-time monitoring.",
      "Developed TypeScript/Node authenticated admin and reporting portals with granular access control; mentored engineers on Clean Architecture and SOLID principles.",
    ],
  },
  {
    company: "Pamlico Capital",
    role: "Software Engineer",
    location: "Charlotte, NC",
    period: "01/2019 – 01/2021",
    summary:
      "Private equity firm supporting portfolio analytics and operational platforms.",
    highlights: [
      "Developed internal analytics platforms using React and Angular for private equity portfolio management; maintained legacy Angular while incrementally delivering Next.js features.",
      "Designed secure C#/.NET and Node.js backend services for financial reporting APIs and multi-source data integration, with RBAC-protected internal portals.",
      "Built high-integrity SQL/MySQL ETL workflows and Kafka event pipelines for near-real-time reporting feeds and portfolio monitoring dashboards.",
      "Delivered analytics tools that reduced reporting turnaround time by 30%; led legacy refactoring and GitHub Actions CI/CD for reliable releases.",
    ],
  },
  {
    company: "Opkalla",
    role: "Full Stack Engineer",
    location: "Charlotte, NC",
    period: "11/2014 – 12/2018",
    summary:
      "IT advisory and cloud optimization firm focused on vendor evaluation and infrastructure strategy.",
    highlights: [
      "Engineered cloud-native SaaS platforms enabling enterprise clients to evaluate vendor ecosystems and infrastructure performance.",
      "Developed React administrative applications for cost-efficiency and operational metrics while introducing React into legacy Angular UIs.",
      "Built scalable Node.js and PHP/Laravel services; deployed Docker/Kubernetes on AWS and standardized environments with Terraform.",
      "Integrated Salesforce, ServiceNow, and SharePoint; implemented centralized logging and alerting for proactive incident response.",
    ],
  },
  {
    company: "Premier Inc.",
    role: "Software Engineer Intern",
    location: "Charlotte, NC",
    period: "06/2014 – 11/2014",
    summary: "Healthcare technology and analytics organization.",
    highlights: [
      "Developed JavaScript, PHP, and MySQL components for internal healthcare analytics and reporting tools.",
      "Assisted with data preparation and ETL pipelines supporting healthcare operational analytics.",
      "Participated in debugging, software validation, and feature refinement within complex healthcare analytics systems.",
    ],
  },
];
