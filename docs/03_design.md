# 3. Software Design and UML

**Project:** Vibe-Coded Personal Website  
**Course:** Software Engineering — TSIS #01  
**Author:** Alan Tokin  
**Version:** 0.1  
**Status:** Proposed — Pending Approval

## 3.1 Design basis and scope

This design translates the proposed T1 requirements (FR-01–FR-10, NFR-01–NFR-08, AC-01–AC-15) and T2 content inventory (CI-01–CI-12) into a static multilingual portfolio. It addresses T3 on slides 22–23 of the assignment. It does not supersede the baseline or authorize publication of pending content. The intended audiences are recruiters, collaborators, academic peers and international visitors. The professional identity emphasizes computer graphics, systems programming and software development; the approved Bitlab Academy Go internship provides professional context without invented responsibilities or dates.

## 3.2 Information architecture and sitemap

A single document contains eleven stable, directly linkable sections. The shared header provides navigation to all sections and a language selector. The contact section links to GitHub and the institutional email; the projects section may also link to approved repositories. Privacy is directly accessible from navigation and the footer. The same anchors and ordering apply to all languages.

| Section / anchor | Inventory | Requirements |
|---|---|---|
| Home / #home | CI-01 | FR-01 |
| Education / #education | CI-02, CI-03 | FR-02 |
| Experience / #experience | CI-04 | FR-05 |
| Projects / #projects | CI-05 | FR-05 |
| Skills / #skills | CI-06 | FR-05 |
| Coursework / #coursework | CI-07 | FR-06 |
| Interests / #interests | CI-08 | FR-07 |
| Achievements / #achievements | CI-09 | FR-07 |
| Future plans / #future | CI-10 | FR-08 |
| Contact / #contact | CI-11 | FR-09 |
| Privacy / #privacy | CI-12 | FR-09 |

Editable sitemap: `diagrams/sitemap.mmd` (Mermaid). The sitemap is an information hierarchy, not a representation of separate HTML pages.

## 3.3 Desktop and mobile wireframes

- `wireframes/desktop.svg`: representative 1280 CSS-pixel viewport; persistent left navigation rail and a content column with paired sections where space permits.
- `wireframes/mobile.svg`: representative 375 CSS-pixel viewport; compact header, native language selector, expandable navigation and a single-column reading sequence. The drawing shows the navigation expanded for demonstration; it is initially collapsed when JavaScript is available.

Both are low-fidelity, editable SVGs showing the whole scrolling document rather than a single screen capture. The desktop rail resembles an engineering workspace's section outline; restrained grid alignment, numbered sections, typographic hierarchy and an original wireframe-grid motif in the introduction provide a visual connection to rendering without heavy animations, external imagery or generic hero photographs. Proposed final palette: charcoal background, light neutral foreground and a restrained cyan accent, subject to contrast verification. Use system fonts, readable body text, generous spacing and consistent section boundaries. Wireframe labels are schematic English content, not final copy. Paired desktop sections collapse into the same logical DOM order on small screens.

## 3.4 UML models

`diagrams/use_case.puml` defines the Visitor actor and public website boundary. The visitor can read content, navigate, select a language, revisit with a saved preference, and follow professional links. Restoring a preference is automatic on revisit, not a separate button. GitHub and the local email client are outside the portfolio's control. There are no accounts, administrative interfaces or server-side workflows.

`diagrams/component.puml` defines the presentation, styling, application initialization, navigation, localization, content dictionary and preference adapter. The localStorage symbol represents browser key-value storage, not a database service. Hosting delivers static assets over HTTPS; external services are accessed only through user-initiated links. Both UML models are editable PlantUML source. They are proposed design models, not reverse-engineered implementation evidence.

## 3.5 Software architecture

### 3.5.1 Architectural approach and responsibilities

The system uses a static, client-side architecture with progressive enhancement. Semantic HTML contains an approved English default version and stable section IDs. CSS controls presentation; vanilla JavaScript enhances navigation and localization. No build pipeline, framework, authentication, backend, analytics, database or contact form is required. All application files are served from the same origin. InfinityFree configuration and HTTPS availability will be verified during deployment.

