"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export default function FloatingWhatsAppButton() {
  const pathname = usePathname();
  const whatsappUrl = generateWhatsAppUrl({ type: "general" });

  // Suppress button on contact page to avoid duplicate CTAs
  if (pathname === "/contact" || whatsappUrl === "#") {
    return null;
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-[calc(1rem+var(--consent-h,0px))] right-4 sm:bottom-[calc(1.5rem+var(--consent-h,0px))] sm:right-6 z-40 flex items-center justify-center",
        "h-12 w-12 sm:h-14 sm:w-14 rounded-full",
        "motion-launcher motion-whatsapp bg-[#25D366] text-white shadow-lg hover:bg-[#128C7E]",
        "focus-visible:outline",
        // The property page's bottom bar has its own WhatsApp button; this one would cover "Site Visit".
        pathname.startsWith("/properties/") && "max-lg:hidden"
      )}
      aria-label="Enquire on WhatsApp (opens in a new tab)"
    >
      <span aria-hidden="true" className="motion-launcher-pulse" />
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
