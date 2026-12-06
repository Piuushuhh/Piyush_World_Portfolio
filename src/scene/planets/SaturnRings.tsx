import { DoubleSide } from 'three';

export function SaturnRings({ radius, segments }: { radius: number; segments: number }) {
  return <mesh rotation={[-Math.PI / 2 + 0.19, 0.12, 0.1]}>
    <ringGeometry args={[radius * 1.3, radius * 2.25, segments * 2, 1]} />
    <shaderMaterial transparent depthWrite={false} side={DoubleSide}
      uniforms={{ innerRadius: { value: radius * 1.3 }, outerRadius: { value: radius * 2.25 } }}
      vertexShader={`varying vec2 vRingPosition; void main(){ vRingPosition=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
      fragmentShader={`uniform float innerRadius; uniform float outerRadius; varying vec2 vRingPosition;
        void main(){ float t=(length(vRingPosition)-innerRadius)/(outerRadius-innerRadius);
          float band=0.65+0.15*sin(t*95.0)+0.09*sin(t*240.0)+0.07*sin(t*490.0);
          float gap=1.0-smoothstep(0.012,0.026,abs(t-0.57));
          float edge=smoothstep(0.0,0.06,t)*(1.0-smoothstep(0.93,1.0,t));
          vec3 color=mix(vec3(0.38,0.32,0.25),vec3(0.78,0.70,0.55),band);
          gl_FragColor=vec4(color,edge*band*(1.0-gap*0.87)*0.8); }`} />
  </mesh>;
}
