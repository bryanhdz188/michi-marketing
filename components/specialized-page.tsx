import Image from 'next/image';
import type { SpecializedArea } from '@/data/specialized';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { ServiceInquiryForm } from '@/components/service-inquiry-form';

export function SpecializedPage({ area }: { area: SpecializedArea }) {
  return (
    <main>
      <section className="special-hero" style={{ background: area.color }}>
        <div className="special-copy">
          <span className="eyebrow">{area.kicker}</span>
          <h1>{area.title}</h1>
          <p>{area.description}</p>
          <WhatsAppButton service={area.kicker}>Contactar por WhatsApp</WhatsAppButton>
        </div>
        <div className="special-image">
          <Image src={area.image} alt={area.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
      </section>

      <ServiceInquiryForm
        service={area.kicker}
        slug={area.slug}
        options={[...new Set(area.offers.flatMap((offer) => offer.includes))].slice(0, 14)}
      />
    </main>
  );
}
