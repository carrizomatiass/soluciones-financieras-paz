import { waLink } from "@/lib/site-config";

/**
 * Click-to-chat de WhatsApp: links wa.me con mensaje precargado.
 * 100% frontend — no requiere WhatsApp Business API ni backend.
 * (Para notificar automáticamente al dueño del negocio cuando entra un
 * lead nuevo, ver src/lib/leads-store.ts — eso sí requiere Business API.)
 */
export const buildWhatsAppLink = waLink;

export const WHATSAPP_MESSAGES = {
  general: "Hola! Vi la web y quería hacer una consulta.",
  antesDeAplicar: "Hola! Tengo dudas sobre el alquiler antes de completar el formulario.",
  vender: "Hola! Quiero cotizar mi moto para vender.",
  footer: "Hola! Te escribo desde la web.",
  moto: (marca: string, modelo: string, cc: number) =>
    `Hola! Me interesa la ${marca} ${modelo}, ${cc}cc, que vi en la web.`,
} as const;
