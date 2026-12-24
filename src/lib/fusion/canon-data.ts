// Canon TAMV MD-X4 — 10 capas constitucionales
// Derivado del documento fuente tamvfinalx.docx

export interface CanonLayer {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  body: string;
  bullets: string[];
}

export const CANON_LEMA =
  "Mientras existan ojos que sueñen y manos que construyan, TAMV vivirá.";

export const CANON_AUTOR = {
  name: "TAMV Genesis Mother",
  orcid: "0009-0008-5050-1539",
  role: "Arquitectura fundacional del Meta-Sistema",
};

export const CANON_LAYERS: CanonLayer[] = [
  {
    id: 0,
    code: "0",
    title: "Declaración de Naturaleza",
    subtitle: "Texto canónico, no documentación técnica",
    body:
      "Este documento no es manual ni README. Es el texto fundacional de una plataforma soberana. " +
      "Define qué es TAMV antes de definir cómo funciona. La diferencia es deliberada: primero la " +
      "naturaleza ontológica, después la implementación.",
    bullets: [
      "Texto canónico autoritativo",
      "Lenguaje constitucional, no operativo",
      "Antecede a todo código y arquitectura",
    ],
  },
  {
    id: 1,
    code: "I",
    title: "Identidad y Horizonte",
    subtitle: "Qué es TAMV y hacia dónde mira",
    body:
      "TAMV es una plataforma soberana de inteligencia distribuida. No proyecto, no producto: " +
      "infraestructura cognitiva multi-capa diseñada para sobrevivir a sus creadores. Horizonte " +
      "operativo: décadas, no trimestres.",
    bullets: [
      "Plataforma, no proyecto",
      "Soberanía técnica y ética",
      "Horizonte operativo de décadas",
    ],
  },
  {
    id: 2,
    code: "II",
    title: "Patrimonio Canónico",
    subtitle: "Texto, código, marca, datos y narrativa",
    body:
      "El patrimonio TAMV se compone de cinco activos indivisibles: el texto canónico, la " +
      "documentación viva, el código fuente, la marca y los datos. Ninguno puede comprometerse " +
      "sin afectar la integridad del sistema.",
    bullets: ["Texto canónico", "Documentación", "Código", "Marca", "Datos"],
  },
  {
    id: 3,
    code: "III",
    title: "Topología Operativa",
    subtitle: "TNCE: 195 nodos, 7 federaciones, ledger BookPI",
    body:
      "La red se organiza en 7 federaciones de aproximadamente 27 nodos cada una. El total de 195 " +
      "nodos forma la Topología de Nodos Coherentemente Entrelazados (TNCE). Toda transacción " +
      "queda registrada en el ledger BookPI inmutable.",
    bullets: [
      "195 nodos coherentes",
      "7 federaciones autónomas",
      "Ledger BookPI inmutable",
    ],
  },
  {
    id: 4,
    code: "IV",
    title: "Fuentes de Valor",
    subtitle: "Cómo TAMV genera y preserva riqueza",
    body:
      "El valor surge de la coordinación entre nodos, no de la extracción. Modelo económico " +
      "regenerativo: cada interacción aumenta el capital cognitivo del sistema en lugar de " +
      "agotarlo.",
    bullets: [
      "Coordinación, no extracción",
      "Capital cognitivo regenerativo",
      "UTAMV como unidad de valor",
    ],
  },
  {
    id: 5,
    code: "V",
    title: "Núcleo Ético — Isabella",
    subtitle: "Razonamiento ético, no caja negra",
    body:
      "Isabella AI no es asistente conversacional ni motor de recomendación. Es el núcleo de " +
      "razonamiento ético del sistema: toda decisión orquestada pasa por su evaluación y queda " +
      "registrada con su justificación.",
    bullets: [
      "Decisiones trazables",
      "No caja negra",
      "Veto ético sobre comandos",
    ],
  },
  {
    id: 6,
    code: "VI",
    title: "Infraestructura Económica",
    subtitle: "MSR Ledger + BookPI",
    body:
      "Doble registro: MSR (Multi-Source Reconciliation) para flujos económicos y BookPI para " +
      "patrimonio canónico. Toda emisión de UTAMV requiere prueba de contribución verificable.",
    bullets: [
      "Doble ledger MSR + BookPI",
      "Prueba de contribución",
      "Trazabilidad inmutable",
    ],
  },
  {
    id: 7,
    code: "VII",
    title: "Unidad UTAMV",
    subtitle: "Token económico del ecosistema",
    body:
      "UTAMV es la unidad económica nativa. No criptomoneda especulativa: representación digital " +
      "de capital cognitivo aportado al sistema. Convertible bajo reglas estrictas del Canon.",
    bullets: [
      "Capital cognitivo digitalizado",
      "No especulativo",
      "Conversión regulada por Canon",
    ],
  },
  {
    id: 8,
    code: "VIII",
    title: "Gobernanza Distribuida",
    subtitle: "Decisiones por federación, no por individuo",
    body:
      "Ningún nodo individual puede modificar el Canon. Cambios al texto canónico requieren " +
      "consenso de al menos 5 de las 7 federaciones, mediado por Isabella y registrado en BookPI.",
    bullets: [
      "Consenso 5 de 7 federaciones",
      "Mediación de Isabella",
      "Registro inmutable de cambios",
    ],
  },
  {
    id: 9,
    code: "IX",
    title: "Alineación Externa",
    subtitle: "NIST AI RMF, UNESCO IA Ética",
    body:
      "TAMV se alinea voluntariamente con marcos internacionales: NIST AI Risk Management " +
      "Framework, recomendaciones UNESCO sobre ética de la IA, y principios de Floridi sobre " +
      "gobernanza digital.",
    bullets: ["NIST AI RMF", "UNESCO IA Ética", "Principios Floridi"],
  },
  {
    id: 10,
    code: "X",
    title: "Bibliografía y Genealogía",
    subtitle: "Linaje intelectual del Canon",
    body:
      "TAMV reconoce explícitamente sus deudas intelectuales: Floridi (ética de la información), " +
      "Ostrom (gobernanza de comunes), Lessig (código como ley), y la tradición de la cibernética " +
      "de segundo orden de von Foerster.",
    bullets: [
      "Luciano Floridi — Ética de la información",
      "Elinor Ostrom — Gobernanza de comunes",
      "Lawrence Lessig — Code is law",
      "Heinz von Foerster — Cibernética de segundo orden",
    ],
  },
];
