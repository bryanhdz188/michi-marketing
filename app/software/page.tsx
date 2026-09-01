import Link from 'next/link';
import { services } from '@/data/services';

const softwareServices = [
  'custom-software',
  'web-development',
  'automation',
  'artificial-intelligence',
  'ecommerce',
  'social-media'
].map((slug) => services.find((service) => service.slug === slug)).filter(Boolean);

export default function SoftwarePage() {
  return (
    <main>
      <section className="page-hero services-hero" style={{ background: 'linear-gradient(145deg,#f5f4f0 40%,#dcecff 100%)' }}>
        <span className="eyebrow">MICHI TECH</span>
        <h1>Software, apps<br />y automatización.</h1>
        <p>
          Soluciones digitales para vender mejor, operar más rápido, centralizar procesos y dar velocidad real a tu negocio.
        </p>
        <div className="actions">
          <Link className="pill dark" href="#catalogo">Ver todos los servicios ↓</Link>
          <Link className="pill ghost" href="/contact">Cotizar software</Link>
        </div>
      </section>

      <section className="service-divisions">
        <article>
          <span>01</span>
          <h2>Productos<br />digitales</h2>
          <p>Webs, apps, dashboards y herramientas internas creadas para resolver problemas reales.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Automatización<br />& IA</h2>
          <p>Integraciones, bots, IA aplicada y sistemas que reducen tareas repetitivas y aumentan productividad.</p>
        </article>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">IDEAS DE SOFTWARE</span>
            <h2>Qué puedes<br />digitalizar.</h2>
          </div>
          <p>
            Estas son ideas reales de sistemas que se pueden construir para distintos tipos de negocio, según el flujo operativo y el cliente.
          </p>
        </div>

        <div className="wide-tier-grid" style={{ marginTop: 12 }}>
          <div className="tier-card" style={{ minHeight: 'auto' }}>
            <div className="tier-badge">Sistemas de ventas</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8, color: '#666', lineHeight: 1.6 }}>
              <li>• Sistema de ventas para tiendas y abarrotes</li>
              <li>• Sistema para restaurantes</li>
              <li>• Sistema de citas y reservas</li>
              <li>• Inventarios y bodegas</li>
              <li>• Cotizaciones y órdenes de trabajo</li>
              <li>• Webs, ecommerce y catálogos</li>
              <li>• CRM y seguimiento de clientes</li>
              <li>• Gestión de empleados</li>
              <li>• Delivery y repartos</li>
              <li>• Análisis y reportes</li>
            </ul>
          </div>

          <div className="tier-card featured" style={{ minHeight: 'auto' }}>
            <div className="tier-badge">Especialidades</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
              <li>• Inmobiliarias y rentas</li>
              <li>• Gimnasios</li>
              <li>• Escuelas y academias</li>
              <li>• Talleres mecánicos</li>
              <li>• Consultorios</li>
              <li>• Eventos</li>
              <li>• Accesos QR</li>
              <li>• Fidelización y puntos</li>
              <li>• Asistente con IA</li>
              <li>• Automatización por WhatsApp</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="catalogo">
        <div className="section-head">
          <div>
            <span className="eyebrow">CATÁLOGO</span>
            <h2>Todo lo que<br />maneja Tech.</h2>
          </div>
          <p>
            Diseñamos soluciones desde sitios web y sistemas hasta automatizaciones e inteligencia artificial para mantener tu operación conectada.
          </p>
        </div>

        <div className="service-grid">
          {softwareServices.map((service) => (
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

      <section className="cta">
        <h2>Hagamos que<br />tu operación avance.</h2>
        <p>Te ayudamos a decidir qué software o automatización necesitas para crecer sin fricción.</p>
        <Link className="pill light" href="/contact">Cotizar proyecto →</Link>
      </section>
    </main>
  );
}