| Component | Responsibility |
|---|---|
| index.html | Semantic landmarks, headings, default English content, anchors, professional links and native language selector. |
| css/styles.css | Layout, responsive grid, typography, focus indicators, reduced-motion behavior and print-friendly defaults where useful. |
| js/content.js | Approved, complete en/ru/kk dictionaries keyed by stable content and interface identifiers. No private or pending editorial notes. |
| js/preferences.js | Validate, read and write the single locale preference through guarded localStorage operations. |
| js/i18n.js | Resolve locale, validate complete dictionary, apply text and localized attributes, update document language/title/description and request preference persistence. |
| js/navigation.js | Enhance mobile menu, maintain expanded state and handle focus as appropriate; native anchors work without JavaScript. |
| js/app.js | Initialize components after HTML parsing, register events and preserve usable default behavior when enhancements fail. |

### 3.5.2 Repository layout

```text
portfolio/
├── src/
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── content.js
│       ├── preferences.js
│       ├── i18n.js
│       ├── navigation.js
│       └── app.js
├── docs/
│   ├── 01_requirements.md
│   ├── 02_privacy.md
│   ├── 03_design.md
│   ├── diagrams/
│   │   ├── sitemap.mmd
│   │   ├── use_case.puml
│   │   └── component.puml
│   └── wireframes/
│       ├── desktop.svg
│       └── mobile.svg
├── README.md
├── AGENTS.md
├── LICENSE
└── .gitignore
```

Only the contents of `src/` are intended for the hosting document root. Do not deploy documentation, Git metadata, AI logs or private notes. Public repository documentation also requires privacy review; maintain restricted evidence separately if needed. The JavaScript files may be classic deferred scripts loaded in dependency order (content, preferences, localization, navigation, bootstrap), with a project namespace or closures to avoid global collisions. This avoids a module/build dependency and allows direct local prototyping. Use a local HTTP server for representative tests.

### 3.5.3 Navigation and responsive behavior

Use real anchor links for all eleven sections, with a skip link to main content and clear keyboard focus. The desktop navigation rail may be sticky with its own vertical scrolling if needed. At narrow widths (proposed breakpoint 768 CSS pixels), collapse paired content into a single column and use an expandable navigation region; the language selector remains outside the collapsed menu. Native navigation is visible by default, then collapses only after successful enhancement. The menu toggle updates aria-expanded and aria-controls; when a link closes the menu, move focus to the destination heading as appropriate. Avoid fixed overlays covering focused elements. Use scroll-margin as needed, fluid widths, wrapping and min-width: 0 for grid children. Test at 320, 375, 768, 1280 and 1920 pixels as required by NFR-01. At wide widths constrain line length; avoid horizontal overflow from long translated words and email addresses.

### 3.5.4 Localization and storage

Use UTF-8 and language codes `en`, `ru`, `kk` (not `kz`). The native select displays English, Русский and Қазақша. English is the proposed default. All essential text, headings, navigation, buttons, menu labels, accessible names, title and meta description receive matching locale entries. Keep the semantic elements and IDs unchanged; update textContent and a fixed allowlist of attributes rather than injecting HTML. Links retain verified destinations. Additional UI strings introduced during implementation (e.g., skip link or menu status) must be added to T2 and reviewed in all three languages. No form validation strings are needed because forms are excluded.

On initialization, read `portfolio.locale` using the preference adapter; accept only en, ru or kk. If absent, invalid or unavailable, use English. Validate the target dictionary before changing the visible page. On explicit selection, apply all translations, set document.documentElement.lang, update metadata and synchronize the selector; save the selected code if storage is available. Preserve the current fragment and DOM nodes, focus on the language control, and the current visible section where feasible by recording its anchor and compensating for reflow without moving keyboard focus. The exact scroll behavior must be tested. Do not redirect to a different page. The storage adapter catches read/write failures and returns a safe default; in-memory selection remains active for the current visit. Store no identifiers or personal data. Translation data is public and must contain no private entries. English fallback markup is intentionally duplicated from the dictionary; compare it against the canonical approved English strings during review.

