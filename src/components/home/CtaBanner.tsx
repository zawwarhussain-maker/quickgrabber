import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/data/company";

export function CtaBanner() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#080F20] overflow-hidden border-t border-[#25334A]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-80 bg-[#2563EB]/15 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto rounded-2xl bg-gradient-to-b from-[#111C31] to-[#0D1729] border border-[#25334A] p-8 sm:p-12 md:p-16 text-center relative shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-xs font-semibold text-[#60A5FA] mb-6">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Ready to Build?</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F8FAFC] tracking-tight max-w-2xl mx-auto leading-tight">
          Let&apos;s Transform Your Business Vision Into High-Impact Software.
        </h2>

        <p className="mt-4 text-base sm:text-lg text-[#A8B5C9] max-w-2xl mx-auto leading-relaxed">
          Schedule a technical consultation with our engineering team. We&apos;ll discuss your
          architecture, scope out realistic milestones, and provide actionable technical guidance.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
            className="w-full sm:w-auto"
          >
            Start Project Consultation
          </Button>
          <Button
            href="/process"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            How We Work
          </Button>
        </div>

        <div className="mt-10 pt-6 border-t border-[#25334A]/60 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#718096]">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Response within 24 business hours</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Mutual Non-Disclosure Agreement standard</span>
          </div>
        </div>
      </div>
    </section>
  );
}
