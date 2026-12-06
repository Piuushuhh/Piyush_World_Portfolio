import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import { useExperience } from '../../stores/useExperience';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// Procedural placeholder until an independently verified cloud map is available.
export function EarthClouds({ radius, segments }: { radius: number; segments: number }) {
  const clouds = useRef<Mesh>(null);
  const reduced = useReducedMotion();
  useFrame((_, delta) => {
    if (clouds.current && !reduced && !document.hidden && !useExperience.getState().paused) clouds.current.rotation.y += Math.min(delta, 0.05) * 0.018;
  });
  return <mesh ref={clouds} scale={1.012}>
    <sphereGeometry args={[radius, segments, segments / 2]} />
    <shaderMaterial transparent depthWrite={false}
      vertexShader={`varying vec3 vPos; varying vec3 vWorldNormal; varying vec3 vWorldPos;
        void main(){ vPos=normalize(position); vWorldNormal=normalize(mat3(modelMatrix)*normal); vec4 world=modelMatrix*vec4(position,1.0); vWorldPos=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }`}
      fragmentShader={`varying vec3 vPos; varying vec3 vWorldNormal; varying vec3 vWorldPos;
        float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
        float noise(vec3 p){vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
        void main(){ float n=noise(vPos*10.0)*0.65+noise(vPos*28.0)*0.35; float coverage=smoothstep(0.58,0.73,n); float day=max(dot(normalize(vWorldNormal),normalize(-vWorldPos)),0.0); gl_FragColor=vec4(vec3(0.35+day*0.65),coverage*(0.03+day*0.4)); }`} />
  </mesh>;
}
