import React from "react";
import { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, ShieldCheck, CheckCircle2, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { ContactForm } from "@/components/contact/ContactForm";
import { COMPANY_INFO } from "@/data/company";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Contact & Project Inquiries",
  description:
    "Schedule a technical consultation with QUICKGRABBER LLC. Discuss custom software development, web application engineering, or API integration with senior engineers.",
};

export default function ContactPage() {
  const stepsAfterInquiry = [
    {
      num: "01",
      title: "Technical Review",
      desc: "A senior software architect analyzes your project requirements within 24 business hours.",
    },
    {
      num: "02",
      title: "Discovery Call",
      desc: "A focused 30-minute consultation to clarify scope, technical constraints, and priorities.",
    },
    {
      num: "03",
      title: "Proposal & Milestones",
      desc: "You receive a clear architectural outline, fixed milestone roadmap, and budget breakdown.",
    },
  ];

  return (
    <>
      <PageHeader
        badge="Direct Project Inquiry"
        title="Let's Build Something Exceptional Together"
        description="Connect directly with our engineering architects. Tell us about your goals, technical requirements, or operational challenges, and we'll help map the path forward."
      />

      <SectionContainer variant="dark-secondary" withPattern={true}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact & Process Expectations */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA] block mb-2">
                Direct Contact Information
              </span>
              <h2 className="text-2xl font-bold text-[#F8FAFC]">
                Get in Touch with QUICKGRABBER LLC
              </h2>
              <p className="mt-2 text-sm text-[#A8B5C9] leading-relaxed">
                Whether you have an immediate RFP, an early MVP concept, or need an audit of your current
                system architecture, we&apos;re here to assist.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#111C31] border border-[#25334A] flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#2563EB]/15 text-[#3B82F6] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#718096] uppercase tracking-wider block">
                    Email Inquiries
                  </span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-semibold text-[#F8FAFC] hover:text-[#60A5FA] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#111C31] border border-[#25334A] flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#2563EB]/15 text-[#3B82F6] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#718096] uppercase tracking-wider block">
                    Phone / Office
                  </span>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="text-sm font-semibold text-[#F8FAFC] hover:text-[#60A5FA] transition-colors"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#111C31] border border-[#25334A] flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#2563EB]/15 text-[#3B82F6] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#718096] uppercase tracking-wider block">
                    Headquarters (Placeholder)
                  </span>
                  <p className="text-xs text-[#A8B5C9] leading-relaxed">
                    {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city},{" "}
                    {COMPANY_INFO.address.state} {COMPANY_INFO.address.postalCode},{" "}
                    {COMPANY_INFO.address.country}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#111C31] border border-[#25334A] flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#2563EB]/15 text-[#3B82F6] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#718096] uppercase tracking-wider block">
                    Operating Hours & SLA
                  </span>
                  <p className="text-xs text-[#A8B5C9] leading-relaxed">
                    {COMPANY_INFO.operatingHours}
                  </p>
                  <p className="text-xs font-semibold text-[#10B981] mt-0.5">
                    {COMPANY_INFO.slaResponseTime}
                  </p>
                </div>
              </div>
            </div>

            {/* What happens next */}
            <div className="p-6 rounded-xl bg-[#080F20] border border-[#25334A] space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA] block">
                What Happens Next?
              </span>
              <div className="space-y-4">
                {stepsAfterInquiry.map((step) => (
                  <div key={step.num} className="flex items-start gap-3">
                    <span className="text-xs font-mono font-bold text-[#3B82F6] bg-[#111C31] px-2 py-0.5 rounded border border-[#25334A] shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#F8FAFC]">
                        {step.title}
                      </h4>
                      <p className="text-xs text-[#718096] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
