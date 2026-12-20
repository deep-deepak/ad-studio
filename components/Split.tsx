import type { ElementType } from 'react';

/** Splits text into words that slide up one after another when `.in` is added. */
export default function Split({
  text,
  as: Tag = 'h2',
  className = '',
  id,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  const words = text.split(' ');
  return (
    <Tag className={`split ${className}`} id={id} aria-label={text}>
      {words.map((w, i) => (
        <span className="w" key={i} aria-hidden="true">
          <span style={{ transitionDelay: `${i * 0.08}s` }}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
