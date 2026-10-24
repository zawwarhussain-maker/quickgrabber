import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/services";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

const service = SERVICES_DATA["web-application-development"];

export const metadata: Metadata = {
  title: service.title,
  description: service.heroDescription,
};

export default function WebAppDevelopmentPage() {
  if (!service) return notFound();
  return <ServiceDetailView service={service} />;
}
