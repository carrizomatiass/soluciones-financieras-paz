export type Cilindrada = 100 | 110 | 125 | 150;

export interface MotoAlquiler {
  id: string;
  modelo: string;
  cc: Cilindrada;
  anio: number;
  caracteristicas: string[];
  precioSemanal: number;
  disponible: boolean;
}

export interface PlanCuotas {
  cuotas: number;
  anticipo: number;
  valorCuota: number;
}

export interface MotoComprar {
  id: string;
  marca: string;
  modelo: string;
  cc: Cilindrada;
  color: string;
  precioContado: number;
  planes: PlanCuotas[];
  es0km: boolean;
  /** Ruta en /public a la foto real de esta variante. Si falta, se usa la ilustración genérica. */
  imagen?: string;
}

export interface FaqItem {
  pregunta: string;
  respuesta: string;
}

export const APPS_DELIVERY = [
  "PedidosYa",
  "Rappi",
  "Uber Eats",
  "Cabify",
  "Otra",
] as const;

export type AppDelivery = (typeof APPS_DELIVERY)[number];
