import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "light" | "elevated" | "flat";
  glow?: boolean;
}

export function Card({
  children,
  variant = "default",
  glow = false,
  className,
  ...props
}: CardProps) {
  const variantStyles = {
    default: "bg-[#111C31] border border-[#25334A] text-[#F8FAFC]",
    light:
      "bg-white border border-slate-200 text-[#0F172A] shadow-sm hover:shadow-md transition-shadow",
    elevated:
      "bg-[#111C31] border border-[#25334A] shadow-card hover:border-[#3B82F6]/50 transition-colors",
    flat: "bg-[#0D1729] border border-[#25334A]/60",
  };

  return (
    <div
      className={cn(
        "rounded-xl p-6 transition-all duration-200",
        variantStyles[variant],
        glow && "hover:border-[#3B82F6] hover:shadow-glow",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
