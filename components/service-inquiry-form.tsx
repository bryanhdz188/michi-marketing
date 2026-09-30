'use client';

import { useState } from 'react';

const optionSets: Record<string, string[]> = {
  ecommerce: ['Catálogo de productos', '3 secciones informativas', 'Carrito de compra', 'Checkout y pagos', 'Inventario', 'Envíos', 'Cupones', 'WhatsApp', 'Panel administrativo', 'Analytics'],
  content: ['Videos para TikTok', 'Reels para Instagram', 'Fotografía de producto', 'Video publicitario', 'Contenido mensual', 'UGC', 'Catálogo visual', 'Edición y postproducción', 'Guiones', 'Campaña completa'],
  'social-media': ['Instagram', 'Facebook', 'TikTok', 'Calendario de contenido', 'Diseño de publicaciones', 'Reels', 'Community management', 'Respuesta de mensajes', 'Campañas', 'Reporte mensual'],
  'google-ads': ['Google Search', 'Performance Max', 'Meta Ads', 'Facebook Ads', 'Instagram Ads', 'TikTok Ads', 'YouTube Ads', 'Remarketing', 'Medición de conversiones', 'Optimización mensual'],
  tiktok: ['Configuración de TikTok Shop', 'Catálogo de productos', 'Videos para TikTok', 'Lives', 'Afiliados', 'Gestión de pedidos', 'Campañas TikTok Ads', 'Creadores UGC', 'Analytics'],
  'web-development': ['Landing page', '3 secciones', 'Sitio corporativo', 'Formulario de contacto', 'WhatsApp', 'Catálogo', 'Blog', 'Panel administrativo', 'Integraciones', 'SEO inicial'],
  branding: ['Logotipo', 'Identidad visual', 'Paleta de color', 'Tipografías', 'Manual de marca', 'Packaging', 'Plantillas para redes', 'Dirección creativa'],
  seo: ['SEO técnico', 'SEO local', 'Google Business', 'Investigación de palabras clave', 'Optimización de velocidad', 'Contenido para blog', 'Indexación', 'Reporte mensual'],
  'influencer-marketing': ['Microinfluencers', 'Creadores UGC', 'Búsqueda de talento', 'Negociación', 'Brief creativo', 'Producción de contenido', 'Campaña de lanzamiento', 'Reporte de resultados'],
  automation: ['WhatsApp', 'Email', 'CRM', 'Formularios', 'Ecommerce', 'Inventario', 'Seguimiento de leads', 'Reportes automáticos', 'Integraciones'],
  'artificial-intelligence': ['Chatbot', 'Asistente de negocio', 'Bot para WhatsApp', 'Agente de ventas', 'Base de conocimiento', 'Procesamiento de documentos', 'Análisis de datos', 'Automatización con IA', 'Integración con CRM'],
  'custom-software': ['App web', 'App móvil', 'Sistema interno', 'Usuarios y permisos', 'Panel administrativo', 'Base de datos', 'Catálogo', 'Pagos', 'Reportes', 'Integraciones', 'Automatización'],
  'catalogos-restaurante': ['Menú digital', 'Categorías', 'Fotografía de platillos', 'Promociones', 'Pedidos por WhatsApp', 'Código QR', 'Actualizaciones mensuales'],
  'catalogos-inventario': ['Catálogo de productos', 'Categorías', 'Variantes', 'Existencias', 'Buscador', 'Ficha técnica', 'Panel de actualización', 'WhatsApp']
};

type ServiceInquiryFormProps = {
  service: string;
  slug: string;
  options?: string[];
};

export function ServiceInquiryForm({ service, slug, options }: ServiceInquiryFormProps) {
  const choices = optionSets[slug] || options || ['Diseño', 'Desarrollo', 'Automatización', 'Integraciones', 'Panel administrativo', 'Reportes', 'Soporte'];
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const toggle = (choice: string) => setSelected((current) => current.includes(choice) ? current.filter((item) => item !== choice) : [...current, choice]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected.length) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    const form = new FormData(event.currentTarget);
    const details = String(form.get('details') || '').trim();
    const message = `Hola Michi Marketing. Soy ${form.get('name')} de ${form.get('company') || 'mi negocio'}. Me interesa ${service} y necesito: ${selected.join(', ')}.${details ? ` Detalles: ${details}` : ''}`;
    window.open(`https://wa.me/525574052882?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: form.get('name'),
        email: form.get('email'),
        company: form.get('company'),
        whatsapp: form.get('whatsapp'),
        service: `${service}: ${selected.join(', ')}`,
        message: `Necesita: ${selected.join(', ')}.${details ? ` Detalles: ${details}` : ' Solicita una cotización personalizada.'}`
      })
    });
    setStatus(response.ok ? 'done' : 'error');
  }

  if (status === 'done') {
    return <div className="service-inquiry-success"><span>✓</span><h3>Recibimos tu selección.</h3><p>Prepararemos una cotización basada en lo que necesita tu proyecto y nos comunicaremos contigo.</p></div>;
  }

  return (
    <section className="service-inquiry" id="cotizar">
      <div className="service-inquiry-heading">
        <span className="eyebrow">ARMA TU SOLUCIÓN</span>
        <h2>¿Qué necesitas<br />para tu proyecto?</h2>
        <p>Selecciona todas las opciones que te interesan. Nosotros definimos el alcance y te enviamos una cotización personalizada.</p>
      </div>
      <form onSubmit={submit}>
        <fieldset>
          <legend>Selecciona lo que necesitas</legend>
          <div className="inquiry-options">
            {choices.map((choice) => (
              <button type="button" key={choice} className={selected.includes(choice) ? 'active' : ''} onClick={() => toggle(choice)} aria-pressed={selected.includes(choice)}>
                {selected.includes(choice) ? '✓ ' : '+ '}{choice}
              </button>
            ))}
          </div>
          <small>{selected.length ? `${selected.length} opción${selected.length === 1 ? '' : 'es'} seleccionada${selected.length === 1 ? '' : 's'}` : 'Selecciona al menos una opción.'}</small>
        </fieldset>
        <div className="two"><label>Nombre<input required name="name" placeholder="Tu nombre" /></label><label>Empresa<input name="company" placeholder="Nombre de tu empresa" /></label></div>
        <div className="two"><label>Email<input required type="email" name="email" placeholder="hola@empresa.com" /></label><label>WhatsApp<input name="whatsapp" placeholder="+52" /></label></div>
        <label>¿Hay algo más que debamos saber?<textarea name="details" rows={5} placeholder="Objetivo, cantidad de productos, fecha ideal o cualquier detalle útil..." /></label>
        {status === 'error' && <p className="inquiry-error">Selecciona al menos una opción y revisa tus datos.</p>}
        <button className="pill dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar solicitud por WhatsApp →'}</button>
      </form>
    </section>
  );
}
