import Link from 'next/link';
import Image from 'next/image';
import { MarketingServicesCarousel } from '@/components/marketing-services-carousel';
import { services } from '@/data/services';

const marketingSlugs = [
  'content',
  'google-ads',
  'ecommerce',
  'social-media',
  'seo',
  'branding',
  'influencer-marketing',
  'tiktok',
  'artificial-intelligence',
  'catalogos-restaurante',
  'catalogos-inventario'
];

const marketingServices = marketingSlugs.flatMap((slug) => {
  const service = services.find((item) => item.slug === slug);
  return service ? [service] : [];
});

export default function MarketingPage() {
  return (
    <main>
      <section className="page-hero services-hero visual-page-hero" style={{ background: 'linear-gradient(145deg,#f5f4f0 40%,#ffb09d 100%)' }}>
        <div className="visual-page-copy">
          <span className="eyebrow">MICHI MARKETING</span>
          <h1>Marca, contenido,<br />ventas y crecimiento.</h1>
          <p>Diseñamos estrategias para que tu negocio atraiga más clientes, convierta mejor y escale con sistemas de marketing que sí funcionan.</p>
          <div className="actions">
            <Link className="pill dark" href="#servicios-marketing">Ver todos los servicios ↓</Link>
            <Link className="pill ghost" href="/contact">Cotizar estrategia</Link>
          </div>
        </div>
        <div className="visual-page-image">
          <Image src="/images/michi-team.png" alt="Equipo de michis 3D trabajando en una estrategia de marketing" fill sizes="(max-width: 900px) 100vw, 48vw" preload />
        </div>
      </section>

      <MarketingServicesCarousel services={marketingServices} />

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

      <section className="cta">
        <h2>Tu próximo<br />nivel de ventas.</h2>
        <p>Armamos la estrategia que encaja con tu negocio, tus objetivos y tu etapa de crecimiento.</p>
        <Link className="pill light" href="/contact">Hablemos →</Link>
      </section>
    </main>
  );
}
