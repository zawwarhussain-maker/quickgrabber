export interface NavItem {
  title: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroDescription: string;
  iconName: string;
  overview: string;
  keyBenefits: {
    title: string;
    description: string;
  }[];
  capabilities: {
    title: string;
    description: string;
    items: string[];
  }[];
  techStack: {
    category: string;
    tools: string[];
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  deliverables: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  summary: string;
  keyActivities: string[];
  deliverables: string[];
  timeline: string;
}

export interface ValuePillar {
  title: string;
  description: string;
  icon: string;
}
