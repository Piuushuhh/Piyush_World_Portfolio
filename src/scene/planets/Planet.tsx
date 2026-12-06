import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type { Group, Mesh } from 'three';
import type { Destination } from '../../data/portfolio';
import { useSimulation } from '../core/Simulation';
import { orbitalPosition } from '../../utils/orbits';
import { useExperience } from '../../stores/useExperience';
import { PlanetSurface } from './PlanetSurface';
import { SolarMaterial } from './SolarMaterial';
import { Atmosphere } from './Atmosphere';
import { EarthClouds } from './EarthClouds';
import { SaturnRings } from './SaturnRings';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Planet({ body, segments }: { body: Destination; segments: number }) {
  const group = useRef<Group>(null);
  const surface = useRef<Mesh>(null);
  const simulation = useSimulation();
  const selected = useExperience(s => s.selected);
  const select = useExperience(s => s.select);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  useFrame((_, delta) => {
    group.current?.position.set(...orbitalPosition(body, simulation.time));
    if (surface.current && !reduced && !document.hidden && !useExperience.getState().paused) {
      surface.current.rotation.y += Math.min(delta, 0.05) * 0.065;
    }
  }, -2);
  return <group ref={group} position={orbitalPosition(body, simulation.time)}>
    <mesh ref={surface} onClick={e => { e.stopPropagation(); select(body.id); }}
      onPointerOver={e => { e.stopPropagation(); setHovered(true); }} onPointerOut={() => setHovered(false)}>
      <sphereGeometry args={[body.radius, segments, segments / 2]} />
      {body.id === 'sun'
        ? <SolarMaterial />
        : <PlanetSurface body={body} />}
    </mesh>
    {body.id === 'earth' && <><EarthClouds radius={body.radius} segments={segments} /><Atmosphere radius={body.radius} segments={segments} color="#6299f0" /></>}
    {body.id === 'saturn' && <SaturnRings radius={body.radius} segments={segments} />}
    <Html position={[0, body.radius + 0.65, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
      <div className={`planet-label ${selected === body.id || hovered ? 'active' : ''}`}>
        <span>{body.name}</span><small>{body.section}</small>
      </div>
    </Html>
  </group>;
}
