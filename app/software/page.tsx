import Link from 'next/link';
import { specializedAreas } from '@/data/specialized';

const softwareCategories = [
  'software-ventas',
  'software-gimnasios',
  'software-restaurantes',
  'software-tiendas',
  'software-citas',
  'software-talleres',
  'software-delivery',
  'software-consultorios',
  'software-eventos',
  'software-inmobiliarias',
  'software-escuelas',
  'custom-software'
].map((slug) => specializedAreas[slug]).filter(Boolean);

export default function SoftwarePage() {
  return (
    <main>
      <section className="page-hero services-hero" style={{ background: 'linear-gradient(145deg,#f5f4f0 40%,#dcecff 100%)' }}>
        <span className="eyebrow">MICHI TECH</span>
        <h1>Software hecho para<br />cada tipo de negocio.</h1>
        <p>
          No te vendemos una app genérica. Te mostramos software real para ventas, gimnasios, restaurantes, inmobiliarias y más.
        </p>
        <div className="actions">
          <Link className="pill dark" href="#catalogo">Ver soluciones ↓</Link>
          <Link className="pill ghost" href="/contact">Cotizar software</Link>
        </div>
      </section>

      <section className="service-divisions">
        <article>
          <span>01</span>
          <h2>Negocios<br />& ventas</h2>
          <p>Control de clientes, inventario, cotizaciones y operación comercial de día a día.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Automatización<br />& IA</h2>
          <p>Pagos, seguimiento, reportes, bots y procesos que ahorran tiempo y reducen errores.</p>
        </article>
      </section>

      <section className="section" id="catalogo">
        <div className="section-head">
          <div>
            <span className="eyebrow">SOLUCIONES</span>
            <h2>Elige tu tipo de<br />software.</h2>
          </div>
          <p>
            Cada una de estas líneas tiene su propia página, su propio alcance y sus propios precios.
          </p>
        </div>

        <div className="service-grid">
          {softwareCategories.map((item) => (
            <Link
              key={item.slug}
              href={'/services/' + item.slug}
              className="service-card"
              style={{ ['--accent' as string]: item.color }}
            >
              <div className="cardtop">
                <span>{item.kicker}</span>
                <i>⌘</i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <b>Ver plan y precios ↗</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Habla con nosotros<br />y elige tu sistema.</h2>
        <p>Te ayudamos a decidir qué software encaja con tu operación y con tu etapa de negocio.</p>
        <Link className="pill light" href="/contact">Cotizar proyecto →</Link>
      </section>
    </main>
  );
}
