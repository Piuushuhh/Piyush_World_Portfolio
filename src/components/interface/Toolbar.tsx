import { LocateFixed, Pause, Play, VolumeX } from 'lucide-react';
import { useExperience } from '../../stores/useExperience';
import type { Quality } from '../../data/quality';

export function Toolbar() {
  const mode = useExperience(s => s.mode);
  const setMode = useExperience(s => s.setMode);
  const quality = useExperience(s => s.quality);
  const setQuality = useExperience(s => s.setQuality);
  const overview = useExperience(s => s.overview);
  const paused = useExperience(s => s.paused);
  const togglePaused = useExperience(s => s.togglePaused);
  return <div className="toolbar">
    <div className="mode-switch" role="group" aria-label="Exploration mode">
      <button aria-pressed={mode === 'guided'} onClick={() => setMode('guided')}>Guided</button>
      <button aria-pressed={mode === 'free'} onClick={() => setMode('free')}>Free flight</button>
    </div>
    <button className="icon-button" aria-label={paused ? 'Resume orbital motion' : 'Pause orbital motion'} onClick={togglePaused} title={paused ? 'Resume orbits' : 'Pause orbits'}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
    <button className="icon-button" aria-label="Reset camera" onClick={overview} title="Reset camera (R)"><LocateFixed size={17} /></button>
    <button className="icon-button sound-unavailable" disabled aria-label="Sound off — audio planned for a later phase" title="Sound off · Audio not yet integrated"><VolumeX size={17} /></button>
    <label className="quality-select"><span>Quality</span><select value={quality} onChange={e => setQuality(e.target.value as Quality)} aria-label="Rendering quality">
      <option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
    </select></label>
  </div>;
}
