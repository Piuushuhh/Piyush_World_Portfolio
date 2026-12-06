import { Bloom, EffectComposer } from '@react-three/postprocessing';

export function SceneEffects() {
  return <EffectComposer multisampling={0} enableNormalPass={false}>
    <Bloom luminanceThreshold={1.15} luminanceSmoothing={0.15} intensity={0.45} mipmapBlur />
  </EffectComposer>;
}
