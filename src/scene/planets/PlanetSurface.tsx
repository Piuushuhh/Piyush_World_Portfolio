import { useEffect, useState } from 'react';
import { LinearMipmapLinearFilter, SRGBColorSpace, TextureLoader } from 'three';
import type { Texture } from 'three';
import type { Destination } from '../../data/portfolio';
import { TemporaryPlanetMaterial } from './TemporaryPlanetMaterial';

const textureNames: Record<string, string> = {
  earth: 'earth', mars: 'mars', jupiter: 'jupiter', saturn: 'saturn',
  venus: 'venus_atmosphere', mercury: 'mercury', uranus: 'uranus', neptune: 'neptune',
};

// Textures belong to the component, and are disposed when a body unmounts.
export function PlanetSurface({ body }: { body: Destination }) {
  const [texture, setTexture] = useState<Texture | null>(null);
  useEffect(() => {
    let alive = true;
    let loaded: Texture | null = null;
    const url = `${import.meta.env.BASE_URL}textures/${textureNames[body.id]}.jpeg`;
    new TextureLoader().load(url, map => {
      if (!alive) { map.dispose(); return; }
      loaded = map;
      map.colorSpace = SRGBColorSpace;
      map.minFilter = LinearMipmapLinearFilter;
      map.anisotropy = 4;
      map.needsUpdate = true;
      setTexture(map);
    }, undefined, () => console.warn(`Planet texture unavailable: ${url}; using temporary material.`));
    return () => { alive = false; loaded?.dispose(); };
  }, [body.id]);
  return texture
    ? <meshStandardMaterial map={texture} roughness={body.id === 'earth' ? 0.85 : 1} metalness={0} />
    : <TemporaryPlanetMaterial color={body.color} id={body.id} />;
}
