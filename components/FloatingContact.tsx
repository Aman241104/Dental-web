"use client";

import { Phone } from "lucide-react";
import { TEL_LINK, WHATSAPP_LINK, trackConversion } from "@/lib/contact";

export function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.41 9.41 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2.01.52 3.97 1.52 5.69L.56 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.38h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.05z" />
    </svg>
  );
}

// Visible on every page: sticky bottom bar on mobile, floating buttons on desktop.
export default function FloatingContact() {
  return (
    <>
      {/* Mobile bottom bar */}
      <div
        className="md:hidden fixed inset-x-0 bottom-0 z-[90] grid grid-cols-2 gap-2 bg-white/95 backdrop-blur-md border-t border-navy/10 px-3 pt-2"
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={TEL_LINK}
          onClick={() => trackConversion("phone_click", "mobile_bar")}
          className="flex items-center justify-center gap-2 rounded-full bg-navy text-white py-3.5 font-semibold text-base active:scale-[0.97] transition-transform"
        >
          <Phone size={20} /> Call Now
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("whatsapp_click", "mobile_bar")}
          className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white py-3.5 font-semibold text-base active:scale-[0.97] transition-transform"
        >
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
      {/* Spacer so the bar never covers the footer on mobile */}
      <div className="md:hidden h-20" aria-hidden="true" />

      {/* Desktop floating buttons */}
      <div className="hidden md:flex fixed right-6 bottom-6 z-[90] flex-col gap-3">
        <a
          href={TEL_LINK}
          onClick={() => trackConversion("phone_click", "floating")}
          aria-label="Call Chahana Dental Studio"
          className="w-14 h-14 rounded-full bg-navy text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
        >
          <Phone size={24} />
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("whatsapp_click", "floating")}
          aria-label="Chat on WhatsApp"
          className="w-16 h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:scale-105 transition-transform"
        >
          <WhatsAppIcon size={32} />
        </a>
      </div>
    </>
  );
}
