'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import site from '@/content/site';

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (href) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <span dangerouslySetInnerHTML={{ __html: site.mark }} />
          <span>{site.name}</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header__cta">
          <Link href={site.headerCta.href} className="btn">{site.headerCta.label}</Link>
        </div>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <div className="mobile-nav">
          <div className="container">
            <ul>
              <li><Link href="/">Home</Link></li>
              {site.nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
              <li><Link href={site.headerCta.href}>{site.headerCta.label}</Link></li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
