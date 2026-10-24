"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-[#080F20]/90 backdrop-blur-md border-[#25334A] py-3 shadow-lg"
          : "bg-[#080F20]/60 backdrop-blur-sm border-[#25334A]/40 py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Logo size="md" variant="dark" />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-md transition-colors",
                        isActive
                          ? "text-[#60A5FA] bg-[#111C31]"
                          : "text-[#A8B5C9] hover:text-[#F8FAFC] hover:bg-[#111C31]/50"
                      )}
                      aria-expanded={servicesDropdownOpen}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          servicesDropdownOpen ? "rotate-180" : ""
                        )}
                      />
                    </Link>

                    {/* Services Dropdown Menu */}
                    <div
                      className={cn(
                        "absolute top-full left-0 w-80 pt-2 transition-all duration-200",
                        servicesDropdownOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      )}
                    >
                      <div className="p-3 bg-[#111C31] border border-[#25334A] rounded-xl shadow-2xl backdrop-blur-xl">
                        <div className="text-[11px] font-semibold text-[#718096] uppercase tracking-wider px-3 py-1.5 border-b border-[#25334A]/60 mb-1">
                          Core Capabilities
                        </div>
                        <div className="space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "block p-2.5 rounded-lg text-left transition-colors group",
                                pathname === child.href
                                  ? "bg-[#2563EB]/15 text-[#60A5FA]"
                                  : "hover:bg-[#0D1729] text-[#F8FAFC]"
                              )}
                            >
                              <div className="text-sm font-semibold group-hover:text-[#60A5FA] transition-colors">
                                {child.label}
                              </div>
                              <p className="text-xs text-[#A8B5C9] mt-0.5 line-clamp-1">
                                {child.description}
                              </p>
                            </Link>
                          ))}
                        </div>
                        <div className="pt-2 mt-2 border-t border-[#25334A]/60">
                          <Link
                            href="/services"
                            className="inline-flex items-center justify-between w-full px-3 py-1.5 text-xs font-semibold text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
                          >
                            <span>Explore all services</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "px-3.5 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "text-[#60A5FA] bg-[#111C31]"
                      : "text-[#A8B5C9] hover:text-[#F8FAFC] hover:bg-[#111C31]/50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Start a Project
            </Button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#A8B5C9] hover:text-white hover:bg-[#111C31] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#25334A] bg-[#080F20]/95 backdrop-blur-xl px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {MAIN_NAVIGATION.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="py-2">
                    <div className="text-xs font-semibold text-[#718096] uppercase tracking-wider px-3 mb-1">
                      {item.label}
                    </div>
                    <div className="space-y-1 pl-2">
                      <Link
                        href="/services"
                        className={cn(
                          "block px-3 py-2 text-sm font-medium rounded-md",
                          pathname === "/services"
                            ? "text-[#60A5FA] bg-[#111C31]"
                            : "text-[#F8FAFC] hover:bg-[#111C31]/70"
                        )}
                      >
                        All Services Overview
                      </Link>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block px-3 py-2 text-sm rounded-md",
                            pathname === child.href
                              ? "text-[#60A5FA] bg-[#111C31] font-semibold"
                              : "text-[#A8B5C9] hover:text-[#F8FAFC] hover:bg-[#111C31]/50"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "block px-3 py-2.5 text-base font-medium rounded-lg",
                    isActive
                      ? "text-[#60A5FA] bg-[#111C31]"
                      : "text-[#F8FAFC] hover:bg-[#111C31]/60"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-[#25334A]">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full justify-center"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Start a Project
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
