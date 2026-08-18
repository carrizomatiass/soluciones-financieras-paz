"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Loader2, MessageCircle, X } from "lucide-react";
import { motosComprar } from "@/lib/data/motos-comprar";
import { Cilindrada, MotoComprar } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field, TextInput } from "@/components/ui/form";
import { MotoIllustration } from "@/components/comprar/MotoIllustration";
import { WhatsAppCTA } from "@/components/whatsapp/WhatsAppCTA";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const formatoARS = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

// Se deriva de los datos: si el catálogo tiene una sola cilindrada, no tiene sentido mostrar el filtro.
const CILINDRADAS_DISPONIBLES: Cilindrada[] = Array.from(
  new Set(motosComprar.map((m) => m.cc)),
).sort((a, b) => a - b);

export function CatalogoComprar() {
  const [filtro, setFiltro] = useState<Cilindrada | "todas">("todas");
  const [motoSeleccionada, setMotoSeleccionada] = useState<MotoComprar | null>(null);

  const motosFiltradas = useMemo(
    () => (filtro === "todas" ? motosComprar : motosComprar.filter((m) => m.cc === filtro)),
    [filtro],
  );

  return (
    <div>
      {CILINDRADAS_DISPONIBLES.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {(["todas", ...CILINDRADAS_DISPONIBLES] as const).map((cc) => (
            <button
              key={cc}
              type="button"
              onClick={() => setFiltro(cc)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                filtro === cc
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border-subtle text-muted-foreground hover:border-accent hover:text-foreground"
              }`}
            >
              {cc === "todas" ? "Todas" : `${cc}cc`}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {motosFiltradas.map((moto) => (
          <Card key={moto.id} className="flex flex-col gap-4">
            <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-lg bg-surface-alt">
              {moto.imagen ? (
                <Image
                  src={moto.imagen}
                  alt={`${moto.marca} ${moto.modelo} ${moto.color}`}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ) : (
                <div className={moto.marca === "Keller" ? "text-accent-blue" : "text-accent"}>
                  <MotoIllustration className="h-20 w-32" />
                </div>
              )}
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">{moto.marca} {moto.modelo}</h3>
                <p className="text-sm text-muted-foreground">{moto.color} · {moto.cc}cc</p>
              </div>
              <Badge tone={moto.es0km ? "accent" : "muted"}>{moto.es0km ? "0km" : "Usada"}</Badge>
            </div>
            <p className="text-2xl font-bold">{formatoARS.format(moto.precioContado)}</p>
            <ul className="space-y-1.5 border-t border-border-subtle pt-3 text-sm text-muted-foreground">
              {moto.planes.map((plan) => (
                <li key={plan.cuotas}>
                  Plan {plan.cuotas} cuotas: anticipo {formatoARS.format(plan.anticipo)} + {plan.cuotas}x{" "}
                  {formatoARS.format(plan.valorCuota)}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-2">
              <Button className="flex-1" onClick={() => setMotoSeleccionada(moto)}>
                Me interesa esta moto
              </Button>
              <WhatsAppCTA
                message={WHATSAPP_MESSAGES.moto(moto.marca, moto.modelo, moto.cc)}
                location="moto_card"
                ariaLabel={`Consultar por ${moto.marca} ${moto.modelo} por WhatsApp`}
                className="flex shrink-0 items-center justify-center rounded-md border border-border-subtle px-3 text-muted-foreground transition hover:border-accent hover:text-accent"
              >
                <MessageCircle className="h-5 w-5" />
              </WhatsAppCTA>
            </div>
          </Card>
        ))}
      </div>

      {motoSeleccionada && (
        <InteresModal moto={motoSeleccionada} onClose={() => setMotoSeleccionada(null)} />
      )}
    </div>
  );
}

function InteresModal({ moto, onClose }: { moto: MotoComprar; onClose: () => void }) {
  const [nombre, setNombre] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [plan, setPlan] = useState<3 | 6>(3);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/leads/comprar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          whatsapp,
          motoId: moto.id,
          motoModelo: `${moto.marca} ${moto.modelo}`,
          planCuotas: plan,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error("submit failed");
      setWhatsappUrl(json.whatsappUrl);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <Card className="w-full max-w-md">
        <div className="mb-4 flex items-start justify-between">
          <h3 className="font-display text-xl uppercase">{moto.marca} {moto.modelo}</h3>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "success" ? (
          <div className="text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
            <p className="mt-3 font-semibold">¡Listo! Ya tenemos tu consulta.</p>
            <p className="mt-1 text-sm text-muted-foreground">Te contactamos a la brevedad.</p>
            {whatsappUrl && (
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-5 inline-block">
                <Button>Escribinos por WhatsApp</Button>
              </a>
            )}
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Field label="Nombre" htmlFor="modal-nombre">
              <TextInput id="modal-nombre" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
            </Field>
            <Field label="WhatsApp" htmlFor="modal-whatsapp">
              <TextInput id="modal-whatsapp" required inputMode="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
            </Field>
            <div>
              <p className="mb-1.5 text-sm font-semibold">Plan de cuotas</p>
              <div className="grid grid-cols-2 gap-3">
                {[3, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPlan(n as 3 | 6)}
                    className={`rounded-md border px-4 py-3 font-semibold transition ${
                      plan === n
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border-subtle hover:border-accent"
                    }`}
                  >
                    {n} cuotas
                  </button>
                ))}
              </div>
            </div>
            {status === "error" && (
              <p className="text-sm text-accent">No pudimos enviar tu consulta. Probá de nuevo.</p>
            )}
            <Button type="submit" className="w-full" disabled={status === "submitting"}>
              {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
              Enviar consulta
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
