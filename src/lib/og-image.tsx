import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";
export const ogImageAlt = `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`;

async function loadGoogleFont(family: string, weight: number, text: string) {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family,
  )}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(cssUrl)).text();
  const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
  if (!match) throw new Error(`No se encontró la fuente ${family} en la respuesta de Google Fonts`);
  const fontRes = await fetch(match[1]);
  if (!fontRes.ok) throw new Error(`No se pudo descargar la fuente ${family}`);
  return fontRes.arrayBuffer();
}

export async function renderOgImage() {
  const { brand, contacto, colores } = siteConfig;
  const brandName = brand.name.toUpperCase();
  const funnels = ["ALQUILÁ", "COMPRÁ", "VENDÉ"];

  const [anton, archivoRegular, archivoBold] = await Promise.all([
    loadGoogleFont("Anton", 400, brandName),
    loadGoogleFont("Archivo", 400, `${brand.tagline} ${contacto.zonaCobertura}`),
    loadGoogleFont("Archivo", 700, funnels.join(" ")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: colores.bg,
          padding: "84px 80px 0",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontFamily: "Anton",
              fontSize: 78,
              color: colores.foreground,
              textTransform: "uppercase",
              lineHeight: 1.05,
              letterSpacing: -1,
            }}
          >
            {brandName}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Archivo",
              fontWeight: 400,
              fontSize: 32,
              color: colores.mutedForeground,
              maxWidth: 920,
            }}
          >
            {brand.tagline}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
            {funnels.map((f) => (
              <div
                key={f}
                style={{
                  display: "flex",
                  fontFamily: "Archivo",
                  fontWeight: 700,
                  fontSize: 22,
                  color: colores.accent,
                  border: `2px solid ${colores.accent}`,
                  borderRadius: 999,
                  padding: "10px 26px",
                }}
              >
                {f}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Archivo",
            fontWeight: 400,
            fontSize: 22,
            color: colores.mutedForeground,
            marginTop: 40,
          }}
        >
          {contacto.zonaCobertura}
        </div>

        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 16,
            backgroundImage: `repeating-linear-gradient(-45deg, ${colores.accent}, ${colores.accent} 20px, ${colores.accentBlue} 20px, ${colores.accentBlue} 40px)`,
          }}
        />
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        { name: "Anton", data: anton, style: "normal", weight: 400 },
        { name: "Archivo", data: archivoRegular, style: "normal", weight: 400 },
        { name: "Archivo", data: archivoBold, style: "normal", weight: 700 },
      ],
    },
  );
}
