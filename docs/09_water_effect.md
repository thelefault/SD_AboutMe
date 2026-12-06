# Final visual refinement — procedural water caustics

**Status:** Implemented; browser GPU and hosted-site validation pending.

The optional decorative enhancement approximates underwater caustics with animated Voronoi ridges in GLSL ES 1.00. It is implemented independently and does not reuse game textures, video or source code. A transparent canvas is inserted into the existing atmospheric background, beneath the content, with pointer events disabled. Intensity decreases towards the bottom of the viewport. The existing static background remains the fallback.

The application remains a static HTML/CSS/JavaScript website, compatible in design with InfinityFree. No standalone GLSL requests, backend, runtime libraries, network requests or additional stored preferences are introduced. Shader source is embedded in an ES module. The rendering resolution is capped at 800 × 480 pixels; the render loop targets at most approximately 30 FPS, pauses for hidden documents, and is designed to respect live reduced-motion preference changes and handle WebGL context loss. These controls require browser verification.

Verification: JavaScript syntax checks passed. Both shaders compiled and linked using an offscreen Mesa EGL/OpenGL ES 2 context. Pixel output differed at two sampled time values. Chromium in the execution environment could not create a usable WebGL context; the fallback canvas remained hidden. Real browser animation, performance, reduced-motion integration and hosted deployment remain to be verified. No performance benchmark or successful hosted GPU test is claimed.

After installation, verify the actual animation in a hardware-accelerated browser, keyboard navigation, all language options, mobile layout and reduced-motion behavior. Record the final commit after deployment if this change is included in the submitted release.
