import { Component, lazy, Suspense, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ACESFilmicToneMapping } from 'three';
import { destinations } from '../../data/portfolio';
import { qualityPresets } from '../../data/quality';
import { useExperience } from '../../stores/useExperience';
import { Simulation } from './Simulation';
import { Planet } from '../planets/Planet';
import { Orbit } from '../planets/Orbit';
import { StarField } from '../environment/StarField';
import { LightingSystem } from '../lighting/LightingSystem';
import { CameraController } from '../camera/CameraController';
const SceneEffects = lazy(() => import('../effects/SceneEffects').then(module => ({ default: module.SceneEffects })));

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { console.error('3D scene initialization failed:', error); this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function ContextGuard({ onFailure }: { onFailure: () => void }) {
  const canvas = useThree(s => s.gl.domElement);
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); onFailure(); };
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [canvas, onFailure]);
  return null;
}

export function SceneManager({ onReady }: { onReady: () => void }) {
  const quality = useExperience(s => s.quality);
  const preset = qualityPresets[quality];
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  if (failed) return <div className="scene-fallback" role="status">
    <span className="eyebrow">3D renderer unavailable</span>
    <h2>A universe, still within reach.</h2>
    <p>Use the destination menu to explore the portfolio. Enable hardware acceleration and reload to retry the scene.</p>
    <button onClick={() => window.location.reload()}>Retry 3D scene</button>
  </div>;
  return <SceneBoundary onFailure={() => { setFailed(true); onReady(); }}>
    <Canvas camera={{ position: [18, 45, 68], fov: 44, near: 0.1, far: 400 }}
      dpr={[1, preset.dpr]} frameloop={visible ? 'always' : 'never'}
      gl={{ antialias: quality !== 'low', alpha: false, powerPreference: 'high-performance', toneMapping: ACESFilmicToneMapping }}
      onCreated={({ gl }) => { gl.setClearColor('#05080d'); onReady(); }}
      fallback={<div className="scene-fallback">WebGL is unavailable. Explore using the destination menu.</div>}>
      <ContextGuard onFailure={() => { setFailed(true); onReady(); }} />
      <StarField count={preset.stars} />
      <LightingSystem />
      <Simulation>
        {destinations.map(body => <group key={body.id}>
          {body.orbit > 0 && <Orbit body={body} />}
          <Planet body={body} segments={preset.segments} />
        </group>)}
        <CameraController />
      </Simulation>
      {quality !== 'low' && <Suspense fallback={null}><SceneEffects /></Suspense>}
    </Canvas>
  </SceneBoundary>;
}
