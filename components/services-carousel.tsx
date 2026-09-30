'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const slides = [
  {
    eyebrow: 'ESTRATEGIA & CRECIMIENTO',
    title: 'Convertimos atención en oportunidades reales.',
    text: 'Planeación, campañas, funnels, análisis y optimización para que cada esfuerzo tenga una dirección clara.',
    tags: ['Estrategia', 'Google Ads', 'Meta Ads', 'Analytics'],
    image: '/images/michi-team.png',
    alt: 'MichiEquipo analizando campañas y resultados digitales',
    color: '#dfffc3'
  },
  {
    eyebrow: 'CONTENIDO & SOCIAL',
    title: 'Ideas que detienen el scroll y construyen marca.',
    text: 'Fotografía, video, reels, TikTok y contenido social pensado para conectar con tu comunidad y vender.',
    tags: ['Fotografía', 'Video', 'Social media', 'TikTok'],
    image: '/images/michi-content.png',
    alt: 'Michi creador produciendo fotografía y video para redes sociales',
    color: '#ffb09d'
  },
  {
    eyebrow: 'SOFTWARE & AUTOMATIZACIÓN',
    title: 'Tecnología que trabaja mientras tu negocio crece.',
    text: 'Desarrollamos webs, ecommerce, sistemas, automatizaciones y herramientas conectadas con tu operación.',
    tags: ['Web', 'Ecommerce', 'Apps', 'Automatización'],
    image: '/images/michi-developer.png',
    alt: 'Michi desarrollador trabajando en software y automatización',
    color: '#dcecff'
  },
  {
    eyebrow: 'INTELIGENCIA ARTIFICIAL',
    title: 'IA útil, integrada a procesos reales.',
    text: 'Asistentes, agentes, análisis de datos y bots para WhatsApp diseñados alrededor de tu negocio.',
    tags: ['IA para negocio', 'Agentes', 'WhatsApp bots', 'Datos'],
    image: '/images/michi-ai-lab.png',
    alt: 'Michi especialista desarrollando soluciones de inteligencia artificial',
    color: '#ded9ff'
  }
];

export function ServicesCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 15000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (index: number) => setActive((index + slides.length) % slides.length);

  return (
    <section className="services-carousel" aria-roledescription="carousel" aria-label="Servicios que manejamos">
      <div className="carousel-heading">
        <div><span className="eyebrow">TODO LO QUE MANEJAMOS</span><h2>Un equipo.<br />Muchas especialidades.</h2></div>
        <p>Cada diapositiva presenta una parte de nuestro trabajo. Avanza automáticamente cada 15 segundos.</p>
      </div>

      <div className="carousel-stage" style={{ background: slides[active].color }} aria-live="polite">
        <div className="carousel-copy">
          <span className="eyebrow">{slides[active].eyebrow}</span>
          <h3>{slides[active].title}</h3>
          <p>{slides[active].text}</p>
          <div className="carousel-tags">{slides[active].tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div className="carousel-image">
          <Image src={slides[active].image} alt={slides[active].alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </div>

      <div className="carousel-controls">
        <button type="button" onClick={() => goTo(active - 1)} aria-label="Diapositiva anterior">←</button>
        <div className="carousel-dots">
          {slides.map((slide, index) => <button key={slide.eyebrow} type="button" className={index === active ? 'active' : ''} onClick={() => goTo(index)} aria-label={`Ver diapositiva ${index + 1}`} aria-current={index === active ? 'true' : undefined} />)}
        </div>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}>{paused ? '▶' : 'Ⅱ'}</button>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="Siguiente diapositiva">→</button>
      </div>
    </section>
  );
}
