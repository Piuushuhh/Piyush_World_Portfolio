export function LightingSystem() {
  return <>
    <ambientLight intensity={0.18} color="#8a9cb8" />
    <pointLight position={[0, 0, 0]} color="#ffe1b1" intensity={35} decay={1} />
  </>;
}
