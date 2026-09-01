import Image from 'next/image';import Link from 'next/link';import {ServiceGrid} from '@/components/service-grid';import {Reveal} from '@/components/reveal';import {Calculator} from '@/components/calculator';

const marketingPreview = ['Contenido','Publicidad digital','Ecommerce','Social media','SEO','Branding','Influencers','TikTok Shop','AI for Business'];
const softwarePreview = ['Desarrollo web','Software & Apps','Automatización','AI para negocio','Integraciones','Dashboards','Sistemas internos'];

export default function Home(){return <main>
 <section className="hero"><div className="hero-copy"><span className="eyebrow">AGENCIA CREATIVA + TECH · MÉXICO</span><h1>Marketing que hace <em>crecer</em> tu negocio.</h1><p>Diseño, tecnología, publicidad y contenido trabajando juntos para convertir ideas en negocios digitales.</p><div className="actions"><Link className="pill dark" href="/contact">Cotiza tu proyecto →</Link><Link className="pill ghost" href="#servicios">Explorar servicios</Link></div></div><div className="hero-visual"><Image src="/images/michi-hero.png" alt="Michi, gato 3D, trabajando en marketing digital frente a una computadora" fill priority sizes="(max-width: 900px) 125vw, 64vw"/></div></section>
 <section className="service-choice" aria-labelledby="service-choice-title"><div className="choice-intro"><span className="eyebrow">ELIGE POR DÓNDE EMPEZAR</span><h2 id="service-choice-title">¿Qué necesita tu negocio?</h2></div><div className="choice-grid">
   <div className="choice-card creative">
     <Link href="/marketing" className="choice-summary">
       <div className="choice-top"><span>01</span><i>↗</i></div>
       <div><h3>Michi<br/>Marketing</h3><p>Marca, contenido, redes, campañas y posicionamiento.</p></div>
       <b>Ver preview de servicios</b>
     </Link>
     <div className="preview-list">{marketingPreview.map(item=><span key={item}>{item}</span>)}</div>
     <div className="preview-actions"><Link href="/marketing">Explorar marketing</Link></div>
   </div>
   <div className="choice-card technology">
     <Link href="/software" className="choice-summary">
       <div className="choice-top"><span>02</span><i>↗</i></div>
       <div><h3>Michi<br/>TECH</h3><p>Software, apps, automatización, datos e inteligencia artificial.</p></div>
       <b>Ver preview de servicios</b>
     </Link>
     <div className="preview-list">{softwarePreview.map(item=><span key={item}>{item}</span>)}</div>
     <div className="preview-actions"><Link href="/software">Explorar tecnología</Link></div>
   </div>
 </div></section>
 <div className="capabilities"><span>Estrategia</span><i/><span>Creatividad</span><i/><span>Tecnología</span><i/><span>Crecimiento</span></div>
 <section className="manifesto"><Reveal><h2>Todo lo que tu marca necesita. <span>En un solo lugar.</span></h2><div className="michi-joke">No seas alérgico a los gatos. Déjanos ayudarte. 🐱</div></Reveal></section>
 <section className="michi-feature blue"><div className="michi-shot"><Image src="/images/michi-developer.png" alt="Michi developer programando una aplicación y tomando café" fill sizes="(max-width: 900px) 100vw, 50vw"/></div><Reveal className="michi-copy"><span className="eyebrow">TECHNOLOGY & INTELLIGENCE</span><h2>Código, datos y automatización.</h2><p>Desarrollamos apps, sistemas, catálogos inteligentes, bots para WhatsApp e integraciones que ponen a trabajar tu negocio.</p><div className="mini-joke">Cazamos bugs. A veces también el cursor.</div><Link className="pill dark" href="/services/custom-software">Ver tecnología →</Link></Reveal></section>
 <section className="section" id="servicios"><div className="section-head"><div><span className="eyebrow">LO QUE HACEMOS</span><h2>Un MichiEquipo.<br/>Muchas disciplinas.</h2></div><p>Somos Michis especialistas listos para ayudar a que tu marca atraiga, convierta y crezca. Sin piezas sueltas.</p></div><ServiceGrid/></section>
 <section className="michi-feature peach reverse"><div className="michi-shot"><Image src="/images/michi-content.png" alt="Michi creador produciendo fotografía, video y contenido vertical" fill sizes="(max-width: 900px) 100vw, 50vw"/></div><Reveal className="michi-copy"><span className="eyebrow">MARKETING & CREATIVE</span><h2>Contenido con muy buenas garras.</h2><p>Foto, video, TikToks, campañas y social media creados para detener el scroll y mover resultados.</p><div className="mini-joke">Nueve vidas. Cero contenido aburrido.</div><Link className="pill dark" href="/services/content">Ver contenido →</Link></Reveal></section>
 <section className="dark-section team-section"><Reveal className="team-copy"><span className="eyebrow">LA VENTAJA MICHI</span><h2>No necesitas contratar <span>8 agencias.</span></h2><p>Programación, diseño, contenido, publicidad, ventas y automatización. Un MichiEquipo conectado a tus objetivos y listo para ayudarte.</p><div className="team-tags">{['Estrategia','Diseño','Código','Contenido','Ads','Analytics','AI','Ventas'].map(x=><span key={x}>{x}</span>)}</div></Reveal><div className="team-image"><Image src="/images/michi-team.png" alt="MichiEquipo trabajando en analytics, diseño, publicidad y ecommerce" fill sizes="(max-width: 900px) 100vw, 48vw"/></div></section>
 <section className="section"><Calculator/></section>
 <section className="contact-plan-section" id="contactanos">
  <div className="contact-plan-head"><span className="eyebrow">CONTÁCTANOS</span><h2>Armemos tu plan<br/>sin perder tiempo.</h2><p>Te escuchamos, definimos objetivos, proponemos la mejor ruta y construimos una estrategia clara para crecer.</p></div>
  <div className="contact-plan-grid">
   <div className="plan-card"><span>01</span><h3>Diagnóstico</h3><p>Definimos qué quieres mejorar, vender, automatizar o escalar.</p></div>
   <div className="plan-card"><span>02</span><h3>Propuesta</h3><p>Te armamos una ruta con servicios, prioridad y alcance recomendado.</p></div>
   <div className="plan-card"><span>03</span><h3>Implementación</h3><p>Ejecutamos diseño, contenido, tecnología o automatización con seguimiento real.</p></div>
  </div>
  <div className="contact-plan-cta">
   <div>
    <b>Tu plan empieza con una conversación útil.</b>
    <p>Sin presión. Solo una recomendación estratégica basada en tu negocio.</p>
   </div>
   <Link className="pill dark" href="/contact">Contáctanos →</Link>
  </div>
 </section>
 <section className="section"><div className="section-head"><div><span className="eyebrow">CÓMO TRABAJAMOS</span><h2>Claridad de inicio<br/>a resultados.</h2></div></div><div className="process">{['Cuéntanos tu proyecto','Analizamos tu negocio','Creamos una estrategia','Construimos','Lanzamos','Medimos y mejoramos'].map((x,i)=><div className="step" key={x}><i>0{i+1}</i><h3>{x}</h3></div>)}</div></section>
 <section className="cta"><div><h2>Hagamos algo<br/>increíble.</h2><p className="cta-joke">Prometemos no tirar tu estrategia de la mesa.</p></div><Link className="pill light" href="/contact">Cuéntanos tu proyecto →</Link></section>
 </main>}
