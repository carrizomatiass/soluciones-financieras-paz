"use client";

import { ReactNode } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

interface WhatsAppCTAProps {
  message: string;
  /** Ubicación del CTA para diferenciar conversiones en analítica (floating_button, pre_form, moto_card, footer, etc). */
  location: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function WhatsAppCTA({
  message,
  location,
  children,
  className = "",
  ariaLabel,
}: WhatsAppCTAProps) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackWhatsAppClick(location)}
      className={className}
    >
      {children}
    </a>
  );
}
