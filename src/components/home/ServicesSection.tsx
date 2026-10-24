import React from "react";
import Link from "next/link";
import { Terminal, Globe, Network, Palette, ArrowRight, Check } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SERVICES_LIST } from "@/data/services";

export function ServicesSection() {
  const iconMap: Record<string, React.ReactNode> = {
    Terminal: <Terminal className="w-6 h-6 text-[#3B82F6]" />,
    Globe: <Globe className="w-6 h-6 text-[#3B82F6]" />,
    Network: <Network className="w-6 h-6 text-[#3B82F6]" />,
    Palette: <Palette className="w-6 h-6 text-[#3B82F6]" />,
  };

  return (
    <SectionContainer variant="dark-secondary" withPattern={true} id="services">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="blue">Our Core Capabilities</Badge>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight mt-3">
          Specialized Software Engineering Services
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#A8B5C9] leading-relaxed">
          From full-cycle custom application builds to high-availability APIs and user
          experience systems, we build software designed for commercial resilience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {SERVICES_LIST.map((service) => (
          <Card
            key={service.slug}
            variant="default"
            glow={true}
            className="flex flex-col justify-between group p-8"
          >
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {iconMap[service.iconName] || <Terminal className="w-6 h-6 text-[#3B82F6]" />}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors">
                {service.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#A8B5C9] leading-relaxed">
                {service.tagline}
              </p>

              {/* Top capabilities preview */}
              <ul className="mt-6 space-y-2.5 border-t border-[#25334A]/80 pt-6 text-sm text-[#F8FAFC]">
                {service.keyBenefits.slice(0, 3).map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#A8B5C9]">
                      <strong className="text-[#F8FAFC] font-semibold">{benefit.title}:</strong>{" "}
                      {benefit.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#25334A]/60 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718096]">
                Production Ready
              </span>
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#60A5FA] group-hover:text-[#93C5FD] transition-colors"
              >
                <span>View Service Details</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </SectionContainer>
  );
}
