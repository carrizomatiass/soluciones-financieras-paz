import { FileCheck2 } from "lucide-react";

const documentos = [
  "Formulario 08 de transferencia",
  "Verificación policial del vehículo",
  "Título del automotor",
  "Cédula de identificación del vehículo",
];

export function QueTeLlevas() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {documentos.map((doc) => (
        <li key={doc} className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface p-4">
          <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <span>{doc}</span>
        </li>
      ))}
    </ul>
  );
}
