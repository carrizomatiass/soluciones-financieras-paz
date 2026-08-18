---
title: Spec técnico — Botón flotante y CTAs de WhatsApp (click-to-chat)
contexto: Parte del proyecto de réplica de El Rey del 110
fecha: 2026-08-17
---

# 1. Qué es y qué NO es

Esto es el **click-to-chat** de WhatsApp: links `https://wa.me/...` que abren una conversación con un número de negocio, con un mensaje precargado. No requiere WhatsApp Business API, no requiere aprobación de Meta, no requiere backend ni webhook. Es 100% frontend.

(Si más adelante querés que el formulario también dispare una notificación automática al dueño del negocio por WhatsApp cuando alguien lo completa, eso es otro feature — WhatsApp Business API vía Twilio o Meta Cloud API — y lo armamos aparte porque tiene aprobación de cuenta, plantillas de mensaje y backend de por medio.)

---

# 2. Comportamiento observado en el sitio original

En `elreydel110.com.ar` aparece en tres formas:

1. **Botón flotante fijo**, ícono de WhatsApp, esquina inferior derecha, visible en todo momento sobre cualquier sección/scroll.
2. **CTAs inline** con texto tipo "💬 Consultar por WhatsApp" — ej. antes del formulario largo de alquiler, para que el usuario pregunte dudas antes de comprometerse a completarlo.
3. **CTA final** dentro del funnel de "Vendé" (cuando esté activo) y en el footer ("✆ WhatsApp").

En todos los casos el link abre WhatsApp (app en mobile, WhatsApp Web/Desktop en escritorio) con el chat ya armado y, lo más probable, un texto precargado distinto según desde qué botón se abrió — así el dueño del negocio sabe de entrada qué le interesa a la persona sin tener que preguntar.

---

# 3. Formato del link

```
https://wa.me/<numero>?text=<mensaje-url-encodeado>
```

- `<numero>`: **código de país + número, sin espacios, sin `+`, sin guiones**. Para Argentina: `549` + código de área sin el 0 + número sin el 15.
  Ejemplo: un WhatsApp `11 2345-6789` en CABA se escribe `5491123456789`.
  ⚠️ Este es el error más común: si el negocio te pasa el número como `011 15-2345-6789`, hay que limpiarlo a `5491123456789` (sacar el 0 inicial de área, sacar el 15 de celular, anteponer 54 9).
- `<mensaje>`: texto plano, URL-encodeado (`encodeURIComponent` en JS).

No uses `api.whatsapp.com/send?phone=...` como alternativa moderna — `wa.me` es el dominio oficial recomendado por Meta y redirige correctamente tanto a mobile como a desktop.

---

# 4. Mensajes precargados por contexto

Cada botón debería mandar un mensaje distinto según de dónde viene el usuario, para que el dueño del negocio arranque la conversación con contexto:

| Ubicación del botón | Mensaje sugerido |
|---|---|
| Botón flotante genérico (visible siempre) | `Hola! Vi la web y quería hacer una consulta.` |
| CTA antes del form de alquiler | `Hola! Tengo dudas sobre el alquiler de motos antes de completar el formulario.` |
| CTA en tarjeta de una moto puntual (catálogo Comprá) | `Hola! Me interesa la {marca} {modelo} {cc}cc que vi en la web.` |
| CTA en funnel de Vendé | `Hola! Quiero cotizar mi moto para vender.` |
| Footer | `Hola! Te escribo desde la web.` |

El mensaje de la tarjeta de moto es dinámico (interpola nombre del modelo) — los demás son fijos.

---

# 5. Implementación en React / Next.js

## 5.1 Config centralizada

```ts
// lib/whatsapp.ts
const WHATSAPP_NUMBER = "5491123456789"; // reemplazar por el número real del cliente, sin +, sin espacios

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general: "Hola! Vi la web y quería hacer una consulta.",
  antesDeAplicar: "Hola! Tengo dudas sobre el alquiler antes de completar el formulario.",
  vender: "Hola! Quiero cotizar mi moto para vender.",
  moto: (marca: string, modelo: string, cc: number) =>
    `Hola! Me interesa la ${marca} ${modelo} ${cc}cc que vi en la web.`,
};
```

Centralizar el número acá (y no hardcodeado en cada componente) es clave: si el cliente cambia de línea, se edita en un solo lugar. Idealmente esto sale de una variable de entorno (`NEXT_PUBLIC_WHATSAPP_NUMBER`) para no tener que redeployar código si cambia.

