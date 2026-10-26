import Link from "next/link";
import { ArrowLeft, Home, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "404 - Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-xl w-full text-center space-y-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#111C31] border border-[#25334A] text-[#3B82F6] shadow-glow">
          <span className="text-3xl font-black">404</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
            Page Not Found
          </h1>
          <p className="text-[#A8B5C9] text-base leading-relaxed">
            The resource or page you are looking for has been moved, removed, or
            does not exist. Please check the URL or return to our homepage.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Button href="/" variant="primary" icon={<Home className="w-4 h-4" />} iconPosition="left">
            Back to Homepage
          </Button>
          <Button href="/services" variant="secondary" icon={<Compass className="w-4 h-4" />} iconPosition="left">
            Explore Services
          </Button>
        </div>
      </div>
    </div>
  );
}
