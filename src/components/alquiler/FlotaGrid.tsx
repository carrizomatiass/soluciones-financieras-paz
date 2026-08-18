import { Bike } from "lucide-react";
import { motosAlquiler } from "@/lib/data/motos-alquiler";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const formatoARS = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export function FlotaGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {motosAlquiler.map((moto) => (
        <Card key={moto.id} className="flex flex-col gap-4">
          <div className="flex h-32 items-center justify-center rounded-lg bg-surface-alt text-accent">
            <Bike className="h-14 w-14" strokeWidth={1.25} />
          </div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold">{moto.modelo}</h3>
              <p className="text-sm text-muted-foreground">{moto.cc}cc · {moto.anio}</p>
            </div>
            <Badge tone={moto.disponible ? "accent" : "muted"}>
              {moto.disponible ? "Disponible" : "Sin stock"}
            </Badge>
          </div>
          <ul className="flex-1 space-y-1 text-sm text-muted-foreground">
            {moto.caracteristicas.map((c) => (
              <li key={c}>· {c}</li>
            ))}
          </ul>
          <div className="border-t border-border-subtle pt-4">
            <p className="text-2xl font-bold text-foreground">
              {formatoARS.format(moto.precioSemanal)}
              <span className="text-sm font-normal text-muted-foreground"> /semana</span>
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
