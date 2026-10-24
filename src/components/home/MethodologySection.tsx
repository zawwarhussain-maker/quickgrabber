import React from "react";
import { ShieldCheck, GitBranch, Zap, Cpu, CheckCircle2, Lock, FileCode, Users } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";

export function MethodologySection() {
  const principles = [
    {
      icon: <FileCode className="w-6 h-6 text-[#2563EB]" />,
      title: "End-to-End Type Safety",
      description:
        "We enforce strict TypeScript typing from database schemas down to frontend UI components, eliminating entire classes of runtime exceptions before deployment.",
    },
    {
      icon: <GitBranch className="w-6 h-6 text-[#2563EB]" />,
      title: "Continuous Automated CI/CD",
      description:
        "Every code change passes automated linting, type-checking, and regression testing before merging to staging or production environments.",
    },
    {
      icon: <Lock className="w-6 h-6 text-[#2563EB]" />,
      title: "Security by Architecture",
      description:
        "Zero-trust credential storage, encrypted session management, role-based authorization guards, and strict API sanitization standard on every build.",
    },
    {
      icon: <Zap className="w-6 h-6 text-[#2563EB]" />,
      title: "Core Web Vitals Optimization",
      description:
        "We build for sub-second page loads, streaming SSR, and edge caching to ensure optimal customer conversion and search engine ranking.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#2563EB]" />,
      title: "100% IP & Source Ownership",
      description:
        "All code, build scripts, documentation, and infrastructure definitions are delivered directly to your repositories with no vendor lock-in.",
    },
    {
      icon: <Users className="w-6 h-6 text-[#2563EB]" />,
      title: "Direct Senior Engineer Access",
      description:
        "You communicate directly with senior software architects who write and review your code—eliminating layers of misunderstanding.",
    },
  ];

  return (
    <SectionContainer variant="light" id="methodology">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full border border-[#2563EB]/20 mb-3">
          Engineering Standards
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Software Built for Commercial Reliability
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
          We don&apos;t just deliver features—we engineer durable software assets using rigorous
          practices that ensure long-term stability and effortless maintenance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {principles.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-8 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#2563EB]/40 transition-all group"
          >
            <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-[#0F172A] tracking-tight mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
