import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const LEADS_DIR = path.join(process.cwd(), "data", "leads");

/**
 * Stub de persistencia para desarrollo local: guarda cada lead en un
 * archivo JSON por funnel. En producción esto se reemplaza por un
 * INSERT a la base de datos real (SQL Server / EF Core en el backend .NET).
 */
export async function saveLead<T extends Record<string, unknown>>(
  funnel: "alquiler" | "comprar" | "vender",
  data: T,
) {
  await mkdir(LEADS_DIR, { recursive: true });
  const filePath = path.join(LEADS_DIR, `${funnel}.json`);

  let existing: Array<Record<string, unknown>> = [];
  try {
    const raw = await readFile(filePath, "utf-8");
    existing = JSON.parse(raw);
  } catch {
    existing = [];
  }

  const record = {
    id: randomUUID(),
    fechaCreacion: new Date().toISOString(),
    estado: "Nuevo",
    ...data,
  };

  existing.push(record);
  await writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");

  return record;
}
