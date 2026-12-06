---

name: webgl-performance

description: WebGL and Three.js performance engineering guidance. Use when optimizing 3D scenes, GPU workloads, rendering, texture loading, mobile support, memory usage, or frame rates.

---



# WebGL Performance Engineering Skill



## 1. Core principles



- Performance is a core design requirement.

- Optimize without unnecessarily sacrificing visual quality.

- Measure before optimizing.

- Target smooth rendering on modern desktop hardware.

- Provide adaptive quality for weaker devices.

- Avoid memory leaks and unnecessary GPU workloads.



## 2. Rendering performance



Monitor:



- Frames per second

- Draw calls

- Triangle count

- GPU memory usage

- Texture memory

- CPU frame time

- GPU frame time where measurable



Use performance monitoring tools during development.



## 3. Draw-call optimization



- Reduce unnecessary draw calls.

- Use instanced meshes for repeated objects.

- Reuse geometries and materials.

- Combine static objects when appropriate.

- Avoid rendering invisible objects.

- Avoid excessive material variation.



Star fields and repeated small objects should use efficient rendering strategies.



## 4. Texture optimization



- Choose texture resolutions based on visual importance.

- Avoid unnecessarily large texture files.

- Use compressed GPU texture formats where supported.

- Consider KTX2/Basis Universal for suitable assets.

- Use mipmaps appropriately.

- Avoid loading duplicate textures.

- Lazy-load high-resolution assets.

- Provide lower-resolution textures for mobile.



## 5. Geometry optimization



- Use appropriate polygon counts.

- Avoid excessive subdivisions.

- Use instancing for repeated geometry.

- Prefer optimized GLTF/GLB assets.

- Use level-of-detail strategies when appropriate.

- Avoid unnecessary geometry regeneration.



## 6. Lighting and shadows



- Minimize expensive real-time shadows.

- Use shadows only where visually meaningful.

- Limit the number of shadow-casting lights.

- Tune shadow map resolution.

- Prefer baked lighting for static scenes when practical.

- Use shader-based lighting effects when appropriate.



## 7. Adaptive quality



Build a quality system with:



- High

- Medium

- Low



Adapt based on device capability and measured performance.



Adjust:



- Pixel ratio

- Texture resolution

- Shadow quality

- Postprocessing

- Particle count

- Geometry detail

- Atmospheric effects



Allow users to manually select quality where appropriate.



## 8. Device pixel ratio



- Avoid blindly using the maximum device pixel ratio.

- Cap pixel ratio based on device performance.

- Lower rendering resolution on weaker devices.

- Reevaluate quality when the viewport changes.



## 9. Memory management



- Dispose of unused geometries.

- Dispose of unused materials.

- Dispose of unused textures.

- Clean up event listeners.

- Clean up animation loops and timers.

- Avoid retaining unnecessary references.

- Manage asset loading and unloading carefully.



## 10. Loading optimization



- Use Suspense for asynchronous assets.

- Show a meaningful loading experience.

- Load essential assets first.

- Lazy-load distant or secondary assets.

- Use optimized compressed assets.

- Avoid blocking the initial page render.

- Provide loading progress where possible.



## 11. Culling and visibility



- Use frustum culling appropriately.

- Avoid rendering objects outside the useful viewing region.

- Reduce distant detail when appropriate.

- Hide or simplify objects that do not contribute visually.

- Avoid excessive visibility recalculations.



## 12. Mobile optimization



- Detect limited device capabilities.

- Reduce particle counts.

- Reduce shadow complexity.

- Lower pixel ratio.

- Simplify postprocessing.

- Use touch-friendly interactions.

- Prevent excessive battery and thermal load.

- Provide a graceful fallback if WebGL is unavailable.



## 13. Reliability



Handle:



- WebGL context loss

- Failed texture loading

- Failed model loading

- Unsupported rendering features

- Resize events

- Tab visibility changes



The application should recover gracefully wherever possible.



## 14. Testing standards



Test:



- Initial loading performance

- Desktop rendering

- Mobile rendering

- Resizing

- Camera transitions

- Long-running animation

- Memory behavior

- Low-quality mode



Do not claim performance improvements without measurements.


