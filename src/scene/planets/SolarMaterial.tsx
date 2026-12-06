import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { ShaderMaterial } from 'three';
import { useExperience } from '../../stores/useExperience';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const vertex = `varying vec3 vPosition;
void main(){ vPosition = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const fragment = `
uniform float uTime;
varying vec3 vPosition;
float hash(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float noise(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ vec3 p=vPosition; float n=noise(p*8.0+vec3(uTime*0.035,0.0,0.0));
float detail=noise(p*23.0+vec3(0.0,-uTime*0.025,0.0));
float cells=smoothstep(0.2,0.85,n*0.7+detail*0.3);
vec3 c=mix(vec3(0.55,0.075,0.008),vec3(2.8,1.3,0.34),cells);
gl_FragColor=vec4(c,1.0); #include <tonemapping_fragment> #include <colorspace_fragment>
}`.replace(' #include', '\n#include').replace(' #include', '\n#include');

export function SolarMaterial() {
  const material = useRef<ShaderMaterial>(null);
  const reduced = useReducedMotion();
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((_, delta) => {
    if (material.current && !reduced && !document.hidden && !useExperience.getState().paused) {
      material.current.uniforms.uTime.value += Math.min(delta, 0.05);
    }
  });
  return <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} toneMapped={false} />;
}
