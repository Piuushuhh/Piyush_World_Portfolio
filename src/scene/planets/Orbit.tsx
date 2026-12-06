import { useMemo } from 'react';
import type { Destination } from '../../data/portfolio';
import { orbitalPosition } from '../../utils/orbits';

export function Orbit({ body }: { body: Destination }) {
  const points = useMemo(() => {
    const values: number[] = [];
    for (let i = 0; i <= 192; i++) {
      values.push(...orbitalPosition({ ...body, phase: i / 192 * Math.PI * 2, speed: 0 }, 0));
    }
    return new Float32Array(values);
  }, [body]);
  return <lineLoop>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
    <lineBasicMaterial color="#657489" transparent opacity={0.22} depthWrite={false} />
  </lineLoop>;
}
