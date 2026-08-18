import { NextRequest, NextResponse } from "next/server";
import { leadVenderSchema } from "@/lib/schemas";
import { saveLead } from "@/lib/leads-store";
import { siteConfig, waLink } from "@/lib/site-config";

export async function POST(request: NextRequest) {
  if (!siteConfig.funnels.vender.enabled) {
    return NextResponse.json(
      { ok: false, message: "Por el momento no estamos comprando motos usadas." },
      { status: 403 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = leadVenderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const lead = await saveLead("vender", parsed.data);

  console.log(`[lead:vender] ${parsed.data.nombre} quiere cotizar ${parsed.data.marca} ${parsed.data.modelo}`);

  const mensaje = `Hola ${siteConfig.brand.name}, quiero cotizar mi moto: ${parsed.data.marca} ${parsed.data.modelo} (${parsed.data.anio}).`;

  return NextResponse.json({ ok: true, id: lead.id, whatsappUrl: waLink(mensaje) });
}
