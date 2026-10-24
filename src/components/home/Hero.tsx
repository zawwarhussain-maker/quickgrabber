import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, ShieldCheck, Terminal, Cpu, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 bg-[#080F20] overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[550px] bg-radial-glow pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Core Positioning & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex justify-center lg:justify-start">
              <Badge variant="blue" icon={<Cpu className="w-3.5 h-3.5 text-[#3B82F6]" />}>
                Custom Software & Web Application Engineering
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#F8FAFC] tracking-tight leading-[1.15]">
              Engineering Practical, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#2563EB]">
                Scalable Digital Products
              </span>{" "}
              for Modern Business.
            </h1>

            <p className="text-base sm:text-lg text-[#A8B5C9] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              QUICKGRABBER LLC is a dedicated technology partner. We turn complex business
              workflows into robust custom software, responsive web applications, and
              high-performance API architectures built for longevity.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Schedule a Consultation
              </Button>
              <Button
                href="/services"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Services
              </Button>
            </div>

            {/* Engineering Trust Pillars (Authentic, No Fabricated Badges) */}
            <div className="pt-6 border-t border-[#25334A]/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F8FAFC]">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>100% Client IP Ownership</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F8FAFC]">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Zero Vendor Lock-in</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F8FAFC] col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Direct Engineer Access</span>
              </div>
            </div>
          </div>

          {/* Right Column: Abstract Geometric Architecture Graphic / Terminal Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-[#2563EB]/40 to-[#60A5FA]/20 blur-xl opacity-75" />

              {/* Software Architecture Terminal Card */}
              <div className="relative rounded-xl border border-[#25334A] bg-[#0D1729] shadow-2xl overflow-hidden">
                {/* Header bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#111C31] border-b border-[#25334A]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#EF4444]/80" />
                    <div className="w-3 h-3 rounded-full bg-[#F59E0B]/80" />
                    <div className="w-3 h-3 rounded-full bg-[#10B981]/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#718096]">
                    <Terminal className="w-3.5 h-3.5 text-[#3B82F6]" />
                    <span>quickgrabber-core.config.ts</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/20">
                    STABLE
                  </span>
                </div>

                {/* Code body */}
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed text-[#F8FAFC] space-y-3">
                  <div className="text-[#718096]">
                    <span className="text-[#60A5FA]">import</span> &#123; createEngine &#125;{" "}
                    <span className="text-[#60A5FA]">from</span>{" "}
                    <span className="text-[#93C5FD]">&quot;@quickgrabber/core&quot;</span>;
                  </div>

                  <div className="text-[#A8B5C9]">
                    <span className="text-[#3B82F6]">export const</span> appConfig = createEngine(&#123;
                  </div>

                  <div className="pl-4 space-y-1 text-xs">
                    <div>
                      <span className="text-[#A8B5C9]">architecture:</span>{" "}
                      <span className="text-[#60A5FA]">&quot;cloud-native&quot;</span>,
                    </div>
                    <div>
                      <span className="text-[#A8B5C9]">performanceTarget:</span>{" "}
                      <span className="text-[#10B981]">&quot;&gt;95 Lighthouse&quot;</span>,
                    </div>
                    <div>
                      <span className="text-[#A8B5C9]">dataIntegrity:</span>{" "}
                      <span className="text-[#60A5FA]">&quot;strict-type-safe&quot;</span>,
                    </div>
                    <div>
                      <span className="text-[#A8B5C9]">security:</span> [
                      <span className="text-[#93C5FD]">&quot;RBAC&quot;</span>,{" "}
                      <span className="text-[#93C5FD]">&quot;OAuth2&quot;</span>,{" "}
                      <span className="text-[#93C5FD]">&quot;Payload-Sign&quot;</span>],
                    </div>
                    <div>
                      <span className="text-[#A8B5C9]">ipOwnership:</span>{" "}
                      <span className="text-[#3B82F6]">1.00</span>, <span className="text-[#718096]">&#47;&#47; 100% Client Owned</span>
                    </div>
                  </div>

                  <div className="text-[#A8B5C9]">&#125;);</div>

                  {/* Dynamic Metric Badges inside mockup */}
                  <div className="pt-3 border-t border-[#25334A]/60 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-[#111C31] border border-[#25334A] text-left">
                      <div className="text-[#718096]">Delivery Model</div>
                      <div className="font-semibold text-[#60A5FA] mt-0.5">Agile 2-Wk Sprints</div>
                    </div>
                    <div className="p-2 rounded bg-[#111C31] border border-[#25334A] text-left">
                      <div className="text-[#718096]">Deployment</div>
                      <div className="font-semibold text-[#10B981] mt-0.5">Automated CI/CD</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
