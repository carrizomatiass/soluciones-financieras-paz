declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Cada click a WhatsApp es una conversión. Si el sitio tiene Meta Pixel o
 * GA4 cargado, esto manda el evento; si no, no hace nada (no-op seguro).
 */
export function trackWhatsAppClick(location: string) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "Contact", { content_name: `whatsapp_${location}` });
  window.gtag?.("event", "click_whatsapp", { location });
}

/**
 * El valor real del widget de FAQ no es "ahorrar un click", es saber qué le
 * preguntan al negocio antes de convertir. Trackear cada chip clickeado da un
 * ranking de las dudas más frecuentes para ajustar precios/condiciones/copy.
 */
export function trackFaqChipClick(pregunta: string, categoria: string) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "faq_widget_click", { pregunta, categoria });
}
