'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type SoftwareSlide = {
  slug: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  color: string;
  features: string[];
};

export function SoftwareServicesCarousel({ slides }: { slides: SoftwareSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 15000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goTo = (index: number) => setActive((index + slides.length) % slides.length);
  const slide = slides[active];
  const whatsappText = encodeURIComponent(`Hola Michi TECH, me interesa ${slide.kicker.toLowerCase()}. Quiero definir las funciones que necesita mi negocio.`);

  return (
    <section className="services-carousel marketing-services-carousel" id="soluciones-software" aria-roledescription="carousel" aria-label="Soluciones de software de Michi TECH">
      <div className="carousel-heading">
        <div><span className="eyebrow">SOFTWARE QUE MANEJAMOS</span><h2>Un sistema para<br />cada operación.</h2></div>
        <p>Revisa cada solución, identifica las funciones que necesitas y arma una solicitud completamente personalizada.</p>
      </div>

      <div className="carousel-stage" style={{ background: slide.color }} aria-live="polite">
        <div className="carousel-copy">
          <span className="eyebrow">{slide.kicker} · {String(active + 1).padStart(2, '0')}</span>
          <h3>{slide.title}</h3>
          <p>{slide.description}</p>
          <div className="carousel-tags">{slide.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
          <div className="carousel-actions">
            <Link className="pill dark" href={`/services/${slide.slug}#cotizar`}>Configurar mi sistema →</Link>
            <a className="pill ghost" href={`https://wa.me/525574052882?text=${whatsappText}`} target="_blank" rel="noreferrer">Hablar por WhatsApp</a>
          </div>
        </div>
        <div className="carousel-image">
          <Image src={slide.image} alt={slide.imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" priority={active === 0} />
        </div>
      </div>

      <div className="carousel-controls">
        <span className="carousel-count">{String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        <button type="button" onClick={() => goTo(active - 1)} aria-label="Solución anterior">←</button>
        <div className="carousel-dots">
          {slides.map((item, index) => <button key={item.slug} type="button" className={index === active ? 'active' : ''} onClick={() => goTo(index)} aria-label={`Ver ${item.kicker}`} aria-current={index === active ? 'true' : undefined} />)}
        </div>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}>{paused ? '▶' : 'Ⅱ'}</button>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="Siguiente solución">→</button>
      </div>
    </section>
  );
}
