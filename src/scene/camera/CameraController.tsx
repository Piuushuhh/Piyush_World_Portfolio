import { useEffect, useRef } from 'react';
import type { ComponentRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { PerspectiveCamera, Spherical, Vector3 } from 'three';
import { focusFraming } from '../../utils/focusFraming';
import gsap from 'gsap';
import { useExperience } from '../../stores/useExperience';
import { destinationById } from '../../data/portfolio';
import { orbitalPosition, focusDistance } from '../../utils/orbits';
import { useSimulation } from '../core/Simulation';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CameraController() {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera, size } = useThree();
  const selected = useExperience(s => s.selected);
  const mode = useExperience(s => s.mode);
  const resetToken = useExperience(s => s.resetToken);
  const simulation = useSimulation();
  const reduced = useReducedMotion();
  const aspect = size.width / size.height;
  useEffect(() => {
    const orbit = controls.current;
    if (!orbit) return;
    orbit.enabled = false;
    const body = selected ? destinationById[selected] : null;
    const target = body ? new Vector3(...orbitalPosition(body, simulation.time)) : new Vector3();
    const distance = body ? focusDistance(body.radius, aspect) : (aspect < 0.8 ? 75 : 53);
    // Favor the sunlit hemisphere while retaining an oblique view of the terminator.
    const offset = new Vector3(0.32, 0.68, 1).setLength(distance * 1.25);
    if (body && body.orbit > 0 && camera instanceof PerspectiveCamera) {
      const radial = target.clone().negate().normalize();
      const up = camera.up.clone().addScaledVector(radial, -camera.up.dot(radial)).normalize();
      const frame = focusFraming(target.length(), destinationById.sun.radius, offset.length(), camera.getEffectiveFOV());
      offset.copy(radial).multiplyScalar(Math.cos(frame.elevation))
        .addScaledVector(up, Math.sin(frame.elevation)).multiplyScalar(frame.distance);
    }
    const position = target.clone().add(offset);
    const timeline = gsap.timeline({
      defaults: { duration: reduced ? 0.01 : 2.4, ease: 'power3.inOut' },
      onUpdate: () => { camera.lookAt(orbit.target); },
      onComplete: () => { orbit.enabled = useExperience.getState().mode === 'free'; },
    });
    timeline.to(camera.position, { x: position.x, y: position.y, z: position.z }, 0);
    timeline.to(orbit.target, { x: target.x, y: target.y, z: target.z }, 0);
    return () => { timeline.kill(); };
  }, [camera, selected, mode, resetToken, aspect, simulation, reduced]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest('button, input, select, textarea, a')) return;
      if (event.key.toLowerCase() === 'r' || event.key === 'Escape') useExperience.getState().overview();
      const orbit = controls.current;
      if (!orbit?.enabled || useExperience.getState().mode !== 'free') return;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const offset = camera.position.clone().sub(orbit.target);
      const spherical = new Spherical().setFromVector3(offset);
      if (event.key === 'ArrowLeft') spherical.theta -= 0.07;
      if (event.key === 'ArrowRight') spherical.theta += 0.07;
      if (event.key === 'ArrowUp') spherical.phi -= 0.07;
      if (event.key === 'ArrowDown') spherical.phi += 0.07;
      spherical.phi = Math.max(0.08, Math.min(Math.PI * 0.88, spherical.phi));
      camera.position.copy(orbit.target).add(offset.setFromSpherical(spherical));
      orbit.update();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [camera]);
  return <OrbitControls ref={controls} makeDefault enableDamping dampingFactor={0.07}
    enabled={mode === 'free'} enablePan={false} minDistance={3} maxDistance={110}
    minPolarAngle={0.08} maxPolarAngle={Math.PI * 0.88} rotateSpeed={0.55}
    />;
}
