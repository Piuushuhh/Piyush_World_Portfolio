import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { destinationById } from '../../data/portfolio';
import { useExperience } from '../../stores/useExperience';

export function PortfolioPanel() {
  const selected = useExperience(s => s.selected);
  const overview = useExperience(s => s.overview);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (selected) heading.current?.focus({ preventScroll: true }); }, [selected]);
  if (!selected) return null;
  const body = destinationById[selected];
  return <aside className="portfolio-panel" aria-labelledby="panel-title" key={selected}>
    <button className="back-button" onClick={overview}><ArrowLeft size={15} /> Solar system overview</button>
    <div className="panel-coordinate"><span style={{ background: body.color }} />{body.name} / {body.section}</div>
    <h2 id="panel-title" ref={heading} tabIndex={-1}>{body.section}<ArrowUpRight size={25} /></h2>
    <p className="panel-subtitle">{body.subtitle}</p>
    <div className="panel-content">{body.content.map(section => <article key={section.heading}>
      {section.editable && <span className="editable-label">Editable content</span>}
      <h3>{section.heading}</h3><p>{section.body}</p>
    </article>)}</div>
    <span className="panel-footer">PIYUSH.WORLD / PERSONAL EXPLORATION</span>
  </aside>;
}
