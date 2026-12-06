# T4 — UI/UX overhaul and architecture change record

**Author:** Alan Tokin  
**Status:** Revised prototype — pending student verification and teacher review  
**Scope:** User-requested replacement of the earlier scrolling prototype with an original blue, game-inspired menu interface. The initial prototype, the T1 baseline, T2 privacy inventory and T3 original design remain historical evidence. This addendum and `design_revision/` describe the current implementation; they take precedence over conflicting navigation and layout descriptions in the earlier design, implementation and visual revision documents. No teacher approval or production launch is claimed.

## 1. Change request and rationale

The student rejected the previous card grid and continuously scrolling landing page because they resembled a presentation. The requested interaction model is a full-screen main menu with expressive, angular selection typography and seven dedicated views. The author explicitly supplied the public display name **Alan Tokin**. The user provided a game menu screenshot and an SVG mockup as design references. These are reference material only, not redistributed website assets. The revised interface uses an independently drawn, fictional editorial avatar, original CSS geometries and a cyan-to-ultramarine atmosphere; it does not include official character illustrations, screenshots, logos, or fonts. The avatar is not a factual depiction of the author's appearance. The project screenshot is the prior generated portfolio prototype, not game imagery.

## 2. Revised design decision ADR-04 — hash-routed views

- **Context:** ADR-03 proposed a single scrolling document with stable anchors and responsive navigation rail. The student explicitly requested a different navigation and visual model.
- **Alternatives:** separate HTML pages with duplicated shell and dictionaries; History API routing with server fallback; hash-based client routing with one static HTML entry.
- **Decision:** hash-based navigation (`#/menu`, `#/home`, `#/profile`, `#/skills`, `#/projects`, `#/education`, `#/interests`, `#/contact`) and one visible semantic section at a time. The route fragment is application state, not a scroll target. Hash changes populate native browser history, support direct links, and do not require hosting rewrite rules. A visible Main menu control and Escape return to the menu; menu links support keyboard arrows, focus, Enter, pointer and touch. Without JavaScript, English sections and native anchor links remain available as a degraded fallback.
- **Benefits:** distinctive interaction, shared localization data, static hosting compatibility, deep links, Back/Forward support, minimal dependencies.
- **Trade-offs:** JavaScript is necessary for the intended experience; additional focus and route state management; sections may scroll internally or naturally on small screens when content exceeds the viewport; additional accessibility and regression verification is required.
- **Affected:** FR-01, FR-03, FR-04, FR-05, FR-09, NFR-01, NFR-02, NFR-03, NFR-06, NFR-07, NFR-08; AC-01, AC-04, AC-05, AC-08, AC-10, AC-11, AC-14, AC-15. No requirement IDs or acceptance criteria changed. ADR-01 (static architecture) and ADR-02 (dictionary localization) are retained. ADR-03 is superseded for the enhanced experience by ADR-04; its anchor approach remains only a no-JS fallback.

## 3. Revised information architecture

The menu is a dedicated landing view. Home is a separate introductory screen. Profile groups experience and future plans. Education includes coursework; Interests includes the existing achievements/development-work statement; Contact includes the privacy statement. Skills retains existing Go experience and technical interests. Projects provides a selectable repository archive and the current portfolio project with an actual earlier-prototype screenshot. Each screen has a distinct composition, and every original content category is reachable from the main menu. The GitHub link is the supplied profile, not a fabricated project-specific repository URL.

| Route | Original content | Visual approach |
|---|---|---|
| menu | Name and short role, navigation | Angular typography, original avatar, selection marker and contextual command text |
| home | Introduction | Oversized name and directional composition |
| profile | Professional experience, career direction | Editorial avatar and divided profile text |
| skills | Technical competencies | Go typography and categorized ability list; no invented skill scores |
| projects | Projects and GitHub | Mission list and project-specific preview |
| education | KBTU, major, coursework | Current-study timeline and large year motif |
| interests | Interests, achievements statement | Original graphics motif and editorial headings |
| contact | Email, GitHub, privacy | Communication motif and accessible direct links |

## 4. Components and implementation

