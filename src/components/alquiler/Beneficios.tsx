import { ShieldOff, FileX, Wrench, Repeat, PiggyBank, CreditCard } from "lucide-react";

const beneficios = [
  { icon: ShieldOff, titulo: "Sin seguro", detalle: "Ya está incluido en la cuota semanal." },
  { icon: FileX, titulo: "Sin patente ni trámites", detalle: "Nosotros nos ocupamos de todo el papelerío." },
  { icon: Wrench, titulo: "Mantenimiento cubierto", detalle: "Service y reparaciones por desgaste normal, incluidos." },
  { icon: Repeat, titulo: "Cambio si se rompe", detalle: "Si hay una falla mecánica, te damos otra unidad." },
  { icon: PiggyBank, titulo: "Sin inversión inicial", detalle: "Solo una seña para reservar, nada de compras grandes." },
  { icon: CreditCard, titulo: "Sin deuda ni crédito", detalle: "No necesitás historial crediticio ni tarjeta." },
];

export function Beneficios() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {beneficios.map(({ icon: Icon, titulo, detalle }) => (
        <div key={titulo} className="rounded-xl border border-border-subtle bg-surface p-6">
          <Icon className="h-8 w-8 text-accent" strokeWidth={1.5} />
          <h3 className="mt-4 text-lg font-semibold">{titulo}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{detalle}</p>
        </div>
      ))}
    </div>
  );
}
