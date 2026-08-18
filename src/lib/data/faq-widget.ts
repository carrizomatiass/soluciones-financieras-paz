/**
 * Banco de preguntas del widget de desvío a WhatsApp. Es contenido, no código:
 * cada negocio define su propio banco (montos, condiciones, zona) sin tocar el componente.
 */

export type FaqCategoria = "alquiler" | "compra" | "general";

export interface FaqItem {
  id: string;
  categoria: FaqCategoria;
  chipLabel: string; // texto corto del chip, con emoji
  respuesta: string; // soporta **negrita** en markdown simple
}

export const FAQ_WIDGET: FaqItem[] = [
  // ALQUILER
  {
    id: "alq-precio",
    categoria: "alquiler",
    chipLabel: "💵 Precio",
    respuesta:
      "Las cuotas semanales arrancan en **$27.000** según el modelo que elijas. Podés ver el detalle de cada moto en la sección de flota disponible.",
  },
  {
    id: "alq-requisitos",
    categoria: "alquiler",
    chipLabel: "📋 Requisitos",
    respuesta:
      "Necesitás **DNI**, **licencia de conducir categoría A vigente** y un **garante mayor de 25 años**.",
  },
  {
    id: "alq-garante",
    categoria: "alquiler",
    chipLabel: "🤝 Garante",
    respuesta:
      "El garante tiene que ser **mayor de 25 años**. Es un requisito para la mayoría de los casos; si no contás con uno, escribinos igual y evaluamos alternativas.",
  },
  {
    id: "alq-sena",
    categoria: "alquiler",
    chipLabel: "💰 Seña",
    respuesta:
      "Para reservar tu moto pagás una **seña**. El monto exacto depende del modelo elegido — te lo confirmamos por WhatsApp antes de coordinar la entrega.",
  },
  {
    id: "alq-mantenimiento",
    categoria: "alquiler",
    chipLabel: "🔧 Mantenimiento",
    respuesta:
      "El **mantenimiento está cubierto**: el service y las reparaciones por desgaste normal ya están incluidos en tu cuota semanal.",
  },
  {
    id: "alq-robo",
    categoria: "alquiler",
    chipLabel: "🚨 Robo",
    respuesta:
      "Si te roban la moto, hacé la **denuncia policial** correspondiente y avisanos de inmediato. Cada caso se evalúa según la cobertura vigente al momento del hecho.",
  },
  {
    id: "alq-multas",
    categoria: "alquiler",
    chipLabel: "🧾 Multas",
    respuesta:
      "Las **multas de tránsito** son responsabilidad de quien está manejando la moto en el momento de la infracción.",
  },
  {
    id: "alq-modelo",
    categoria: "alquiler",
    chipLabel: "🛵 ¿Elijo el modelo?",
    respuesta:
      "Sí, elegís el modelo dentro de la **flota disponible** al momento de tu solicitud, según cilindrada y uso que le vayas a dar.",
  },
  {
    id: "alq-queda-mia",
    categoria: "alquiler",
    chipLabel: "👑 ¿Queda mía?",
    respuesta:
      "Sí. A los **10 meses** de cuotas semanales pagadas al día, la moto pasa a ser **100% tuya**, sin pagos extra.",
  },
  {
    id: "alq-contrato",
    categoria: "alquiler",
    chipLabel: "📄 Contrato",
    respuesta:
      "Sí, firmás un **contrato de alquiler con opción a compra** antes de retirar la moto, donde quedan claras las condiciones de pago.",
  },

  // COMPRA DE MOTOS
  {
    id: "compra-como",
    categoria: "compra",
    chipLabel: "🏍️ Cómo comprar",
    respuesta:
      "Elegís tu moto en el catálogo, pagás el **anticipo** del plan que prefieras (**3 o 6 cuotas**) y coordinamos la firma de la documentación para que te la lleves.",
  },
  {
    id: "compra-requisitos",
    categoria: "compra",
    chipLabel: "📋 Requisitos compra",
    respuesta:
      "Necesitás **DNI** y, según tu edad o situación, puede pedirse **garante**. No hace falta banco ni tarjeta de crédito.",
  },
  {
    id: "compra-financiamiento",
    categoria: "compra",
    chipLabel: "💳 Financiamiento",
    respuesta:
      "Elegís el **plan de 3 o 6 cuotas**, pagás el **anticipo** correspondiente y el resto en **cuotas fijas** en pesos. Al retirar la moto firmás el **formulario 08** y un **pagaré** como garantía de pago. Financiación propia, sin bancos ni tarjeta.",
  },

  // GENERAL
  {
    id: "gral-zonas",
    categoria: "general",
    chipLabel: "📍 Zonas",
    respuesta:
      "Trabajamos en **San Miguel de Tucumán y alrededores**, tanto para alquiler como para la venta de motos 0km y usadas.",
  },
  {
    id: "gral-envios",
    categoria: "general",
    chipLabel: "📦 ¿Hacen envíos?",
    respuesta:
      "Por ahora la entrega es en persona dentro de nuestra **zona de cobertura**. Para casos puntuales fuera de zona, consultanos por WhatsApp.",
  },
];

export const CATEGORIA_LABEL: Record<FaqCategoria, string> = {
  alquiler: "ALQUILER",
  compra: "COMPRA DE MOTOS",
  general: "GENERAL",
};
