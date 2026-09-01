import Image from 'next/image';
import Link from 'next/link';
import type { SpecializedArea } from '@/data/specialized';

const getFinancing = (amount: string, months: number) => {
  const cleaned = Number((amount || '').replace(/[^\d]/g, '')) || 0;
  if (!cleaned) return '$0';
  return `$${Math.round(cleaned / months).toLocaleString('es-MX')}`;
};

const getMonthlyPlanValue = (amount: string, percentage = 0.1) => {
  const cleaned = Number((amount || '').replace(/[^\d]/g, '')) || 0;
  if (!cleaned) return '$0';
  return `$${Math.round(cleaned * percentage).toLocaleString('es-MX')}`;
};

const getOfferMonthlyValue = (areaSlug: string, amount: string, fallback?: string) => {
  if (areaSlug === 'software-talleres') return getMonthlyPlanValue(amount, 0.05);
  if (areaSlug === 'software-tiendas' && fallback) return fallback;
  return fallback || getMonthlyPlanValue(amount);
};

const monthlyPlanNotice = 'Mensualmente el plan no otorga la plataforma; solo funciona mensual.';

export function SpecializedPage({ area }: { area: SpecializedArea }) {
  const showFinancing = !['content'].includes(area.slug);

  const getInstallationFee = (planName: string) => {
    const name = planName.toLowerCase();
    if (name.includes('ia') || name.includes('agente') || name.includes('saa') || name.includes('sistema') || name.includes('empresa')) return '$6,900';
    if (name.includes('móvil') || name.includes('web') || name.includes('catálogo')) return '$5,900';
    if (name.includes('prototipo') || name.includes('diagnóstico')) return '$2,900';
    return '$3,900';
  };

  return (
    <main>
      <section className="special-hero" style={{ background: area.color }}>
        <div className="special-copy">
          <span className="eyebrow">{area.kicker}</span>
          <h1>{area.title}</h1>
          <p>{area.description}</p>
          <Link className="pill dark" href={'/contact?service=' + encodeURIComponent(area.kicker)}>
            Cotizar solución →
          </Link>
        </div>
        <div className="special-image">
          <Image src={area.image} alt={area.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">SEIS FORMAS DE EMPEZAR</span>
            <h2>Elige lo que<br />necesitas hoy.</h2>
          </div>
          <p>Cada solución tiene un punto de partida claro. Puedes contratarla como proyecto o elegir una modalidad mensual administrada.</p>
        </div>

        <div style={{ margin: '0 0 22px', padding: '12px 16px', borderRadius: '12px', background: 'rgba(0,0,0,.04)', fontSize: 14, color: '#3d3d3d' }}>
          <strong>Nota:</strong> Todo es personalizable según los procesos del servicio, la operación del negocio y la complejidad real del proyecto.
        </div>
      </section>

      <div className="offer-grid">
        {area.offers.map((offer, index) => (
          <article className="offer-card" key={offer.name}>
            <span className="offer-index">{String(index + 1).padStart(2, '0')}</span>
            <h3>{offer.name}</h3>

            <div className="cash-price">
              <small>PAGO DE CONTADO</small>
              <strong>{offer.price} <i>MXN</i></strong>
            </div>

            <div className="cash-price" style={{ marginTop: 8 }}>
              <small>INSTALACIÓN</small>
              <strong>{index < 3 ? 'No incluida' : getInstallationFee(offer.name)}</strong>
            </div>

            {showFinancing && (
              <>
                <div className="monthly-option">
                  <span>6 meses sin intereses</span>
                  <b>{getFinancing(offer.price, 6)} <small>MXN</small></b>
                </div>
                <div className="monthly-option">
                  <span>12 meses sin intereses</span>
                  <b>{getFinancing(offer.price, 12)} <small>MXN</small></b>
                </div>
                <div className="monthly-option">
                  <span>24 meses sin intereses</span>
                  <b>{getFinancing(offer.price, 24)} <small>MXN</small></b>
                </div>
              </>
            )}

            <p>{offer.description}</p>

            <ul>
              {offer.includes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>

            {offer.monthly && (
              <div className="monthly-option unavailable">
                <span>PLAN MENSUAL</span>
                <b>{getOfferMonthlyValue(area.slug, offer.price, offer.monthly)} <small>MXN</small></b>
                <small style={{ display: 'block', marginTop: 8, color: '#5f5f5f', lineHeight: 1.5 }}>{monthlyPlanNotice}</small>
              </div>
            )}

            <Link
              className="pill dark cash-link"
              href={'/contact?service=' + encodeURIComponent(area.kicker) + '&plan=' + encodeURIComponent(offer.name)}
            >
              Cotizar ahora
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
