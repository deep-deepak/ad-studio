'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Page-wide motion: intro loader, scroll progress bar, custom cursor,
 * scroll reveals for .split / .reveal and magnetic .magnet buttons.
 */
export default function Effects() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const cur = useRef<HTMLDivElement>(null);

  // Loader: count to 100, then slide away and start reveals.
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = reduce ? 0 : 1300;
    const t0 = performance.now();
    document.body.classList.add('loading');
    let raf = 0;
    const tick = (t: number) => {
      const k = total ? Math.min(1, (t - t0) / total) : 1;
      setPct(Math.round((1 - (1 - k) ** 3) * 100));
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        setDone(true);
        document.body.classList.remove('loading');
        setTimeout(() => setGone(true), 1000);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove('loading');
    };
  }, []);

  // Reveal on scroll, once the loader is out of the way.
  useEffect(() => {
    if (!done) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    const SEL = '.split:not(.in), .reveal:not(.in)';
    const watch = (root: ParentNode) =>
      root.querySelectorAll(SEL).forEach((el, i) => {
        if (el.classList.contains('reveal')) (el as HTMLElement).style.transitionDelay = `${Math.min(i, 4) * 0.08}s`;
        io.observe(el);
      });
    watch(document);

    // Elements mounted later (hot reload, re-renders) must be watched too, or they stay hidden.
    const mo = new MutationObserver((muts) =>
      muts.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(SEL)) io.observe(n);
          watch(n);
        }),
      ),
    );
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [done]);

  // Progress bar, cursor, magnets.
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const k = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar.current) bar.current.style.transform = `scaleX(${k})`;
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    const fine = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const hot = (e.target as Element).closest?.('a, button, .card');
      cur.current?.classList.toggle('big', !!hot);
    };
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (cur.current) cur.current.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(loop);
    };

    const magnets = [...document.querySelectorAll<HTMLElement>('.magnet')];
    const mMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    const mLeave = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
      el.style.transform = '';
      setTimeout(() => (el.style.transition = ''), 600);
    };

    if (fine) {
      addEventListener('pointermove', onMove);
      raf = requestAnimationFrame(loop);
      magnets.forEach((m) => {
        m.addEventListener('pointermove', mMove);
        m.addEventListener('pointerleave', mLeave);
      });
    }
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
      magnets.forEach((m) => {
        m.removeEventListener('pointermove', mMove);
        m.removeEventListener('pointerleave', mLeave);
      });
    };
  }, []);

  return (
    <>
      {!gone && (
        <div id="loader" className={done ? 'done' : ''} aria-hidden="true">
          <div className="ld-mark"><span>AD</span><span>Studio</span></div>
          <div className="ld-count"><b>{pct}</b>%</div>
          <div className="ld-bar"><i style={{ width: `${pct}%` }} /></div>
        </div>
      )}
      <div id="progress" ref={bar} />
      <div id="cursor" ref={cur} aria-hidden="true" />
    </>
  );
}
