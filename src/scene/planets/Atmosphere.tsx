import { AdditiveBlending, BackSide, Color } from 'three';

export function Atmosphere({ radius, color, segments }: { radius: number; color: string; segments: number }) {
  return <mesh scale={1.045}>
    <sphereGeometry args={[radius, segments, segments / 2]} />
    <shaderMaterial transparent depthWrite={false} side={BackSide} blending={AdditiveBlending}
      uniforms={{ glowColor: { value: new Color(color) } }}
      vertexShader={`varying vec3 vNormal; varying vec3 vView; varying vec3 vWorldNormal; varying vec3 vWorldPos;
        void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); vNormal=normalize(normalMatrix*normal); vView=normalize(-mv.xyz); vWorldNormal=normalize(mat3(modelMatrix)*normal); vWorldPos=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*mv; }`}
      fragmentShader={`uniform vec3 glowColor; varying vec3 vNormal; varying vec3 vView; varying vec3 vWorldNormal; varying vec3 vWorldPos;
        void main(){ float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),3.0); float day=smoothstep(-0.18,0.4,dot(normalize(vWorldNormal),normalize(-vWorldPos))); gl_FragColor=vec4(glowColor, rim*(0.025+0.24*day)); }`} />
  </mesh>;
}
