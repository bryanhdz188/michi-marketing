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

  const cards = [
    packageData.starter,
    { title: 'Michi Growth', price: '$18,900', monthly: '$5,800', note: 'Expansión rápida con automatización, mayor volumen y seguimiento en ejecución.' },
    packageData.pro,
    { title: 'Michi Scale', price: '$34,900', monthly: '$9,900', note: 'Escala operativa con mejor control de datos, performance y procesos.' },
    packageData.scale,
    { title: 'Enterprise', price: '$79,900', monthly: '$21,900', note: 'Gestión completa para operaciones complejas, equipos múltiples y crecimiento sostenido.' }
  ];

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

  return (
    <main>
      <section className="page-hero" style={{ background: `linear-gradient(145deg,var(--paper) 55%,${s.color}55)` }}>
        <span className="eyebrow">{s.kicker.toUpperCase()}</span>
        <h1>{s.headline}</h1>
        <p>{s.description}</p>
        <div className="service-start-price">
          <small>PROYECTOS DESDE</small>
          <strong>{packageData.starter.price} <i>MXN</i></strong>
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

      <section className="service-price-detail wide-tier-grid">
        <div className="tier-header">
          <span className="eyebrow">OPCIONES DE SERVICIO</span>
          <h2>Elige tu nivel</h2>
        </div>

        {cards.map((tier, index) => (
          <div key={`${tier.title}-${index}`} className={index === 2 ? 'tier-card featured' : 'tier-card'}>
            <div className="tier-badge">{index === 2 ? 'Sistema interno Pro' : tier.title}</div>
            <h3>{tier.title}</h3>
            <strong>{tier.price} <small>MXN</small></strong>
            <p>{tier.note}</p>
            <div className="tier-monthly">
              <span>Mensual</span>
              <b>{tier.monthly} <small>MXN / mes</small></b>
            </div>
            <Link
              className={index === 2 ? 'pill dark' : 'pill ghost'}
              href={'/contact?service=' + encodeURIComponent(s.title) + '&plan=' + encodeURIComponent(tier.title)}
            >
              Seleccionar
            </Link>
          </div>
        ))}

        <div className="tier-note">
          <b>Consideraciones de alcance</b>
          <p>{packageData.note}</p>
          <small>El precio definitivo se aprueba después del diagnóstico del proyecto, objetivos, volumen y herramientas requeridas.</small>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">PAQUETES COMPLETOS</span>
            <h2>Paquetes tipo emprendedor<br />según la necesidad.</h2>
          </div>
          <p>Si tu cliente quiere una solución lista para arrancar, crecer o escalar, aquí armaos el paquete final según el tipo de negocio.</p>
        </div>

        <div className="wide-tier-grid" style={{ marginTop: 12 }}>
          {serviceBundles.map((bundle, index) => (
            <div key={`${bundle.title}-${index}`} className={index === 1 ? 'tier-card featured' : 'tier-card'}>
              <div className="tier-badge">{index === 0 ? 'Emprendedor' : index === 1 ? 'Crecimiento' : 'Escala'}</div>
              <h3>{bundle.title}</h3>
              <strong>{bundle.price} <small>MXN</small></strong>
              <p>{bundle.description}</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'grid', gap: '8px', color: '#666', lineHeight: 1.6 }}>
                {bundle.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <div className="tier-monthly">
                <span>Mensual</span>
                <b>{bundle.monthly} <small>MXN / mes</small></b>
              </div>
              <Link
                className={index === 1 ? 'pill dark' : 'pill ghost'}
                href={'/contact?service=' + encodeURIComponent(s.title) + '&plan=' + encodeURIComponent(bundle.title)}
              >
                Tomar paquete
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Tu siguiente<br />gran proyecto.</h2>
        <p>Te ayudamos a decidir la mejor ruta, sin presión ni promesas vacías.</p>
        <Link className="pill light" href="/contact">Hablemos →</Link>
      </section>
    </main>
  );
}
