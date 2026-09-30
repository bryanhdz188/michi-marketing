import Link from 'next/link';
import Image from 'next/image';
import { SoftwareServicesCarousel } from '@/components/software-services-carousel';
import { specializedAreas } from '@/data/specialized';

const softwareSlugs = [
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
  'software-veterinarias',
  'software-farmacias',
  'software-transportes',
  'software-peluquerias',
  'software-contabilidad',
  'custom-software'
];

const softwareSlides = softwareSlugs.flatMap((slug) => {
  const area = specializedAreas[slug];
  if (!area) return [];
  const features = [...new Set(area.offers.flatMap((offer) => offer.includes))]
    .filter((item) => !item.toLowerCase().includes('instalación y configuración'))
    .slice(0, 8);
  return [{
    slug: area.slug,
    kicker: area.kicker,
    title: area.title,
    description: area.description,
    image: area.image,
    imageAlt: area.imageAlt,
    color: area.color,
    features
  }];
});

export default function SoftwarePage() {
  return (
    <main>
      <section className="page-hero services-hero visual-page-hero" style={{ background: 'linear-gradient(145deg,#f5f4f0 40%,#dcecff 100%)' }}>
        <div className="visual-page-copy">
          <span className="eyebrow">MICHI TECH</span>
          <h1>Software hecho para<br />cada tipo de negocio.</h1>
          <p>No te vendemos una app genérica. Diseñamos las funciones alrededor de tu operación, tus clientes y la forma en que trabajas.</p>
          <div className="actions">
            <Link className="pill dark" href="#soluciones-software">Explorar soluciones ↓</Link>
            <Link className="pill ghost" href="/contact">Cuéntanos qué necesitas</Link>
          </div>
        </div>
        <div className="visual-page-image">
          <Image src="/images/michi-developer.png" alt="Michi 3D trabajando en desarrollo de software" fill sizes="(max-width: 900px) 100vw, 48vw" preload />
        </div>
      </section>

      <SoftwareServicesCarousel slides={softwareSlides} />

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

      <section className="cta">
        <h2>Tu operación.<br />Tu propio sistema.</h2>
        <p>Selecciona únicamente las funciones que necesita tu negocio y recibe una cotización personalizada.</p>
        <Link className="pill light" href="/contact">Hablemos →</Link>
      </section>
    </main>
  );
}
