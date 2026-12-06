# 4. Vibe-Coded Implementation — Initial Prototype

**Project:** Vibe-Coded Personal Website  
**Course:** Software Engineering — TSIS #01  
**Author:** Alan Tokin  
**Version:** 0.1 (proposed; not a Git tag)  
**Status:** Initial Prototype — Pending Student Verification and Teacher Review.

## 4.1 Implementation overview and initial AI workflow

The initial prototype was generated in response to the student's T4 implementation prompt in ChatGPT (GPT-6.2). The supplied requirements baseline, privacy/content inventory, architecture document, sitemap, UML sources, SVG wireframes and assignment instructions are the source of truth. T4 calls for preservation of the exact prompt and first usable output, semantic markup, maintainable code, a repository with meaningful commits, repository instructions and inspection of generated files. The student must preserve the full conversation prompt and response with this initial archive for `03_AI_Evidence.pdf`; this report is not a substitute for that complete transcript. No student or teacher approval, Git operation or deployment is asserted here.

The prototype implements a single semantic document with eleven addressable sections and a dark Engineering Workspace interface. The desktop rail provides a numbered section index; smaller screens use a disclosure menu and one-column layout. A CSS-only coordinate-grid motif references computer graphics without downloading third-party imagery. The content is deliberately restricted to confirmed public facts and the technical interests expressly stated in the T4 prompt. The original T1–T3 documents are preserved unchanged. `04_content_delta.md` proposes an updated inventory for the actual UI strings without silently modifying T2.

## 4.2 Technology stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic document and fallback English content |
| CSS3 | Responsive grid, typography, accessible visual states and original geometry |
| Vanilla JavaScript ES modules | Navigation, localization, storage and initialization |
| Browser localStorage | One locale preference only |
| Static HTTP hosting | Local development and planned InfinityFree HTTPS release |
| Git (planned repository workflow) | Version history and source backup |

There are no runtime libraries, package manager requirements, build steps, backend services, database, registration or authentication.

## 4.3 Repository structure and file responsibilities

| Path | Responsibility |
|---|---|
| `src/index.html` | Landmarks, stable anchors, visible English fallback, locale control, professional links |
| `src/css/styles.css` | Desktop rail, mobile layout, grid, focus styles, reduced-motion behavior, print styles |
| `src/js/app.js` | Independent initialization of optional enhancements |
| `src/js/navigation.js` | Disclosure state, responsive synchronization, Escape behavior and destination focus |
| `src/js/i18n.js` | Dictionary validation, text and ARIA updates, language and metadata updates, scroll compensation |
| `src/js/content.js` | Matching public locale dictionaries |
| `src/js/preferences.js` | Locale allowlist and guarded read/write for `portfolio.locale` |
| `README.md`, `AGENTS.md` | Execution instructions, scope, conventions and acceptance criteria |
| `LICENSE`, `.gitignore` | Proposed MIT license and local/restricted file exclusions |
| `docs/` | Original T1–T3 materials, implementation report and proposed inventory delta |

## 4.4 Requirements-to-implementation mapping

The table describes source-level implementation and outstanding gaps, not acceptance test results. All original IDs and criteria are preserved. Formal results remain pending.

