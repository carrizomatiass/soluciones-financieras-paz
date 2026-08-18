import { CheckCircle2 } from "lucide-react";

const requisitos = [
  "DNI y edad mínima requerida",
  "Licencia de conducir categoría A vigente",
  "Contar con un garante mayor de 25 años",
  "Ser buen pagador: cumplir con la cuota semanal acordada",
];

export function Requisitos() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {requisitos.map((req) => (
        <li key={req} className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <span>{req}</span>
        </li>
      ))}
    </ul>
  );
}
