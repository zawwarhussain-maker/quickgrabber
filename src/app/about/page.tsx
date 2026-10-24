import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Code2, Users, Rocket, Target, CheckCircle2, ArrowRight, Building, Award, Terminal } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/home/CtaBanner";
import { COMPANY_INFO, VALUE_PROPOSITIONS } from "@/data/company";

export const metadata: Metadata = {
  title: `About ${COMPANY_INFO.name}`,
  description:
    "Learn about QUICKGRABBER LLC, our engineering philosophy, mission, and how we build practical, scalable software for modern organizations.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Us"
        title="We Build Software Assets That Drive Business Growth"
        description="QUICKGRABBER LLC was founded to offer businesses a better way to build custom software—combining elite technical architecture with transparent, direct communication."
      >
        <Button
          href="/contact"
          variant="primary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          Talk to Our Engineering Team
        </Button>
      </PageHeader>

      {/* Mission & Background */}
      <SectionContainer variant="dark">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <Badge variant="blue">Our Identity</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC]">
                Pragmatic Engineers, Not Inflexible Agencies
              </h2>
              <p className="text-sm sm:text-base text-[#A8B5C9] leading-relaxed">
                Traditional software agencies frequently inflate project overhead, introduce layers
                of non-technical intermediaries, and push proprietary frameworks that lock you in.
              </p>
              <p className="text-sm sm:text-base text-[#A8B5C9] leading-relaxed">
                QUICKGRABBER LLC takes the opposite approach. We are senior software architects and
                full-stack engineers who collaborate directly with your leadership and domain
                experts. We build with open, modern standards like Next.js, TypeScript, and cloud-native
                microservices that give you complete long-term control.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#111C31] border border-[#25334A] space-y-6">
              <h3 className="text-lg font-bold text-[#F8FAFC] border-b border-[#25334A] pb-3">
                Company Details
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs text-[#718096] block uppercase tracking-wider">
                    Legal Name
                  </span>
                  <span className="font-semibold text-[#F8FAFC]">{COMPANY_INFO.legalName}</span>
                </div>
                <div>
                  <span className="text-xs text-[#718096] block uppercase tracking-wider">
                    Core Specialization
                  </span>
                  <span className="font-semibold text-[#F8FAFC]">
                    Custom Software & Web Application Development
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#718096] block uppercase tracking-wider">
                    Response SLA
                  </span>
                  <span className="font-semibold text-[#60A5FA]">
                    {COMPANY_INFO.slaResponseTime}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#718096] block uppercase tracking-wider">
                    Headquarters Placeholder
                  </span>
                  <span className="text-xs text-[#A8B5C9]">
                    {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* Core Engineering Values (Light contrast section) */}
      <SectionContainer variant="light">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full border border-[#2563EB]/20 mb-3">
              Our Principles
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
              What Sets QUICKGRABBER Apart
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              How our architectural mindset translates into tangible business advantages for your team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUE_PROPOSITIONS.map((prop, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2563EB] font-bold text-sm mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Client Transparency & Code Governance */}
      <SectionContainer variant="dark-secondary">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="blue">Operational Governance</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC]">
            Complete Operational Transparency
          </h2>
          <p className="text-base text-[#A8B5C9] max-w-2xl mx-auto leading-relaxed">
            We operate with zero ambiguity. Throughout every sprint, you have continuous visibility
            into git commits, live staging builds, sprint burndowns, and milestone budgets.
          </p>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <Card variant="default" className="p-6">
              <h4 className="text-base font-bold text-[#F8FAFC] mb-2">
                1. Git Repositories
              </h4>
              <p className="text-xs text-[#A8B5C9] leading-relaxed">
                Source code is hosted directly in your organization&apos;s GitHub or GitLab with complete commit history.
              </p>
            </Card>

            <Card variant="default" className="p-6">
              <h4 className="text-base font-bold text-[#F8FAFC] mb-2">
                2. Live Previews
              </h4>
              <p className="text-xs text-[#A8B5C9] leading-relaxed">
                Automated ephemeral preview environments for every pull request, allowing your team to test features early.
              </p>
            </Card>

            <Card variant="default" className="p-6">
              <h4 className="text-base font-bold text-[#F8FAFC] mb-2">
                3. Milestone Billing
              </h4>
              <p className="text-xs text-[#A8B5C9] leading-relaxed">
                Transparent milestone-based invoices tied to approved deliverables, never mysterious hourly bloat.
              </p>
            </Card>
          </div>
        </div>
      </SectionContainer>

      <CtaBanner />
    </>
  );
}
