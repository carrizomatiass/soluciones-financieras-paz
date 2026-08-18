const pasos = [
  { titulo: "Anticipo", detalle: "Elegís tu moto y pagás el anticipo del plan que prefieras." },
  { titulo: "Cuotas fijas", detalle: "Pagás el resto en cuotas fijas en pesos, sin sorpresas." },
  { titulo: "Firma de documentación", detalle: "Firmás el formulario 08, verificación policial y pagaré." },
  { titulo: "Te llevás la moto", detalle: "Retirás tu moto ya patentada a tu nombre." },
];

export function ComoFuncionaComprar() {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {pasos.map((paso, index) => (
        <li key={paso.titulo} className="rounded-xl border border-border-subtle bg-surface p-6">
          <span className="font-display text-4xl text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-semibold">{paso.titulo}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{paso.detalle}</p>
        </li>
      ))}
    </ol>
  );
}
