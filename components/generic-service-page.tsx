import Link from 'next/link';
import type { Service } from '@/types';

const plans: Record<string, {
  starter: { title: string; price: string; monthly: string; note: string };
  pro: { title: string; price: string; monthly: string; note: string };
  scale: { title: string; price: string; monthly: string; note: string };
  note: string;
}> = {
  'web-development': {
    starter: { title: 'Starter', price: '$12,900', monthly: '$3,900', note: 'Landing page premium con estructura clara y conversiones listas.' },
    pro: { title: 'Sistema interno Pro', price: '$24,900', monthly: '$6,900', note: 'Sitio + CMS + integración + dashboard + automatizaciones.' },
    scale: { title: 'Scale', price: '$49,900', monthly: '$11,900', note: 'Ecosistema completo, CRM, módulos y crecimiento continuo.' },
    note: 'Para proyectos con más páginas, funciones o integración de datos, el alcance final se ajusta después del diagnóstico.'
  },
  ecommerce: {
    starter: { title: 'Starter', price: '$29,900', monthly: '$5,900', note: 'Tienda inicial con catálogo, pagos y flujo básico.' },
    pro: { title: 'Sistema interno Pro', price: '$59,900', monthly: '$12,900', note: 'Catálogo avanzado, automatización, CRM, inventario y operaciones integradas.' },
    scale: { title: 'Scale', price: '$99,900', monthly: '$19,900', note: 'Marketplace, multi-sucursal, reportes avanzados y crecimiento escalable.' },
    note: 'Incluye cumplimiento, pagos y flujo comercial. Comisiones, licencias y cargas masivas se cotizan por separado.'
  },
  'social-media': {
    starter: { title: 'Starter', price: '$8,900', monthly: '$3,900', note: 'Gestión básica para 2 canales con calendario y contenido semanal.' },
    pro: { title: 'Sistema interno Pro', price: '$18,900', monthly: '$7,900', note: 'Estrategia, producción, community, pauta y reporting semanal.' },
    scale: { title: 'Scale', price: '$34,900', monthly: '$14,900', note: 'Operación completa con campañas, reel strategy y escalamiento de comunidad.' },
    note: 'Producción profesional, pauta, video y activaciones extra se cotizan según el alcance real.'
  },
  'google-ads': {
    starter: { title: 'Starter', price: '$9,900', monthly: '$4,900', note: 'Configuración y lanzamiento de una campaña con seguimiento básico.' },
    pro: { title: 'Sistema interno Pro', price: '$19,900', monthly: '$8,900', note: 'Multi-campaña, tráfico calificado, conversiones y reportes continuos.' },
    scale: { title: 'Scale', price: '$39,900', monthly: '$16,900', note: 'Estrategia de crecimiento, remarketing y optimización continua.' },
    note: 'La inversión publicitaria no está incluida; se usa según el presupuesto del cliente.'
  },
  tiktok: {
    starter: { title: 'Starter', price: '$14,900', monthly: '$6,900', note: 'Configuración y catálogo inicial para venta en TikTok.' },
    pro: { title: 'Sistema interno Pro', price: '$29,900', monthly: '$11,900', note: 'Contenido, catálogo, live flows y optimización comercial continua.' },
    scale: { title: 'Scale', price: '$59,900', monthly: '$19,900', note: 'Escala completa con creators, campañas activas y optimización de ventas.' },
    note: 'Incluye configuración inicial; creators, contenido extra y volumen alto se cotizan según el plan real.'
  },
  'influencer-marketing': {
    starter: { title: 'Starter', price: '$11,900', monthly: '$4,900', note: 'Búsqueda y coordinación básica con 2-3 creators.' },
    pro: { title: 'Sistema interno Pro', price: '$21,900', monthly: '$9,900', note: 'Estrategia con creators, briefs, gestión y reporting de resultados.' },
    scale: { title: 'Scale', price: '$44,900', monthly: '$18,900', note: 'Campaña de expansión con múltiples creadores, UGC y contenido de prueba.' },
    note: 'Los honorarios de creators no se incluyen; se abonan por separado según la colaboración.'
  },
  seo: {
    starter: { title: 'Starter', price: '$11,900', monthly: '$4,900', note: 'Auditoría y optimización básica visible en 90 días.' },
    pro: { title: 'Sistema interno Pro', price: '$21,900', monthly: '$8,900', note: 'SEO técnico + blogs + estrategia orgánica + posición local.' },
    scale: { title: 'Scale', price: '$39,900', monthly: '$16,900', note: 'Estrategia SEO integral para crecimiento sostenido.' },
    note: 'El crecimiento orgánico requiere continuidad, ajustes y contenido editorial mensual.'
  },
  branding: {
    starter: { title: 'Starter', price: '$15,900', monthly: '$5,900', note: 'Identidad visual básica con logo y lineamientos esenciales.' },
    pro: { title: 'Sistema interno Pro', price: '$29,900', monthly: '$9,900', note: 'Brand system completo con manual, touchpoints y assets.' },
    scale: { title: 'Scale', price: '$59,900', monthly: '$19,900', note: 'Sistema estratégico para expansión, campañas y operadores de marca.' },
    note: 'Rediseños extensos, packaging o producción fotográfica se cotizan aparte según proyecto.'
  },
  automation: {
    starter: { title: 'Starter', price: '$18,900', monthly: '$4,900', note: 'Automatización simple con un flujo principal y dos integraciones.' },
    pro: { title: 'Sistema interno Pro', price: '$34,900', monthly: '$9,900', note: 'Flujos multi-etapa, CRM, WhatsApp, email y operación centralizada.' },
    scale: { title: 'Scale', price: '$69,900', monthly: '$18,900', note: 'Operación completa con múltiples sistemas, reportes y AI assist.' },
    note: 'APIs adicionales, licencias y consumo extra se consideran al momento de la integración.'
  },
  'custom-software': {
    starter: { title: 'Starter', price: '$19,900', monthly: '$5,900', note: 'Prototipo o herramienta básica para resolver un proceso puntual.' },
    pro: { title: 'Sistema interno Pro', price: '$49,900', monthly: '$12,900', note: 'Plataforma con usuarios, paneles, flujos y automatizaciones internas.' },
    scale: { title: 'Scale', price: '$99,900', monthly: '$24,900', note: 'Sistema empresarial con administración, analytics y escalamiento.' },
    note: 'El precio final depende del alcance, usuarios, integraciones y SLA requerido.'
  },
  'artificial-intelligence': {
    starter: { title: 'Starter', price: '$14,900', monthly: '$4,900', note: 'Asistente IA para un proceso puntual con flujo básico.' },
    pro: { title: 'Sistema interno Pro', price: '$29,900', monthly: '$9,900', note: 'Automatización con IA, tareas, base de conocimiento y soporte operacional.' },
    scale: { title: 'Scale', price: '$59,900', monthly: '$18,900', note: 'Sistema inteligente conectado a negocio, ventas y atención con analítica.' },
    note: 'APIs, entrenamiento y conectividad con sistemas existentes se cotizan a detalle.'
  }
};

