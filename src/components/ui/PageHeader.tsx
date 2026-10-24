import React from "react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  badge?: string;
  title: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  badge,
  title,
  description,
  className,
  children,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative pt-32 pb-16 md:pt-40 md:pb-20 bg-[#080F20] text-center overflow-hidden border-b border-[#25334A]/80",
        className
      )}
    >
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 bg-[#2563EB]/15 blur-3xl pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {badge && (
          <div className="mb-4">
            <Badge variant="blue">{badge}</Badge>
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F8FAFC] tracking-tight leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg md:text-xl text-[#A8B5C9] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        {children && <div className="mt-8 flex justify-center gap-4">{children}</div>}
      </div>
    </div>
  );
}