### 3.5.5 Accessibility, errors and performance

Use header, nav, main, section and footer landmarks, a logical heading hierarchy, native buttons/selects and descriptive links. Decorative graphics are CSS-only or hidden from assistive technology; informative assets added later need localized alternative text. Aim for WCAG AA contrast (4.5:1 normal text, 3:1 large text), visible focus and comfortable touch targets, and respect reduced-motion preferences. No claim of WCAG conformance is made. Without JavaScript, English content and native anchors remain usable; hide inactive language controls until localization initializes. This is graceful degradation, not full multilingual compliance in a JavaScript-disabled environment. If a dictionary is missing or invalid, retain the previous complete locale or English; expose a localized status message if a switch fails. Record any such incident in testing. A failed external link cannot be repaired by client code; verify links before release and retain visible contact text if no mail client is configured. Use system fonts, CSS decoration, no third-party runtime libraries or unnecessary network requests. Lighthouse desktop Performance ≥90 is a target, not a measured result. Verify HTTPS, encoding and behavior in Chrome, Firefox and Edge at T6/T8.

## 3.6 Architecture decision records

### ADR-01 — Static architecture
- **Context:** A read-only public portfolio with mandatory free hosting, privacy and maintainability constraints.
- **Alternatives:** Static HTML/CSS/JS; framework-based SPA; PHP/backend application.
- **Decision:** Static HTML/CSS/JS with progressive enhancement.
- **Rationale:** No business requirement needs server-side processing or application accounts.
- **Benefits:** Minimal dependencies, lower operational complexity, simpler deployment and reduced secret-handling surface.
- **Trade-offs:** Content updates require editing source; advanced server features are unavailable; hosting still controls infrastructure and access logs.
- **Related requirements:** FR-01–FR-09, NFR-04–NFR-07.

### ADR-02 — Dictionary-based localization with local preference
- **Context:** Three complete languages, preserved section context and persistence without visitor tracking.
- **Alternatives:** Three separate HTML documents; client-side dictionary; hosted translation service.
- **Decision:** Local dictionary with stable keys and guarded localStorage; English fallback markup.
- **Rationale:** Shared DOM and anchors reduce navigation duplication and avoid third-party translation requests.
- **Benefits:** Immediate switching, centralized translations and no server-side user state.
- **Trade-offs:** Non-English switching requires JavaScript; one document title is dynamically updated rather than independently indexed per locale; English fallback duplication requires consistency checks.
- **Related requirements:** FR-03, FR-10, NFR-03, NFR-05, NFR-07, NFR-08.

### ADR-03 — Single-page anchor navigation and responsive rail
- **Context:** Eleven short content sections with language-independent navigation.
- **Alternatives:** Separate pages; custom client router; native anchor navigation.
- **Decision:** One semantic document, stable fragment links, desktop rail and mobile disclosure menu.
- **Rationale:** Native navigation simplifies direct links, browser history and keyboard use without router dependencies.
- **Benefits:** Low complexity, easy preservation of context on language changes, usable links without JavaScript.
- **Trade-offs:** Longer scrolling document; expanded menu can occupy substantial mobile space; per-section metadata is not available; layout and focus management need verification.
- **Related requirements:** FR-03, FR-04, NFR-01–NFR-03, NFR-06–NFR-08.

## 3.7 Design traceability

The original requirement and acceptance criterion IDs are preserved. All rows describe planned coverage, not executed tests or approval. The final test matrix will be created during T6.

