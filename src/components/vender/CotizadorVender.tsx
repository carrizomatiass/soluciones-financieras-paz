"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, TextInput, SelectInput } from "@/components/ui/form";
import { leadVenderSchema, LeadVenderInput } from "@/lib/schemas";

const ESTADOS = ["Excelente", "Muy bueno", "Bueno", "Regular"];

export function CotizadorVender() {
  const [data, setData] = useState<Partial<LeadVenderInput>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  function update<K extends keyof LeadVenderInput>(key: K, value: LeadVenderInput[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = leadVenderSchema.safeParse(data);
    if (!result.success) {
      setErrors(
        Object.fromEntries(
          Object.entries(result.error.flatten().fieldErrors).map(([k, v]) => [k, v?.[0] ?? ""]),
        ),
      );
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/leads/vender", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error("submit failed");
      setWhatsappUrl(json.whatsappUrl);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <Card className="mx-auto max-w-xl text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-accent" />
        <h3 className="mt-4 font-display text-2xl uppercase">¡Cotización enviada!</h3>
        <p className="mt-2 text-muted-foreground">
          Te contactamos con una propuesta a la brevedad.
        </p>
        {whatsappUrl && (
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block">
            <Button>Escribinos ahora por WhatsApp</Button>
          </a>
        )}
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-xl">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Marca" htmlFor="marca" error={errors.marca}>
            <TextInput id="marca" value={data.marca ?? ""} onChange={(e) => update("marca", e.target.value)} />
          </Field>
          <Field label="Modelo" htmlFor="modelo" error={errors.modelo}>
            <TextInput id="modelo" value={data.modelo ?? ""} onChange={(e) => update("modelo", e.target.value)} />
          </Field>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Año" htmlFor="anio" error={errors.anio}>
            <TextInput id="anio" inputMode="numeric" value={data.anio ?? ""} onChange={(e) => update("anio", e.target.value)} />
          </Field>
          <Field label="Kilometraje" htmlFor="kilometraje" error={errors.kilometraje}>
            <TextInput id="kilometraje" inputMode="numeric" value={data.kilometraje ?? ""} onChange={(e) => update("kilometraje", e.target.value)} />
          </Field>
        </div>
        <Field label="Estado general" htmlFor="estado" error={errors.estado}>
          <SelectInput id="estado" value={data.estado ?? ""} onChange={(e) => update("estado", e.target.value)}>
            <option value="">Elegí una opción</option>
            {ESTADOS.map((e) => <option key={e} value={e}>{e}</option>)}
          </SelectInput>
        </Field>
        <div className="grid gap-5 sm:grid-cols-2 border-t border-border-subtle pt-5">
          <Field label="Tu nombre" htmlFor="nombre" error={errors.nombre}>
            <TextInput id="nombre" value={data.nombre ?? ""} onChange={(e) => update("nombre", e.target.value)} />
          </Field>
          <Field label="Tu WhatsApp" htmlFor="whatsapp" error={errors.whatsapp}>
            <TextInput id="whatsapp" inputMode="tel" value={data.whatsapp ?? ""} onChange={(e) => update("whatsapp", e.target.value)} />
          </Field>
        </div>
        {status === "error" && (
          <p className="text-sm text-accent">No pudimos enviar tu cotización. Probá de nuevo.</p>
        )}
        <Button type="submit" className="w-full" disabled={status === "submitting"}>
          {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
          Cotizar mi moto
        </Button>
      </form>
    </Card>
  );
}
