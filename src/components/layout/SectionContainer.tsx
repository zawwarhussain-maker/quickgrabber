import React from "react";
import { cn } from "@/lib/utils";

interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "dark" | "dark-secondary" | "light";
  withPattern?: boolean;
  withGlow?: boolean;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}

export function SectionContainer({
  children,
  variant = "dark",
  withPattern = false,
  withGlow = false,
  maxWidth = "xl",
  className,
  ...props
}: SectionContainerProps) {
  const variantStyles = {
    dark: "bg-[#080F20] text-[#F8FAFC]",
    "dark-secondary": "bg-[#0D1729] text-[#F8FAFC]",
    light: "bg-[#F5F8FC] text-[#0F172A]",
  };

  const maxWidthStyles = {
    sm: "max-w-3xl",
    md: "max-w-4xl",
    lg: "max-w-5xl",
    xl: "max-w-7xl",
    full: "max-w-full",
  };

  return (
    <section
      className={cn(
        "relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden",
        variantStyles[variant],
        withPattern && "bg-grid-pattern",
        className
      )}
      {...props}
    >
      {withGlow && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-72 bg-[#2563EB]/10 blur-3xl pointer-events-none -z-10" />
      )}
      <div className={cn("mx-auto w-full", maxWidthStyles[maxWidth])}>
        {children}
      </div>
    </section>
  );
}