## 5.2 Botón flotante

```tsx
// components/WhatsAppFloatingButton.tsx
"use client";

import { buildWhatsAppLink, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  const href = buildWhatsAppLink(WHATSAPP_MESSAGES.general);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      onClick={() => {
        // opcional: evento de analítica
        // gtag("event", "click_whatsapp", { location: "floating_button" });
      }}
      className="
        fixed bottom-5 right-5 z-50
        flex h-14 w-14 items-center justify-center
        rounded-full bg-[#25D366] shadow-lg
        transition-transform hover:scale-105
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]
      "
    >
      <WhatsAppIcon className="h-7 w-7 text-white" />
    </a>
  );
}
```

Montalo una sola vez en el layout raíz (`app/layout.tsx`) para que sea global y persista entre rutas.

## 5.3 CTA inline reutilizable

```tsx
// components/WhatsAppCTA.tsx
import { buildWhatsAppLink } from "@/lib/whatsapp";

type Props = {
  message: string;
  children: React.ReactNode;
  className?: string;
};

export function WhatsAppCTA({ message, children, className }: Props) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
```

Uso en la sección previa al formulario:

```tsx
<WhatsAppCTA message={WHATSAPP_MESSAGES.antesDeAplicar}>
  💬 Consultar por WhatsApp
</WhatsAppCTA>
```

Uso en una tarjeta de moto del catálogo:

```tsx
<WhatsAppCTA message={WHATSAPP_MESSAGES.moto(moto.marca, moto.modelo, moto.cc)}>
  Me interesa esta moto
</WhatsAppCTA>
```

---

# 6. Detalles que suelen romperse si no se cuidan

- **`target="_blank"` + `rel="noopener noreferrer"`**: sin esto, la pestaña nueva puede acceder a `window.opener` (riesgo de seguridad menor pero es buena práctica siempre).
- **Número mal formateado**: si falta el `54`, el `9`, o queda el `0`/`15` argentino, el link abre WhatsApp pero con "número inválido" o le escribe a otra persona. Probarlo siempre desde un celular real, no solo desde WhatsApp Web (el comportamiento con el prefijo `9` a veces difiere).
- **No asumir que el usuario tiene WhatsApp instalado en desktop**: `wa.me` en desktop sin la app instalada abre WhatsApp Web, lo cual está bien, pero si el usuario no tiene sesión iniciada ahí, se pierde el mensaje precargado tras loguearse. Es un límite conocido de WhatsApp, no hay forma de evitarlo del todo.
- **z-index del botón flotante**: asegurate de que quede por encima de modales, pero por debajo de cualquier overlay de cookie-consent si lo hay (para no tapar el botón de aceptar cookies, ni que el botón tape contenido crítico en mobile donde el viewport es chico).
- **Mobile safe area**: en iOS con notch/home indicator, dejar margen suficiente (`bottom-5` o más) para que no quede pegado al borde inferior del sistema.

---

# 7. Analítica (opcional pero recomendado)

Cada click a WhatsApp es una conversión — vale la pena trackearla, sobre todo porque el Meta Pixel del sitio original ya está pensado para optimizar campañas de Ads hacia estos clicks:

```tsx
onClick={() => {
  // Meta Pixel
  window.fbq?.("track", "Contact", { content_name: "whatsapp_floating" });
  // GA4
  window.gtag?.("event", "click_whatsapp", { location: "floating_button" });
}}
```

Sumar un evento distinto por ubicación (`floating_button`, `pre_form`, `moto_card`, `footer`) para saber cuál genera más conversaciones reales.

---

# 8. Checklist de implementación

1. Conseguir el número de WhatsApp del cliente y formatearlo correctamente (`549` + área + número).
2. Definir los mensajes precargados por contexto (tabla de la sección 4) junto con el cliente — el tono del mensaje lo pone él.
3. Centralizar número y mensajes en `lib/whatsapp.ts`, con el número saliendo de variable de entorno.
4. Componente `WhatsAppFloatingButton` montado en el layout global.
5. Componente `WhatsAppCTA` reutilizable para los CTAs inline y los de las tarjetas de moto.
6. Trackear clicks (Pixel/GA4) por ubicación.
7. Probar en mobile real (Android e iOS) y en desktop sin sesión de WhatsApp Web iniciada.
8. Revisar que el botón flotante no tape contenido ni quede tapado por otros elementos fijos (banners, modales).
