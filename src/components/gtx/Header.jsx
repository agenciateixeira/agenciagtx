import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import GtxLogo from './GtxLogo';
import GtxButton from './GtxButton';

const links = [
  { href: '/', label: 'Home' },
  { href: '/solucoes', label: 'Soluções' },
  { href: '/metodologia', label: 'Metodologia' },
  { href: '/cases', label: 'Cases' },
  { href: '/sobre', label: 'Sobre' },
];

function isActive(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function GtxHeader() {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('gtx-nav-lock', open);
    return () => document.body.classList.remove('gtx-nav-lock');
  }, [open]);

  return (
    <header className={`gtx-header${open ? ' is-open' : ''}`}>
      <div className="gtx-wrap gtx-header-inner">
        <Link href="/" className="gtx-brand" aria-label="GTX, início" onClick={() => setOpen(false)}>
          <GtxLogo />
        </Link>
        <button
          className="gtx-menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="gtx-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav id="gtx-nav" className={`gtx-nav${open ? ' is-open' : ''}`} aria-label="Principal">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(pathname, item.href) ? 'is-active' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <GtxButton href="/contato" size="sm" onClick={() => setOpen(false)}>
            Pedir diagnóstico de receita
          </GtxButton>
        </nav>
      </div>
    </header>
  );
}
