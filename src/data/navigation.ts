export interface NavLink {
  label: string;
  href: string;
  description?: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const MAIN_NAVIGATION: NavLink[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "Tailored business systems, workflow automation, and legacy modernization.",
      },
      {
        label: "Web Application Development",
        href: "/services/web-application-development",
        description: "Full-stack SaaS platforms, portals, and high-performance web products.",
      },
      {
        label: "API Development & Integration",
        href: "/services/api-integration",
        description: "REST/GraphQL architectures, third-party connectors, and event streams.",
      },
      {
        label: "UI/UX Design for Software",
        href: "/services/ui-ux-design",
        description: "Product prototypes, design systems, and friction-free user experiences.",
      },
    ],
  },
  {
    label: "Development Process",
    href: "/process",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const FOOTER_NAVIGATION = {
  services: [
    { label: "Overview", href: "/services" },
    { label: "Custom Software", href: "/services/custom-software-development" },
    { label: "Web Applications", href: "/services/web-application-development" },
    { label: "API & Integrations", href: "/services/api-integration" },
    { label: "UI/UX Design", href: "/services/ui-ux-design" },
  ],
  company: [
    { label: "About QuickGrabber", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Project Inquiries", href: "/contact" },
  ],
  capabilities: [
    { label: "SaaS MVPs", href: "/services/web-application-development" },
    { label: "Legacy Modernization", href: "/services/custom-software-development" },
    { label: "Systems Integration", href: "/services/api-integration" },
    { label: "Design Systems", href: "/services/ui-ux-design" },
  ],
};
