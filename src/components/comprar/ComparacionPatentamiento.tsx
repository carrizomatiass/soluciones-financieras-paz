const filas = [
  { concepto: "Patentamiento", km0: "Se hace desde cero, a tu nombre directamente.", usada: "Se hace una transferencia sobre la patente existente." },
  { concepto: "Tiempo estimado", km0: "Un poco más largo por ser trámite inicial.", usada: "Más rápido, es solo transferencia." },
  { concepto: "Historial", km0: "Sin uso previo, service al día.", usada: "Con uso previo, revisamos el estado antes de vender." },
  { concepto: "Precio", km0: "Mayor precio de lista.", usada: "Precio más accesible." },
];

export function ComparacionPatentamiento() {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-subtle">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead className="bg-surface-alt text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-5 py-3 font-semibold">Concepto</th>
            <th className="px-5 py-3 font-semibold">0km</th>
            <th className="px-5 py-3 font-semibold">Usada</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle bg-surface">
          {filas.map((fila) => (
            <tr key={fila.concepto}>
              <td className="px-5 py-4 font-semibold">{fila.concepto}</td>
              <td className="px-5 py-4 text-muted-foreground">{fila.km0}</td>
              <td className="px-5 py-4 text-muted-foreground">{fila.usada}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
