---
title: El Rey del 110 — Documento técnico de replicación
subtitle: Análisis de la web original + spec para construir una versión propia para un cliente
fecha: 2026-08-17
---

# 1. Resumen ejecutivo

`elreydel110.com.ar` es una **SPA (single page application)** de generación de leads para un negocio de compra, venta y alquiler de motos 110cc en Buenos Aires. No usa ningún CMS ni page builder detectable (no es WordPress, Webflow, Wix, Framer, Squarespace, ni Next.js/Nuxt con SSR) — todo indica un frontend hecho a medida (React/Vite u equivalente) donde el contenido cambia de "vista" por estado interno de JavaScript, no por rutas de URL reales.

La web tiene **3 funnels** dentro de una sola página: **Alquilá**, **Comprá** y **Vendé**. Cada uno con su propio flujo, su propio formulario/CTA y su propio FAQ. El objetivo del sitio no es "informar", es **calificar leads y empujarlos a WhatsApp**.

Este documento sirve como base para construir una versión propia para otro cliente: mismo tipo de estructura y mecánica de conversión, contenido y diseño 100% originales.

> ⚠️ Importante: el copy, las fotos, los precios, el número de WhatsApp, el Instagram y el CUIT que aparecen en el sitio original son del negocio real (REY DEL 110 S.R.L.). Para un cliente nuevo hay que generar contenido propio — replicar la **estructura y la lógica** está bien, copiar **textos e imágenes literales** no.

---

# 2. Arquitectura observada

| Aspecto | Hallazgo |
|---|---|
| Renderizado | Client-side, sin fingerprint de Next.js/Nuxt (no hay `__next` ni `__nuxt` en el DOM) |
| CMS / builder | Ninguno detectado (WordPress, Webflow, Wix, Framer, Squarespace, Shopify, GHL, ClickFunnels, Typeform, Jotform: todos descartados) |
| Routing | No hay rutas reales por sección. Los botones "Ver alquiler", "Ver motos", "Cotizar" cambian una vista en memoria; el hash de la URL no refleja el estado real |
| Formulario de leads | No existe un `<form>` HTML en el DOM. Son inputs controlados por JS con submit manejado por handler propio (fetch a un backend/webhook no identificable sin enviar una solicitud real) |
| Tracking | Meta Pixel activo (`connect.facebook.net/signals` + `fbevents.js`) |
| Embeds | Instagram Reels vía `instagram.com/embed.js` (script oficial) |
| Conversión | WhatsApp como canal principal — botón flotante fijo + múltiples CTAs "Consultar/Escribinos por WhatsApp" |
| Fuentes | **Anton** (Google Fonts) para títulos de impacto, **Archivo** (Google Fonts) para cuerpo de texto |
| Color base | Fondo `rgb(10,10,10)` (casi negro), acento dorado/amarillo, tarjetas oscuras con borde sutil |
| Panel admin | No detectado. El catálogo de motos y precios parece hardcodeado en el frontend, no traído de una base de datos editable |

**Recomendación de stack para la réplica** (alineado a lo que ya usás):

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS. Next.js te da rutas reales (`/alquiler`, `/comprar`, `/vender`) en vez de estado en memoria — mejor para SEO, analytics y compartir links directos a una sección.
- **Backend:** ASP.NET Core Web API (tu stack fuerte) o Node/Express si preferís mantener todo en TS. Expone endpoints para: recibir leads, servir el catálogo de motos, y (opcional) un panel admin.
- **Base de datos:** SQL Server si el negocio necesita reportes/relaciones (leads, motos, cuotas, estados), o MongoDB si preferís documentos flexibles para el catálogo. Para el volumen de un negocio así, SQL Server con EF Core es más que suficiente y te da mejor consistencia para pagos/cuotas.
- **Notificaciones de leads:** WhatsApp Business API (Twilio o Meta Cloud API) y/o email transaccional (Resend, SendGrid) cuando entra una solicitud nueva.
- **Hosting:** Vercel (frontend Next.js) + Azure App Service o Railway/Render (API .NET) + Azure SQL o SQL Server administrado.

---

# 3. Mapa de páginas y componentes

## 3.1 Estructura de navegación sugerida

```
/                      → Home con las 3 tarjetas (Alquilá / Comprá / Vendé)
/alquiler              → Funnel de alquiler completo
/comprar               → Catálogo + funnel de compra
/vender                → Funnel de venta (cotizador)
```

Cada una con su propio `<head>` (title, meta description, OG tags) — esto también mejora el SEO respecto al original, que al ser todo una sola vista pierde granularidad para indexar.

## 3.2 Funnel "Alquilá"

