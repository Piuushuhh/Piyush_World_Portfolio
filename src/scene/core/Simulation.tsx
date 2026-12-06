import { createContext, useContext, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { useExperience } from '../../stores/useExperience';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SimulationContext = createContext({ time: 0 });
export const useSimulation = () => useContext(SimulationContext);

export function Simulation({ children }: { children: ReactNode }) {
  const simulation = useMemo(() => ({ time: 0 }), []);
  const reduced = useReducedMotion();
  const lastHidden = useRef(false);
  useFrame((_, delta) => {
    const hidden = document.hidden;
    const state = useExperience.getState();
    // Pause orbital motion while focused so the camera and destination never drift apart.
    if (!hidden && !lastHidden.current && !state.paused && !state.selected && !reduced) {
      simulation.time += Math.min(delta, 0.05);
    }
    lastHidden.current = hidden;
  }, -3);
  return <SimulationContext.Provider value={simulation}>{children}</SimulationContext.Provider>;
}
