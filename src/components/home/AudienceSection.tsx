import React from "react";
import Link from "next/link";
import { Rocket, Building2, RefreshCw, LayoutDashboard, ArrowRight, Check } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function AudienceSection() {
  const audiences = [
    {
      icon: <Rocket className="w-6 h-6 text-[#3B82F6]" />,
      title: "Startups & Product Founders",
      challenge: "Need to launch a functional, scalable MVP quickly without sacrificing code quality.",
      solution: "Rapid-velocity Next.js & React builds with clean database architecture that attracts users and investors.",
      link: "/services/web-application-development",
      linkText: "Explore MVP & SaaS Engineering",
    },
    {
      icon: <Building2 className="w-6 h-6 text-[#3B82F6]" />,
      title: "Growing Businesses & SMBs",
      challenge: "Trapped in repetitive manual processes, disconnected spreadsheets, or rigid off-the-shelf software.",
      solution: "Bespoke operations portals, automated data pipelines, and workflow automation systems built for your exact processes.",
      link: "/services/custom-software-development",
      linkText: "Custom Business Systems",
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-[#3B82F6]" />,
      title: "Legacy Modernization Teams",
      challenge: "Fragile, outdated software that creates security risks and blocks business agility.",
      solution: "Low-risk, incremental modernization and API wrapper architectures with zero operational downtime.",
      link: "/services/custom-software-development",
      linkText: "Modernization Strategies",
    },
    {
      icon: <LayoutDashboard className="w-6 h-6 text-[#3B82F6]" />,
      title: "Enterprise Portals & Dashboards",
      challenge: "Scattered data across multiple tools preventing clear visibility and customer self-service.",
      solution: "High-security client and partner portals with real-time dashboards and seamless API integrations.",
      link: "/services/api-integration",
      linkText: "Portal & API Integration",
    },
  ];

  return (
    <SectionContainer variant="dark" id="audiences">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="blue">Who We Partner With</Badge>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight mt-3">
          Engineered for Organizations Ready to Scale
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#A8B5C9] leading-relaxed">
          Whether launching your first SaaS product or replacing decades-old manual systems,
          we tailor our engineering strategy to your specific stage of growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {audiences.map((item, index) => (
          <Card
            key={index}
            variant="default"
            className="p-8 flex flex-col justify-between group hover:border-[#3B82F6]/60 transition-all"
          >
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#2563EB]/15 border border-[#25334A] flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors">
                {item.title}
              </h3>
              
              <div className="mt-4 space-y-3 text-sm">
                <div className="p-3.5 rounded-lg bg-[#080F20]/70 border border-[#25334A]/50">
                  <span className="text-xs font-semibold uppercase text-[#718096] block mb-1">
                    The Challenge
                  </span>
                  <p className="text-[#A8B5C9] leading-relaxed">
                    {item.challenge}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#2563EB]/10 border border-[#2563EB]/20">
                  <span className="text-xs font-semibold uppercase text-[#60A5FA] block mb-1">
                    QuickGrabber Solution
                  </span>
                  <p className="text-[#F8FAFC] leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#25334A]/60">
              <Link
                href={item.link}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
              >
                <span>{item.linkText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </SectionContainer>
  );
}
