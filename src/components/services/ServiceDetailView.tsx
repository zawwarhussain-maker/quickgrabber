"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Terminal, Globe, Network, Palette, ShieldCheck, CheckCircle2 } from "lucide-react";
import { ServiceDetail } from "@/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/home/CtaBanner";

interface ServiceDetailViewProps {
  service: ServiceDetail;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const iconMap: Record<string, React.ReactNode> = {
    Terminal: <Terminal className="w-8 h-8 text-[#3B82F6]" />,
    Globe: <Globe className="w-8 h-8 text-[#3B82F6]" />,
    Network: <Network className="w-8 h-8 text-[#3B82F6]" />,
    Palette: <Palette className="w-8 h-8 text-[#3B82F6]" />,
  };

  return (
    <>
      <PageHeader
        badge={service.shortTitle}
        title={service.title}
        description={service.heroDescription}
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button
            href="/contact"
            variant="primary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Inquire About This Service
          </Button>
          <Button
            href="/process"
            variant="secondary"
            size="md"
          >
            Review Development Process
          </Button>
        </div>
      </PageHeader>

      {/* Overview & Key Benefits */}
      <SectionContainer variant="dark">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#111C31] border border-[#25334A] shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-[#2563EB]/15 border border-[#25334A] flex items-center justify-center">
                {iconMap[service.iconName] || <Terminal className="w-8 h-8 text-[#3B82F6]" />}
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                  Executive Summary
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  {service.tagline}
                </h2>
              </div>
            </div>
            <p className="text-base sm:text-lg text-[#A8B5C9] leading-relaxed">
              {service.overview}
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#F8FAFC] mb-6">
              Core Strategic Advantages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.keyBenefits.map((benefit, i) => (
                <Card key={i} variant="default" glow={true} className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-[#3B82F6] shrink-0" />
                    <h4 className="text-base font-bold text-[#F8FAFC]">
                      {benefit.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#A8B5C9] leading-relaxed pl-7">
                    {benefit.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* Deep Capabilities Breakdown (Light contrast section) */}
      <SectionContainer variant="light">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full border border-[#2563EB]/20 mb-3">
              Capabilities In Depth
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
              What We Build & Deliver
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Every module is architected with test coverage, clean documentation, and clear extension points.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.capabilities.map((cap, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed mb-4">
                    {cap.description}
                  </p>
                  <ul className="space-y-2 border-t border-slate-100 pt-4">
                    {cap.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-[#0F172A]">
                        <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Technology Stack & Deliverables */}
      <SectionContainer variant="dark-secondary">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="blue">Architecture & Tech Stack</Badge>
            <h3 className="text-2xl font-bold text-[#F8FAFC]">
              Proven Technologies for Enterprise Durability
            </h3>
            <p className="text-sm text-[#A8B5C9] leading-relaxed">
              We select established, actively maintained tooling that guarantees team velocity,
              wide developer ecosystem support, and zero proprietary lock-in.
            </p>

            <div className="space-y-4 pt-2">
              {service.techStack.map((stack, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#111C31] border border-[#25334A]">
                  <span className="text-xs font-semibold text-[#60A5FA] block mb-2">
                    {stack.category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {stack.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[#080F20] text-[#F8FAFC] border border-[#25334A]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <Badge variant="blue">Project Deliverables</Badge>
            <h3 className="text-2xl font-bold text-[#F8FAFC]">
              What You Receive Upon Completion
            </h3>
            <p className="text-sm text-[#A8B5C9] leading-relaxed">
              Every deliverable is handed over with complete intellectual property rights,
              git history, deployment documentation, and administrative controls.
            </p>

            <ul className="space-y-3 pt-2">
              {service.deliverables.map((item, i) => (
                <li
                  key={i}
                  className="p-4 rounded-xl bg-[#111C31] border border-[#25334A] flex items-start gap-3"
                >
                  <ShieldCheck className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#F8FAFC] font-medium leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionContainer>

      {/* Frequently Asked Questions */}
      <SectionContainer variant="dark">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="blue">Common Questions</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] tracking-tight mt-3">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, i) => {
              const isOpen = openFaq === i;

              return (
                <div
                  key={i}
                  className="rounded-xl bg-[#111C31] border border-[#25334A] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-[#F8FAFC] hover:text-[#60A5FA] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#3B82F6] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#A8B5C9] leading-relaxed border-t border-[#25334A]/50 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </SectionContainer>

      <CtaBanner />
    </>
  );
}
