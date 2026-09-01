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

      <section className="cta">
        <h2>Tu próximo<br />nivel de ventas.</h2>
        <p>Armamos la estrategia que encaja con tu negocio, tus objetivos y tu etapa de crecimiento.</p>
        <Link className="pill light" href="/contact">Hablemos →</Link>
      </section>
    </main>
  );
}
