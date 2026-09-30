'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type MarketingService = {
  slug: string;
  title: string;
  kicker: string;
  headline: string;
  description: string;
  items: string[];
  color: string;
};

const serviceImages: Record<string, string> = {
  content: '/images/michi-content.png',
  'google-ads': '/images/michi-team.png',
  ecommerce: '/images/michi-developer.png',
  'social-media': '/images/michi-content.png',
  seo: '/images/michi-team.png',
  branding: '/images/michi-content.png',
  'influencer-marketing': '/images/michi-content.png',
  tiktok: '/images/michi-content.png',
  'artificial-intelligence': '/images/michi-ai-lab.png',
  'catalogos-restaurante': '/images/michi-content.png',
  'catalogos-inventario': '/images/michi-developer.png'
};

export function MarketingServicesCarousel({ services }: { services: MarketingService[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % services.length), 15000);
    return () => window.clearInterval(timer);
  }, [paused, services.length]);

  const goTo = (index: number) => setActive((index + services.length) % services.length);
  const service = services[active];
  const whatsappText = encodeURIComponent(`Hola Michi Marketing, me interesa el servicio de ${service.title}. Quiero recibir una cotización.`);

  return (
    <section className="services-carousel marketing-services-carousel" id="servicios-marketing" aria-roledescription="carousel" aria-label="Servicios de Michi Marketing">
      <div className="carousel-heading">
        <div><span className="eyebrow">TODO LO QUE MANEJAMOS</span><h2>Elige lo que<br />tu marca necesita.</h2></div>
        <p>Explora cada especialidad, conoce sus alcances y contáctanos para armar una cotización a la medida.</p>
      </div>

      <div className="carousel-stage" style={{ background: service.color === '#111111' ? '#dfffc3' : service.color }} aria-live="polite">
        <div className="carousel-copy">
          <span className="eyebrow">{service.kicker} · {String(active + 1).padStart(2, '0')}</span>
          <h3>{service.title}</h3>
          <p><strong>{service.headline}</strong> {service.description}</p>
          <div className="carousel-tags">{service.items.map((item) => <span key={item}>{item}</span>)}</div>
          <div className="carousel-actions">
            <a className="pill dark" href={`https://wa.me/525574052882?text=${whatsappText}`} target="_blank" rel="noreferrer">Contactar por WhatsApp</a>
            <Link className="pill ghost" href={`/services/${service.slug}`}>Elegir lo que necesito →</Link>
          </div>
        </div>
        <div className="carousel-image">
          <Image src={serviceImages[service.slug] ?? '/images/michi-team.png'} alt={`Michi especialista en ${service.title}`} fill sizes="(max-width: 900px) 100vw, 50vw" priority={active === 0} />
        </div>
      </div>

      <div className="carousel-controls">
        <span className="carousel-count">{String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
        <button type="button" onClick={() => goTo(active - 1)} aria-label="Servicio anterior">←</button>
        <div className="carousel-dots">
          {services.map((item, index) => <button key={item.slug} type="button" className={index === active ? 'active' : ''} onClick={() => goTo(index)} aria-label={`Ver ${item.title}`} aria-current={index === active ? 'true' : undefined} />)}
        </div>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}>{paused ? '▶' : 'Ⅱ'}</button>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="Siguiente servicio">→</button>
      </div>
    </section>
  );
}
