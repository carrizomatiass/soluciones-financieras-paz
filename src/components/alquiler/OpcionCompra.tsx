import { KeyRound } from "lucide-react";

export function OpcionCompra() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="flex flex-col items-start gap-6 rounded-xl border border-accent/40 bg-surface-alt p-8 sm:flex-row sm:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <KeyRound className="h-7 w-7" />
        </div>
        <div>
          <h3 className="font-display text-2xl uppercase">Opción a compra incluida</h3>
          <p className="mt-2 text-muted-foreground">
            Cada cuota semanal que pagás suma. A los <strong className="text-foreground">10 meses</strong> de
            pagos al día, la moto deja de ser alquilada y pasa a ser 100% tuya, sin pagos extra.
          </p>
        </div>
      </div>
    </div>
  );
}
