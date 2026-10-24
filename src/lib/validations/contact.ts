import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Please provide your full name (at least 2 characters)." })
    .max(80, { message: "Name is too long." }),
  email: z
    .string()
    .email({ message: "Please enter a valid business email address." }),
  company: z
    .string()
    .max(100, { message: "Company name is too long." })
    .optional()
    .or(z.literal("")),
  serviceType: z.enum(
    [
      "custom-software-development",
      "web-application-development",
      "api-integration",
      "ui-ux-design",
      "mvp-development",
      "consulting-architecture",
      "other",
    ],
    {
      errorMap: () => ({ message: "Please select a service category." }),
    }
  ),
  timeline: z.enum(
    ["immediate", "1-3-months", "3-6-months", "flexible", "exploring"],
    {
      errorMap: () => ({ message: "Please select an estimated timeframe." }),
    }
  ),
  budgetRange: z.enum(
    ["under-15k", "15k-30k", "30k-60k", "60k-plus", "undecided"],
    {
      errorMap: () => ({ message: "Please select a budget range." }),
    }
  ),
  message: z
    .string()
    .min(15, {
      message: "Please share brief context about your goals or requirements (at least 15 characters).",
    })
    .max(3000, { message: "Message cannot exceed 3,000 characters." }),
  // Anti-bot honeypot field. If filled, request is silently discarded or rejected.
  website_url_hp: z.string().max(0, { message: "Bot detected" }).optional().or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
