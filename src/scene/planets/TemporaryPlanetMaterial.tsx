import { useMemo } from 'react';
import { Color } from 'three';
import type { MeshStandardMaterial } from 'three';
import type { DestinationId } from '../../data/portfolio';

// Phase 1 surface study, not a licensed planetary texture or a realistic final material.
// Modifies only diffuse color; Three retains its standard physically based lighting.
export function TemporaryPlanetMaterial({ color, id }: { color: string; id: DestinationId }) {
  const tint = useMemo(() => new Color(color), [color]);
  const onBeforeCompile = useMemo(() => (shader: Parameters<MeshStandardMaterial['onBeforeCompile']>[0]) => {
    shader.vertexShader = 'varying vec3 vSurfacePosition;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSurfacePosition = position;');
    shader.fragmentShader = 'varying vec3 vSurfacePosition;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float bands = sin(vSurfacePosition.y * 13.0 + sin(vSurfacePosition.x * 4.0) * 0.8);
      float grain = sin(vSurfacePosition.x * 44.0) * sin(vSurfacePosition.y * 39.0) * sin(vSurfacePosition.z * 31.0);
      diffuseColor.rgb *= 0.88 + bands * 0.09 + grain * 0.035;
    `);
  }, []);
  return <meshStandardMaterial color={tint} roughness={0.94} metalness={0} onBeforeCompile={onBeforeCompile} name={`temporary-${id}-surface`} />;
}
