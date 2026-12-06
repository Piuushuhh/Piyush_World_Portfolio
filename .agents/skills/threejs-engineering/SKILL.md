---

name: threejs-engineering

description: Advanced Three.js and React Three Fiber engineering guidance for building cinematic, realistic, interactive 3D web experiences. Use when creating 3D scenes, solar systems, shaders, materials, camera systems, lighting, animation, or WebGL components.

---



# Three.js Engineering Skill



## 1. Engineering principles



- Build modular, reusable, maintainable 3D components.

- Prefer React Three Fiber when working inside React applications.

- Use Three.js APIs directly when they provide better control.

- Separate scene logic, animation logic, UI, assets, and application state.

- Never create a monolithic component containing the entire 3D experience.

- Avoid unnecessary abstractions and excessive dependencies.

- Verify library compatibility before implementing features.



## 2. Scene architecture



Organize scenes into logical components:



- SceneManager

- LightingSystem

- CameraController

- Planet

- Orbit

- StarField

- Atmosphere

- PostProcessing

- InteractionManager



Use reusable components with clearly defined props.



Keep scene configuration and planetary data outside rendering components.



## 3. React Three Fiber



- Follow React Three Fiber lifecycle and rendering conventions.

- Use Canvas as the primary rendering surface.

- Use useFrame for frame-based updates.

- Use useThree for accessing renderer, scene, camera and viewport.

- Avoid React state updates on every animation frame.

- Use refs for frequently changing 3D properties.

- Use Suspense for asynchronous models and textures.

- Dispose of manually created GPU resources appropriately.

- Avoid recreating geometries and materials unnecessarily.



## 4. Three.js and planetary systems



For solar-system objects:



- Use sphere geometries with sufficiently detailed subdivisions.

- Use physically based materials where appropriate.

- Apply correct texture mapping and UV coordinates.

- Implement axial rotation independently from orbital movement.

- Keep orbit calculations separate from visual rendering.

- Support configurable orbital radius, speed, inclination and scale.

- Use smooth interpolation for animation.

- Avoid physically inaccurate scaling without clearly documenting artistic adjustments.



## 5. Realistic planetary rendering



Create convincing planetary surfaces using:



- Albedo or diffuse maps

- Normal maps

- Roughness maps

- Bump maps where appropriate

- Emissive maps when needed

- Cloud layers for Earth

- Atmospheric scattering or Fresnel-based rim effects

- Procedural surface details where suitable



Do not rely on a flat color sphere for a major planetary object.



Use high-quality texture assets with appropriate licenses.



## 6. Lighting



- Use physically meaningful light placement.

- Implement a strong solar light source.

- Use ambient illumination carefully.

- Avoid overexposed surfaces.

- Use directional lighting for the Sun.

- Add subtle atmospheric and rim lighting.

- Keep shadows optimized.

- Ensure planets have visible night-side shading where appropriate.



## 7. GLSL shaders



Understand and use:



- Vertex shaders

- Fragment shaders

- UV coordinates

- Normals

- Uniforms

- Varyings

- Time-based animation

- Fresnel effects

- Procedural noise

- Atmosphere shaders

- Dissolve and transition effects



Keep shaders modular and documented.



Avoid unnecessary shader complexity that harms performance.



## 8. Camera systems



Implement:



- Guided camera navigation

- Free camera exploration

- Smooth camera interpolation

- Cinematic transitions

- Camera target tracking

- Orbit controls when appropriate

- Focus and framing logic

- Scroll-based movement when appropriate



Camera transitions must feel smooth and deliberate.



Avoid sudden camera jumps.



## 9. Animation



- Use delta time for frame-rate-independent animation.

- Use GSAP for cinematic timelines when useful.

- Separate orbital motion from axial rotation.

- Support pausing and resuming animations.

- Clean up animation timelines and event listeners.

- Avoid competing animation systems controlling the same property.



## 10. Postprocessing



Use postprocessing selectively:



- Bloom

- Tone mapping

- Vignette

- Depth of field

- Chromatic aberration

- Film grain



Effects must enhance realism rather than overwhelm the scene.



## 11. Asset and model management



- Organize textures, models, fonts and audio in dedicated folders.

- Prefer optimized GLTF/GLB assets.

- Compress large textures where appropriate.

- Use GLTFJSX for converting suitable GLTF assets into React components.

- Never assume downloaded assets are free for commercial use.

- Preserve attribution and license information.

- Avoid hotlinking unreliable external asset URLs.



## 12. Debugging



When debugging:



1. Read the complete browser console error.

2. Identify whether the issue originates in React, Three.js, WebGL or an asset.

3. Reproduce the issue.

4. Fix the root cause.

5. Test the scene again.

6. Check for memory leaks and rendering regressions.



Never hide errors using arbitrary try/catch blocks.



## 13. Final quality standards



Before considering a scene complete:



- Test camera movement.

- Test every interaction.

- Verify textures load correctly.

- Check lighting at different camera angles.

- Check resize behavior.

- Test scene loading and cleanup.

- Verify that the experience works without console errors.

- Ensure visual quality is consistent across planets.


