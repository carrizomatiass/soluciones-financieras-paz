const planes = [
  {
    nombre: "Plan 3 cuotas",
    detalle: "Anticipo más alto, menos cuotas, terminás de pagar antes.",
    anticipo: "40% de anticipo",
    cuotas: "3 cuotas fijas",
  },
  {
    nombre: "Plan 6 cuotas",
    detalle: "Anticipo más bajo, cuotas más chicas repartidas en más tiempo.",
    anticipo: "30% de anticipo",
    cuotas: "6 cuotas fijas",
  },
];

export function PlanesPago() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {planes.map((plan) => (
        <div key={plan.nombre} className="rounded-xl border border-border-subtle bg-surface p-6">
          <h3 className="font-display text-2xl uppercase text-accent">{plan.nombre}</h3>
          <p className="mt-2 text-muted-foreground">{plan.detalle}</p>
          <ul className="mt-4 space-y-1 text-sm">
            <li>· {plan.anticipo}</li>
            <li>· {plan.cuotas}</li>
          </ul>
        </div>
      ))}
    </div>
  );
}
