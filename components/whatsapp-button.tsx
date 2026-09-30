const WHATSAPP_NUMBER = '525574052882';

type WhatsAppButtonProps = {
  service: string;
  plan?: string;
  className?: string;
  children?: React.ReactNode;
};

export function WhatsAppButton({ service, plan, className = 'pill dark', children = 'Contactar por WhatsApp' }: WhatsAppButtonProps) {
  const message = plan
    ? `Hola Michi Marketing, me interesa ${service}, paquete ${plan}. Quiero recibir más información.`
    : `Hola Michi Marketing, me interesa ${service}. Quiero recibir más información.`;

  return (
    <a className={className} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
