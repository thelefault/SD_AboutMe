# T4 — Visual iteration 02: Blue menu-inspired interface

**Status:** Initial Prototype — Pending Student Verification and Teacher Review.

## Change request

The student requested an original blue-themed interface inspired by stylish JRPG menu design, particularly the visual energy of Persona 3 Reload, without reproducing protected artwork, logos, characters, layouts, or official interface elements.

## Design implementation

The revised stylesheet replaces the initial charcoal/cyan palette with deep navy, saturated cobalt, ice-blue and light editorial panels. Heavy system-font typography, an angular section index, diagonal hero geometry, asymmetrical color blocking, a custom orbital-grid motif and sharp-edged buttons create a distinct visual identity. Section-target outlines and short transitions provide subtle feedback; reduced-motion preferences disable animations and transitions. Light and dark surfaces use a dual-tone keyboard focus indicator. The mobile layout keeps the existing compact menu, native language selection and single-column reading order. No visual assets, fonts, screenshots, character art, logos, audio, or other game resources are imported.

## Scope, traceability and design delta

| Reference | Change / impact | Verification status |
|---|---|---|
| T3 §3.3 | Palette and decorative treatment superseded by the requested visual direction; original wireframes remain valid for structure. | Student / teacher review pending |
| ADR-01–03 | Static client-side architecture, dictionary-based localization, stable anchor navigation unchanged. | Source-level comparison |
| FR-01–10 | No HTML, content, navigation or preference logic changes. Existing partial coverage remains. | Acceptance tests pending |
| NFR-01 / AC-04 | Fluid grid and original 768px breakpoint retained; intermediate motif threshold adjusted to 1060px. | Formal viewport checks pending |
| NFR-02 / AC-10 | Existing section links and mobile menu retained; visual hover and target feedback updated. | Formal link checks pending |
| NFR-03 / AC-11 | Dual-tone focus indicator and reduced-motion styling; original semantics unchanged. | Full keyboard and contrast audit pending |
| NFR-04–05 / AC-12–13 | No new data, requests, storage, services, credentials or dependencies. | Release checks pending |
| NFR-06 / AC-15 | CSS-only geometry and system fonts; no new network resources. | Lighthouse measurement pending |
| NFR-07 / AC-14 | Presentation remains in the existing stylesheet; prior documents preserved and revision recorded here. | Repository review pending |
| NFR-08 / AC-01, AC-05 | Three dictionaries, UTF-8 and localization scripts unchanged. Longer localized labels still require layout checks. | Cross-browser verification pending |

## Trade-offs and licensing

An angular, high-contrast design provides a more recognizable identity, at the cost of greater visual intensity and more CSS surface area. Decorative shapes are isolated from text and controls and removed in print where appropriate. No third-party files are redistributed. The game is a design reference only, not an asset source, affiliation or endorsement. The repository's MIT license applies to original project code, not any externally owned intellectual property. This is an engineering design decision, not a legal determination of non-infringement.

## Evidence and outstanding work

Preserve the first prototype archive and its actual Git commit before applying this revision. Save the student's exact visual prompt and complete AI response in the AI evidence record. The existing requirements, ethics, design, initial implementation and content delta documents are historical records and are not overwritten. The README now points to this revision. Student approval, teacher checkpoints, comprehensive browser testing, translation review, external link validation, content confirmation, independent user testing, final code review and InfinityFree deployment remain pending. No new personal claims have been added.

### Preliminary verification performed

- Stylesheet parsed with tinycss2 with no top-level parse errors; this is not a complete CSS conformance audit.
- Chromium rendered an isolated copy of the English HTML with the actual revised CSS embedded, at 1440 × 1000 pixels, without horizontal overflow. JavaScript was not loaded for this isolated visual preview; language and mobile-menu controls are therefore absent or unenhanced in the screenshot.
- Full HTTP navigation and module loading were blocked by the execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`). No functional browser test result or formal acceptance result is claimed.


> Historical version note: The later user-requested UI/UX overhaul is documented in `04_ui_overhaul.md`; refer to it for current navigation, content changes, visual assets and verification status.