| Sección | Contenido |
|---|---|
| Hero | Título de impacto + subtítulo + CTA "Aplicar ahora" |
| Cómo funciona | 6 pasos numerados (Aplicás → Validamos → Reservás → Retirás → Pagás por semana → A los 10 meses es tuya) |
| Destacado "opción a compra" | Bloque explicando que a los 10 meses de pagos la moto pasa a ser del cliente |
| Flota disponible | Grid de tarjetas de moto (modelo, cc, año, características, precio semanal, estado "disponible") |
| Beneficios de alquilar | 6 tarjetas (sin seguro, sin patente/trámites, mantenimiento cubierto, cambio si se rompe, sin inversión inicial, sin deuda/crédito) |
| Requisitos | Checklist corto (DNI + edad, licencia categoría A, garante, buen pagador) |
| Quién soy / About | Texto de presentación del dueño + reels de Instagram embebidos |
| Formulario de solicitud | Formulario extenso de calificación (ver sección 4) |
| FAQ | Acordeón con ~11 preguntas frecuentes |
| Footer | Datos legales (razón social, CUIT), redes, WhatsApp |

## 3.3 Funnel "Comprá"

| Sección | Contenido |
|---|---|
| Hero | "Financiación propia, sin banco" + stats rápidas (2 planes, 0 banco, cuotas fijas) |
| Cómo funciona | 4 pasos (Anticipo → Cuotas fijas → Firma de documentación → Te llevás la moto) |
| Planes de pago | 2 tarjetas: plan 3 cuotas / plan 6 cuotas |
| Qué te llevás | Checklist de documentación (formulario 08, verificación policial, título, cédula) |
| 0km vs usada | Comparación de patentamiento |
| Catálogo | Grid filtrable por cilindrada (100/110/125/150cc), cada tarjeta con: foto, color, precio de contado, desglose de anticipo + cuotas para cada plan, botón "Me interesa esta moto" |
| Requisitos previos | Seña, anticipo, cuotas fijas, edad mínima (o garante), sin banco/tarjeta, zona de cobertura |
| FAQ | Acordeón con ~9 preguntas + nota legal sobre el pagaré |
| Footer | Igual que el resto |

## 3.4 Funnel "Vendé"

En el sitio original está **desactivado**: al clickear "Cotizar" aparece un modal ("Por el momento no estamos comprando motos usadas") en vez de un formulario. Para la réplica conviene diseñar el flujo completo igual (cotizador simple: marca/modelo/año/km/estado → contacto), y dejarlo activable/desactivable por configuración — así el cliente lo puede prender cuando quiera sin que vos toques código.

---

# 4. El formulario de leads (la pieza más importante)

Es lo más complejo del sitio y el corazón del negocio: un formulario de **pre-calificación** para no perder tiempo con gente que no cumple los requisitos. Campos identificados en el funnel de alquiler (~28 campos):

**Datos personales:** nombre, apellido, DNI, rango de edad, WhatsApp, email, localidad, provincia, código postal.

**Situación económica:** ocupación, rango de ingreso mensual.

**Uso previsto:** para qué la va a usar (delivery/movilidad/otro), por cuánto tiempo piensa alquilar, peso (para asignar cilindrada), con qué apps va a trabajar (multi-select: PedidosYa, Rappi, Uber, Cabify, otra), si ya trabaja con apps, hace cuánto, cuántas horas por día.

**Capacidad de pago:** si puede afrontar la cuota semanal, cuándo puede pagar la seña.

**Requisitos duros:** licencia categoría A vigente, si tiene instalada la app Mi Argentina, si cuenta con garante mayor de 25.

### Modelo de datos sugerido (backend)

```csharp
public class LeadAlquiler
{
    public Guid Id { get; set; }
    public string Nombre { get; set; }
    public string Apellido { get; set; }
    public string Dni { get; set; }
    public string RangoEdad { get; set; }
    public string WhatsApp { get; set; }
    public string? Email { get; set; }
    public string Localidad { get; set; }
    public string Provincia { get; set; }
    public string CodigoPostal { get; set; }
    public string Ocupacion { get; set; }
    public string RangoIngreso { get; set; }
    public string UsoPrevisto { get; set; }
    public string TiempoAlquiler { get; set; }
    public string RangoPeso { get; set; }
    public List<string> AppsTrabajo { get; set; }
    public bool YaTrabajaConApps { get; set; }
    public string? AntiguedadApps { get; set; }
    public string? HorasPorDia { get; set; }
    public bool PuedeAfrontarCuota { get; set; }
    public string CuandoPagaSena { get; set; }
    public string EstadoLicencia { get; set; }
    public bool TieneMiArgentina { get; set; }
    public bool TieneGarante { get; set; }
    public DateTime FechaCreacion { get; set; }
    public string Estado { get; set; } // Nuevo, Contactado, Calificado, Descartado, Convertido
}
```

Con esto en una tabla SQL Server podés armar después un mini CRM interno (aunque sea una tabla con filtros) para que el cliente vea sus leads sin depender de WhatsApp como única bitácora.

### Flujo de envío recomendado

1. El usuario completa el formulario → validación en el cliente.
2. `POST /api/leads/alquiler` → guarda en base de datos.
3. Dispara notificación al dueño del negocio (WhatsApp Business API o email) con el resumen del lead.
4. Devuelve confirmación al usuario y, opcionalmente, un link directo a WhatsApp con un mensaje pre-armado (`wa.me/<numero>?text=...`) para que el usuario mismo inicie la conversación.

---

# 5. Sistema de diseño

