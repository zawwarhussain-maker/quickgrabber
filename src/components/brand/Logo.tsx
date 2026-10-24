import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light" | "mark-only";
  size?: "sm" | "md" | "lg";
  className?: string;
  withLink?: boolean;
}

export function Logo({
  variant = "dark",
  size = "md",
  className,
  withLink = true,
}: LogoProps) {
  const isLight = variant === "light";
  const isMarkOnly = variant === "mark-only";

  const sizeClasses = {
    sm: "h-7 text-base tracking-tight",
    md: "h-9 text-lg tracking-tight",
    lg: "h-11 text-xl tracking-tight",
  };

  const markSizes = {
    sm: { width: 24, height: 24 },
    md: { width: 30, height: 30 },
    lg: { width: 38, height: 38 },
  };

  const mark = (
    <svg
      width={markSizes[size].width}
      height={markSizes[size].height}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="qg-blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="qg-accent-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      {/* Outer subtle boundary frame */}
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="9"
        fill="#111C31"
        stroke="#25334A"
        strokeWidth="1.5"
      />
      {/* Left primary angled chevron: represents speed & acquisition ("Grab") */}
      <path
        d="M12 11L22 20L12 29"
        stroke="url(#qg-blue-gradient)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right connected fast-forward chevron: represents delivery & engineering */}
      <path
        d="M20 11L30 20L20 29"
        stroke="url(#qg-accent-gradient)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central digital connection node */}
      <circle cx="20" cy="20" r="2.5" fill="#60A5FA" />
    </svg>
  );

  const content = (
    <div
      className={cn(
        "group inline-flex items-center gap-2.5 font-bold select-none",
        sizeClasses[size],
        className
      )}
    >
      {mark}
      {!isMarkOnly && (
        <span className="flex items-center gap-1 font-extrabold tracking-tight">
          <span
            className={cn(
              "transition-colors duration-200",
              isLight ? "text-[#0F172A]" : "text-[#F8FAFC]"
            )}
          >
            QUICK
          </span>
          <span className="text-[#3B82F6] font-black">GRABBER</span>
          <span
            className={cn(
              "text-[10px] font-semibold tracking-widest uppercase ml-1 px-1.5 py-0.5 rounded border",
              isLight
                ? "text-slate-500 border-slate-300 bg-slate-100"
                : "text-[#60A5FA] border-[#25334A] bg-[#111C31]"
            )}
          >
            LLC
          </span>
        </span>
      )}
    </div>
  );

  if (withLink) {
    return (
      <Link
        href="/"
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md transition-opacity hover:opacity-90"
        aria-label="QUICKGRABBER LLC - Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
