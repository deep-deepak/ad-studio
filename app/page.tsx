import { ORDERED, PROJECTS, SERVICES, STUDIO } from '@/data/projects';
import Effects from '@/components/Effects';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Contact from '@/components/Contact';
import Founder from '@/components/Founder';
import Testimonials from '@/components/Testimonials';
import Split from '@/components/Split';
import Logo from '@/components/Logo';

export default function Home() {
  const live = ORDERED.filter((p) => p.url);
  const tech = Array.from(new Set(PROJECTS.flatMap((p) => p.stack.map((s) => s.replace(/\s[\d.v]+$/, '')))));
  const industries = new Set(PROJECTS.map((p) => p.cat)).size;

  const stats = [
    { n: PROJECTS.length, label: 'Projects built', suffix: '+' },
    { n: live.length, label: 'Live websites & apps' },
    { n: tech.length, label: 'Technologies shipped' },
    { n: industries, label: 'Product categories' },
  ];

  const marquee = [...tech, ...tech];

  return (
    <>
      <Effects />
      <Nav />
      <main id="top">
        <Hero live={live.filter((p) => p.shot)} total={PROJECTS.length} />

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {marquee.map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>

        <Stats stats={stats} />

        <section id="work" className="work">
          <div className="head">
            <Split text="Selected work" />
            <p className="reveal">
              Every project below was designed and built in-house. Live ones open in a new tab; private builds are
              client systems behind a login.
            </p>
          </div>
          <Work projects={ORDERED} />
        </section>

        <Testimonials />

        <section id="services" className="services">
          <div className="head">
            <Split text="What we do" />
          </div>
          <div className="svc">
            {SERVICES.map((s) => (
              <article className="reveal" key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
                <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="process">
          <div className="head">
            <Split text="How a project runs" />
          </div>
          <Process />
        </section>

        <Founder />

        <Contact />
      </main>

      <footer>
        <span className="logo foot-logo"><Logo tagline={false} /></span>
        <span>{STUDIO.tagline}</span>
        <span>© {new Date().getFullYear()} AD Studio</span>
      </footer>
    </>
  );
}
