'use client';

import { useEffect, useRef, useState } from 'react';

type Stat = { n: number; label: string; suffix?: string };

function Counter({ n, run }: { n: number; run: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1600);
      setV(Math.round(n * (1 - (1 - k) ** 4)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, run]);
  return <>{v}</>;
}

export default function Stats({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setRun(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="stats" ref={ref}>
      <div>
        {stats.map((s) => (
          <div className="stat reveal" key={s.label}>
            <strong>
              <Counter n={s.n} run={run} />
              {s.suffix && <sup>{s.suffix}</sup>}
            </strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
