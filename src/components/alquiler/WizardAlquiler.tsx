"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, TextInput, SelectInput, CheckboxRow, YesNoToggle } from "@/components/ui/form";
import { leadAlquilerSchema, LeadAlquilerInput } from "@/lib/schemas";
import { APPS_DELIVERY } from "@/lib/types";

const RANGOS_EDAD = ["18-21", "22-25", "26-30", "31-40", "41-50", "51+"];
const OCUPACIONES = [
  "Delivery / repartidor",
  "Empleado en relación de dependencia",
  "Monotributista / independiente",
  "Desempleado",
  "Otro",
];
const RANGOS_INGRESO = [
  "Menos de $400.000",
  "$400.000 - $700.000",
  "$700.000 - $1.000.000",
  "Más de $1.000.000",
];
const USOS_PREVISTOS = ["Delivery", "Movilidad diaria", "Otro"];
const TIEMPOS_ALQUILER = ["Menos de 6 meses", "6 a 10 meses", "Más de 10 meses", "No estoy seguro"];
const RANGOS_PESO = ["Menos de 70kg", "70-90kg", "90-110kg", "Más de 110kg"];
const CUANDO_PAGA_SENA = ["Hoy mismo", "Esta semana", "Este mes", "Todavía no sé"];
const ESTADOS_LICENCIA = ["Vigente", "Vencida", "En trámite", "No tengo"];

const STEP_LABELS = [
  "Datos personales",
  "Situación económica",
  "Uso previsto",
  "Capacidad de pago",
  "Requisitos",
  "Revisión",
];

const STEP_FIELDS: (keyof LeadAlquilerInput)[][] = [
  ["nombre", "apellido", "dni", "rangoEdad", "whatsapp", "email", "localidad", "provincia", "codigoPostal"],
  ["ocupacion", "rangoIngreso"],
  ["usoPrevisto", "tiempoAlquiler", "rangoPeso", "appsTrabajo", "yaTrabajaConApps", "antiguedadApps", "horasPorDia"],
  ["puedeAfrontarCuota", "cuandoPagaSena"],
  ["estadoLicencia", "tieneMiArgentina", "tieneGarante"],
];

const initialData: Partial<LeadAlquilerInput> = {
  appsTrabajo: [],
  yaTrabajaConApps: false,
  puedeAfrontarCuota: true,
  tieneMiArgentina: false,
  tieneGarante: false,
};