| Requirement | Acceptance criteria | Implementation | Status / remaining verification |
|---|---|---|---|
| FR-01 | AC-06 | `#home` introduction | Implemented; confirm copy and display name |
| FR-02 | AC-06 | `#education` KBTU, major, year | Partial: previous school missing |
| FR-03 | AC-01 | Selector, dictionary, title/description, stable anchors | Implemented; three-language completeness and retained position require verification |
| FR-04 | AC-10 | Eleven native anchor links, responsive menu | Implemented; test all destinations |
| FR-05 | AC-08 | `#experience`, `#projects`, `#skills` | Partial: GitHub profile and Go internship only; specific project descriptions and links unconfirmed |
| FR-06 | AC-07 | `#coursework` section | Partial: no confirmed completed subject list or learning outcomes |
| FR-07 | AC-09 | `#interests`, `#achievements` | Partial: development interests; no confirmed achievements or specific extracurricular activities |
| FR-08 | AC-09 | `#future` interests for further exploration | Partial: specific future academic/career plans not confirmed |
| FR-09 | AC-12 | `#contact`, `#privacy`, mailto and GitHub | Implemented; verify contact destinations and privacy behavior |
| FR-10 | AC-02, AC-03 | Locale storage adapter | Implemented; verify persistence and unavailable storage |
| NFR-01 | AC-04 | Fluid grid, wrapping, breakpoint at 768px | Implemented design; test 320, 375, 768, 1280, 1920 widths |
| NFR-02 | AC-08, AC-10 | Native links and menu | Implemented; verify destination availability |
| NFR-03 | AC-11 | Semantic landmarks, skip link, focus indicators, localized labels, decorative motif | Implemented features; keyboard/contrast audit pending |
| NFR-04 | AC-12 | Restricted public dictionary, no private entries, src-only deployment plan | Implemented source policy; inspect repository and actual deployed assets |
| NFR-05 | AC-03, AC-13 | Guarded storage, no app secrets; planned HTTPS and Git backup | Partial until HTTPS, backup and failure behavior verified |
| NFR-06 | AC-15 | Static code, no external runtime resources | Lighthouse target 90 not measured |
| NFR-07 | AC-14 | Separate source files, README and AGENTS | Files provided; student repository inspection pending |
| NFR-08 | AC-01, AC-05 | UTF-8, three dictionaries, standard APIs | Implemented; cross-browser and character review pending |

## 4.5 Localization mechanism

The document starts in English with native links. Once initialization succeeds, a select element becomes available. The storage adapter accepts only `en`, `ru` and `kk`, using `en` as the fallback for missing, invalid or inaccessible storage. Before applying a selected language, the localization module checks that the target dictionary has all expected keys. It updates the text of existing leaf nodes and the allowlisted `aria-label` attribute, sets `document.documentElement.lang`, the document title and meta description, and synchronizes the selector. Stable section IDs and link destinations are unchanged. During an explicit change it records the nearest visible section and compensates for layout reflow; exact behavior is subject to later testing. Storage failures are caught and current-session switching does not depend on persistence. The no-JavaScript version remains readable in English with visible native navigation; additional languages require JavaScript, as anticipated by ADR-02.

## 4.6 Privacy, security and accessibility considerations

Public data is restricted to approved academic overview, Go internship, development interests, institutional email and the proposed GitHub profile destination. The HTML contains no external script, analytics integration, registration, database, tracking pixels, or form submission mechanism. Local storage holds one allowlisted locale. Generated text is inserted with `textContent`, not HTML injection. The deployment must be restricted to `src/`; documentation and private evidence must be kept outside the document root. The email may be harvested and external services or the host may process visitor data independently. The static implementation includes a skip link, visible focus, semantic headings, native disclosure button and select, and an ARIA-hidden decorative graphic. Accessibility and security are not certified by these design choices; they require testing and review.

## 4.7 Dependencies, reuse and licensing

No third-party runtime dependency, downloaded font, image, icon package or stock asset is included. Browser APIs and CSS features are not redistributed libraries. The original CSS decoration supplements AS-07 in T2; the student should review generated source and original asset ownership before release. MIT text is provided based on the student's stated choice; reconcile with the actual repository LICENSE instead of overwriting it blindly. Institutional and platform names are factual references only. Linked repositories retain their own licenses. No external service is contacted by the application until a visitor follows a link, subject to browser and hosting behavior.

## 4.8 ADR compliance and deviations

