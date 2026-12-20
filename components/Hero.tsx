'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/projects';
import Image from 'next/image';
import Mockup from './Mockup';
import Split from './Split';

const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

/** Hero with three floating browser windows that cycle through live projects. */
export default function Hero({ live, total }: { live: Project[]; total: number }) {
  const [i, setI] = useState(0);
  const [swap, setSwap] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setSwap(true);
      setTimeout(() => {
        setI((n) => (n + 1) % live.length);
        setSwap(false);
      }, 450);
    }, 3200);
    return () => clearInterval(id);
  }, [live.length]);

  // Mouse parallax on the windows.
  useEffect(() => {
    const el = stage.current;
    if (!el || !matchMedia('(pointer: fine)').matches) return;
    const wins = [...el.querySelectorAll<HTMLElement>('.win')];
    const onMove = (e: PointerEvent) => {
      const dx = e.clientX / innerWidth - 0.5;
      const dy = e.clientY / innerHeight - 0.5;
      wins.forEach((w, k) => {
        const d = (k + 1) * 14;
        w.style.transform = `translate(${dx * d}px, ${dy * d}px) rotateY(${dx * 10}deg) rotateX(${-dy * 8}deg)`;
      });
    };
    addEventListener('pointermove', onMove);
    return () => removeEventListener('pointermove', onMove);
  }, []);

  const pick = (k: number) => live[(i + k) % live.length];

  return (
    <section className="hero">
      <div className="hero-in">
        <div className="hero-copy">
          <p className="hello reveal">AD Studio · web design &amp; development</p>
          <Split as="h1" text="Design. Develop. Deliver." />
          <p className="lead reveal">
            Websites, SaaS platforms and dashboards, taken from first sketch to live launch. {total} projects built
            for clients across India, the UK, Australia, the US and the Caribbean.
          </p>
          <div className="hero-cta reveal">
            <a href="#work" className="btn light magnet">See the work</a>
            <a href="#contact" className="btn ghost magnet">Talk to us</a>
          </div>
        </div>

        <div className="stage" ref={stage} aria-label="Live projects preview">
          {[2, 1, 0].map((k) => {
            const p = pick(k);
            return (
              <a
                key={k}
                className={`win w${k + 1} ${swap ? 'swap' : ''}`}
                href={p.url ?? '#work'}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={k === 0 ? 0 : -1}
                aria-label={`${p.name}, open live site`}
              >
                <div className="bar">
                  <i /><i /><i />
                  <span className="url">{host(p.url ?? '')}</span>
                </div>
                <div className="body">
                  {p.shot ? (
                    <Image className="shot" src={p.shot} alt="" fill sizes="(max-width: 900px) 80vw, 460px" priority={k === 0} />
                  ) : (
                    <Mockup kind={p.kind} color={p.color} />
                  )}
                </div>
              </a>
            );
          })}
          <div className="orbit"><span /></div>
        </div>
      </div>
      <a href="#work" className="scroll-hint" aria-label="Scroll to work"><i /></a>
    </section>
  );
}
