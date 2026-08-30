'use client';
import {useState} from 'react';
import {X,ArrowUpRight} from 'lucide-react';
import {caseStudies,type CaseStudy} from '@/data/portfolio';

const filters=['Todos','Software','IA','WhatsApp','Automatización','Web','Ecommerce','Content','Ads','Branding','Social'];

const michiScenes=[
  ['michi-analysis.png','Michi analizando datos'],
  ['michi-playing.png','Michi jugando con fichas creativas'],
  ['michi-thinking.png','Michi pensando una estrategia'],
  ['michi-surprised.png','Michi sorprendido por los resultados'],
  ['michi-computers.png','Michi trabajando en computadoras'],
  ['michi-automation.png','Michi creando una automatización'],
  ['michi-presentation.png','Michi presentando una propuesta'],
  ['michi-ux.png','Michi diseñando una experiencia digital'],
  ['michi-ecommerce.png','Michi gestionando una tienda en línea'],
  ['michi-security.png','Michi protegiendo sistemas digitales'],
  ['michi-cloud.png','Michi conectando servicios en la nube'],
  ['michi-content-director.png','Michi dirigiendo una producción de contenido'],
  ['michi-research.png','Michi investigando a los usuarios'],
  ['michi-seo.png','Michi explorando oportunidades de búsqueda'],
  ['michi-strategy.png','Michi planeando una estrategia'],
  ['michi-customer-success.png','Michi atendiendo a clientes'],
  ['michi-celebration.png','Michi celebrando resultados'],
] as const;

function MichiScene({study,large=false}:{study:CaseStudy;large?:boolean}){
  const [file,alt]=michiScenes[caseStudies.indexOf(study)%michiScenes.length];
  return <div className={'portfolio-michi'+(large?' large':'')}><img src={'/images/portfolio/'+file} alt={alt}/><span>{study.logo}</span></div>;
}

export function PortfolioShowcase(){
  const [filter,setFilter]=useState('Todos');
  const [active,setActive]=useState<CaseStudy|null>(null);
  const shown=filter==='Todos'?caseStudies:caseStudies.filter(c=>c.category===filter);
  return <>
    <div className="portfolio-disclaimer"><b>40 propuestas conceptuales</b><span>Marcas, campañas y métricas ficticias creadas para mostrar nuestras capacidades. No representan clientes ni resultados reales.</span></div>
    <div className="chips portfolio-filters">{filters.map(x=><button onClick={()=>setFilter(x)} className={filter===x?'active':''} key={x}>{x}</button>)}</div>
    <div className="work-grid">{shown.map(c=><button className="work-card" onClick={()=>setActive(c)} style={{background:c.color,color:c.accent}} key={c.slug}><MichiScene study={c}/><span>{c.category} · {c.industry}</span><h2>{c.client}</h2><p>{c.tagline}</p><div className="mini-metrics">{c.metrics.slice(0,2).map(m=><b key={m.label}>{m.value}<small>{m.label}</small></b>)}</div><i>Ver propuesta <ArrowUpRight size={17}/></i></button>)}</div>
    {active&&<div className="case-overlay" role="dialog" aria-modal="true" aria-label={'Caso conceptual '+active.client}><button className="case-close" onClick={()=>setActive(null)} aria-label="Cerrar caso"><X/></button><div className="case-sheet"><header style={{background:active.color,color:active.accent}}><MichiScene study={active} large/><span className="eyebrow">PROPUESTA CONCEPTUAL · {active.category}</span><h1>{active.client}</h1><p>{active.tagline}</p></header><div className="case-body"><div className="case-intro"><div><span className="eyebrow">EL RETO</span><p>{active.problem}</p></div><div><span className="eyebrow">LA SOLUCIÓN</span><p>{active.solution}</p></div></div><section><span className="eyebrow">CAMPAÑAS CREADAS</span><div className="campaign-grid">{active.campaigns.map(x=><article key={x.name}><small>{x.channel}</small><h3>{x.name}</h3><p>{x.detail}</p></article>)}</div></section><section className="result-block"><span className="eyebrow">RESULTADOS SIMULADOS</span><div>{active.metrics.map(m=><article key={m.label}><strong>{m.value}</strong><p>{m.label}</p><small>{m.change}</small></article>)}</div></section><section><span className="eyebrow">ANTES / DESPUÉS</span><div className="before-after"><div><b>Antes</b><p>{active.before}</p></div><div><b>Después</b><p>{active.after}</p></div></div></section><section><span className="eyebrow">SISTEMA DE PIEZAS</span><div className="concept-gallery">{active.gallery.map((g,i)=><div style={{background:i%2?active.color:active.accent,color:i%2?active.accent:active.color}} key={g}><span>{String(i+1).padStart(2,'0')}</span><b>{g}</b><div className="gallery-mark">{active.logo}</div></div>)}</div></section><div className="case-services">{active.services.map(s=><span key={s}>{s}</span>)}</div><small className="concept-note">Esta propuesta es una demostración creativa. La empresa, campañas y cifras son ficticias.</small></div></div></div>}
  </>;
}
