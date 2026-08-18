import { z } from "zod";
import { APPS_DELIVERY } from "@/lib/types";

export const leadAlquilerSchema = z.object({
  // Datos personales
  nombre: z.string().trim().min(2, "Ingresá tu nombre"),
  apellido: z.string().trim().min(2, "Ingresá tu apellido"),
  dni: z.string().trim().min(7, "DNI inválido").max(9, "DNI inválido"),
  rangoEdad: z.string().min(1, "Elegí un rango de edad"),
  whatsapp: z.string().trim().min(8, "Ingresá un número válido"),
  email: z.string().trim().email("Email inválido").optional().or(z.literal("")),
  localidad: z.string().trim().min(2, "Ingresá tu localidad"),
  provincia: z.string().trim().min(2, "Ingresá tu provincia"),
  codigoPostal: z.string().trim().min(3, "Código postal inválido"),
  // Situación económica
  ocupacion: z.string().min(1, "Elegí una opción"),
  rangoIngreso: z.string().min(1, "Elegí un rango"),
  // Uso previsto
  usoPrevisto: z.string().min(1, "Elegí una opción"),
  tiempoAlquiler: z.string().min(1, "Elegí una opción"),
  rangoPeso: z.string().min(1, "Elegí un rango"),
  appsTrabajo: z.array(z.enum(APPS_DELIVERY)).min(1, "Elegí al menos una app"),
  yaTrabajaConApps: z.boolean(),
  antiguedadApps: z.string().optional(),
  horasPorDia: z.string().optional(),
  // Capacidad de pago
  puedeAfrontarCuota: z.boolean(),
  cuandoPagaSena: z.string().min(1, "Elegí una opción"),
  // Requisitos duros
  estadoLicencia: z.string().min(1, "Elegí una opción"),
  tieneMiArgentina: z.boolean(),
  tieneGarante: z.boolean(),
});

export type LeadAlquilerInput = z.infer<typeof leadAlquilerSchema>;

export const leadComprarSchema = z.object({
  nombre: z.string().trim().min(2, "Ingresá tu nombre"),
  whatsapp: z.string().trim().min(8, "Ingresá un número válido"),
  motoId: z.string().min(1),
  motoModelo: z.string().min(1),
  planCuotas: z.union([z.literal(3), z.literal(6)]),
});

export type LeadComprarInput = z.infer<typeof leadComprarSchema>;

export const leadVenderSchema = z.object({
  nombre: z.string().trim().min(2, "Ingresá tu nombre"),
  whatsapp: z.string().trim().min(8, "Ingresá un número válido"),
  marca: z.string().trim().min(2, "Ingresá la marca"),
  modelo: z.string().trim().min(1, "Ingresá el modelo"),
  anio: z.string().trim().min(4, "Año inválido"),
  kilometraje: z.string().trim().min(1, "Ingresá el kilometraje"),
  estado: z.string().min(1, "Elegí el estado de la moto"),
});

export type LeadVenderInput = z.infer<typeof leadVenderSchema>;
