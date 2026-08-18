import { NextRequest, NextResponse } from "next/server";
import { leadComprarSchema } from "@/lib/schemas";
import { saveLead } from "@/lib/leads-store";
import { siteConfig, waLink } from "@/lib/site-config";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = leadComprarSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const lead = await saveLead("comprar", parsed.data);

  console.log(`[lead:comprar] ${parsed.data.nombre} está interesado en ${parsed.data.motoModelo}`);

  const mensaje = `Hola ${siteConfig.brand.name}, me interesa la ${parsed.data.motoModelo} en el plan de ${parsed.data.planCuotas} cuotas. Mi nombre es ${parsed.data.nombre}.`;

  return NextResponse.json({ ok: true, id: lead.id, whatsappUrl: waLink(mensaje) });
}
