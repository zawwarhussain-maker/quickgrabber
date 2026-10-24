import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { COMPANY_INFO } from "@/data/company";
import { FOOTER_NAVIGATION } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080F20] text-[#A8B5C9] border-t border-[#25334A] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#25334A]/80">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" variant="dark" />
            <p className="text-sm text-[#A8B5C9] max-w-sm leading-relaxed mt-3">
              {COMPANY_INFO.description}
            </p>
            <div className="pt-2 space-y-2 text-xs text-[#718096]">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>{COMPANY_INFO.operatingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>{COMPANY_INFO.slaResponseTime}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Engineering Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAVIGATION.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#60A5FA] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company & Process */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAVIGATION.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#60A5FA] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Inquiries */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2 hover:text-[#60A5FA] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span className="truncate">{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-2 hover:text-[#60A5FA] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs leading-relaxed text-[#718096]">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city},{" "}
                  {COMPANY_INFO.address.state} {COMPANY_INFO.address.postalCode}
                </span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-[#25334A]/50">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] hover:text-[#93C5FD]"
              >
                <span>Request Project Proposal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#718096] gap-4">
          <div>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved. Built with Next.js & TypeScript.
          </div>
          <div className="flex items-center gap-6">
            <span>Enterprise SLA</span>
            <span>NDA Protected</span>
            <span>100% Client IP Ownership</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
