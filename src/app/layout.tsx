import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_INFO } from "@/data/company";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quickgrabber.com"),
  title: {
    default: `${COMPANY_INFO.name} | Custom Software & Web Application Development`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description:
    "QUICKGRABBER LLC is a modern technology partner specializing in custom software development, high-performance web applications, API integrations, and intuitive UI/UX design.",
  keywords: [
    "custom software development",
    "web application development",
    "API integration",
    "UI/UX software design",
    "Next.js engineering",
    "SaaS MVP development",
    "workflow automation",
    "QUICKGRABBER LLC",
  ],
  authors: [{ name: COMPANY_INFO.name }],
  creator: COMPANY_INFO.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://quickgrabber.com",
    title: `${COMPANY_INFO.name} | Custom Software & Web Applications`,
    description:
      "Transforming business challenges into practical, scalable digital products and custom software solutions.",
    siteName: COMPANY_INFO.name,
  },
  twitter: {
    card: "summary_large_image",
    title: COMPANY_INFO.name,
    description:
      "Custom software engineering and high-performance web application development.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.name,
    url: "https://quickgrabber.com",
    logo: "https://quickgrabber.com/logo.png",
    description: COMPANY_INFO.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.address.street,
      addressLocality: COMPANY_INFO.address.city,
      addressRegion: COMPANY_INFO.address.state,
      postalCode: COMPANY_INFO.address.postalCode,
      addressCountry: COMPANY_INFO.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY_INFO.phone,
      contactType: "customer service",
      email: COMPANY_INFO.email,
    },
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#080F20] text-[#F8FAFC] antialiased selection:bg-[#2563EB] selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
