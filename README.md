# Soluciones Financieras Paz — implementación del spec técnico

Implementación en Next.js (App Router) + TypeScript + Tailwind CSS del documento
[`elreydel110spectecnico.md`](./elreydel110spectecnico.md): un sitio de generación de leads
para un negocio de alquiler, venta y compra de motos 110cc en San Miguel de Tucumán y
alrededores, con **3 funnels** en rutas reales (`/alquiler`, `/comprar`, `/vender`) en vez de
una sola vista con estado en memoria.

> El nombre "Soluciones Financieras Paz", los colores, precios y número de WhatsApp son
> **contenido placeholder** listo para reemplazar por los datos reales del cliente final — ver
> sección "Rebranding" más abajo. Las fotos del catálogo de Corven Energy 110 y Keller 110 sí
> son reales (provistas por el cliente) — ver nota en "Imágenes del catálogo".

## Correr el proyecto

```bash
npm install
cp .env.example .env.local   # y poné el WhatsApp real del cliente
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Qué incluye

- **`/`** — Home con las 3 tarjetas de funnel.
- **`/alquiler`** — Hero, cómo funciona (6 pasos), opción a compra, flota disponible,
  beneficios, requisitos, sobre nosotros, **formulario wizard multi-paso** (~23 campos en 6
  pasos con barra de progreso) y FAQ.
- **`/comprar`** — Hero + stats, cómo funciona, planes de pago (3/6 cuotas), documentación
  necesaria, comparación 0km vs usada, **catálogo** (hoy acotado a la Corven Energy 110 en sus
  4 colores) con cálculo de cuotas y modal de consulta rápida, requisitos previos y FAQ. El
  filtro por cilindrada es data-driven: se calcula de `motosComprar` y se oculta solo si hay
  una única cc, así que basta con agregar motos de otra cilindrada al catálogo para que
  reaparezca sin tocar el componente.
- **`/vender`** — Cotizador simple, controlado por un **feature flag**
  (`siteConfig.funnels.vender.enabled` en [`src/lib/site-config.ts`](./src/lib/site-config.ts)).
  Con el flag en `false` (default) muestra el mensaje "por el momento no compramos motos
  usadas"; en `true` muestra el formulario completo. Así el cliente puede prender/apagar el
  funnel sin tocar código.
- **API routes** (`/api/leads/alquiler`, `/api/leads/comprar`, `/api/leads/vender`): validan
  con Zod y guardan cada lead en `data/leads/*.json` (gitignored). Es un **stub de
  persistencia para desarrollo local** — en producción se reemplaza por un INSERT a la base de
  datos real (ver sección "Próximos pasos").
- **`/privacidad`** y **`/terminos`** — placeholders legales básicos, dado que el formulario
  pide DNI, ingresos y otros datos sensibles.
- **WhatsApp click-to-chat** ([`whatsappctaspec.md`](./whatsappctaspec.md)) —
  [`src/lib/whatsapp.ts`](./src/lib/whatsapp.ts) centraliza los links `wa.me/...` y los mensajes
  precargados por contexto (`WHATSAPP_MESSAGES`), y
  [`WhatsAppCTA`](./src/components/whatsapp/WhatsAppCTA.tsx) es el componente reutilizable
  (con tracking opcional de clicks por ubicación vía `src/lib/analytics.ts`). Aparece en el CTA
  previo al formulario de alquiler, cada tarjeta del catálogo de Comprá, el funnel de Vendé y
  el footer.
- **Widget de FAQ con desvío a WhatsApp** — reemplaza el botón flotante simple (spec vieja) por
  un **deflection bot** 100% frontend
  ([`WhatsAppFaqWidget`](./src/components/whatsapp/WhatsAppFaqWidget.tsx)): al abrirlo muestra
  15 preguntas frecuentes agrupadas por categoría (alquiler/compra/general, banco en
  [`src/lib/data/faq-widget.ts`](./src/lib/data/faq-widget.ts)); tocar un chip muestra la
  respuesta al instante (con **negritas** vía [`RichText`](./src/components/ui/RichText.tsx),
  sin abrir WhatsApp). Solo si el usuario escribe su propia consulta en el textarea (o no
  encuentra su pregunta) se abre WhatsApp — con lo que escribió si hay texto, o con la pregunta
  del chip como contexto si no. El botón final queda deshabilitado hasta que haya algo para
  enviar. Cada chip clickeado trackea `faq_widget_click` (pregunta + categoría) — la idea es
  poder armar después un ranking de las dudas más frecuentes. Accesible (`Esc` cierra, foco
  automático al abrir, `aria-label` en los botones) y responsive (casi todo el ancho en mobile,
  360px fijo en desktop).
- **Preview de link (Open Graph / WhatsApp)** — `metadataBase`, `openGraph` y `twitter` en
  [`layout.tsx`](./src/app/layout.tsx), más una imagen de preview 1200×630 generada con
  `next/og` ([`src/lib/og-image.tsx`](./src/lib/og-image.tsx), expuesta vía las convenciones de
  archivo `opengraph-image.tsx` / `twitter-image.tsx`) con la tipografía, colores y franja del
  sitio. Se arma sola a partir de `siteConfig`, así que cambiar marca/tagline/colores actualiza
  la preview sin tocar el generador. La URL pública sale de `siteConfig.brand.url`
  (`NEXT_PUBLIC_SITE_URL`) — **importante**: si el sitio pasa a un dominio propio hay que
  actualizar esa variable, si no la preview seguirá apuntando a la URL de Vercel.

## Rebranding

Todo el branding vive en un solo archivo: [`src/lib/site-config.ts`](./src/lib/site-config.ts)
(nombre, tagline, CUIT, Instagram, colores). El número de WhatsApp sale de la variable de
entorno `NEXT_PUBLIC_WHATSAPP_NUMBER` (ver `.env.example`) para poder cambiarlo sin redeployar
código. Los colores se inyectan como variables CSS desde `layout.tsx`, así que cambiar la marca
de un cliente a otro no requiere tocar componentes ni Tailwind config.

El catálogo de motos y las preguntas frecuentes están en `src/lib/data/`.

## Imágenes del catálogo

Las fotos de la Corven Energy 110 (blanco/azul/gris/rojo) en `/comprar` están en
[`public/motos/`](./public/motos/) y son fotos reales de producto, descargadas a pedido del
cliente. **Antes de usar este sitio en producción, confirmar que tiene los derechos de uso de
esas fotos** (si son propias del negocio o del fabricante con autorización de reventa) — no son
ilustraciones originales como el resto del sitio. Si se suma una moto sin foto real, sigue
disponible la ilustración SVG genérica en
[`MotoIllustration`](./src/components/comprar/MotoIllustration.tsx) como fallback; el campo
opcional `imagen` en `MotoComprar` (ver `src/lib/types.ts`) controla cuál se muestra.

## Próximos pasos (fuera del alcance de esta entrega, ver sección 6 del spec)

- Reemplazar el stub de `src/lib/leads-store.ts` por persistencia real (SQL Server + EF Core
  en un backend .NET, o la base que se elija).
- Notificaciones automáticas de leads nuevos (WhatsApp Business API / email transaccional) —
  hoy solo hay un `console.log` en cada API route a modo de placeholder.
- Panel de administración para editar motos/precios/disponibilidad sin depender de un deploy.
- Meta Pixel / GA4 y embeds reales de Instagram (hoy son placeholders visuales).