export function WizardAlquiler() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<LeadAlquilerInput>>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  function update<K extends keyof LeadAlquilerInput>(key: K, value: LeadAlquilerInput[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function validateCurrentStep(): boolean {
    const fields = step < STEP_FIELDS.length ? STEP_FIELDS[step] : null;
    const result = leadAlquilerSchema.safeParse(data);

    if (result.success) {
      setErrors({});
      return true;
    }

    const fieldErrors = result.error.flatten().fieldErrors;
    const relevantKeys = fields ?? Object.keys(fieldErrors);
    const stepErrors: Record<string, string> = {};
    let hasStepError = false;

    for (const key of relevantKeys) {
      const message = fieldErrors[key as keyof typeof fieldErrors]?.[0];
      if (message) {
        stepErrors[key] = message;
        hasStepError = true;
      }
    }

    setErrors(stepErrors);
    return !hasStepError;
  }

  function goNext() {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit() {
    const result = leadAlquilerSchema.safeParse(data);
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
      const res = await fetch("/api/leads/alquiler", {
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

  function toggleApp(app: (typeof APPS_DELIVERY)[number]) {
    const current = data.appsTrabajo ?? [];
    update(
      "appsTrabajo",
      current.includes(app) ? current.filter((a) => a !== app) : [...current, app],
    );
  }

  if (status === "success") {
    return (
      <Card className="mx-auto max-w-xl text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-accent" />
        <h3 className="mt-4 font-display text-2xl uppercase">¡Solicitud enviada!</h3>
        <p className="mt-2 text-muted-foreground">
          Recibimos tus datos. Te contactamos por WhatsApp en menos de 48hs hábiles para
          confirmar tu solicitud.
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
    <Card className="mx-auto max-w-2xl">
      <div className="mb-8">
        <div className="mb-2 flex justify-between text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <span>{STEP_LABELS[step]}</span>
          <span>
            Paso {step + 1} de {STEP_LABELS.length}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-surface-alt">
          <div
            className="h-full bg-accent transition-all"
            style={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-5">
        {step === 0 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nombre" htmlFor="nombre" error={errors.nombre}>
                <TextInput id="nombre" value={data.nombre ?? ""} onChange={(e) => update("nombre", e.target.value)} />
              </Field>
              <Field label="Apellido" htmlFor="apellido" error={errors.apellido}>
                <TextInput id="apellido" value={data.apellido ?? ""} onChange={(e) => update("apellido", e.target.value)} />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="DNI" htmlFor="dni" error={errors.dni}>
                <TextInput id="dni" inputMode="numeric" value={data.dni ?? ""} onChange={(e) => update("dni", e.target.value)} />
              </Field>
              <Field label="Rango de edad" htmlFor="rangoEdad" error={errors.rangoEdad}>
                <SelectInput id="rangoEdad" value={data.rangoEdad ?? ""} onChange={(e) => update("rangoEdad", e.target.value)}>
                  <option value="">Elegí una opción</option>
                  {RANGOS_EDAD.map((r) => <option key={r} value={r}>{r}</option>)}
                </SelectInput>
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="WhatsApp" htmlFor="whatsapp" error={errors.whatsapp}>
                <TextInput id="whatsapp" inputMode="tel" placeholder="11 2345 6789" value={data.whatsapp ?? ""} onChange={(e) => update("whatsapp", e.target.value)} />
              </Field>
              <Field label="Email" htmlFor="email" error={errors.email} optional>
                <TextInput id="email" type="email" value={data.email ?? ""} onChange={(e) => update("email", e.target.value)} />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="Localidad" htmlFor="localidad" error={errors.localidad}>
                <TextInput id="localidad" value={data.localidad ?? ""} onChange={(e) => update("localidad", e.target.value)} />
              </Field>
              <Field label="Provincia" htmlFor="provincia" error={errors.provincia}>
                <TextInput id="provincia" value={data.provincia ?? ""} onChange={(e) => update("provincia", e.target.value)} />
              </Field>
              <Field label="Código postal" htmlFor="codigoPostal" error={errors.codigoPostal}>
                <TextInput id="codigoPostal" value={data.codigoPostal ?? ""} onChange={(e) => update("codigoPostal", e.target.value)} />
              </Field>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <Field label="Ocupación" htmlFor="ocupacion" error={errors.ocupacion}>
              <SelectInput id="ocupacion" value={data.ocupacion ?? ""} onChange={(e) => update("ocupacion", e.target.value)}>
                <option value="">Elegí una opción</option>
                {OCUPACIONES.map((o) => <option key={o} value={o}>{o}</option>)}
              </SelectInput>
            </Field>
            <Field label="Rango de ingreso mensual" htmlFor="rangoIngreso" error={errors.rangoIngreso}>
              <SelectInput id="rangoIngreso" value={data.rangoIngreso ?? ""} onChange={(e) => update("rangoIngreso", e.target.value)}>
                <option value="">Elegí una opción</option>
                {RANGOS_INGRESO.map((r) => <option key={r} value={r}>{r}</option>)}
              </SelectInput>
            </Field>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="¿Para qué vas a usar la moto?" htmlFor="usoPrevisto" error={errors.usoPrevisto}>
                <SelectInput id="usoPrevisto" value={data.usoPrevisto ?? ""} onChange={(e) => update("usoPrevisto", e.target.value)}>
                  <option value="">Elegí una opción</option>
                  {USOS_PREVISTOS.map((u) => <option key={u} value={u}>{u}</option>)}
                </SelectInput>
              </Field>
              <Field label="¿Por cuánto tiempo pensás alquilar?" htmlFor="tiempoAlquiler" error={errors.tiempoAlquiler}>
                <SelectInput id="tiempoAlquiler" value={data.tiempoAlquiler ?? ""} onChange={(e) => update("tiempoAlquiler", e.target.value)}>
                  <option value="">Elegí una opción</option>
                  {TIEMPOS_ALQUILER.map((t) => <option key={t} value={t}>{t}</option>)}
                </SelectInput>
              </Field>
            </div>
            <Field label="Tu peso aproximado" htmlFor="rangoPeso" error={errors.rangoPeso}>
              <SelectInput id="rangoPeso" value={data.rangoPeso ?? ""} onChange={(e) => update("rangoPeso", e.target.value)}>
                <option value="">Elegí una opción</option>
                {RANGOS_PESO.map((p) => <option key={p} value={p}>{p}</option>)}
              </SelectInput>
            </Field>
            <div>
              <p className="mb-1.5 block text-sm font-semibold">¿Con qué apps vas a trabajar?</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {APPS_DELIVERY.map((app) => (
                  <CheckboxRow
                    key={app}
                    label={app}
                    checked={(data.appsTrabajo ?? []).includes(app)}
                    onChange={() => toggleApp(app)}
                  />
                ))}
              </div>
              {errors.appsTrabajo && <p className="mt-1 text-sm text-accent">{errors.appsTrabajo}</p>}
            </div>
            <Field label="¿Ya trabajás con apps de delivery?" htmlFor="yaTrabajaConApps">
              <YesNoToggle value={data.yaTrabajaConApps ?? false} onChange={(v) => update("yaTrabajaConApps", v)} />
            </Field>
            {data.yaTrabajaConApps && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="¿Hace cuánto?" htmlFor="antiguedadApps" optional>
                  <TextInput id="antiguedadApps" placeholder="Ej: 8 meses" value={data.antiguedadApps ?? ""} onChange={(e) => update("antiguedadApps", e.target.value)} />
                </Field>
                <Field label="¿Cuántas horas por día?" htmlFor="horasPorDia" optional>
                  <TextInput id="horasPorDia" placeholder="Ej: 6 horas" value={data.horasPorDia ?? ""} onChange={(e) => update("horasPorDia", e.target.value)} />
                </Field>
              </div>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <Field label="¿Podés afrontar la cuota semanal?" htmlFor="puedeAfrontarCuota">
              <YesNoToggle value={data.puedeAfrontarCuota ?? true} onChange={(v) => update("puedeAfrontarCuota", v)} />
            </Field>
            <Field label="¿Cuándo podés pagar la seña?" htmlFor="cuandoPagaSena" error={errors.cuandoPagaSena}>
              <SelectInput id="cuandoPagaSena" value={data.cuandoPagaSena ?? ""} onChange={(e) => update("cuandoPagaSena", e.target.value)}>
                <option value="">Elegí una opción</option>
                {CUANDO_PAGA_SENA.map((c) => <option key={c} value={c}>{c}</option>)}
              </SelectInput>
            </Field>
          </>
        )}

        {step === 4 && (
          <>
            <Field label="Estado de tu licencia categoría A" htmlFor="estadoLicencia" error={errors.estadoLicencia}>
              <SelectInput id="estadoLicencia" value={data.estadoLicencia ?? ""} onChange={(e) => update("estadoLicencia", e.target.value)}>
                <option value="">Elegí una opción</option>
                {ESTADOS_LICENCIA.map((e) => <option key={e} value={e}>{e}</option>)}
              </SelectInput>
            </Field>
            <Field label="¿Tenés instalada la app Mi Argentina?" htmlFor="tieneMiArgentina">
              <YesNoToggle value={data.tieneMiArgentina ?? false} onChange={(v) => update("tieneMiArgentina", v)} />
            </Field>
            <Field label="¿Contás con garante mayor de 25 años?" htmlFor="tieneGarante">
              <YesNoToggle value={data.tieneGarante ?? false} onChange={(v) => update("tieneGarante", v)} />
            </Field>
          </>
        )}

        {step === 5 && (
          <div className="space-y-3">
            <p className="text-muted-foreground">
              Revisá que tus datos estén correctos antes de enviar la solicitud.
            </p>
            <dl className="grid gap-x-6 gap-y-2 rounded-lg border border-border-subtle bg-bg p-5 text-sm sm:grid-cols-2">
              <SummaryRow label="Nombre" value={`${data.nombre ?? ""} ${data.apellido ?? ""}`} />
              <SummaryRow label="DNI" value={data.dni} />
              <SummaryRow label="WhatsApp" value={data.whatsapp} />
              <SummaryRow label="Localidad" value={`${data.localidad ?? ""}, ${data.provincia ?? ""}`} />
              <SummaryRow label="Uso previsto" value={data.usoPrevisto} />
              <SummaryRow label="Apps" value={(data.appsTrabajo ?? []).join(", ") || "—"} />
              <SummaryRow label="Licencia" value={data.estadoLicencia} />
              <SummaryRow label="Garante" value={data.tieneGarante ? "Sí" : "No"} />
            </dl>
            {status === "error" && (
              <p className="text-sm text-accent">
                Hubo un problema al enviar tu solicitud. Probá de nuevo en unos segundos.
              </p>
            )}
            {Object.keys(errors).length > 0 && (
              <p className="text-sm text-accent">
                Revisá los pasos anteriores: hay campos incompletos.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <Button type="button" variant="ghost" onClick={goBack} disabled={step === 0}>
          Atrás
        </Button>
        {step < STEP_LABELS.length - 1 ? (
          <Button type="button" onClick={goNext}>
            Siguiente
          </Button>
        ) : (
          <Button type="button" onClick={handleSubmit} disabled={status === "submitting"}>
            {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
            Enviar solicitud
          </Button>
        )}
      </div>
    </Card>
  );
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border-subtle/60 py-1.5 sm:border-none sm:py-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value || "—"}</dd>
    </div>
  );
}
