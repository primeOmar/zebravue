'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { NavItem } from '@/lib/site';

export default function Header({ nav, logo }: { nav: NavItem[]; logo: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const overlay = path === '/';
  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

  useEffect(() => { setOpen(false); setSubOpen(null); }, [path]);
  useEffect(() => { document.body.classList.toggle('nav-open', open); }, [open]);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Slip away while reading down the page; return as soon as the reader scrolls up.
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 400); last = y; }
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <header className={`site-header${overlay ? ' site-header--overlay' : ''}${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}`} onFocusCapture={() => setHidden(false)}>
      <div className="wrap site-header__inner">
        {logo}
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span>
          <span className="menu-toggle__bars" aria-hidden="true" />
        </button>
        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
          <ul className="site-nav__list">
            {nav.map((item) => (
              <li key={item.href} className={`site-nav__item${item.children ? ' has-sub' : ''}${subOpen === item.href ? ' sub-open' : ''}`}>
                <Link href={item.href} className="site-nav__link" aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</Link>
                {item.children && (
                  <>
                    <button className="sub-toggle" type="button" aria-expanded={subOpen === item.href} aria-label={`${item.label} submenu`}
                      onClick={() => setSubOpen(subOpen === item.href ? null : item.href)}>
                      <span aria-hidden="true">▾</span>
                    </button>
                    <ul className="site-nav__sub">
                      {item.children.map((c) => (
                        <li key={c.href}><Link href={c.href} aria-current={isActive(c.href) ? 'page' : undefined}>{c.label}</Link></li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
          <Link href="/contact/#enquire" className="btn btn--gold site-nav__cta">Plan Your Journey</Link>
        </nav>
      </div>
    </header>
  );
}
