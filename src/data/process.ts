import { ProcessStep } from "@/types";

export const PROCESS_STAGES: ProcessStep[] = [
  {
    number: "01",
    phase: "Discovery & Scope",
    title: "Strategic Discovery & Business Alignment",
    summary:
      "We begin by understanding your operational realities, user expectations, and commercial targets to shape a well-scoped project roadmap.",
    keyActivities: [
      "Stakeholder and user workflow interviews",
      "Current-state system architecture review",
      "Scope prioritization (Must-haves vs. future phases)",
      "Technical feasibility and third-party API assessment",
    ],
    deliverables: [
      "Product Requirements Document (PRD)",
      "System Architecture Brief",
      "Fixed Milestone & Cost Estimate",
    ],
    timeline: "Weeks 1–2",
  },
  {
    number: "02",
    phase: "Architecture & Design",
    title: "System Architecture & Interface Prototyping",
    summary:
      "Before writing production code, we establish the technical foundation and visual interactive models to align expectations.",
    keyActivities: [
      "Database schema modeling and relational integrity rules",
      "Interactive high-fidelity Figma prototypes",
      "API contract specifications (OpenAPI/REST)",
      "Security and authentication protocol design",
    ],
    deliverables: [
      "Clickable Figma Prototype",
      "Entity-Relationship & Architecture Diagrams",
      "Approved Design Tokens & UI Component Specs",
    ],
    timeline: "Weeks 2–3",
  },
  {
    number: "03",
    phase: "Iterative Build",
    title: "Sprint-Based Engineering & Code Reviews",
    summary:
      "We build in continuous 2-week agile sprints, providing staging environments where you can test real working features as they are completed.",
    keyActivities: [
      "Test-driven frontend and backend implementation",
      "Strict TypeScript type validation throughout",
      "Peer code reviews and automated CI quality checks",
      "Bi-weekly sprint demos and direct feedback review",
    ],
    deliverables: [
      "Live staging environment with continuous deployments",
      "Bi-weekly sprint progress reports",
      "Transparent GitHub commit log & issue tracker",
    ],
    timeline: "Weeks 4–10 (Varies by scope)",
  },
  {
    number: "04",
    phase: "Quality Assurance",
    title: "Rigorous QA, Security & Performance Hardening",
    summary:
      "Every release undergoes comprehensive end-to-end testing, security audits, and performance tuning before production release.",
    keyActivities: [
      "Automated unit, integration, and regression testing",
      "Role-based access security and vulnerability scanning",
      "Lighthouse Core Web Vitals optimization (>95 targets)",
      "Cross-browser and multi-device usability verification",
    ],
    deliverables: [
      "QA Test Execution Report",
      "Lighthouse Performance & Accessibility Audit",
      "Security & Data Access Verification Sign-off",
    ],
    timeline: "Final 1–2 weeks before launch",
  },
  {
    number: "05",
    phase: "Production Launch",
    title: "Zero-Downtime Deployment & Handover",
    summary:
      "We orchestrate production rollout, configure DNS, TLS certificates, and cloud infrastructure, ensuring seamless handover.",
    keyActivities: [
      "Production cloud provisioning (Vercel, AWS, Cloudflare)",
      "Automated database migrations and seed data verification",
      "DNS switchover with SSL/TLS encryption",
      "Error tracking and uptime monitoring setup (Sentry, Logflare)",
    ],
    deliverables: [
      "Production-ready live deployment",
      "Full source code repository transfer to client",
      "System administration playbook & developer guides",
    ],
    timeline: "Launch week",
  },
  {
    number: "06",
    phase: "Ongoing Support",
    title: "Post-Launch Warranty & Continuous Evolution",
    summary:
      "Every engagement includes a dedicated warranty period, plus optional ongoing engineering retained support as your business grows.",
    keyActivities: [
      "30-day post-launch bug fix warranty",
      "Dependency and security patch monitoring",
      "Performance and error log analytics",
      "Feature roadmap planning for version 2.0",
    ],
    deliverables: [
      "Handover training session for internal staff",
      "Monthly health check reports (if maintenance retained)",
      "Priority SLA escalation channel",
    ],
    timeline: "Ongoing",
  },
];