| Token | Valor observado |
|---|---|
| Fondo base | `#0A0A0A` |
| Acento primario | Dorado/amarillo (tipo `#F5C400` — ajustar a la marca del cliente) |
| Tipografía display | Anton (Google Fonts) — mayúsculas, condensada, alto impacto |
| Tipografía cuerpo | Archivo (Google Fonts) |
| Iconografía | Emojis nativos en vez de librería de íconos (rápido de implementar, pero poco profesional/inconsistente entre SO — considerar reemplazar por Lucide o Phosphor icons en la réplica) |
| Motivo visual | Bordes tipo "cinta de peligro" (rayas diagonales negro/amarillo) como separador de secciones |
| CTA flotante | Botón de WhatsApp fijo, esquina inferior derecha |
| Tarjetas | Fondo oscuro, borde sutil, radios de esquina medianos |

---

# 6. Qué se podría mejorar respecto al original

Esto es lo más valioso para vender la propuesta al cliente — no es "copiar", es una versión mejor:

## 6.1 Arquitectura y performance
- **Rutas reales por funnel** (`/alquiler`, `/comprar`, `/vender`) en vez de todo en una sola vista con estado en memoria: mejora SEO, permite compartir links directos, permite analítica por página, y hace que el botón "atrás" del navegador funcione como se espera (en el original, todo vive en `/`).
- **Server-side rendering / SSG con Next.js** para las páginas de catálogo: hoy el catálogo de motos parece hardcodeado en el bundle JS, lo que castiga el tiempo de carga inicial y el SEO (Google indexa peor contenido que depende 100% de JS).
- Corregir/optimizar imágenes: en la sección de catálogo de "Comprá" varias fotos de motos no cargaban (recuadros blancos vacíos) al momento del análisis — con un pipeline de imágenes optimizado (Next/Image, CDN) esto no debería pasar.

## 6.2 Backend y datos
- **Panel de administración simple** para que el cliente edite motos, precios, cuotas y disponibilidad sin depender de un desarrollador cada vez que cambia el stock (hoy parece 100% hardcodeado).
- **CRM básico de leads**: hoy los leads probablemente solo llegan por WhatsApp/webhook sin quedar en ningún lugar consultable. Guardarlos en base de datos con estado (nuevo/contactado/calificado/convertido) permite medir conversión real del funnel.
- **Notificaciones automáticas** (WhatsApp Business API o email) en vez de depender de que alguien revise manualmente.

## 6.3 UX / conversión
- El formulario de alquiler tiene ~28 campos en una sola pantalla larga — un **formulario multi-paso (wizard)** con barra de progreso reduciría el abandono y se siente menos intimidante.
- Reemplazar emojis por un set de íconos consistente (más profesional, se ve igual en todos los dispositivos/SOs).
- Analítica de conversión real: hoy solo hay Meta Pixel. Sumar algo como GA4 o Plausible con eventos por paso del funnel (para saber en qué campo abandona la gente).
- Accesibilidad: revisar contraste de textos grises sobre fondo negro (algunos textos secundarios se ven con contraste bajo) y agregar labels/aria adecuados al formulario.

## 6.4 Legal / confianza
- Mantener (o mejorar) la transparencia legal que ya tiene el original (aclaración sobre el pagaré, razón social y CUIT visibles) — es un buen patrón a conservar, no a "mejorar", ya suma confianza.
- Agregar política de privacidad y términos, dado que el formulario pide datos sensibles (DNI, ingresos, peso) — hoy no se ve un link a política de privacidad, y con esa cantidad de datos personales convendría tenerla.

## 6.5 Escalabilidad de negocio
- Si el cliente va a manejar varios funnels (alquiler/compra/venta) que se prenden y apagan según stock (como el "Vendé" que está desactivado hoy), conviene que eso sea un **flag de configuración** editable desde el panel admin, no un cambio de código.

---

# 7. Checklist de desarrollo (orden sugerido)

1. Definir contenido y branding propios del nuevo cliente (nombre, colores, copy, fotos, WhatsApp, redes).
2. Armar el design system (tipografías, colores, componentes base: botones, tarjetas, inputs) en Tailwind.
3. Maquetar Home + funnel de Alquiler (es el más completo, sirve de base para los otros dos).
4. Maquetar funnel de Comprá con catálogo filtrable y calculadora de cuotas.
5. Maquetar funnel de Vendé (cotizador simple).
6. Backend: modelo de datos de leads + motos, endpoints API, validaciones server-side.
7. Integraciones: WhatsApp (deep links + notificación de leads), Meta Pixel, Instagram embed (si aplica).
8. Panel admin mínimo (CRUD de motos/precios, listado de leads).
9. QA: formularios, responsive (mobile-first, la mayoría del tráfico de este tipo de negocio es mobile), performance, SEO básico.
10. Deploy (frontend + backend + base de datos) y conexión de dominio.

---

*Documento generado a partir del análisis en vivo de `elreydel110.com.ar` el 17/08/2026. No incluye contenido, imágenes ni datos del negocio original — es una guía estructural para construir un producto propio.*
