import { useMemo } from 'react';

export function StarField({ count }: { count: number }) {
  const positions = useMemo(() => {
    let seed = 42;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = random() * Math.PI * 2;
      const y = random() * 2 - 1;
      const radius = 100 + random() * 80;
      const ring = Math.sqrt(1 - y * y);
      data.set([radius * ring * Math.cos(theta), radius * y, radius * ring * Math.sin(theta)], i * 3);
    }
    return data;
  }, [count]);
  return <points frustumCulled={false}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
    <pointsMaterial size={0.14} color="#b8c8df" transparent opacity={0.75} sizeAttenuation depthWrite={false} />
  </points>;
}