`index.html` contains all semantic views and an English fallback. `css/styles.css` defines the atmosphere, menu, unique layouts, responsive rules, focus and reduced-motion styles. `js/navigation.js` owns route parsing, visibility, history events, keyboard menu selection, focus and contextual menu description. `js/projects.js` manages project selection through pressed buttons. `js/content.js` is the single aligned EN/RU/KK text dictionary. `js/i18n.js` updates text, accessible names, image alternatives, title, meta description and the document language without navigating away. `js/preferences.js` retains the original guarded storage adapter. `js/app.js` initializes modules and applies optional pointer-responsive decorative parallax. No server, package manager, external runtime library, tracking, account, cookie or database was added.

## 5. Revised traceability

| Requirement | Current implementation | Outstanding verification |
|---|---|---|
| FR-01 | Menu and Home display Alan Tokin and introduction | Content review |
| FR-02 | Education timeline and academic background in Profile | Previous school still missing |
| FR-03 | Three locale dictionaries and selector on every screen | Human translation review; deployed test |
| FR-04 | Native hash history; main menu reaches every view | Cross-browser and hosted route testing |
| FR-05 | Profile experience; Skills; project selector and portfolio screenshot | Confirm additional projects and repository-specific URLs |
| FR-06 | Coursework subsection in Education | Confirm completed subjects and descriptions |
| FR-07 | Interests and public development-work statement | Confirm achievements and extracurricular activities |
| FR-08 | Profile future plans | Confirm precise career goal |
| FR-09 | Contact view with university email, GitHub and privacy statement | External link and public-site verification |
| FR-10 | Existing guarded localStorage locale adapter | Persistence with real web origin |
| NFR-01 | Screen-specific responsive styles | Full target viewport and device testing |
| NFR-02 | All seven views reachable through main menu, direct links and Back | Verify external links and all routes |
| NFR-03 | Semantic landmarks, native controls, focus, localized accessible labels, reduced motion | Contrast, screen reader and independent keyboard audit |
| NFR-04 | Approved public name, email, internship and student overview; no new private data | Final deployment inspection |
| NFR-05 | No runtime secrets, guarded storage; static source release | Real HTTPS and version-control backup |
| NFR-06 | No dependencies; local SVG, local compressed PNG, CSS effects | Lighthouse audit after deployment |
| NFR-07 | Separate modules and updated documentation | Student review |
| NFR-08 | UTF-8, standard browser APIs and all three locales | Firefox, Edge and real hosted origin |

## 6. Asset and privacy delta

| Asset | Origin and ownership | Use and licensing |
|---|---|---|
| `src/assets/avatar.svg` | Original AI-assisted vector artwork created for this project | Decorative fictional avatar; project MIT license applies to original project material where applicable |
| `src/assets/previous-prototype.png` | Screenshot of earlier AI-assisted portfolio generated for this project | Actual project history preview; no external game assets |
| CSS shapes, background and typography | Original project CSS; installed system fonts | No embedded font redistribution; fonts governed by user's platform |
| Game screenshot and supplied SVG mockup | User-provided design references | Not included in the delivered public site; not claimed as original game imagery |

Privacy inventory PD-01 name confirmation is now supplied by the student. All previously unapproved content remains excluded. The only persistent application preference is `portfolio.locale`. Contact links are the supplied GitHub profile and institutional email.

## 7. Verification boundary

Preliminary smoke checks are separate from T6 acceptance testing. The execution environment blocked normal HTTP and file navigation. An isolated Chromium harness used the actual HTML and CSS with inline asset data and the actual module bodies concatenated in dependency order; this checks rendered behavior, but not normal module fetching, real origin storage, or hosted deployment. The harness exercised route visibility, arrow/Enter navigation, Back, browser history, language switching while retaining the route, project preview selection, and layout width at 320, 390, 768 and 1440 CSS pixels in three languages. No uncaught script error or document horizontal overflow was observed in this harness. Syntax checks were also executed. Full acceptance testing, accessibility audit, persistent storage on a real origin, external links, Chrome/Firefox/Edge compatibility, teacher approval, actual commits and HTTPS deployment are pending. No fabricated evidence is included.

## 8. Open content and release issues

Previous high school, confirmed completed coursework, specific external project details and achievements are still missing. The project does not claim completion of those acceptance criteria. Review Kazakh/Russian translations, name presentation, and the original avatar before launch. Obtain teacher review of the navigation redesign. Preserve the initial prototype and the actual redesign prompt and complete answer for AI evidence. Recommended commit after real local inspection: `feat: replace scrolling portfolio with routed game-inspired interface`.
