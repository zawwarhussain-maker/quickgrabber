import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validations/contact";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      endpoint: "/api/contact",
      methods: ["POST"],
      message: "QuickGrabber inquiry API is operational. Submit POST requests to send messages.",
    },
    {
      status: 200,
      headers: {
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
    }
  );
}

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();

    // 1. Validate payload against Zod schema
    const parseResult = contactFormSchema.safeParse(json);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: "Invalid form input. Please verify your data.",
          details: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      fullName,
      email,
      company,
      serviceType,
      timeline,
      budgetRange,
      message,
      website_url_hp,
    } = parseResult.data;

    // 2. Anti-bot honeypot check
    if (website_url_hp && website_url_hp.length > 0) {
      // Silently return success to bot without executing action
      return NextResponse.json({ success: true, message: "Inquiry received." });
    }

    const inquirySummary = {
      timestamp: new Date().toISOString(),
      fullName,
      email,
      company: company || "Not specified",
      serviceType,
      timeline,
      budgetRange,
      message,
    };

    console.info("[QUICKGRABBER CONTACT] New project inquiry received:", inquirySummary);

    // 3. Email dispatch via Resend if API key is present
    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL || "contact@quickgrabber.com";

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);

      const emailHtml = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #2563eb; margin-top: 0;">New QUICKGRABBER Project Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr><td style="padding: 8px 0; font-weight: bold; width: 140px;">Full Name:</td><td>${fullName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Work Email:</td><td><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td>${company || "N/A"}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Service Category:</td><td>${serviceType}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Timeline:</td><td>${timeline}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Budget Range:</td><td>${budgetRange}</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background-color: #f8fafc; border-radius: 6px;">
            <p style="margin: 0; font-weight: bold; margin-bottom: 8px;">Project Scope / Message:</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${message}</p>
          </div>
          <p style="margin-top: 24px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 12px;">
            Sent automatically by QUICKGRABBER LLC web application.
          </p>
        </div>
      `;

      await resend.emails.send({
        from: "QUICKGRABBER Inquiries <onboarding@resend.dev>",
        to: recipientEmail,
        replyTo: email,
        subject: `New Project Inquiry: ${fullName} (${serviceType})`,
        html: emailHtml,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Your project inquiry has been successfully transmitted.",
    });
  } catch (error: unknown) {
    console.error("[QUICKGRABBER CONTACT ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "An error occurred while submitting your inquiry. Please email us directly at contact@quickgrabber.com.",
      },
      { status: 500 }
    );
  }
}
