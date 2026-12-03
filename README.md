# QUICKGRABBER LLC — Corporate Website

Production-ready corporate website for **QUICKGRABBER LLC**, a modern technology partner specializing in custom software engineering, web application development, API integrations, and UI/UX design.

---

## 🚀 Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server Components by default)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type checking)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with centralized brand design tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Email Delivery**: [Resend](https://resend.com/) with graceful console fallback
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Target Platform**: [Vercel](https://vercel.com/) / Cloudflare / Node.js 18+

---

## 🎨 Brand Design System

Built on a custom color hierarchy designed to convey high-velocity engineering, precision, and security:

| Token | Hex | Role |
| :--- | :--- | :--- |
| `brand-bg` | `#080F20` | Primary dark navy canvas |
| `brand-secondary` | `#0D1729` | Secondary dark background & headers |
| `brand-card` | `#111C31` | Premium card and panel surface |
| `brand-primary` | `#2563EB` | Electric blue primary buttons & accents |
| `brand-accent` | `#3B82F6` | Bright accent blue & icons |
| `brand-cyan` | `#60A5FA` | Cyan highlights & badges |
| `brand-text` | `#F8FAFC` | Primary light text |
| `brand-muted` | `#A8B5C9` | Secondary supporting text |
| `brand-dim` | `#718096` | Muted captions & metadata |
| `brand-border` | `#25334A` | Fine card borders & dividers |
| `brand-light-bg` | `#F5F8FC` | Contrast light section background |
| `brand-light-text`| `#0F172A` | Dark text on light sections |

---

## 🧭 Site Architecture & Routes

- `/` — **Homepage**: Brand hero, engineering pillars, services preview, contrast methodology section, target audiences, 4-step process preview, and conversion banner.
- `/services` — **Services Overview**: Comprehensive capabilities catalog, modular engagement models, and architecture standards.
- `/services/custom-software-development` — **Custom Software**: Tailored business systems, workflow automation, legacy modernization, deliverables, and FAQs.
- `/services/web-application-development` — **Web Applications**: High-performance SaaS platforms, client portals, sub-second speeds, and security.
- `/services/api-integration` — **API Development & Integration**: REST/GraphQL architectures, third-party connectors, webhooks, and fault tolerance.
- `/services/ui-ux-design` — **UI/UX Design**: High-fidelity prototyping, design systems, design-to-code fidelity, and WCAG AA accessibility.
- `/about` — **About QUICKGRABBER LLC**: Company identity, mission, engineering principles, operational transparency, and contact placeholders.
- `/process` — **Development Process**: Complete 6-stage lifecycle (Discovery, Architecture, Sprint Build, QA Hardening, Production Launch, Ongoing Support).
- `/contact` — **Project Inquiries & Consultation**: Validated project intake form, company contact information, response SLA, and next steps.
- `/api/contact` — **Route Handler**: Server-side Zod validation, honeypot anti-spam verification, and Resend email transmission.

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.18+ or 20+ (Node 22 / 24 supported)
- npm, pnpm, or yarn

### 1. Installation

```bash
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Configure your environment variables:
```env
NEXT_PUBLIC_SITE_URL=https://www.quickgrabberllc.com
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=contact@quickgrabber.com
```

> **Note**: If `RESEND_API_KEY` is not provided, the contact form will operate in development mode, logging all validated project submissions to the terminal console and returning a successful response to the user.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build & Verification

```bash
npm run build
npm start
```

---

## 🚢 Deployment to Vercel

1. Push code to your Git repository (GitHub / GitLab / Bitbucket).
2. Import the repository in [Vercel Dashboard](https://vercel.com/new).
3. In Project Settings, set Framework Preset to **Next.js**.
4. Add the environment variables (`RESEND_API_KEY`, `CONTACT_EMAIL`, `NEXT_PUBLIC_SITE_URL`).
5. Click **Deploy**.

---

## 🔒 Security & Performance Features

- **Strict Type Safety**: End-to-end TypeScript compilation with no implicit anys.
- **Server Components by Default**: Eliminates unnecessary client-side JavaScript bundle weight.
- **Form Sanitization & Validation**: Zod schema validation on both client and Next.js Route Handlers.
- **Bot Mitigation**: Silent honeypot field catches automated spam bots without CAPTCHA friction.
- **SEO & Structured Data**: Dynamic `sitemap.xml`, `robots.txt`, Web App Manifest, Open Graph / Twitter cards, and Schema.org `Organization` JSON-LD.
- **Accessibility**: Semantic HTML5 landmark tags, WCAG 2.1 AA color contrast compliance, and keyboard focus states.

---

## 📄 License & Ownership

&copy; QUICKGRABBER LLC. All rights reserved.
