import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Terminal, Globe, Network, Palette, ArrowRight, Check, Layers, Code, Shield } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/home/CtaBanner";
import { SERVICES_LIST } from "@/data/services";

export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "Comprehensive custom software development, cloud web applications, API integrations, and UI/UX design services by QUICKGRABBER LLC.",
};

export default function ServicesPage() {
  const iconMap: Record<string, React.ReactNode> = {
    Terminal: <Terminal className="w-7 h-7 text-[#3B82F6]" />,
    Globe: <Globe className="w-7 h-7 text-[#3B82F6]" />,
    Network: <Network className="w-7 h-7 text-[#3B82F6]" />,
    Palette: <Palette className="w-7 h-7 text-[#3B82F6]" />,
  };

  const deliveryModels = [
    {
      title: "Full-Cycle Product Build",
      description: "End-to-end execution from architecture and prototyping through to production rollout and handover.",
      bestFor: "Startups building MVPs, new corporate SaaS ventures, or replacement platforms.",
      badge: "Turnkey Solution",
    },
    {
      title: "Modular Feature Sprints",
      description: "Targeted agile sprints focused on delivering specific high-impact modules or modernization stages.",
      bestFor: "Organizations looking to modernize specific bottlenecks or ship new customer portals.",
      badge: "Targeted Impact",
    },
    {
      title: "Architecture & Integration",
      description: "Senior technical advisory, schema design, API gateway architecture, and system integration audits.",
      bestFor: "Teams planning complex migrations or connecting enterprise ERP/CRM data ecosystems.",
      badge: "Advisory & Design",
    },
  ];

  return (
    <>
      <PageHeader
        badge="Services & Solutions"
        title="Custom Software Engineered for High-Growth Operations"
        description="We partner with organizations to build reliable, high-performance digital products—avoiding vendor lock-in and prioritizing clean code and scalable architecture."
      >
        <Button
          href="/contact"
          variant="primary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          Request Project Consultation
        </Button>
      </PageHeader>

      {/* Services Grid */}
      <SectionContainer variant="dark-secondary" withPattern={true}>
        <div className="space-y-16">
          {SERVICES_LIST.map((service, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 rounded-2xl bg-[#111C31] border border-[#25334A] p-8 sm:p-12 shadow-xl hover:border-[#3B82F6]/50 transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className={`lg:col-span-7 space-y-4 ${isReversed ? "lg:order-2" : ""}`}>
                    <div className="w-14 h-14 rounded-xl bg-[#2563EB]/15 border border-[#25334A] flex items-center justify-center">
                      {iconMap[service.iconName]}
                    </div>
                    <Badge variant="blue">{service.shortTitle}</Badge>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC]">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#A8B5C9] leading-relaxed">
                      {service.overview}
                    </p>

                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.keyBenefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1" />
                          <div>
                            <span className="text-sm font-semibold text-[#F8FAFC] block">
                              {benefit.title}
                            </span>
                            <span className="text-xs text-[#A8B5C9]">
                              {benefit.description}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6">
                      <Button
                        href={`/services/${service.slug}`}
                        variant="secondary"
                        size="sm"
                        icon={<ArrowRight className="w-4 h-4" />}
                      >
                        Deep Dive into {service.shortTitle}
                      </Button>
                    </div>
                  </div>

                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : ""}`}>
                    <div className="p-6 rounded-xl bg-[#080F20] border border-[#25334A]/80 space-y-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                        Capabilities & Deliverables
                      </h4>
                      <ul className="space-y-3">
                        {service.capabilities.map((cap, i) => (
                          <li key={i} className="border-b border-[#25334A]/40 pb-3 last:border-b-0">
                            <span className="text-sm font-bold text-[#F8FAFC] block mb-1">
                              {cap.title}
                            </span>
                            <span className="text-xs text-[#718096]">
                              {cap.description}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-[#25334A]/60">
                        <span className="text-[11px] font-semibold uppercase text-[#718096] block mb-2">
                          Core Technologies
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {service.techStack[0]?.tools.map((tool) => (
                            <span
                              key={tool}
                              className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#111C31] border border-[#25334A] text-[#A8B5C9]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionContainer>

      {/* Engagement Models (Light Section for visual contrast) */}
      <SectionContainer variant="light">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full border border-[#2563EB]/20 mb-3">
            Engagement Flexibility
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            How We Partner With You
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Every business has different constraints and goals. We structure our engagements
            to provide maximum transparency, predictable velocity, and zero unnecessary overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {deliveryModels.map((model, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-bold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded border border-blue-100 mb-4">
                  {model.badge}
                </span>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  {model.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  {model.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Ideal For
                </span>
                <p className="text-xs text-slate-600 font-medium">
                  {model.bestFor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SectionContainer>

      <CtaBanner />
    </>
  );
}
