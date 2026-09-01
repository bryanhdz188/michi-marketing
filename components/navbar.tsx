'use client';
import Link from 'next/link';
import {Menu, X} from 'lucide-react';
import {usePathname} from 'next/navigation';
import {useState} from 'react';

const navGroups = [
  {
    label: 'Marketing',
    href: '/marketing',
    links: [
      ['Explorar marketing', '/marketing'],
      ['Contenido', '/services/content'],
      ['Publicidad digital', '/services/google-ads'],
      ['Ecommerce', '/services/ecommerce'],
      ['Social media', '/services/social-media'],
      ['SEO', '/services/seo'],
      ['Branding', '/services/branding'],
      ['Influencers', '/services/influencer-marketing'],
      ['TikTok Shop', '/services/tiktok'],
      ['AI for Business', '/services/artificial-intelligence']
    ]
  },
  {
    label: 'Software',
    href: '/software',
    links: [
      ['Explorar software', '/software'],
      ['Desarrollo web', '/services/web-development'],
      ['Software & Apps', '/services/custom-software'],
      ['Automatización', '/services/automation'],
      ['AI para negocio', '/services/artificial-intelligence'],
      ['Integraciones', '/services/custom-software'],
      ['Dashboards', '/services/custom-software']
    ]
  }
];

const techServiceSlugs = new Set([
  'custom-software',
  'web-development',
  'automation',
  'artificial-intelligence'
]);

const marketingServiceSlugs = new Set([
  'content',
  'google-ads',
  'ecommerce',
  'social-media',
  'seo',
  'branding',
  'influencer-marketing',
  'tiktok'
]);

export function Navbar(){
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isTech = pathname === '/software' || pathname.startsWith('/software/') || Array.from(techServiceSlugs).some((slug) => pathname.startsWith(`/services/${slug}`));
  const isMarketing = !isTech && (pathname === '/' || pathname === '/marketing' || pathname.startsWith('/marketing/') || pathname.startsWith('/services/') || pathname === '/pricing' || pathname === '/portfolio' || pathname === '/contact' || pathname.startsWith('/contact/') || pathname.startsWith('/business') || pathname.startsWith('/careers'));
  const brandLabel = isTech ? 'MICHI TECH' : 'MICHI MARKETING';
  const brandHref = isTech ? '/software' : '/marketing';

  return (
    <header className="nav">
      <Link href={brandHref} className={isTech ? 'brand tech' : 'brand'} aria-label={isTech ? 'Michi Tech inicio' : 'Michi Marketing inicio'}>
        <span className="brand-dot">●</span> {brandLabel}
      </Link>

      <nav className="desktop nav-menu">
        <Link href="/" className="nav-link">Inicio</Link>

        {navGroups.map((group) => (
          <div className="nav-group" key={group.label}>
            <Link href={group.href} className="nav-link">{group.label}</Link>
            <div className="nav-submenu">
              {group.links.map(([label, href]) => (
                <Link key={label} href={href}>{label}</Link>
              ))}
            </div>
          </div>
        ))}

        <Link href="/pricing" className="nav-link">Planes</Link>
        <Link href="/portfolio" className="nav-link">Portafolio</Link>
        <Link href="/contact" className="nav-link">Contáctanos</Link>
      </nav>

      <Link className="pill dark desktop" href="/contact">Cotizar proyecto</Link>

      <button className="mobile menu" onClick={() => setOpen(!open)} aria-label="Abrir menú">
        {open ? <X /> : <Menu />}
      </button>

      {open && (
        <div className="mobile-panel">
          <Link onClick={() => setOpen(false)} href="/" className="nav-link">Inicio</Link>

          {navGroups.map((group) => (
            <div className="mobile-group" key={group.label}>
              <span className="nav-label">{group.label}</span>
              {group.links.map(([label, href]) => (
                <Link onClick={() => setOpen(false)} key={label} href={href}>{label}</Link>
              ))}
            </div>
          ))}

          <Link onClick={() => setOpen(false)} href="/pricing" className="nav-link">Planes</Link>
          <Link onClick={() => setOpen(false)} href="/portfolio" className="nav-link">Portafolio</Link>
          <Link onClick={() => setOpen(false)} href="/contact" className="nav-link">Contáctanos</Link>
          <Link className="pill dark" href="/contact">Cotizar proyecto</Link>
        </div>
      )}
    </header>
  );
}

