'use client';

import { useEffect, useRef, useState } from 'react';
import { STEPS } from '@/data/projects';

/** Timeline whose line fills and dots light up as you scroll through it. */
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.25)));
      const vertical = innerWidth <= 900;
      if (fill.current) fill.current.style.transform = vertical ? `scaleY(${k})` : `scaleX(${k})`;
      setLit(Math.ceil(k * STEPS.length));
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="steps" ref={ref}>
      <div className="line"><i ref={fill} /></div>
      {STEPS.map((s, i) => (
        <div className={`step${i < lit ? ' lit' : ''}`} key={s.t}>
          {/* reveal lives on an inner node: React rewrites the outer className as `lit` changes */}
          <div className="reveal">
            <h3>{s.t}</h3>
            <p>{s.p}</p>
            <small>{s.s}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
