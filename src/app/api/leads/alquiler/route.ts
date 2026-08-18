import { NextRequest, NextResponse } from "next/server";
import { leadAlquilerSchema } from "@/lib/schemas";
import { saveLead } from "@/lib/leads-store";
import { siteConfig, waLink } from "@/lib/site-config";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = leadAlquilerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const lead = await saveLead("alquiler", parsed.data);

  // Acá en producción se dispararía la notificación al dueño del negocio
  // (WhatsApp Business API / email transaccional) con el resumen del lead.
  console.log(`[lead:alquiler] nuevo lead de ${parsed.data.nombre} ${parsed.data.apellido}`);

  const mensaje = `Hola ${siteConfig.brand.name}, complete el formulario de alquiler. Mi nombre es ${parsed.data.nombre} ${parsed.data.apellido}.`;

  return NextResponse.json({ ok: true, id: lead.id, whatsappUrl: waLink(mensaje) });
}
