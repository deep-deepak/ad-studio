import Image from 'next/image';
import { STUDIO } from '@/data/projects';
import Split from './Split';

export default function Founder() {
  const f = STUDIO.founder;
  const tel = STUDIO.phone.replace(/\s/g, '');
  return (
    <section id="founder" className="founder">
      <div className="founder-in">
        <div className="founder-pic reveal">
          <Image src={f.photo} alt={`${f.name}, ${f.role} of ${STUDIO.name}`} fill sizes="(max-width: 820px) 90vw, 460px" />
          <span className="founder-badge">{STUDIO.name}</span>
        </div>
        <div className="founder-txt">
          <p className="founder-role reveal">{f.role}</p>
          <Split text={f.name} />
          <p className="founder-bio reveal">{f.bio}</p>
          <div className="founder-cta reveal">
            <a className="btn magnet" href={`tel:${tel}`}>Call {STUDIO.phone}</a>
            <a className="btn outline magnet" href={`mailto:${STUDIO.email}`}>Email Abhishek</a>
          </div>
        </div>
      </div>
    </section>
  );
}
