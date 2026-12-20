'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { Category, Project } from '@/data/projects';
import Image from 'next/image';
import Mockup from './Mockup';

const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
type Filter = 'All' | Category;

function Card({ p, feat }: { p: Project; feat: boolean }) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 6}deg) rotateX(${(0.5 - y) * 6}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <article
      ref={ref}
      className={`card${feat ? ' feat' : ''}`}
      style={{ '--c': p.color } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="pic">
        <span className="tag">{p.cat}</span>
        {p.url && <span className="live">Live</span>}
        <div className="frame">
          <div className="dots"><i /><i /><i /></div>
          {p.shot ? (
            <Image
              className="shot"
              src={p.shot}
              alt={`${p.name} website screenshot`}
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 400px"
            />
          ) : (
            <Mockup kind={p.kind} color={p.color} />
          )}
        </div>
      </div>
      <div className="txt">
        <h3>{p.name}</h3>
        <p>{p.desc}</p>
        <ul>
          {p.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <div className="go">
          {p.url ? (
            <>
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                Visit site <span className="arr">↗</span>
              </a>
              <small>{p.more ? `${host(p.url)} +${p.more.length} apps` : host(p.url)}</small>
            </>
          ) : (
            <span className="priv">Private build · client system</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Work({ projects }: { projects: Project[] }) {
  const cats: Filter[] = ['All', ...(Array.from(new Set(projects.map((p) => p.cat))) as Category[])];
  const [filter, setFilter] = useState<Filter>('All');
  const [shown, setShown] = useState<Filter>('All');
  const [leaving, setLeaving] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  const choose = (c: Filter) => {
    if (c === filter) return;
    setFilter(c);
    setLeaving(true);
    setTimeout(() => {
      setShown(c);
      setLeaving(false);
    }, 320);
  };

  const list = shown === 'All' ? projects : projects.filter((p) => p.cat === shown);

  // Stagger cards in as they scroll into view (re-runs after each filter change).
  useEffect(() => {
    const cards = [...(grid.current?.querySelectorAll<HTMLElement>('.card') ?? [])];
    const io = new IntersectionObserver(
      (entries) => {
        let k = 0;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.style.animationDelay = `${k++ * 0.08}s`;
          el.classList.add('in');
          io.unobserve(el);
        });
      },
      { threshold: 0.12 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [shown]);

  return (
    <>
      <div className="filters scroll" role="tablist" aria-label="Filter projects">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={filter === c} onClick={() => choose(c)}>
            {c}
            <em>{c === 'All' ? projects.length : projects.filter((p) => p.cat === c).length}</em>
          </button>
        ))}
      </div>
      <div className={`grid${leaving ? ' leaving' : ''}`} ref={grid}>
        {list.map((p, i) => (
          <Card key={`${shown}-${p.name}`} p={p} feat={shown === 'All' && i === 0} />
        ))}
      </div>
    </>
  );
}
