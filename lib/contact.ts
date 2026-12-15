// Single source of truth for clinic contact + Google Ads conversion tracking.

export const PHONE = "+916353070793";
export const PHONE_DISPLAY = "+91 63530 70793";
export const TEL_LINK = `tel:${PHONE}`;
export const WHATSAPP_LINK = `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(
  "Hello Chahana Dental Studio, I would like to enquire about a dental treatment."
)}`;

// Google Ads: set NEXT_PUBLIC_GADS_ID (AW-XXXXXXXXX) and one conversion label per action
// in Vercel env vars. Events are also pushed to dataLayer so GTM/GA4 can pick them up.
const ADS_ID = process.env.NEXT_PUBLIC_GADS_ID;
const LABELS = {
  whatsapp_click: process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP,
  phone_click: process.env.NEXT_PUBLIC_GADS_LABEL_CALL,
  appointment_form_submit: process.env.NEXT_PUBLIC_GADS_LABEL_FORM,
} as const;

export type ConversionEvent = keyof typeof LABELS;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackConversion(event: ConversionEvent, location: string) {
  if (typeof window === "undefined") return;
  (window.dataLayer ||= []).push({ event, cta_location: location });
  const label = LABELS[event];
  if (ADS_ID && label && window.gtag) {
    // transport_type beacon: the hit still sends while the page navigates to tel:/WhatsApp
    window.gtag("event", "conversion", { send_to: `${ADS_ID}/${label}`, transport_type: "beacon" });
  }
}
