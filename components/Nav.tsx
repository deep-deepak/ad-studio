'use client';

import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  ['#work', 'Work'],
  ['#services', 'Services'],
  ['#process', 'Process'],
  ['#founder', 'Founder'],
  ['#contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > innerHeight * 0.8);
      setHide(y > last && y > innerHeight);
      last = y;
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const cls = [solid && 'solid', hide && !open && 'hide', open && 'open'].filter(Boolean).join(' ');

  return (
    <header id="nav" className={cls}>
      <a href="#top" className="logo" onClick={() => setOpen(false)}>
        <span className="logo-top"><b>AD</b> Studio</span>
        <small className="logo-tag">Design. Develop. Deliver.</small>
      </a>
      <nav id="menu">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <ThemeToggle />
      <a href="#contact" className="btn small magnet">Start a project</a>
      <button id="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <i />
        <i />
      </button>
    </header>
  );
}
