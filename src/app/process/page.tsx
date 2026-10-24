import React from "react";
import { Metadata } from "next";
import { Check, ShieldCheck, Clock, ArrowRight, GitCommit, FileText, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PROCESS_STAGES } from "@/data/process";

export const metadata: Metadata = {
  title: "Development Process & Methodology",
  description:
    "Explore QUICKGRABBER LLC's 6-stage engineering lifecycle. Learn how we deliver scalable custom software with predictable timelines, weekly demos, and transparent milestones.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        badge="Engineered for Predictability"
        title="Our 6-Stage Development Lifecycle"
        description="We eliminate ambiguity through transparent, milestone-driven sprints. You know exactly what is being built, when it will be delivered, and how it will perform."
      >
        <Button
          href="/contact"
          variant="primary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          Discuss Your Project Roadmap
        </Button>
      </PageHeader>

      {/* 6 Stages Process Timeline */}
      <SectionContainer variant="dark-secondary" withPattern={true}>
        <div className="max-w-4xl mx-auto space-y-12">
          {PROCESS_STAGES.map((stage, idx) => (
            <div
              key={stage.number}
              className="relative rounded-2xl bg-[#111C31] border border-[#25334A] p-8 sm:p-10 shadow-xl hover:border-[#3B82F6]/50 transition-all"
            >
              {/* Stage header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#25334A]">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono font-bold text-[#60A5FA] bg-[#2563EB]/20 px-3 py-1 rounded-md border border-[#2563EB]/40">
                    STAGE {stage.number}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#718096] font-semibold">
                    {stage.phase}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A8B5C9] bg-[#080F20] px-3 py-1 rounded-full border border-[#25334A]">
                  <Clock className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span>Estimated: {stage.timeline}</span>
                </div>
              </div>

              <div className="pt-6">
                <h2 className="text-2xl font-bold text-[#F8FAFC]">
                  {stage.title}
                </h2>
                <p className="mt-3 text-base text-[#A8B5C9] leading-relaxed">
                  {stage.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#25334A]/60">
                  {/* Key Activities */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA] mb-3">
                      Key Engineering Activities
                    </h3>
                    <ul className="space-y-2.5">
                      {stage.keyActivities.map((act, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#F8FAFC]">
                          <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Concrete Deliverables */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-3">
                      Milestone Deliverables
                    </h3>
                    <ul className="space-y-2.5">
                      {stage.deliverables.map((del, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#F8FAFC] p-2 rounded bg-[#080F20] border border-[#25334A]/80"
                        >
                          <FileText className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* Risk Mitigation & Guarantees (Light contrast section) */}
      <SectionContainer variant="light">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full border border-[#2563EB]/20">
            De-risking Your Investment
          </span>
          <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
            How We Protect Your Timeline & Budget
          </h2>
          <p className="text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
            Software projects shouldn&apos;t be gambles. We bake risk reduction directly into our
            operational rhythm.
          </p>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="text-base font-bold text-[#0F172A] mb-2">
                Bi-Weekly Demos
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                You test real, clickable code every two weeks. Course-correct immediately before features get fossilized.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="text-base font-bold text-[#0F172A] mb-2">
                Fixed Milestone Scopes
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Clear acceptance criteria tied to each milestone payout. You never pay for unfulfilled specifications.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="text-base font-bold text-[#0F172A] mb-2">
                30-Day Warranty
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                All production launches include a 30-day bug fix warranty to ensure total stabilization and peace of mind.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>

      <CtaBanner />
    </>
  );
}
