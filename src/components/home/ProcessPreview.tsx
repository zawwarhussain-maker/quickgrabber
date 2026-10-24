import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Layers, Code, CheckCircle } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function ProcessPreview() {
  const steps = [
    {
      num: "01",
      title: "Discovery & Scope",
      desc: "We analyze your workflows, clarify technical requirements, and define clear milestone deliverables.",
      icon: <Compass className="w-5 h-5 text-[#3B82F6]" />,
    },
    {
      num: "02",
      title: "Architecture & Design",
      desc: "Schema modeling, API contract specifications, and clickable high-fidelity Figma prototypes.",
      icon: <Layers className="w-5 h-5 text-[#3B82F6]" />,
    },
    {
      num: "03",
      title: "Agile Sprints",
      desc: "Continuous bi-weekly sprints with live staging deployments so you test features as they are coded.",
      icon: <Code className="w-5 h-5 text-[#3B82F6]" />,
    },
    {
      num: "04",
      title: "Audit & Launch",
      desc: "Automated regression testing, Lighthouse performance hardening, and seamless production handover.",
      icon: <CheckCircle className="w-5 h-5 text-[#3B82F6]" />,
    },
  ];

  return (
    <SectionContainer variant="dark-secondary" id="process-preview">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="blue">Our Methodology</Badge>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight mt-3">
          A Transparent, Milestone-Driven Process
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#A8B5C9] leading-relaxed">
          No black boxes or surprise overruns. We operate with complete transparency, regular
          milestone reviews, and continuous access to working code.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="p-6 rounded-xl bg-[#111C31] border border-[#25334A] hover:border-[#3B82F6]/60 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[#60A5FA] bg-[#2563EB]/15 px-2.5 py-1 rounded border border-[#2563EB]/30">
                  {step.num}
                </span>
                <div className="p-2 rounded-lg bg-[#080F20] border border-[#25334A]">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors">
                {step.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#A8B5C9] leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button
          href="/process"
          variant="secondary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          Explore Full 6-Stage Development Lifecycle
        </Button>
      </div>
    </SectionContainer>
  );
}
