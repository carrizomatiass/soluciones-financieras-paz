/**
 * Configuración central del sitio: marca, contacto y feature flags.
 * Placeholder listo para reemplazar por los datos reales del cliente.
 */

export const siteConfig = {
  brand: {
    name: "Soluciones Financieras Paz",
    tagline: "Motos 110cc: alquilá, comprá o vendé sin vueltas",
    cuit: "30-00000000-0",
    razonSocial: "SOLUCIONES FINANCIERAS PAZ S.R.L.",
    domain: "solucionesfinancieraspaz.com.ar",
    // URL pública del deploy — la usan metadataBase y las tags Open Graph
    // (preview de links en WhatsApp/redes). Actualizar si se conecta un dominio propio.
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://soluciones-financieras-paz.vercel.app",
  },
  contacto: {
    // 549 + código de área sin el 0 + número sin el 15, sin "+", sin espacios.
    // Configurable por variable de entorno para no tener que redeployar si el cliente cambia de línea.
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5493811234567",
    instagram: "@solucionesfinancieraspaz",
    instagramUrl: "https://instagram.com/solucionesfinancieraspaz",
    email: "hola@solucionesfinancieraspaz.com.ar",
    zonaCobertura: "San Miguel de Tucumán y alrededores",
  },
  colores: {
    // Paleta San Lorenzo de Almagro (rojo y azul "Cuervo")d
    bg: "#0a0b12",
    surface: "#12141f",
    surfaceAlt: "#181b29",
    border: "#262a3a",
    accent: "#D81920", // rojo San Lorenzo
    accentForeground: "#ffffff",
    accentBlue: "#0B3D91", // azul San Lorenzo
    foreground: "#f5f5f5",
    mutedForeground: "#a3a3b0",
    danger: "#D81920",
  },
  funnels: {
    alquiler: { enabled: true },
    comprar: { enabled: true },
    vender: { enabled: false },
  },
} as const;

export function waLink(mensaje: string) {
  const texto = encodeURIComponent(mensaje);
  return `https://wa.me/${siteConfig.contacto.whatsappNumber}?text=${texto}`;
}
