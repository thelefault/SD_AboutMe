# T4 — Independent interface refinement using a technical reference

**Status:** Revised prototype — pending student verification and teacher review.

## Reference inspection and reuse boundary

Reference: https://github.com/X5464/Persona-Portfolio-website, inspected through the student-provided `src.zip`. Relevant files include `P3Menu.jsx` (individually transformed typography, selected state, clipped highlights and staggered entrances), `PageTransition.jsx` (direction-dependent layered transitions), `TouchNav.jsx` (touch selection and drag-click suppression), `App.jsx` (route-level composition) and `SmartVideo.jsx` (video lifecycle). The archive provides no license covering those files. No third-party JSX, CSS, video, images, fonts, or other assets were incorporated. The new implementation independently expresses those general interaction ideas using native browser APIs and CSS. The project's MIT license is retained; it does not license the reference repository or game assets.

## Changes

- `src/css/cinematic.css`: distinct menu proportions, per-item typography and angular selection silhouettes, staggered entrances, directional transition effects and adapted mobile composition.
- `src/assets/surface-light.svg`: original procedurally authored decorative wave/reflection shapes; not a copied game background. The lightweight CSS/SVG approach was chosen over the reference's video assets, for compatibility, performance and licensing clarity.
- `src/js/motion.js`: optional route transition overlay, reset on repeated navigation and disabled under reduced-motion preference.
- `src/js/touch-menu.js`: scoped swipe-based selection with accidental-click guard; ordinary links and native scrolling remain available. Mobile confirm button is localized and accessible by keyboard.
- `src/js/navigation.js`, `src/index.html`, `src/js/content.js`: integrate the new interaction components and translate the confirm label across EN/RU/KK.

No avatar, external dependencies, new data collection or invented personal facts. Existing seven content routes, hash navigation, metadata localization, preference storage, institutional email, GitHub links and project selection are retained. Earlier requirements, design artifacts, and iteration records remain historical evidence. The route model remains ADR-04. The diagram `design_revision/reference_components.puml` records the new presentation/interaction components.

## Traceability

FR-01/02/05/06/07/08/09: public content retained; existing gaps in prior school, confirmed coursework, achievements and projects are not resolved by this visual iteration. FR-03/10: language switching and preference code retained; added confirm text translated. FR-04: routes unchanged; touch selection and directional transitions added. NFR-01/02/03: responsive menu, visible focus and reduced-motion behavior designed; further device testing needed. NFR-04/05: no new personal information or network dependencies; HTTPS and deployment checks remain outstanding. NFR-06: SVG replaces external video dependencies; no Lighthouse claim. NFR-07/08: separate modules, CSS and translations; browser compatibility beyond isolated Chromium remains unverified.

## Verification boundary

All JavaScript modules passed Node syntax checks. A Chromium smoke test loaded the HTML, CSS, SVG and JS into an in-memory document, bundling module source for the test only, because direct browser navigation to HTTP/file URLs was blocked by the environment. This verified one visible initial screen; keyboard selection and Enter to Profile; Back control; switching language on Profile without leaving the view; synthetic horizontal touch selection and mobile confirmation; no uncaught JS errors during these checks. Checked menu bounds and document horizontal overflow for EN/RU/KK at 320, 375, 768, 1280, 1920 CSS px; checked document horizontal overflow on Home, Projects and Contact at 320 and 1280 px for each language. No overflow detected in those checks. Screenshots are of the isolated preview, not a deployed website. An initial smoke test exposed a click guard that blocked programmatic confirmation immediately after a swipe; the guard was narrowed to trusted events, and the synthetic swipe/confirm check then passed.

Real HTTP ES-module loading, persistence across reloads, browser history, physical touch devices, animation behavior with motion enabled, full accessibility/contrast, all acceptance criteria, Lighthouse, hosted HTTPS and independent user testing remain pending. The original source archive does not contain a license; do not claim permission to reuse its assets. No Git commit or teacher approval has been fabricated.