const bundlePlans: Record<string, {
  title: string;
  price: string;
  monthly: string;
  description: string;
  items: string[];
}[]> = {
  'web-development': [
    {
      title: 'Landing premium',
      price: '$12,900',
      monthly: '$3,900',
      description: 'Sitio enfocado en marca y conversión para negocio que está arrancando.',
      items: ['1-3 secciones clave', 'Diseño premium', 'SEO básico', 'Formulario', 'WhatsApp CTA', 'Soporte inicial']
    },
    {
      title: 'Sitio comercial Pro',
      price: '$24,900',
      monthly: '$6,900',
      description: 'Sitio más completo con contenido, servicios y mejor estructura comercial.',
      items: ['5-8 secciones', 'CMS', 'Secciones de servicios', 'Integración CRM', 'Panel de contenido', 'Mantenimiento mensual']
    },
    {
      title: 'Portal digital Scale',
      price: '$49,900',
      monthly: '$11,900',
      description: 'Ecosistema web para negocio con volumen, múltiples procesos y operaciones más complejas.',
      items: ['Múltiples páginas', 'Módulos', 'Dashboard', 'APIs', 'Integraciones', 'Soporte avanzado']
    }
  ],
  'custom-software': [
    {
      title: 'MVP app web',
      price: '$19,900',
      monthly: '$5,900',
      description: 'Solución funcional para validar un proceso o app interna en versión inicial.',
      items: ['App web funcional', 'Login', 'Dashboard', 'Base de datos', 'Autenticación', 'Soporte básico']
    },
    {
      title: 'App web + iOS',
      price: '$49,900',
      monthly: '$12,900',
      description: 'Paquete con app digital y móvil para operar mejor y vender más por varios canales.',
      items: ['Web app', 'iOS app', 'Usuarios', 'Notificaciones', 'Integraciones', 'Soporte de lanzamiento']
    },
    {
      title: 'Sistema interno enterprise',
      price: '$99,900',
      monthly: '$24,900',
      description: 'Plataforma completa para management, administración, ventas y operación centralizada.',
      items: ['Módulos personalizados', 'Roles y permisos', 'Dashboards', 'APIs', 'Analytics', 'SLA y soporte']
    }
  ],
  ecommerce: [
    {
      title: 'Tienda esencial',
      price: '$29,900',
      monthly: '$5,900',
      description: 'Tienda enfocada en vender con catalogo claro, pagos y conversión rápida.',
      items: ['Catálogo', 'Carrito', 'Checkout', 'Pagos', 'SEO básico', 'WhatsApp']
    },
    {
      title: 'Ecommerce Pro',
      price: '$59,900',
      monthly: '$12,900',
      description: 'Ecommerce con automatización, mejores procesos y más herramientas para vender más.',
      items: ['Inventario', 'Promociones', 'CRM', 'Notificaciones', 'Tracking', 'Optimización']
    },
    {
      title: 'Ecommerce Scale',
      price: '$99,900',
      monthly: '$19,900',
      description: 'Apertura de operaciones más grandes con módulos y escalabilidad comercial.',
      items: ['Multi-sucursal', 'Marketplace', 'Panel comercial', 'Integraciones', 'Reportes avanzados', 'Soporte experto']
    }
  ],
  'social-media': [
    {
      title: 'Contenido inicial',
      price: '$8,900',
      monthly: '$3,900',
      description: 'Posicionamiento simple para crear presencia social con contenido constante.',
      items: ['Calendario', '2 canales', 'Reels', 'Copy', 'Diseño', 'Reporte básico']
    },
    {
      title: 'Social Growth',
      price: '$18,900',
      monthly: '$7,900',
      description: 'Estrategia y ejecución para comunidad, reputación y mejores conversiones.',
      items: ['Estrategia', 'Producción', 'Community', 'Ads', 'Reels', 'Reporting']
    },
    {
      title: 'Social Scale',
      price: '$34,900',
      monthly: '$14,900',
      description: 'Ejecución completa para marcas con mayor volumen, pauta y comunidad activa.',
      items: ['Campañas', 'Producción continua', 'Influencers', 'Ads', 'Analytics', 'Soporte completo']
    }
  ],
  'google-ads': [
    {
      title: 'Campaña básica',
      price: '$9,900',
      monthly: '$4,900',
      description: 'Lanzamiento ligero para captar clientes desde una campaña bien enfocada.',
      items: ['Setup', 'Audiencia', 'Tracking', 'Optimización', 'Reporte', 'Creative']
    },
    {
      title: 'Ads Pro',
      price: '$19,900',
      monthly: '$8,900',
      description: 'Estrategia más sólida para crecimiento de tráfico y conversiones reales.',
      items: ['Multi-campañas', 'Remarketing', 'Landing page', 'A/B testing', 'Reporting', 'Optimización']
    },
    {
      title: 'Ads Scale',
      price: '$39,900',
      monthly: '$16,900',
      description: 'Escala de adquisición para negocio con volumen y foco en ROAS alto.',
      items: ['Segmentación', 'Creative testing', 'Dashboard', 'CRO', 'Estrategia', 'Soporte prioritario']
    }
  ],
  'influencer-marketing': [
    {
      title: 'Starter',
      price: '$11,900',
      monthly: '$4,900',
      description: 'Búsqueda y coordinación básica con 2-3 creators para darle arranque a la campaña.',
      items: ['Selección de creators', 'Brief inicial', 'Coordinación', 'Seguimiento básico', 'Reporte de resultados', 'Ajustes simples']
    },
    {
      title: 'Sistema interno Pro',
      price: '$21,900',
      monthly: '$9,900',
      description: 'Estrategia con creators, briefs, gestión y reporting para campañas más contundentes.',
      items: ['Estrategia de creators', 'Briefs y contenido', 'Gestión de producción', 'Reportes de resultados', 'Optimización', 'Soporte activo']
    },
    {
      title: 'Scale',
      price: '$44,900',
      monthly: '$18,900',
      description: 'Campaña de expansión con múltiples creadores, UGC y contenido de prueba para escalar.',
      items: ['Múltiples creators', 'UGC y pruebas', 'Expansión de campaña', 'Analítica', 'Operación de contenido', 'Escalamiento continuo']
    }
  ],
  seo: [
    {
      title: 'SEO base',
      price: '$11,900',
      monthly: '$4,900',
      description: 'Pruebas y ajustes iniciales para empezar a ganar visibilidad orgánica.',
      items: ['Auditoría', 'SEO técnico', 'Palabras clave', 'Página base', 'Reporte', 'Ajustes']
    },
    {
      title: 'SEO Growth',
      price: '$21,900',
      monthly: '$8,900',
      description: 'Estrategia orgánica para crecer en relevancia y tráfico calificado.',
      items: ['SEO avanzado', 'Contenido', 'Local SEO', 'Tracking', 'Analítica', 'Ajustes mensuales']
    },
    {
      title: 'SEO Scale',
      price: '$39,900',
      monthly: '$16,900',
      description: 'Estrategia robusta para construir autoridad y posicionamiento sostenido.',
      items: ['Contenido editorial', 'Authority build', 'A/B páginas', 'SEO dashboard', 'Soporte', 'Estrategia anual']
    }
  ],
  branding: [
    {
      title: 'Brand básico',
      price: '$15,900',
      monthly: '$5,900',
      description: 'Identidad visual clara para empezar a verse más profesional.',
      items: ['Logo', 'Colores', 'Tipografía', 'Manual', 'Assets', 'Soporte']
    },
    {
      title: 'Brand Pro',
      price: '$29,900',
      monthly: '$9,900',
      description: 'Sistema de marca más completo con herramientas para vender y crecer.',
      items: ['Sistema completo', 'Manual', 'Social kit', 'Packaging', 'Campañas', 'Material promocional']
    },
    {
      title: 'Brand Scale',
      price: '$59,900',
      monthly: '$19,900',
      description: 'Marca más fuerte para expansión, campañas y presencia premium.',
      items: ['Brand system', 'Directional strategy', 'Lanzamientos', 'Contenido visual', 'Assets premium', 'Soporte creativo']
    }
  ],
  automation: [
    {
      title: 'Flujo básico',
      price: '$18,900',
      monthly: '$4,900',
      description: 'Automatización simple para eliminar tareas repetitivas del negocio.',
      items: ['1 flujo', 'WhatsApp', 'Email', 'Integración', 'Reporte', 'Soporte']
    },
    {
      title: 'Operación conectada',
      price: '$34,900',
      monthly: '$9,900',
      description: 'Más procesos, más control y menos trabajo manual por parte del equipo.',
      items: ['Múltiples flujos', 'CRM', 'WhatsApp', 'Formularios', 'Dashboard', 'Ajustes']
    },
    {
      title: 'Sistema automatizado',
      price: '$69,900',
      monthly: '$18,900',
      description: 'Operación total con conexiones, análisis y escalabilidad real.',
      items: ['Ecosistema completo', 'APIs', 'Dashboards', 'AI assist', 'SLA', 'Soporte experto']
    }
  ],
  'artificial-intelligence': [
    {
      title: 'Asistente IA',
      price: '$14,900',
      monthly: '$4,900',
      description: 'Herramienta de IA para atender o automatizar tareas especificas del negocio.',
      items: ['Asistente', 'Base de conocimiento', 'Automatización', 'Integración', 'Ajustes', 'Soporte inicial']
    },
    {
      title: 'IA para atención',
      price: '$29,900',
      monthly: '$9,900',
      description: 'IA para atención, contenido y apoyo más rápido al equipo.',
      items: ['Atención', 'Contenido', 'Workflow', 'Analytics', 'Integración', 'Ajustes']
    },
    {
      title: 'IA de negocio',
      price: '$59,900',
      monthly: '$18,900',
      description: 'Sistema inteligente para operaciones y decisiones con más velocidad.',
      items: ['IA aplicada', 'Dashboards', 'Automatización', 'Módulos', 'Analytics', 'SLA']
    }
  ]
};

