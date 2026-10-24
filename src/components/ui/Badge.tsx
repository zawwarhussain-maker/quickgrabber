import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "cyan" | "outline" | "subtle";
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
}

export function Badge({
  children,
  variant = "blue",
  size = "md",
  className,
  icon,
}: BadgeProps) {
  const variantStyles = {
    blue: "bg-[#2563EB]/15 text-[#60A5FA] border-[#2563EB]/35 shadow-[0_0_12px_rgba(37,99,235,0.15)]",
    cyan: "bg-[#60A5FA]/15 text-[#93C5FD] border-[#60A5FA]/30",
    outline: "bg-transparent text-[#A8B5C9] border-[#25334A]",
    subtle: "bg-[#111C31] text-[#F8FAFC] border-[#25334A]",
  };

  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5 gap-1",
    md: "text-xs px-3 py-1 gap-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full border tracking-wide select-none transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
}