- **ADR-01**: static architecture followed; no server-side runtime.
- **ADR-02**: dictionary-based localization, guarded local storage and English fallback followed.
- **ADR-03**: single page, stable anchors and responsive rail followed.
- ES modules are selected instead of the optional classic deferred-script arrangement described in T3. A local HTTP server is therefore required for reliable module loading. This choice is within the T4 instruction but changes direct `file://` behavior.
- The mobile header puts the brand on its own row to accommodate long localized menu labels at 320px. At intermediate widths the decorative motif is omitted to preserve readable text. Both deviations are presentation refinements; all section IDs remain intact.
- The public full name and name-specific metadata from proposed CI-01 are not published pending confirmation of spelling and public inclusion. The prototype uses a generic student identity title. Pending school, coursework, achievements, specific projects and exact future goal are not replaced with fabricated facts. Neutral confirmed content is used in affected sections; this does not satisfy the missing requirement portions.
- GitHub URL follows proposed CI-05/CI-11 and must be verified by the student. Copy adjustments and extra strings are recorded in `04_content_delta.md` as proposals. The original T1–T3 files are unchanged.

## 4.9 Known limitations and outstanding content gaps

| Gap | Related items | Needed from student |
|---|---|---|
| Display name | CI-01, FR-01 | Confirm public spelling and use |
| Previous high school | CI-03, FR-02 | Supply approved school name |
| Named projects and evidence | CI-05, FR-05 | Approve specific projects, descriptions and safe links |
| Skills and coursework | CI-06–07, FR-05–06 | Confirm languages/skills and completed subjects with outcomes |
| Hobbies/achievements/activities | CI-08–09, FR-07 | Confirm public non-sensitive hobbies and independent activities or achievements; keep university details private |
| Future plans | CI-10, FR-08 | Confirm exact professional or academic goal |
| Translation and external links | FR-03, FR-09, NFR-08 | Student review of each locale, email and GitHub link |
| Release evidence | NFR-05–06 | Actual repository backup, hosting configuration and measured performance |

No form tests are applicable under the current scope; record that exclusion explicitly during T6. The website has no authentication or protected content. Teacher checkpoint CP-03 remains pending. No formal acceptance test, independent user test, final code review, Git commit or deployment has occurred in this task.

## 4.10 Running the prototype

From the repository root, run `python -m http.server 8000 --directory src` (or `py -m http.server 8000 --directory src` on Windows), then open `http://localhost:8000`. Use the native locale control and section links for initial student inspection. For deployment later, upload only the contents of `src/` to InfinityFree's document root and verify HTTPS. No build or installation is required.

## 4.11 Next development steps and evidence boundary

Preserve the initial prompt and full response, archive the unchanged initial output and record an actual Git commit after inspecting the files. Resolve content gaps with explicit student confirmation. Conduct the T5 localization and accessibility review, T6 traceability and at least 12 actual tests plus independent user testing, then document debugging, refactoring and agentic review as separate AI exchanges. Record real teacher feedback and corrections. Deploy only after student verification, and preserve actual release evidence for T8. All acceptance criteria remain pending until executed.

## 4.12 Preliminary generation checks (not formal acceptance testing)

All five JavaScript files passed Node.js module syntax checking. Byte comparison confirmed that the supplied T1–T3 documents and diagram/wireframe sources were preserved unchanged. A preliminary attempt to open the local HTTP server in Chromium was blocked by the execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`). No browser rendering or interaction result is claimed, and no screenshot was produced. The student must run the prototype in a normal browser. These limited checks do not satisfy T6 or establish that the prototype is fully functional.

An additional mobile layout refinement keeps the language selector reachable on typical mobile viewport heights using a sticky, scrollable enhanced header. The shorter-height and no-JavaScript layouts retain a normal-flow header. Verify navigation, focus visibility and scroll retention, especially at small viewport heights and with the menu expanded.


> Historical version note: The later user-requested UI/UX overhaul is documented in `04_ui_overhaul.md`; refer to it for current navigation, content changes, visual assets and verification status.
