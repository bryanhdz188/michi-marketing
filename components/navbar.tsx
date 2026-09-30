'use client';
import Link from 'next/link';
import {Cat, Menu, X} from 'lucide-react';
import {usePathname} from 'next/navigation';
import {useState} from 'react';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Marketing', href: '/marketing' },
  { label: 'Software', href: '/software' },
  { label: 'Portafolio', href: '/portfolio' },
  { label: 'Contáctanos', href: '/contact' }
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
  const isMarketing = !isTech && (pathname === '/' || pathname === '/marketing' || pathname.startsWith('/marketing/') || pathname.startsWith('/services/') || pathname === '/portfolio' || pathname === '/contact' || pathname.startsWith('/contact/') || pathname.startsWith('/business') || pathname.startsWith('/careers'));
  const brandLabel = isTech ? 'MICHI TECH' : 'MICHI MARKETING';
  const brandHref = isTech ? '/software' : '/marketing';

  return (
    <header className="nav">
      <Link href={brandHref} className={isTech ? 'brand tech' : 'brand'} aria-label={isTech ? 'Michi Tech inicio' : 'Michi Marketing inicio'}>
        <span className="brand-mark" aria-hidden="true"><Cat strokeWidth={2.25}/></span>
        <span>{brandLabel}</span>
      </Link>

      <nav className="desktop nav-menu">
        {navLinks.map((item) => (
          <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>
        ))}
      </nav>

      <Link className="pill dark desktop" href="/contact">Cotizar proyecto</Link>

      <button className="mobile menu" onClick={() => setOpen(!open)} aria-label="Abrir menú">
        {open ? <X /> : <Menu />}
      </button>

      {open && (
        <div className="mobile-panel">
          {navLinks.map((item) => (
            <Link key={item.href} onClick={() => setOpen(false)} href={item.href} className="nav-link">{item.label}</Link>
          ))}
          <Link className="pill dark" href="/contact">Cotizar proyecto</Link>
        </div>
      )}
    </header>
  );
}
