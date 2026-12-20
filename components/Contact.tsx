'use client';

import { useState } from 'react';
import { STUDIO } from '@/data/projects';
import Split from './Split';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is shown as text below */
    }
  };

  return (
    <section id="contact" className="contact">
      <Split text="Have a project in mind?" className="big" />
      <p className="reveal">Tell us what you&apos;re building. We reply within a day.</p>
      <div className="contact-row reveal">
        <a className="btn light huge magnet" href={`mailto:${STUDIO.email}`}>
          {STUDIO.email} <span aria-hidden="true">↗</span>
        </a>
        <a className="btn ghost magnet" href={`tel:${STUDIO.phone.replace(/\s/g, '')}`}>
          {STUDIO.phone}
        </a>
        <button className="btn ghost" onClick={copy}>
          {copied ? 'Copied ✓' : 'Copy email'}
        </button>
      </div>
      <p className="mailtext reveal">
        {STUDIO.email} · {STUDIO.phone} · {STUDIO.location}
      </p>
    </section>
  );
}
