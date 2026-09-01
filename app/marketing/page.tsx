import Link from 'next/link';
import { services } from '@/data/services';

const marketingServices = [
  'content',
  'google-ads',
  'ecommerce',
  'social-media',
  'seo',
  'branding',
  'influencer-marketing',
  'tiktok',
  'artificial-intelligence'
].map((slug) => services.find((service) => service.slug === slug)).filter(Boolean);

export default function MarketingPage() {
  return (
    <main>
      <section className="page-hero services-hero" style={{ background: 'linear-gradient(145deg,#f5f4f0 40%,#ffb09d 100%)' }}>
        <span className="eyebrow">MICHI MARKETING</span>
        <h1>Marca, contenido,<br />ventas y crecimiento.</h1>
        <p>
          Diseñamos estrategias para que tu negocio atraiga más clientes, convierta mejor y escale con sistemas de marketing que sí funcionan.
        </p>
        <div className="actions">
          <Link className="pill dark" href="#catalogo">Ver todos los servicios ↓</Link>
          <Link className="pill ghost" href="/contact">Cotizar estrategia</Link>
        </div>
      </section>

      <section className="service-divisions">
        <article>
          <span>01</span>
          <h2>Contenido<br />& brand</h2>
          <p>Diseño, narrativa, creatividad y presencia fuerte para diferenciarte en cada plataforma.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Performance<br />& ventas</h2>
          <p>Publicidad, ecommerce, SEO y automatización para convertir atención en resultados reales.</p>
        </article>
      </section>

      <section className="section" id="catalogo">
        <div className="section-head">
          <div>
            <span className="eyebrow">CATÁLOGO</span>
            <h2>Todo lo que<br />maneja Marketing.</h2>
          </div>
          <p>
            Desde contenido y publicidad hasta venta online y comunidad; cada servicio está pensado para acompañar la etapa de tu negocio.
          </p>
        </div>

        <div className="service-grid">
          {marketingServices.map((service) => (
            <Link
              key={service!.slug}
              href={'/services/' + service!.slug}
              className="service-card"
              style={{ ['--accent' as string]: service!.color }}
            >
              <div className="cardtop">
                <span>{service!.kicker}</span>
                <i>{service!.icon}</i>
              </div>
              <h3>{service!.title}</h3>
              <p>{service!.description}</p>
              <b>Ver servicio y precios ↗</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">PRECIOS</span>
            <h2>Marketing con<br />tres niveles claros.</h2>
          </div>
          <p>
            Cada paquete está pensado para una etapa distinta del negocio: arrancar, crecer o escalar con fuerza.
          </p>
        </div>

        <div style={{ margin: '0 0 18px', padding: '12px 16px', borderRadius: '12px', background: 'rgba(0,0,0,.04)', fontSize: 14, color: '#3d3d3d' }}>
          Todo es personalizable según los procesos del servicio, la operación del negocio y la complejidad real del proyecto.
        </div>
        <div className="wide-tier-grid" style={{ marginTop: 12 }}>
          <div className="tier-card">
            <div className="tier-badge">Starter</div>
            <h3>Brand Launch</h3>
            <strong>$8,900 <small>MXN</small></strong>
            <div className="tier-monthly" style={{ marginTop: 10 }}>
              <span>Instalación</span>
              <b>$1,900 <small>MXN</small></b>
            </div>
            <p>Perfecto para marcas que necesitan presencia clara y contenido que empiece a vender.</p>
            <div className="tier-monthly">
              <span>Mensual</span>
              <b>$3,900 <small>MXN / mes</small></b>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'grid', gap: '8px', color: '#666', lineHeight: 1.6 }}>
              <li>• 2 canales de contenido</li>
              <li>• Calendario mensual</li>
              <li>• Diseño y copy base</li>
              <li>• Estrategia inicial</li>
            </ul>
          </div>

          <div className="tier-card featured">
            <div className="tier-badge">Growth</div>
            <h3>Growth Engine</h3>
            <strong>$18,900 <small>MXN</small></strong>
            <div className="tier-monthly" style={{ marginTop: 10 }}>
              <span>Instalación</span>
              <b>$3,900 <small>MXN</small></b>
            </div>
            <p>Para negocios que ya venden y necesitan más volumen, mejor posicionamiento y conversiones.</p>
            <div className="tier-monthly">
              <span>Mensual</span>
              <b>$7,900 <small>MXN / mes</small></b>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'grid', gap: '8px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
              <li>• Estrategia completa</li>
              <li>• Publicidad + redes</li>
              <li>• Producción de contenido</li>
              <li>• Reporting y optimización</li>
            </ul>
          </div>

          <div className="tier-card">
            <div className="tier-badge">Scale</div>
            <h3>Scale System</h3>
            <strong>$34,900 <small>MXN</small></strong>
            <div className="tier-monthly" style={{ marginTop: 10 }}>
              <span>Instalación</span>
              <b>$6,900 <small>MXN</small></b>
            </div>
            <p>Ideal para marcas con mayor volumen que necesitan operar con sistema, comunidad y crecimiento sostenido.</p>
            <div className="tier-monthly">
              <span>Mensual</span>
              <b>$14,900 <small>MXN / mes</small></b>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'grid', gap: '8px', color: '#666', lineHeight: 1.6 }}>
              <li>• Campañas de alto volumen</li>
              <li>• Comunidad y brand growth</li>
              <li>• Estrategia comercial</li>
              <li>• Soporte y análisis continuo</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Tu próximo<br />nivel de ventas.</h2>
        <p>Armamos la estrategia que encaja con tu negocio, tus objetivos y tu etapa de crecimiento.</p>
        <Link className="pill light" href="/contact">Hablemos →</Link>
      </section>
    </main>
  );
}
