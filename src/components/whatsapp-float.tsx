"use client";

import { usePathname } from "next/navigation";
import { SiWhatsapp } from "react-icons/si";

import { siteConfig } from "@/lib/site-config";

export function WhatsAppFloat() {
  const isEnglish = usePathname()?.startsWith("/en");
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isEnglish ? "Contact us on WhatsApp" : "Contactanos por WhatsApp"}
      title={isEnglish ? "Contact us on WhatsApp" : "Contactanos por WhatsApp"}
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110 hover:bg-[#1ebe5d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <SiWhatsapp className="size-7" aria-hidden="true" />
    </a>
  );
}
