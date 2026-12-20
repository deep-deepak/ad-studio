import type { CSSProperties } from 'react';
import type { Kind } from '@/data/projects';

const BARS = [55, 80, 45, 95, 65, 75, 50];

/** A small abstract UI drawing in the project's colour: a site, a dashboard or an app. */
export default function Mockup({ kind, color }: { kind: Kind; color: string }) {
  const style = { '--c': color } as CSSProperties;

  if (kind === 'dash')
    return (
      <div className="mk dash" style={style}>
        <div className="sd"><i /><i /><i /><i /><i /></div>
        <div className="mn">
          <div className="kp"><b /><b /><b /></div>
          <div className="ch">
            {BARS.map((h, i) => (
              <u key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }} />
            ))}
          </div>
        </div>
      </div>
    );

  if (kind === 'app')
    return (
      <div className="mk app" style={style}>
        <div className="ph"><b /><i /><i /><s /><s /><s /></div>
        <div className="ls"><b /><i /><i /><i /><s /></div>
      </div>
    );

  return (
    <div className="mk site" style={style}>
      <div className="nv"><b /><i /><i /><i /></div>
      <div className="hz">
        <div className="t"><b /><b /><i /><i /><s /></div>
        <u />
      </div>
    </div>
  );
}
