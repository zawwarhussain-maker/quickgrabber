import React from "react";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { MethodologySection } from "@/components/home/MethodologySection";
import { AudienceSection } from "@/components/home/AudienceSection";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <MethodologySection />
      <AudienceSection />
      <ProcessPreview />
      <CtaBanner />
    </>
  );
}
