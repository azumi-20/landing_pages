export type SolutionStatus = 'active' | 'coming-soon' | 'hidden';

interface CommercialCta {
  label: string;
}

interface CommercialPrice {
  amount: number;
  currency: 'HNL';
  qualifier: 'Desde' | 'Gratuita';
}

interface CommercialOffer {
  id: string;
  name: string;
  price?: CommercialPrice;
  duration?: string;
  cadence?: string;
  condition?: string;
}

interface CommercialService {
  id: string;
  name: string;
  shortName: string;
  description: string;
  path: string;
  contactService: string;
  cta: CommercialCta;
  cardCta: string;
  icon: string;
  capabilities: readonly string[];
  entryOffer: CommercialOffer;
}

interface SpecializedSolution extends CommercialService {
  status: SolutionStatus;
  slug: string;
}

export interface VerifiedMetric {
  id: string;
  value: string;
  meaning: string;
  evidenceReference: string;
}

export const commercialDestinations = {
  contactPath: '/contacto'
} as const;

export const commercialCtas = {
  fitCall: { label: 'Agendar llamada de encaje' },
  contact: { label: 'Abrir formulario' },
  whatsapp: {
    label: 'Abrir WhatsApp',
    message: 'Hola HGuerra, quiero contarte un desafío operativo para evaluar una posible solución.'
  }
} as const;

export const coreService: CommercialService = {
  id: 'automatizacion-de-procesos-e-ia',
  name: 'Automatización de Procesos e IA',
  shortName: 'Automatización de procesos e IA',
  description:
    'Automatización a la medida para procesos administrativos, comerciales y operativos: datos, documentos, ventas, inventario, reportes, aprobaciones, seguimiento e integraciones.',
  path: '/automatizacion-con-ia-agentica',
  contactService: 'automatizacion-con-ia-agentica',
  cta: commercialCtas.fitCall,
  cardCta: 'Ver Automatización',
  icon: 'fa-robot',
  capabilities: [
    'Ventas, inventario, solicitudes y documentos',
    'Reportes, aprobaciones y seguimiento',
    'Integraciones, workflows y reglas de negocio',
    'IA cuando aporta valor al proceso'
  ],
  entryOffer: {
    id: 'sprint-automatizacion',
    name: 'Sprint de Automatización',
    price: { amount: 19_900, currency: 'HNL', qualifier: 'Desde' },
    duration: '10 a 15 días hábiles según alcance'
  }
};

export const solutions: readonly SpecializedSolution[] = [
  {
    id: 'operaciones-de-campo',
    name: 'Digitalización de Operaciones de Campo',
    shortName: 'Operaciones de campo',
    description:
      'Sistemas para controlar órdenes, personal, evidencia y supervisión cuando el trabajo ocurre fuera de la oficina.',
    path: '/gestion-de-operaciones-de-campo',
    slug: 'gestion-de-operaciones-de-campo',
    status: 'hidden',
    contactService: 'gestion-operaciones-de-campo',
    cta: commercialCtas.fitCall,
    cardCta: 'Ver Operaciones de Campo',
    icon: 'fa-map-marked-alt',
    capabilities: [
      'Captura y coordinación de equipos en terreno',
      'Evidencia y seguimiento operativo',
      'Integración con procesos de oficina'
    ],
    entryOffer: {
      id: 'piloto-operaciones-de-campo',
      name: 'Piloto de Operaciones de Campo'
    }
  },
  {
    id: 'cursos-por-whatsapp',
    name: 'Cursos por WhatsApp',
    shortName: 'Cursos por WhatsApp',
    description: 'Formación práctica por WhatsApp para procesos y herramientas operativas.',
    path: '/cursos-por-whatsapp',
    slug: 'cursos-por-whatsapp',
    status: 'coming-soon',
    contactService: 'otro',
    cta: commercialCtas.contact,
    cardCta: 'Próximamente',
    icon: 'fa-comments',
    capabilities: [],
    entryOffer: {
      id: 'curso-por-whatsapp',
      name: 'Cursos por WhatsApp'
    }
  }
];

export const activeSolutions = solutions.filter((solution) => solution.status === 'active');

export const funnelOffers = {
  fitCall: {
    id: 'llamada-de-encaje',
    name: 'Llamada de encaje',
    price: { amount: 0, currency: 'HNL', qualifier: 'Gratuita' },
    duration: '15 minutos'
  },
  operationalDiagnosis: {
    id: 'diagnostico-operativo',
    name: 'Diagnóstico operativo',
    price: { amount: 4_900, currency: 'HNL', qualifier: 'Desde' },
    condition: 'Acreditable a una implementación contratada dentro de 30 días'
  },
  ongoingSupport: {
    id: 'soporte-y-mejora-continua',
    name: 'Soporte y mejora continua',
    price: { amount: 4_000, currency: 'HNL', qualifier: 'Desde' },
    cadence: 'mensuales'
  }
} as const;

// TODO: Promote only claims with validated evidence and a traceable reference.
export const VERIFIED_METRICS: readonly VerifiedMetric[] = [];