| Requirement | Acceptance criteria | Design coverage | Remaining verification / gap |
|---|---|---|---|
| FR-01 | AC-06 | #home, CI-01 | Confirm name and copy |
| FR-02 | AC-06 | #education, CI-02–03 | Previous school missing; mandatory gap |
| FR-03 | AC-01 | Selector, i18n, dictionary, stable anchors | Verify all locales, metadata and retained section |
| FR-04 | AC-10 | Header navigation, eleven anchors | Test all links and mobile menu |
| FR-05 | AC-08 | #experience, #projects, #skills, CI-04–06 | Approve specific project descriptions and links; profile link alone is insufficient |
| FR-06 | AC-07 | #coursework, CI-07 | Confirm completed subjects and learning outcomes |
| FR-07 | AC-09 | #interests, #achievements, CI-08–09 | Confirm truthful achievements and independent activities |
| FR-08 | AC-09 | #future, CI-10 | Confirm public career goal |
| FR-09 | AC-12 | #contact, #privacy, CI-11–12 | Verify email, GitHub and actual privacy behavior |
| FR-10 | AC-02, AC-03 | Preference adapter, locale whitelist, fallback | Test reload and blocked storage |
| NFR-01 | AC-04 | Responsive grid, wrapping, mobile disclosure | Test five specified widths |
| NFR-02 | AC-08, AC-10 | Native anchors and professional links | Check all destinations; contact links also need verification |
| NFR-03 | AC-11 | Landmarks, native controls, focus, language, image policy | Keyboard and accessibility audit |
| NFR-04 | AC-12 | Approved CI only; src-only deployment; no private data | Inspect repository and deployed assets |
| NFR-05 | AC-03, AC-13 | HTTPS hosting plan, guarded storage, Git backup | Verify HTTPS, secrets and repository backup |
| NFR-06 | AC-15 | No runtime dependencies; system fonts; static assets | Measure desktop Lighthouse; report shortfall |
| NFR-07 | AC-14 | Separate files, README and AGENTS plan | Inspect actual repository |
| NFR-08 | AC-01, AC-05 | UTF-8, locale codes and standard browser APIs | Test Chrome, Firefox, Edge and Kazakh characters |

## 3.8 Component reuse, ownership and licensing

No third-party runtime component, font download, icon package or stock image is proposed. Native browser features (HTML elements, CSS Grid/Flexbox, localStorage) are platform APIs, not redistributed libraries. System fonts are rendered by the visitor's device without distributing font files. Original wireframes and CSS motifs are project materials; review generated material before applying the repository MIT license. Mermaid and PlantUML are diagram authoring tools, not deployed website dependencies; editable diagram sources are project deliverables. GitHub and the email client are external destinations, not embedded services. KBTU and Bitlab Academy names are factual references without logos or endorsement claims. Follow AS-01–AS-08 in T2; verify the actual LICENSE and copyright notices. Linked repositories and third-party materials retain their own licenses; any added asset requires inventory and permission review.

## 3.9 T3 compliance checklist and approval gate

| Assignment item | Design-stage status |
|---|---|
| Sitemap | Provided as editable Mermaid source |
| Desktop and mobile low-fidelity wireframes | Provided as editable SVG sources |
| Use case or sequence UML | Use case PlantUML source provided |
| Component or class UML | Component PlantUML source provided |
| Architecture, navigation, language and storage explanation | Provided in Section 3.5 |
| At least two design decisions and trade-offs | Three ADRs provided |
| Reuse and licensing | Proposed inventory and policy provided |
| Teacher design approval (CP-02) | Pending; no feedback recorded |

### Outstanding decisions and assumptions

1. Confirm the previous school, name spelling, completed coursework and learning outcomes, selected project descriptions and safe repository links, achievements, independent activities, interests and career goal. These are content blockers, not permission to invent details. Keep GPA, grades and university membership/activity details private.
2. Confirm the proposed single-page rail design, default English locale, visual direction, mobile breakpoint, storage key and component boundaries. These are architecture recommendations, not teacher-mandated choices.
3. Confirm translations and add new interface strings to T2 before publishing. Verify repository MIT license, ownership and institutional email link. Public email harvesting remains a residual risk.
4. No implementation, browser compatibility test, performance measurement, deployment or teacher approval has occurred in this design stage. Render and review UML sources with the selected diagram tools before final PDF assembly; record actual teacher feedback and resulting changes under CP-02. Proceed to T4 only after the student has reviewed the design and documented the approval status.
