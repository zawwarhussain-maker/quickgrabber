import { ServiceDetail } from "@/types";

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  "custom-software-development": {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline: "Tailored software systems engineered for your exact operational workflows",
    heroDescription:
      "Eliminate repetitive manual bottlenecks and replace inflexible off-the-shelf software with tailored, robust applications engineered to scale alongside your organization.",
    iconName: "Terminal",
    overview:
      "Off-the-shelf software often forces your business into someone else’s workflow constraints. QUICKGRABBER LLC designs and builds bespoke software systems tailored to your unique operational logic, compliance requirements, and integration targets. From internal management portals to data automation engines, we build durable software assets that solve core business problems.",
    keyBenefits: [
      {
        title: "Exact Operational Alignment",
        description:
          "Software built around your precise business rules rather than workarounds to accommodate third-party limitations.",
      },
      {
        title: "Complete IP & Code Ownership",
        description:
          "Zero recurring seat licensing fees. You own 100% of the source code, databases, and deployment infrastructure.",
      },
      {
        title: "Modern Modular Architecture",
        description:
          "Engineered with clean separation of concerns and maintainable interfaces so features can evolve without compounding tech debt.",
      },
      {
        title: "Security & Role Governance",
        description:
          "Granular permission models, audit trails, and data protection built directly into the data access layer.",
      },
    ],
    capabilities: [
      {
        title: "Workflow Automation Platforms",
        description: "Replace spreadsheets and disconnected tools with centralized, automated pipelines.",
        items: [
          "Document and approval workflows",
          "Automated notification and task dispatch",
          "Cross-department data synchronization",
          "Automated audit and compliance tracking",
        ],
      },
      {
        title: "Legacy System Modernization",
        description: "Transform outdated desktop or monolithic applications into resilient, cloud-ready platforms.",
        items: [
          "Data migration and schema refactoring",
          "Incremental micro-frontend or service decoupling",
          "Security patching and modern authentication",
          "Modern API wrapper integration",
        ],
      },
      {
        title: "Internal Operations Portals",
        description: "High-productivity tools that empower operational teams with real-time data visibility.",
        items: [
          "Custom inventory and fulfillment trackers",
          "Role-based customer and vendor management",
          "Financial calculation and invoicing engines",
          "Real-time operational dashboards",
        ],
      },
    ],
    techStack: [
      {
        category: "Backend & Core Systems",
        tools: ["Node.js", "TypeScript", "Python", "Go", "PostgreSQL", "Redis"],
      },
      {
        category: "Frontend & Interfaces",
        tools: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
      },
      {
        category: "Infrastructure & DevOps",
        tools: ["Docker", "AWS", "Vercel", "GitHub Actions", "Terraform"],
      },
    ],
    process: [
      {
        step: "01",
        title: "Process Discovery",
        description: "We map your current workflow bottlenecks, data models, and business objectives.",
      },
      {
        step: "02",
        title: "Technical Specification",
        description: "Architectural blueprint, database schema design, and interface specifications.",
      },
      {
        step: "03",
        title: "Iterative Engineering",
        description: "Bi-weekly sprints with working code milestones and continuous integration.",
      },
      {
        step: "04",
        title: "Deployment & Training",
        description: "Automated deployment, data migration, and thorough team onboarding documentation.",
      },
    ],
    deliverables: [
      "Production-ready, well-documented source code repository",
      "Comprehensive API and database schema documentation",
      "Automated CI/CD build and deployment pipelines",
      "Deployment playbook and environment configuration guides",
      "Post-launch stabilization and operational handover",
    ],
    faqs: [
      {
        question: "How do you handle intellectual property and source code ownership?",
        answer:
          "QUICKGRABBER LLC transfers 100% intellectual property ownership to you upon completion of agreed milestones. You receive the complete git repository, documentation, and infrastructure scripts without proprietary licensing traps.",
      },
      {
        question: "Can you modernize our existing software without interrupting operations?",
        answer:
          "Yes. We specialize in incremental modernization strategies (such as the Strangler Fig pattern) that migrate legacy systems module by module, ensuring zero downtime and continuous business continuity.",
      },
      {
        question: "What is your typical project kickoff timeline?",
        answer:
          "Following an initial technical consultation and scoping workshop, we typically commence active sprint development within 1 to 2 weeks.",
      },
    ],
  },
  "web-application-development": {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    tagline: "Scalable, high-performance web applications built for engagement and conversion",
    heroDescription:
      "From dynamic customer portals to complex SaaS platforms, we architect responsive, secure, and blazing-fast web applications designed for peak business performance.",
    iconName: "Globe",
    overview:
      "Modern web applications must balance rapid loading speeds, dynamic user state, robust data security, and seamless multi-device responsiveness. At QUICKGRABBER LLC, we harness modern frameworks like Next.js, React, and TypeScript to engineer web platforms that convert users and scale reliably under high concurrency.",
    keyBenefits: [
      {
        title: "Sub-second Page Speeds",
        description:
          "Server-side rendering, streaming, and edge caching ensure optimal user retention and search engine indexing.",
      },
      {
        title: "Enterprise-Grade Security",
        description:
          "Strict data sanitization, CSRF/XSS protection, encrypted session management, and secure role-based access.",
      },
      {
        title: "Responsive Across All Devices",
        description:
          "Meticulously tuned layouts that deliver desktop-class speed and ergonomic touch interactions on mobile.",
      },
      {
        title: "High-Traffic Scalability",
        description:
          "Stateless server architectures and resilient cloud deployment patterns ready to absorb rapid user growth.",
      },
    ],
    capabilities: [
      {
        title: "SaaS Platforms & MVPs",
        description: "Full-cycle multi-tenant application development from concept to market launch.",
        items: [
          "Multi-tenant data isolation & provisioning",
          "Subscription billing and payment gateway integration",
          "User invitation, onboarding, and workspace management",
          "In-app notifications and activity event logging",
        ],
      },
      {
        title: "Client & Partner Portals",
        description: "Secure, branded portals that elevate customer service and partner collaboration.",
        items: [
          "Self-service account management",
          "Encrypted document sharing and e-signatures",
          "Order tracking, invoicing, and service ticketing",
          "Custom permission and team delegation hierarchies",
        ],
      },
      {
        title: "Interactive Dashboards & Analytics",
        description: "Data-dense visual interfaces that turn raw metrics into clear operational insights.",
        items: [
          "Real-time chart rendering and streaming metrics",
          "Interactive filters and customizable data tables",
          "CSV/PDF report generation and export pipelines",
          "Role-specific executive summary views",
        ],
      },
    ],
    techStack: [
      {
        category: "Frontend Stack",
        tools: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
      },
      {
        category: "Backend & Data",
        tools: ["Node.js", "Server Actions", "PostgreSQL", "Supabase", "Prisma/Drizzle"],
      },
      {
        category: "Cloud & Delivery",
        tools: ["Vercel", "Cloudflare", "AWS", "Stripe", "Resend"],
      },
    ],
    process: [
      {
        step: "01",
        title: "Architecture & UX",
        description: "Component wireframes, user flow mapping, and data model definition.",
      },
      {
        step: "02",
        title: "Core Platform Build",
        description: "Database setup, authentication scaffolding, and primary feature engineering.",
      },
      {
        step: "03",
        title: "Integration & Polish",
        description: "Payment gateways, third-party APIs, responsive optimization, and edge caching.",
      },
      {
        step: "04",
        title: "Audit & Launch",
        description: "Lighthouse performance audits, cross-browser verification, and zero-downtime release.",
      },
    ],
    deliverables: [
      "Responsive, accessible Next.js web application",
      "Full authentication, authorization, and session system",
      "Integrated third-party services (payment, email, analytics)",
      "Automated Lighthouse CI score target (>95 in performance & accessibility)",
      "Continuous deployment setup with environment staging",
    ],
    faqs: [
      {
        question: "Which web development stack do you recommend for our project?",
        answer:
          "We primarily architect web applications using Next.js, React, TypeScript, and Tailwind CSS. This stack guarantees leading performance via Server Components, strict type safety to prevent runtime bugs, and outstanding deployment synergy on modern platforms like Vercel.",
      },
      {
        question: "Can you help us build an MVP with a fast time-to-market?",
        answer:
          "Yes. We specialize in scoped MVP builds that focus ruthlessly on high-value core features, allowing you to validate your product with real customers in weeks rather than quarters.",
      },
      {
        question: "How do you ensure web application performance and SEO?",
        answer:
          "We leverage Next.js App Router for hybrid server-side rendering, streaming HTML, automatic image optimization, and semantic structured data (Schema.org JSON-LD) to maximize Google Core Web Vitals.",
      },
    ],
  },
  "api-integration": {
    slug: "api-integration",
    title: "API Development & Integration",
    shortTitle: "API & Integrations",
    tagline: "Connecting systems, synchronizing data, and unlocking ecosystem capabilities",
    heroDescription:
      "Bridge data silos and automate cross-platform intelligence with resilient REST and GraphQL APIs, webhook orchestrations, and mission-critical third-party integrations.",
    iconName: "Network",
    overview:
      "Modern digital businesses rely on dozens of disparate software tools—CRMs, ERPs, payment processors, AI models, and marketing platforms. QUICKGRABBER LLC designs clean, well-documented API architectures and builds robust integration layers that guarantee accurate, secure, and bidirectional data flow across your entire software ecosystem.",
    keyBenefits: [
      {
        title: "Zero Data Silos",
        description:
          "Eliminate manual data re-entry and ensure all your business tools operate from a single source of truth.",
      },
      {
        title: "High Reliability & Retries",
        description:
          "Built-in exponential backoff, dead-letter queues, and idempotent request handling to prevent lost transactions.",
      },
      {
        title: "Clean API Standards",
        description:
          "Strict RESTful principles or GraphQL schemas paired with OpenAPI (Swagger) specifications for clear developer adoption.",
      },
      {
        title: "End-to-End Encryption",
        description:
          "OAuth 2.0, API key rotations, mutual TLS, and cryptographic payload signing for all webhook communications.",
      },
    ],
    capabilities: [
      {
        title: "Third-Party Platform Integrations",
        description: "Seamless synchronization between your custom application and core business tooling.",
        items: [
          "CRM integrations (Salesforce, HubSpot, Zoho)",
          "Payment systems (Stripe, PayPal, Adyen)",
          "ERP & accounting (QuickBooks, NetSuite, Xero)",
          "Communication providers (Twilio, Resend, SendGrid, Slack)",
        ],
      },
      {
        title: "Custom REST & GraphQL APIs",
        description: "Performant, secure API backends designed for web, mobile, and third-party developer consumption.",
        items: [
          "OpenAPI / Swagger 3.0 interactive documentation",
          "Rate limiting, throttling, and anti-DDoS safeguards",
          "JWT and OAuth 2.0 / PKCE authentication flows",
          "Automated contract and regression testing",
        ],
      },
      {
        title: "Webhook Engines & Event Queues",
        description: "Asynchronous, event-driven data processing pipelines that handle peak loads without dropping requests.",
        items: [
          "Webhook ingestion with cryptographic signature verification",
          "Message queues with Redis and AWS SQS",
          "Idempotency guards preventing duplicate state changes",
          "Real-time monitoring and alert notifications",
        ],
      },
    ],
    techStack: [
      {
        category: "API Frameworks",
        tools: ["Node.js / Express", "Next.js Route Handlers", "FastAPI", "Go Gin"],
      },
      {
        category: "Protocols & Specifications",
        tools: ["REST", "GraphQL", "Webhooks", "OpenAPI / Swagger", "WebSockets"],
      },
      {
        category: "Message Queues & Caching",
        tools: ["Redis", "RabbitMQ", "AWS SQS", "Upstash"],
      },
    ],
    process: [
      {
        step: "01",
        title: "Interface Discovery",
        description: "Audit third-party API rate limits, payload schemas, and authentication models.",
      },
      {
        step: "02",
        title: "Schema & Contract Design",
        description: "Draft OpenAPI specs, data normalization maps, and error-handling hierarchies.",
      },
      {
        step: "03",
        title: "Pipeline Development",
        description: "Implement endpoints, queue workers, idempotency controls, and retry handlers.",
      },
      {
        step: "04",
        title: "Stress & Chaos Testing",
        description: "Simulate webhook failures, network latency, and high-frequency rate-limit triggers.",
      },
    ],
    deliverables: [
      "Fully functional, production-hardened API endpoints",
      "Interactive OpenAPI / Swagger documentation suite",
      "Automated unit and integration test coverage",
      "Webhook receiver infrastructure with verification keys",
      "Monitoring dashboard setup for latency and error tracking",
    ],
    faqs: [
      {
        question: "How do you handle API rate limits imposed by third-party services?",
        answer:
          "We implement intelligent queuing systems (using Redis or SQS) with exponential backoff, token-bucket rate limiting, and response caching to ensure external provider limits are never breached.",
      },
      {
        question: "Can you build private APIs for internal mobile apps and partner integrations?",
        answer:
          "Yes. We design secure multi-tiered API architectures featuring role-scoped API tokens, OAuth 2.0 PKCE authentication, and granular permission scopes tailored for partner ecosystems.",
      },
      {
        question: "What happens if a webhook from an external service fails to deliver?",
        answer:
          "Our integration architectures incorporate idempotent reconciliation workers and dead-letter queues that safely store failed payloads for automated retry and manual review.",
      },
    ],
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    title: "UI/UX Design for Software Products",
    shortTitle: "UI/UX Design",
    tagline: "Intuitive product design engineered for clarity, speed, and effortless user adoption",
    heroDescription:
      "Transform complex business workflows into clean, elegant, and high-utility software interfaces that users genuinely love using every single day.",
    iconName: "Palette",
    overview:
      "Even the most powerful software will fail if users struggle to understand how to complete their daily tasks. QUICKGRABBER LLC bridges the gap between deep technical functionality and intuitive digital product design. We create comprehensive design systems, interactive Figma prototypes, and production-ready component libraries that streamline workflows and reduce onboarding friction.",
    keyBenefits: [
      {
        title: "Workflow Friction Reduction",
        description:
          "Simplify multi-step manual tasks into intuitive step-by-step actions that save employee time and prevent mistakes.",
      },
      {
        title: "Design-to-Code Fidelity",
        description:
          "Because our designers understand modern frontend engineering, every Figma design translates cleanly into production code.",
      },
      {
        title: "Reusable Design Systems",
        description:
          "Modular Figma component libraries and tokenized styles that maintain brand consistency and accelerate future feature builds.",
      },
      {
        title: "Accessibility (WCAG 2.1 AA)",
        description:
          "High contrast ratios, keyboard navigation standards, and screen-reader compliant structures engineered from the start.",
      },
    ],
    capabilities: [
      {
        title: "Software Product Prototyping",
        description: "Interactive visual prototypes that allow stakeholders to test workflows before writing code.",
        items: [
          "Interactive high-fidelity Figma prototypes",
          "User journey and task-completion flowcharts",
          "Information architecture and navigation hierarchies",
          "Rapid iterative feedback cycles",
        ],
      },
      {
        title: "Enterprise Design Systems",
        description: "Consistent UI toolkits that establish a unified visual language across all company applications.",
        items: [
          "Design tokens (colors, typography, spacing, shadows)",
          "Accessible component states (hover, focus, disabled, error)",
          "Dark and light theme specifications",
          "Tailwind CSS configuration synchronization",
        ],
      },
      {
        title: "Dashboard & Data Density Design",
        description: "Specialized layouts that present dense business intelligence with clarity and visual calm.",
        items: [
          "Data grid ergonomics (sorting, filtering, sticky headers)",
          "High-readability data visualizations and charts",
          "Modal, drawer, and split-view master-detail patterns",
          "Contextual micro-interactions and status feedback",
        ],
      },
    ],
    techStack: [
      {
        category: "Design & Prototyping",
        tools: ["Figma", "FigJam", "Design Tokens", "Component Variants"],
      },
      {
        category: "Frontend Implementation",
        tools: ["Tailwind CSS", "React", "Lucide Icons", "Radix UI Primitives"],
      },
      {
        category: "Accessibility & Standards",
        tools: ["WCAG 2.1 AA", "Axe Core", "Lighthouse Accessibility"],
      },
    ],
    process: [
      {
        step: "01",
        title: "User & Task Discovery",
        description: "Interview stakeholders and map the essential jobs-to-be-done for each user role.",
      },
      {
        step: "02",
        title: "Wireframing & Information Flow",
        description: "Establish structure, page layouts, and navigational logic before visual styling.",
      },
      {
        step: "03",
        title: "High-Fidelity Interface Design",
        description: "Apply modern brand typography, electric blue accents, and accessible UI components.",
      },
      {
        step: "04",
        title: "Developer Handover & Tokens",
        description: "Export structured design tokens, asset packages, and interactive specifications.",
      },
    ],
    deliverables: [
      "Complete Figma design file with interactive click-through prototype",
      "Component library with responsive layouts and states",
      "Exported SVG icons and optimized digital assets",
      "Tailwind CSS theme tokens matching the design system",
      "Accessibility audit report verifying WCAG 2.1 AA compliance",
    ],
    faqs: [
      {
        question: "Do you provide design as a standalone service or alongside development?",
        answer:
          "Both. We can deliver standalone Figma design systems and UX audits, or execute full end-to-end design and frontend development projects.",
      },
      {
        question: "How do your designers ensure designs can actually be built within budget?",
        answer:
          "Our designers work directly alongside our senior software engineers. We design with production constraints in mind, avoiding impossible layouts or overly bespoke elements that inflate engineering costs.",
      },
      {
        question: "What design files and assets do we receive at the end?",
        answer:
          "You receive full ownership of the editable Figma files, component libraries, typography scale specifications, exported SVG assets, and Tailwind configuration code.",
      },
    ],
  },
};

export const SERVICES_LIST = Object.values(SERVICES_DATA);
