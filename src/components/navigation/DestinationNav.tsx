import { ArrowUpRight } from 'lucide-react';
import { destinations } from '../../data/portfolio';
import { useExperience } from '../../stores/useExperience';

export function DestinationNav() {
  const selected = useExperience(s => s.selected);
  const select = useExperience(s => s.select);
  return <nav className="destination-nav" aria-label="Portfolio destinations">
    <div className="nav-heading"><span className="eyebrow">Flight directory</span><span>09 destinations</span></div>
    {destinations.map((body, index) => <button key={body.id} className={`destination ${selected === body.id ? 'selected' : ''}`}
      aria-pressed={selected === body.id} onClick={() => select(body.id)}>
      <span className="destination-number">{String(index).padStart(2, '0')}</span>
      <span className="destination-dot" style={{ background: body.color }} />
      <span className="destination-name">{body.name}<small>{body.section}</small></span>
      <ArrowUpRight size={14} className="destination-arrow" />
    </button>)}
    <p className="nav-note">A personal universe.<br />One destination at a time.</p>
  </nav>;
}
