import { MotoComprar } from "@/lib/types";

function planes(precioContado: number): MotoComprar["planes"] {
  const anticipo3 = Math.round(precioContado * 0.4);
  const anticipo6 = Math.round(precioContado * 0.3);
  return [
    {
      cuotas: 3,
      anticipo: anticipo3,
      valorCuota: Math.round((precioContado - anticipo3) / 3),
    },
    {
      cuotas: 6,
      anticipo: anticipo6,
      valorCuota: Math.round((precioContado - anticipo6) / 6),
    },
  ];
}

const PRECIO_CORVEN_ENERGY_110 = 1980000;

// Catálogo acotado a la Corven Energy 110 — 0km, disponible en 4 colores.
export const motosComprar: MotoComprar[] = [
  {
    id: "corven-energy-110-blanco",
    marca: "Corven",
    modelo: "Energy 110",
    cc: 110,
    color: "Blanco",
    precioContado: PRECIO_CORVEN_ENERGY_110,
    planes: planes(PRECIO_CORVEN_ENERGY_110),
    es0km: true,
    imagen: "/motos/corven-energy-110-blanco.webp",
  },
  {
    id: "corven-energy-110-azul",
    marca: "Corven",
    modelo: "Energy 110",
    cc: 110,
    color: "Azul",
    precioContado: PRECIO_CORVEN_ENERGY_110,
    planes: planes(PRECIO_CORVEN_ENERGY_110),
    es0km: true,
    imagen: "/motos/corven-energy-110-azul.webp",
  },
  {
    id: "corven-energy-110-gris",
    marca: "Corven",
    modelo: "Energy 110",
    cc: 110,
    color: "Gris",
    precioContado: PRECIO_CORVEN_ENERGY_110,
    planes: planes(PRECIO_CORVEN_ENERGY_110),
    es0km: true,
    imagen: "/motos/corven-energy-110-gris.webp",
  },
  {
    id: "corven-energy-110-roja",
    marca: "Corven",
    modelo: "Energy 110",
    cc: 110,
    color: "Rojo",
    precioContado: PRECIO_CORVEN_ENERGY_110,
    planes: planes(PRECIO_CORVEN_ENERGY_110),
    es0km: true,
    imagen: "/motos/corven-energy-110-roja.webp",
  },
];