export function GenericServicePage({ service: s }: { service: Service }) {
  const packageData = plans[s.slug] || {
    starter: { title: 'Starter', price: '$14,900', monthly: '$4,900', note: 'Solución esencial para empezar con un primer nivel de operación.' },
    pro: { title: 'Sistema interno Pro', price: '$29,900', monthly: '$9,900', note: 'Modelo ideal para escalar operación, herramientas y automatización.' },
    scale: { title: 'Scale', price: '$59,900', monthly: '$18,900', note: 'Sistema pensado para operaciones más complejas y crecimiento sostenido.' },
    note: 'El alcance final se define con un diagnóstico de negocio.'
  };

  const webDevelopmentTiers = [
    { title: 'Landing Web', price: '$18,900', monthly: '$4,900', note: 'Sitio moderno con estructura de conversión, diseño premium y contenido comercial básico.' },
    { title: 'Web Comercial', price: '$29,900', monthly: '$6,900', note: 'Página corporativa con secciones, CMS, formularios, WhatsApp y SEO base.' },
    { title: 'Catálogo Web', price: '$49,900', monthly: '$9,900', note: 'Catálogo con productos, categorías, buscador, contacto y panel administrativo sencillo.' },
    { title: 'Ecommerce Basico', price: '$79,900', monthly: '$15,900', note: 'Carrito de compras, pagos, inventario y flujo de compra con frontend y backend funcional.' },
    { title: 'Sistema Web Pro', price: '$149,900', monthly: '$29,900', note: 'Sistema interno web con panel administrativo, roles, dashboard, procesos y lógica de negocio.' },
    { title: 'Plataforma Web', price: '$249,900', monthly: '$49,900', note: 'Producto web completo con catalogo, carrito, administración, integraciones y escalabilidad para operación real.' }
  ];

  const defaultSoftwareCards = [
    { title: 'Starter', price: '$18,900', monthly: '$4,900', note: 'Solución esencial para poner en marcha un primer flujo funcional.' },
    { title: 'Pro', price: '$29,900', monthly: '$7,900', note: 'Más alcance, más automatización y mejor control operativo.' },
    { title: 'Growth', price: '$44,900', monthly: '$12,900', note: 'Ajuste para crecimiento con más procesos y mejor seguimiento.' },
    { title: 'Scale', price: '$69,900', monthly: '$18,900', note: 'Sistema sólido para operación con más volumen y escalabilidad.' },
    { title: 'Enterprise', price: '$99,900', monthly: '$24,900', note: 'Solución para negocios con criticidad, varios procesos y más integración.' },
    { title: 'Premium', price: '$149,900', monthly: '$39,900', note: 'Ecosistema completo, productividad y operación a nivel empresarial.' }
  ];

  const isSoftwareService = ['custom-software', 'web-development', 'automation', 'artificial-intelligence'].includes(s.slug);

  const cards = s.slug === 'web-development'
    ? webDevelopmentTiers
    : s.slug === 'custom-software'
      ? [
        { title: 'Prototipo UX/UI', price: '$14,900', monthly: '$4,900', note: 'Valida la idea antes de invertir en el desarrollo completo.' },
        { title: 'App web', price: '$49,900', monthly: '$9,900', note: 'Plataforma responsive accesible desde cualquier navegador.' },
        { title: 'Catálogo inteligente', price: '$39,900', monthly: '$7,900', note: 'Catálogo conectado para vender, recomendar y cotizar automáticamente.' },
        { title: 'Sistema interno', price: '$59,900', monthly: '$12,900', note: 'Digitaliza operaciones, áreas, clientes y documentos.' },
        { title: 'App móvil', price: '$69,900', monthly: '$14,900', note: 'Aplicación para iOS y Android con una sola base tecnológica.' },
        { title: 'SaaS o plataforma', price: '$99,900', monthly: '$19,900', note: 'Producto escalable con cuentas, planes y pagos recurrentes.' }
      ]
      : isSoftwareService
        ? defaultSoftwareCards
        : [packageData.starter, packageData.pro, packageData.scale];

  const formatPriceValue = (amount: string, add: number) => {
    const cleaned = Number((amount || '').replace(/[^\d]/g, '')) || 0;
    const adjusted = cleaned + add;
    return `$${adjusted.toLocaleString('es-MX')}`;
  };

  const getInstallationFee = (tierTitle: string) => {
    const name = tierTitle.toLowerCase();
    if (name.includes('starter')) return '$1,900';
    if (name.includes('pro') || name.includes('growth')) return '$3,900';
    if (name.includes('scale') || name.includes('enterprise')) return '$6,900';
    return '$2,900';
  };

  const getMonthlyPlanValue = (amount: string) => {
    const cleaned = Number((amount || '').replace(/[^\d]/g, '')) || 0;
    if (!cleaned) return '$0';
    return `$${Math.round(cleaned * 0.1).toLocaleString('es-MX')}`;
  };

  const monthlyPlanNotice = 'Mensualmente el plan no otorga la plataforma; solo funciona mensual.';

  const isMarketingService = !isSoftwareService;
  const showFinancing = isSoftwareService;
  const showInstallation = isSoftwareService;
  const getFinancingAmount = (amount: string, months: number) => {
    const cleaned = Number((amount || '').replace(/[^\d]/g, '')) || 0;
    if (!cleaned) return '$0';
    return `$${Math.round(cleaned / months).toLocaleString('es-MX')}`;
  };

  const serviceBundles = bundlePlans[s.slug] || [
    {
      title: 'Starter Pack',
      price: '$22,900',
      monthly: '$7,900',
      description: 'Solución esencial para empezar con un primer nivel de presencia y ejecución.',
      items: ['Diagnóstico', 'Diseño base', 'Implementación inicial', 'Ajustes', 'Soporte básico']
    },
    {
      title: 'Growth Pack',
      price: '$49,900',
      monthly: '$14,900',
      description: 'Paquete pensado para crecimiento con más herramientas y mejor operación.',
      items: ['Más alcance', 'Automatización', 'Soporte mensual', 'Dashboard', 'Seguimiento', 'Ajustes']
    },
    {
      title: 'Scale Pack',
      price: '$99,900',
      monthly: '$26,900',
      description: 'Sistema más completo para empresas con crecimiento sostenido y operación avanzada.',
      items: ['Ecosistema completo', 'Integraciones', 'Roles y permisos', 'Analytics avanzado', 'Soporte experto', 'Escalado']
    }
  ];

  const displayCards = cards;

  const contentPackages = {
    fotografia: [
      { title: 'Kit visual básico', price: '$1,200', monthly: '$1,200', note: 'Ideal para empezar con una identidad visual clara y publicaciones profesionales.', items: ['10 fotografías editadas', '3 reel clips', 'Entrega digital', 'Guía de uso', 'Diseño básico', 'Retoque'] },
      { title: 'Catálogo comercial', price: '$1,800', monthly: '$1,800', note: 'Para ecommerce o marca que necesita mostrar productos con calidad comercial.', items: ['15 productos', '2 tomas por producto', 'Fondo limpio', 'Retocadas', 'Formato web', 'Entrega rápida'] },
      { title: 'Contenido mensual', price: '$2,600', monthly: '$2,600', note: 'Producción reiterada para mantener tu feed activo y vender más.', items: ['20 fotos', '8 cortes verticales', 'Planeación mensual', 'Retoque', 'Edición', 'Múltiples formatos'] },
      { title: 'Producto premium', price: '$3,700', monthly: '$3,700', note: 'Ideal para marcas con catálogo más amplio y mayor necesidad de volumen visual.', items: ['30 productos', 'Fotografía comercial', 'Set de fondos', 'Retoque avanzado', 'Entrega en lote', 'Catálogo listo'] },
      { title: 'Campaña visual', price: '$5,400', monthly: '$5,400', note: 'Diseño y rodaje pensado para lanzamiento, promociones y campañas con impacto.', items: ['Concepto visual', 'Producción', 'Fotografía', 'Edición', 'Quick turnaround', 'Piezas para redes'] },
      { title: 'Brand content scale', price: '$8,200', monthly: '$8,200', note: 'Estrategia visual completa para marca con alto volumen y presencia profesional.', items: ['Plan editorial', 'Sesiones', 'Producción', 'Retoque', 'Entregables web', 'Soporte estratégico'] }
    ],
    video: [
      { title: 'Reels starter', price: '$1,400', monthly: '$1,400', note: 'Para empezar con contenido dinámico y sencillo para redes sociales.', items: ['4 reels', 'Guion', 'Edición', 'Formato vertical', 'Audio', 'Entrega'] },
      { title: 'Video productivo', price: '$2,300', monthly: '$2,300', note: 'Más piezas, mejor producción y una narrativa para viralizar y vender.', items: ['6 videos', 'Dirección', 'Grabación', 'Edición', 'Textos', 'Versión final'] },
      { title: 'Video corporativo', price: '$3,300', monthly: '$3,300', note: 'Presenta a tu negocio, equipo, proceso o producto con un mensaje claro.', items: ['Concepto', 'Guion', 'Grabación', 'Montaje', 'Versiones', 'Entrega'] },
      { title: 'Contenido mensual video', price: '$4,700', monthly: '$4,700', note: 'Volumen constante para mantener canales activos con contenido de video.', items: ['8 vídeos', 'Storytelling', 'Edición', 'Cortes para redes', 'Subtítulos', 'Reporte'] },
      { title: 'Campaña video', price: '$6,900', monthly: '$6,900', note: 'Diseño de una campaña con foco en conversión, tráfico o reconocimiento.', items: ['Concepto de campaña', 'Video principal', 'Variantes', 'Música', 'Edición final', 'Entrega multiformato'] },
      { title: 'Video scale', price: '$9,800', monthly: '$9,800', note: 'Producción de alto impacto para marca con presencia fuerte y etapas de crecimiento.', items: ['Plan editorial', 'Producción', 'Múltiples piezas', 'Edición premium', 'Feedback', 'Soporte creativo'] }
    ],
    catalogo: [
      { title: 'Catalogo Starter', price: '$1,600', monthly: '$1,600', note: 'Base para mostrar tu catálogo con mejor presentación visual y orden comercial.', items: ['Hasta 25 productos', 'Diseño de catalogo', 'Formato web', 'Imágenes base', 'Orden por categorías', 'Entrega digital'] },
      { title: 'Catalogo Pro', price: '$2,300', monthly: '$2,300', note: 'Más piezas, más categorías y estructura pensada para vender en redes y web.', items: ['Hasta 60 productos', 'Categorías', 'Fichas de producto', 'Imágenes optimizadas', 'Diseño premium', 'Entregable listo'] },
      { title: 'Catalogo mensual', price: '$3,400', monthly: '$3,400', note: 'Actualización constante para seguir vendiendo con productos nuevos y mejor presentación.', items: ['Actualización mensual', 'Hasta 100 productos', 'Diseño de catálogo', 'Bajo demanda', 'Edición visual', 'Soporte'] },
      { title: 'Catalogo ecommerce', price: '$4,900', monthly: '$4,900', note: 'Ideal para negocios con catálogo amplio y necesidad de vender por internet.', items: ['Catálogo ecommerce', 'Productos con variantes', 'Diseño comercial', 'Optimización visual', 'Arquitectura clara', 'Entrega final'] },
      { title: 'Catalogo campaña', price: '$7,200', monthly: '$7,200', note: 'Catalizador visual para lanzamiento, promocionales y venta por temporada.', items: ['Catálogo completo', 'Campañas visuales', 'Diseño editorial', 'Producción fotográfica', 'Piezas multiformato', 'Entrega en lote'] },
      { title: 'Catalogo scale', price: '$10,500', monthly: '$10,500', note: 'Sistema visual para marcas con volumen y operación comercial más compleja.', items: ['Catálogo completo', 'Más de 150 productos', 'Actualización mensual', 'Estructura comercial', 'Soporte estratégico', 'Entrega profesional'] }
    ],
    ambos: [
      { title: 'Starter combo', price: '$2,100', monthly: '$2,100', note: 'Solución base para marcas que necesitan contenido visual y video desde el inicio.', items: ['8 fotos', '4 videos', 'Retoque', 'Edición', 'Entregables', 'Planeación'] },
      { title: 'Combo crecimiento', price: '$3,300', monthly: '$3,300', note: 'Paquete pensado para marcas que necesitan presencia constante y mejor contenido comercial.', items: ['12 fotos', '6 videos', 'Dirección', 'Edición', 'Cortes', 'Archivos finales'] },
      { title: 'Combo mensual', price: '$4,800', monthly: '$4,800', note: 'Ejecución repetida para mantener contenido y atención constantes.', items: ['20 fotos', '8 videos', 'Plan editorial', 'Retoque', 'Entregables', 'Soporte'] },
      { title: 'Combo premium', price: '$6,600', monthly: '$6,600', note: 'Más piezas, más variedad y mayor capacidad para lanzar campañas y vender.', items: ['25 fotos', '10 videos', 'Shooting', 'Postproducción', 'Piezas sociales', 'Versión adaptada'] },
      { title: 'Combo campaña', price: '$9,700', monthly: '$9,700', note: 'Contenido integral para campaña con alcance, estrategia y ventas.', items: ['Concepto', 'Fotos', 'Video', 'Edición', 'Campaign kit', 'Multiformato'] },
      { title: 'Combo scale', price: '$13,800', monthly: '$13,800', note: 'Sistema completo para marcas con volumen, crecimiento y necesidad de presencia sólida.', items: ['Plan anual', 'Producción continua', 'Retoque', 'Edición premium', 'Piezas multicanal', 'Soporte estratégico'] }
    ]
  };

  return (
    <main>
      <section className="page-hero" style={{ background: `linear-gradient(145deg,var(--paper) 55%,${s.color}55)` }}>
        <span className="eyebrow">{s.kicker.toUpperCase()}</span>
        <h1>{s.headline}</h1>
        <p>{s.description}</p>
        <div className="service-start-price">
          <small>{isMarketingService ? 'DESDE' : 'PROYECTOS DESDE'}</small>
          <strong>{isMarketingService ? packageData.starter.price : packageData.starter.price} <i>MXN</i></strong>
        </div>
        <div className="actions">
          <Link className="pill dark" href={'/contact?service=' + encodeURIComponent(s.title)}>Cotizar este servicio →</Link>
          <Link className="pill ghost" href="/pricing">Ver todos los precios</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">QUÉ INCLUYE</span>
            <h2>Todo lo necesario.<br />Nada de relleno.</h2>
          </div>
          <p>Construimos una solución a la medida de tu etapa, tus objetivos y tu equipo.</p>
        </div>
        <div className="feature-list">
          {s.items.map((x, i) => (
            <div key={x}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{x}</h3>
            </div>
          ))}
        </div>
      </section>

      {s.slug === 'content' && (
        <section className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">SELECCIONA EL TIPO DE CONTENIDO</span>
              <h2>Primero define qué necesitas.</h2>
            </div>
            <p>El cliente decide si requiere fotografía, video o ambas; después se ajustan los paquetes según la necesidad real de la marca.</p>
          </div>
          <div className="wide-tier-grid" style={{ marginTop: 12 }}>
            {[
              { id: 'fotografia', title: 'Fotografía', text: 'Productos, espacios, marcas y catálogo visual.', href: '#content-fotografia' },
              { id: 'video', title: 'Video', text: 'Reels, anuncios, showcase y contenido comercial.', href: '#content-video' },
              { id: 'catalogo', title: 'Catálogo', text: 'Presentación comercial para productos, marcas y ventas.', href: '#content-catalogo' },
              { id: 'ambos', title: 'Foto + video', text: 'Contenido completo para campañas, feed y ventas.', href: '#content-ambos' }
            ].map((variant) => (
              <div key={variant.id} className="tier-card">
                <div className="tier-badge">{variant.title}</div>
                <h3>{variant.title}</h3>
                <p>{variant.text}</p>
                <Link className="pill ghost" href={variant.href}>Ver paquetes →</Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {s.slug === 'content' && (
        <>
          {[
            { id: 'fotografia', label: 'Fotografía', packages: contentPackages.fotografia },
            { id: 'video', label: 'Video', packages: contentPackages.video },
            { id: 'catalogo', label: 'Catálogo', packages: contentPackages.catalogo },
            { id: 'ambos', label: 'Foto + video', packages: contentPackages.ambos }
          ].map((group) => (
            <section key={group.id} id={`content-${group.id}`} className="service-price-detail wide-tier-grid" style={{ marginTop: 12 }}>
              <div className="tier-header">
                <span className="eyebrow">{group.label.toUpperCase()}</span>
                <h2>Paquetes sugeridos</h2>
              </div>
              {group.packages.map((tier, index) => (
                <div key={`${group.id}-${tier.title}-${index}`} className={index === 1 ? 'tier-card featured' : 'tier-card'}>
                  <div className="tier-badge">{tier.title}</div>
                  <h3>{tier.title}</h3>
                  <strong>{tier.price} <small>MXN</small></strong>
                  <p>{tier.note}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'grid', gap: '8px', color: '#666', lineHeight: 1.6 }}>
                    {tier.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                  {!isMarketingService && (
                    <div className="tier-monthly">
                      <span>Mensual</span>
                      <b>{tier.monthly} <small>MXN / mes</small></b>
                    </div>
                  )}
                  <Link className={index === 1 ? 'pill dark' : 'pill ghost'} href={'/contact?service=' + encodeURIComponent(s.title) + '&plan=' + encodeURIComponent(tier.title)}>Seleccionar</Link>
                </div>
              ))}
            </section>
          ))}
        </>
      )}

      {s.slug !== 'content' && (
        isSoftwareService ? (
          <section className="section">
            <div className="section-head">
              <div>
                <span className="eyebrow">SEIS FORMAS DE EMPEZAR</span>
                <h2>Elige lo que<br />necesitas hoy.</h2>
              </div>
              <p>Cada solución tiene un punto de partida claro. Puedes contratarla como proyecto o elegir una modalidad mensual administrada.</p>
            </div>

            <div className="offer-grid">
              {displayCards.map((tier, index) => (
                <article className="offer-card" key={`${tier.title}-${index}`}>
                  <span className="offer-index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{tier.title}</h3>

                  <div className="cash-price">
                    <small>PAGO DE CONTADO</small>
                    <strong>{tier.price} <i>MXN</i></strong>
                  </div>

                  <div className="cash-price" style={{ marginTop: 8 }}>
                    <small>INSTALACIÓN</small>
                    <strong>{index < 3 ? 'No incluida' : getInstallationFee(tier.title)}</strong>
                  </div>

                  {showFinancing && (
                    <>
                      <div className="monthly-option">
                        <span>6 meses sin intereses</span>
                        <b>{getFinancingAmount(tier.price, 6)} <small>MXN</small></b>
                      </div>
                      <div className="monthly-option">
                        <span>12 meses sin intereses</span>
                        <b>{getFinancingAmount(tier.price, 12)} <small>MXN</small></b>
                      </div>
                      <div className="monthly-option">
                        <span>24 meses sin intereses</span>
                        <b>{getFinancingAmount(tier.price, 24)} <small>MXN</small></b>
                      </div>
                    </>
                  )}

                  <p>{tier.note}</p>

                  {!isMarketingService && (
                    <div className="monthly-option unavailable">
                      <span>PLAN MENSUAL</span>
                      <b>{getMonthlyPlanValue(tier.price)} <small>MXN</small></b>
                      <small style={{ display: 'block', marginTop: 8, color: '#5f5f5f', lineHeight: 1.5 }}>{monthlyPlanNotice}</small>
                    </div>
                  )}

                  <Link
                    className="pill dark cash-link"
                    href={'/contact?service=' + encodeURIComponent(s.title) + '&plan=' + encodeURIComponent(tier.title)}
                  >
                    Cotizar ahora
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <section className="service-price-detail wide-tier-grid">
            <div className="tier-header">
              <span className="eyebrow">OPCIONES DE SERVICIO</span>
              <h2>Elige tu nivel</h2>
            </div>

            {displayCards.map((tier, index) => (
              <div key={`${tier.title}-${index}`} className={index === 1 || index === 4 ? 'tier-card featured' : 'tier-card'}>
                <div className="tier-badge">{tier.title}</div>
                <h3>{tier.title}</h3>
                <strong>{tier.price} <small>MXN</small></strong>
                {showInstallation && (index < 2 || (index >= 3 && index < 5) ? (
                  <div className="tier-monthly" style={{ marginTop: 10 }}>
                    <span>Instalación + configuración inicial</span>
                    <b>{getInstallationFee(tier.title)} <small>MXN</small></b>
                  </div>
                ) : (
                  <div className="tier-monthly" style={{ marginTop: 10 }}>
                    <span>Instalación + configuración inicial</span>
                    <b>Incluida</b>
                  </div>
                ))}
                {showFinancing && <>
                  <div className="tier-monthly">
                    <span>6 meses sin intereses</span>
                    <b>{getFinancingAmount(tier.price, 6)} <small>MXN</small></b>
                  </div>
                  <div className="tier-monthly">
                    <span>12 meses sin intereses</span>
                    <b>{getFinancingAmount(tier.price, 12)} <small>MXN</small></b>
                  </div>
                  <div className="tier-monthly">
                    <span>24 meses sin intereses</span>
                    <b>{getFinancingAmount(tier.price, 24)} <small>MXN</small></b>
                  </div>
                </>}
                <p>{tier.note}</p>
                {!isMarketingService && (
                  <div className="tier-monthly">
                    <span>Mensual</span>
                    <b>{getMonthlyPlanValue(tier.price)} <small>MXN / mes</small></b>
                    <small style={{ display: 'block', marginTop: 8, color: '#5f5f5f', lineHeight: 1.5 }}>{monthlyPlanNotice}</small>
                  </div>
                )}
                <Link
                  className={index === 1 || index === 4 ? 'pill dark' : 'pill ghost'}
                  href={'/contact?service=' + encodeURIComponent(s.title) + '&plan=' + encodeURIComponent(tier.title)}
                >
                  Seleccionar
                </Link>
              </div>
            ))}

            <div className="tier-note">
              <b>Consideraciones de alcance</b>
              <p>{packageData.note}</p>
              <small>Todo es personalizable según los procesos del servicio, la operación del negocio y la complejidad real del proyecto. El precio final se define tras el diagnóstico.</small>
            </div>
          </section>
        )
      )}

      <section className="cta">
        <h2>Tu siguiente<br />gran proyecto.</h2>
        <p>Te ayudamos a decidir la mejor ruta, sin presión ni promesas vacías.</p>
        <Link className="pill light" href="/contact">Hablemos →</Link>
      </section>
    </main>
  );
}
