import { MotoAlquiler } from "@/lib/types";

export const motosAlquiler: MotoAlquiler[] = [
  {
    id: "urbana-110",
    modelo: "Urbana 110",
    cc: 110,
    anio: 2024,
    caracteristicas: ["Bajo consumo", "Ideal ciudad", "Freno a disco delantero"],
    precioSemanal: 28000,
    disponible: true,
  },
  {
    id: "work-110",
    modelo: "Work 110",
    cc: 110,
    anio: 2024,
    caracteristicas: ["Baúl incluido", "Pensada para delivery", "Suspensión reforzada"],
    precioSemanal: 30000,
    disponible: true,
  },
  {
    id: "cross-125",
    modelo: "Cross 125",
    cc: 125,
    anio: 2023,
    caracteristicas: ["Mayor autonomía", "Rueda alta", "Para más peso/carga"],
    precioSemanal: 33000,
    disponible: true,
  },
  {
    id: "runner-110",
    modelo: "Runner 110",
    cc: 110,
    anio: 2023,
    caracteristicas: ["Liviana", "Fácil de manejar", "Ideal primera moto"],
    precioSemanal: 27000,
    disponible: false,
  },
];
