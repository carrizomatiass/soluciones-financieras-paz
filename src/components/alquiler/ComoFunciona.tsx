const pasos = [
  { titulo: "Aplicás", detalle: "Completás el formulario de solicitud online." },
  { titulo: "Validamos", detalle: "Revisamos tus datos y te contactamos por WhatsApp." },
  { titulo: "Reservás", detalle: "Pagás la seña para reservar tu moto." },
  { titulo: "Retirás", detalle: "Coordinamos día y horario de entrega." },
  { titulo: "Pagás por semana", detalle: "Cuota semanal fija, sin sorpresas." },
  { titulo: "A los 10 meses es tuya", detalle: "Completado el plazo, la moto pasa a tu nombre." },
];

export function ComoFunciona() {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