export const businessServices = [
  {
    id: 'madurez', group: 'consultoria', title: 'Madurez', icon: 'fa-magnifying-glass-chart',
    need: 'Querés avanzar con datos e IA, pero no está claro qué capacidades tenés ni qué preparar primero.',
    work: 'Evaluamos objetivos, procesos, personas, datos y controles dentro de un alcance acordado. Identificamos fortalezas y brechas con evidencia, no suposiciones.',
    deliverables: ['Diagnóstico de capacidades con evidencia', 'Brechas priorizadas según el cambio que buscás'],
    success: 'Sabés dónde estás parado y qué condiciones faltan antes de invertir.'
  },
  {
    id: 'hoja-de-ruta', group: 'consultoria', title: 'Hoja de ruta', icon: 'fa-route',
    need: 'Tenés el diagnóstico, pero falta decidir qué abordar primero y en qué orden.',
    work: 'Definimos el estado objetivo y priorizamos iniciativas según valor, esfuerzo, riesgos y dependencias. Acordamos criterios de éxito y responsables.',
    deliverables: ['Estado objetivo acorde al negocio', 'Iniciativas priorizadas con dependencias y responsables'],
    success: 'Una ruta accionable para decidir qué hacer primero y cómo medir el avance.'
  },
  {
    id: 'adopcion', group: 'consultoria', title: 'Adopción', icon: 'fa-users',
    need: 'La solución existe, pero el equipo no la usa o no la entiende.',
    work: 'Trabajamos con el equipo para que entienda el cambio, lo incorpore al trabajo diario y sepa cuándo pedir ayuda o corregir.',
    deliverables: ['Sesiones de transferencia y uso con el equipo', 'Definición de responsables y prácticas de uso'],
    success: 'El equipo usa lo construido y lo sostiene sin depender de mí.'
  },
  {
    id: 'acompanamiento', group: 'consultoria', title: 'Acompañamiento', icon: 'fa-handshake',
    need: 'Las iniciativas avanzan, pero falta seguimiento y decisiones de evolución.',
    work: 'Revisamos resultados, ajustamos prioridades y tomamos decisiones de evolución con criterio de negocio.',
    deliverables: ['Sesiones de seguimiento y revisión de resultados', 'Prioridades de evolución ajustadas a la realidad'],
    success: 'El cambio no se estanca; se ajusta y crece con el negocio.'
  },
  {
    id: 'datos', group: 'ingenieria', title: 'Datos confiables para decidir', icon: 'fa-database',
    need: 'Cada área tiene una versión del dato y preparar información sigue consumiendo tiempo que debería dedicarse a analizar.',
    work: 'Diseño e implemento integraciones, flujos de datos, controles de calidad e indicadores conectados con tus decisiones.',
    deliverables: ['Flujos de datos integrados y documentados', 'Indicadores, validaciones y seguimiento de fallos'],
    success: 'Evaluamos calidad, disponibilidad y utilidad de la información frente al punto de partida.'
  },
  {
    id: 'integracion', group: 'ingenieria', title: 'Integración de sistemas', icon: 'fa-network-wired',
    need: 'Tus sistemas no se hablan entre sí y la información se copia a mano o se pierde entre áreas.',
    work: 'Conecto las herramientas que ya usás mediante integraciones e interfaces acordadas. Evito reemplazos innecesarios y mantengo una fuente de verdad para los datos que circulan.',
    deliverables: ['Integraciones entre sistemas existentes', 'Contratos de datos, manejo de errores y monitoreo de fallos'],
    success: 'La información fluye sin copias manuales y cada área trabaja con los mismos datos.'
  },
  {
    id: 'ia', group: 'ingenieria', title: 'Inteligencia artificial aplicada', icon: 'fa-brain',
    need: 'Hay documentos, conocimiento o tareas que podrían aprovecharse mejor, pero una demostración aislada no resuelve el trabajo real.',
    work: 'Construyo soluciones para consultar conocimiento, procesar documentos y asistir procesos. Integro los sistemas existentes y defino evaluación, límites y revisión humana.',
    deliverables: ['Solución integrada al flujo de trabajo acordado', 'Evaluación, controles, documentación y transferencia'],
    success: 'Medimos utilidad, calidad y riesgos antes de ampliar el alcance; no todo necesita IA.'
  },
  {
    id: 'software', group: 'ingenieria', title: 'Desarrollo de software a medida', icon: 'fa-code',
    need: 'Cuando una prioridad requiere una herramienta que tus sistemas actuales no cubren, también puedo desarrollar el software necesario.',
    work: 'Como complemento a la consultoría y las soluciones de datos e IA, desarrollo aplicaciones adaptadas a tus procesos y puntos de dolor. Uso agentes de IA para asistir la construcción, bajo mi dirección y revisión técnica; el software entregado puede incluir IA o no, según lo que necesités resolver.',
    deliverables: ['Aplicación o módulo con reglas de negocio e integraciones acordadas', 'Primera versión útil en producción, validaciones según el riesgo, documentación y transferencia'],
    success: 'Buscamos calidad verificable, costos contenidos y una puesta en producción ágil: priorizamos lo necesario, reutilizamos lo que funciona y avanzamos por entregas pequeñas. Alcance, plazos y mantenimiento se acuerdan con vos.'
  }
] as const;
