"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { contactFormSchema, ContactFormData } from "@/lib/validations/contact";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      serviceType: "custom-software-development",
      timeline: "1-3-months",
      budgetRange: "15k-30k",
      message: "",
      website_url_hp: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit inquiry. Please try again.");
      }

      setStatus("success");
      reset();
    } catch (err: unknown) {
      setStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("An unexpected error occurred. Please reach out to us directly.");
      }
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-[#10B981]/40 bg-[#111C31] p-8 sm:p-10 text-center shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-[#F8FAFC]">
          Inquiry Successfully Received
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[#A8B5C9] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to QUICKGRABBER LLC. A senior engineer will review your
          project specifications and respond within 24 business hours.
        </p>
        <div className="mt-6 pt-6 border-t border-[#25334A]/80">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-semibold text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
          >
            Send another inquiry &rarr;
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-[#25334A] bg-[#111C31] p-6 sm:p-10 shadow-2xl space-y-6"
      noValidate
    >
      {/* Honeypot for spam detection - hidden from users */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website_url_hp")}
        />
      </div>

      {status === "error" && (
        <div className="p-4 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-start gap-3 text-sm text-[#EF4444]">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Unable to submit inquiry</p>
            <p className="mt-0.5 text-xs text-[#EF4444]/90">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-2"
          >
            Full Name <span className="text-[#3B82F6]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Jane Doe"
            {...register("fullName")}
            className="w-full px-4 py-2.5 rounded-lg bg-[#080F20] border border-[#25334A] text-[#F8FAFC] placeholder-[#718096] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#EF4444]">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-2"
          >
            Business Email <span className="text-[#3B82F6]">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="jane@company.com"
            {...register("email")}
            className="w-full px-4 py-2.5 rounded-lg bg-[#080F20] border border-[#25334A] text-[#F8FAFC] placeholder-[#718096] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#EF4444]">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Row 2: Company & Service Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-2"
          >
            Company / Organization (Optional)
          </label>
          <input
            id="company"
            type="text"
            placeholder="Acme Technologies"
            {...register("company")}
            className="w-full px-4 py-2.5 rounded-lg bg-[#080F20] border border-[#25334A] text-[#F8FAFC] placeholder-[#718096] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
          />
          {errors.company && (
            <p className="mt-1.5 text-xs text-[#EF4444]">{errors.company.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceType"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-2"
          >
            Service Required <span className="text-[#3B82F6]">*</span>
          </label>
          <select
            id="serviceType"
            {...register("serviceType")}
            className="w-full px-4 py-2.5 rounded-lg bg-[#080F20] border border-[#25334A] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
          >
            <option value="custom-software-development">Custom Software Development</option>
            <option value="web-application-development">Web Application Development</option>
            <option value="api-integration">API Development & Integration</option>
            <option value="ui-ux-design">UI/UX Design for Software</option>
            <option value="mvp-development">MVP / SaaS Engineering</option>
            <option value="consulting-architecture">Technical Architecture & Consulting</option>
            <option value="other">Other / Mixed Requirements</option>
          </select>
          {errors.serviceType && (
            <p className="mt-1.5 text-xs text-[#EF4444]">{errors.serviceType.message}</p>
          )}
        </div>
      </div>

      {/* Row 3: Timeline & Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="timeline"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-2"
          >
            Desired Kickoff / Timeline <span className="text-[#3B82F6]">*</span>
          </label>
          <select
            id="timeline"
            {...register("timeline")}
            className="w-full px-4 py-2.5 rounded-lg bg-[#080F20] border border-[#25334A] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
          >
            <option value="immediate">Immediate (Next 1–2 weeks)</option>
            <option value="1-3-months">1 to 3 months</option>
            <option value="3-6-months">3 to 6 months</option>
            <option value="flexible">Flexible / Planning phase</option>
            <option value="exploring">Just exploring options</option>
          </select>
          {errors.timeline && (
            <p className="mt-1.5 text-xs text-[#EF4444]">{errors.timeline.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="budgetRange"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-2"
          >
            Estimated Budget <span className="text-[#3B82F6]">*</span>
          </label>
          <select
            id="budgetRange"
            {...register("budgetRange")}
            className="w-full px-4 py-2.5 rounded-lg bg-[#080F20] border border-[#25334A] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
          >
            <option value="under-15k">Under $15,000</option>
            <option value="15k-30k">$15,000 – $30,000</option>
            <option value="30k-60k">$30,000 – $60,000</option>
            <option value="60k-plus">$60,000+</option>
            <option value="undecided">To be determined through scoping</option>
          </select>
          {errors.budgetRange && (
            <p className="mt-1.5 text-xs text-[#EF4444]">{errors.budgetRange.message}</p>
          )}
        </div>
      </div>

      {/* Row 4: Project Scope Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-2"
        >
          Project Scope & Objectives <span className="text-[#3B82F6]">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Briefly describe what you're looking to build, any key workflows or current challenges, and any target deadlines..."
          {...register("message")}
          className="w-full px-4 py-3 rounded-lg bg-[#080F20] border border-[#25334A] text-[#F8FAFC] placeholder-[#718096] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors resize-y"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#EF4444]">{errors.message.message}</p>
        )}
      </div>

      {/* Submit button */}
      <div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={status === "submitting"}
          className="w-full justify-center"
          icon={<Send className="w-4 h-4" />}
        >
          {status === "submitting" ? "Sending Proposal Request..." : "Submit Project Inquiry"}
        </Button>
      </div>

      <p className="text-center text-xs text-[#718096]">
        Guaranteed response within 24 business hours. We treat all project details with strict confidentiality.
      </p>
    </form>
  );
}
