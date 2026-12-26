import { TESTIMONIALS } from '@/data/projects';
import Split from './Split';

const initials = (n: string) =>
  n.split(/\s+/).map((w) => w[0]).join('').replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase();

export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section id="testimonials" className="testimonials">
      <div className="head">
        <Split text="What clients say" />
      </div>
      <figure className="quote-lead reveal">
        <span className="qmark" aria-hidden="true">&ldquo;</span>
        <blockquote>{lead.quote}</blockquote>
        <figcaption>
          <span className="avatar" aria-hidden="true">{initials(lead.name)}</span>
          <span>
            <b>{lead.name}</b>
            <small>{lead.meta}</small>
          </span>
        </figcaption>
      </figure>
      {rest.length > 0 && (
        <div className="quote-grid">
          {rest.map((t) => (
            <figure className="quote reveal" key={t.name + t.quote.slice(0, 20)}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">{initials(t.name)}</span>
                <span>
                  <b>{t.name}</b>
                  <small>{t.meta}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
