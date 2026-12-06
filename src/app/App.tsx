import { lazy, Suspense, useCallback, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Orbit, X } from 'lucide-react';
import { LoadingSequence } from '../components/loading/LoadingSequence';
import { DestinationNav } from '../components/navigation/DestinationNav';
import { PortfolioPanel } from '../components/interface/PortfolioPanel';
import { Toolbar } from '../components/interface/Toolbar';
import { useExperience } from '../stores/useExperience';
import { destinationById, profile } from '../data/portfolio';

const SceneManager = lazy(() => import('../scene/core/SceneManager').then(module => ({ default: module.SceneManager })));

export default function App() {
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const selected = useExperience(s => s.selected);
  const select = useExperience(s => s.select);
  const overview = useExperience(s => s.overview);
  const mode = useExperience(s => s.mode);
  return <main className={`experience ${selected ? 'focused' : ''}`}>
    <a className="skip-link" href="#destinations">Skip to destinations</a>
    <div className="scene-layer" aria-label="Interactive 3D solar system"><Suspense fallback={null}><SceneManager onReady={onReady} /></Suspense></div>
    <div className="scene-vignette" />
    <header className="site-header">
      <button className="wordmark" onClick={overview} aria-label="PIYUSH.WORLD — return to overview"><Orbit size={24} strokeWidth={1.15} /><span>PIYUSH<span className="wordmark-dot">.</span>WORLD</span></button>
      <span className="header-caption">A PERSONAL UNIVERSE / V.01</span>
      <button className="directory-toggle" aria-expanded={menuOpen} aria-controls="destinations" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={17} /> : <Orbit size={17} />} Destinations</button>
      <span className="header-status"><i /> Open to discovery</span>
    </header>
    <section className={`intro-copy ${selected ? 'intro-hidden' : ''}`} aria-hidden={!!selected}>
      <div className="eyebrow intro-eyebrow"><span /> THE PORTFOLIO OF {profile.name.toUpperCase()}</div>
      <h1>A little curiosity.<br />An entire <em>universe.</em></h1>
      <p>{profile.role}.<br />{profile.introduction}</p>
      <button className="explore-button" onClick={() => select('sun')} tabIndex={selected ? -1 : 0}>Begin exploration <ArrowUpRight size={18} /></button>
      <div className="intro-footnote"><span>EST. GRADUATION / {profile.graduation}</span><ArrowDownRight size={20} strokeWidth={1} /></div>
    </section>
    <div id="destinations" className={`directory-container ${menuOpen ? 'open' : ''}`} onClick={e => { if ((e.target as HTMLElement).closest('.destination')) setMenuOpen(false); }}>
      <DestinationNav />
    </div>
    <PortfolioPanel />
    <div className="scene-caption"><span className="crosshair">+</span> SOL SYSTEM <span>/ ARTISTIC SCALE</span></div>
    <footer className="mission-footer">
      <div className="location"><span className="eyebrow">Current location</span><strong><i />{selected ? `${destinationById[selected].name} / ${destinationById[selected].section}` : 'Solar system overview'}</strong></div>
      <Toolbar />
      <p className="instructions">{mode === 'free' ? 'Drag to orbit · Scroll / pinch to zoom · Arrows to rotate · R to reset' : 'Select a planet to explore · Keyboard: Tab + Enter'}</p>
    </footer>
    <span className="foundation-note">PLANET MAPS: <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noreferrer">SOLAR SYSTEM SCOPE</a> / <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · CLOUDS PROCEDURAL</span>
    <LoadingSequence ready={ready} />
  </main>;
}
