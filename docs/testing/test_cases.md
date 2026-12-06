# Test Cases

**Basis:** `Alan_Tokin_Portfolio_Expanded.zip`; student stated on 6 December 2026 that the site was checked and languages were satisfactory. “Reported pass” denotes the student’s general confirmation, not a separately witnessed or logged execution of each procedure. No device/browser/date-specific observations are invented. Earlier isolated Chromium checks are documented in `docs/04_content_expansion.md`.

| ID | Scenario | Procedure | Expected result | Requirements | Status |
|---|---|---|---|---|---|
| TC-01 | Initial menu and identity | Open root URL | Menu and Alan Tokin visible | FR-01 | Reported pass |
| TC-02 | All seven routes | Open each menu item and return | Exactly one intended view visible | FR-04 / NFR-02 | Reported pass |
| TC-03 | Keyboard selection | Use arrows, Enter, Escape and Tab | Selection, activation, return and visible focus | NFR-03 | Reported pass; focus audit pending |
| TC-04 | Browser history | Visit two views; use Back and Forward | Expected route restored | FR-04 | Reported pass |
| TC-05 | Localization | Switch EN/RU/KK in each view; inspect title, description and lang | Essential strings and metadata translated; same route | FR-03 / NFR-08 | Reported pass; metadata not independently verified |
| TC-06 | Locale persistence | Choose KK and reload | KK restored | FR-10 | Reported pass |
| TC-07 | Storage blocked | Disable storage and switch language | No uncaught error; language still changes | FR-10 / NFR-05 | Not independently executed |
| TC-08 | Responsive layout | Inspect all screens at 320/375/768/1280/1920 CSS px | Readable controls; no unintended overflow | NFR-01 | Reported pass; exact widths pending |
| TC-09 | Cross-browser | Repeat navigation and locale checks in Chrome, Firefox and Edge | Core functionality consistent | NFR-08 | Browser-specific evidence pending |
| TC-10 | Education and introduction | Read Home and Education | Introduction, university, major and previous school | FR-01 / FR-02 | Partial: school missing |
| TC-11 | Coursework | Inspect Education | Verified completed subjects and outcomes | FR-06 | Partial: OOP evidence only; confirm sufficiency |
| TC-12 | Project archive | Select all four projects; inspect skills and follow links | Correct preview and intended destinations | FR-05 / NFR-02 | Reported pass; external destinations pending |
| TC-13 | Interests and goals | Inspect Interests and Profile | Verified hobbies, achievements, extracurricular activities and plans | FR-07 / FR-08 | Partial: achievements unconfirmed |
| TC-14 | Contact and privacy | Inspect Contact, mailto and public assets | Professional links and privacy notice; no prohibited personal data | FR-09 / NFR-04 | Reported pass; asset review pending |
| TC-15 | Reduced motion | Enable reduced motion and navigate | No distracting transitions or parallax | NFR-03 | Reported pass; independent audit pending |
| TC-16 | Invalid route | Open #/nonexistent | Menu fallback without crash | FR-04 / NFR-05 | Source inspection supports fallback; execution pending |
| TC-17 | Maintainability | Inspect source and repository instructions | Separated modules and README/AGENTS present | NFR-07 | Pass — static inspection |
| TC-18 | HTTPS and release | Open hosted URL; check assets, routes, languages, secrets and Git backup | HTTPS and all essential hosted behavior work | NFR-05 | Pending deployment |
| TC-19 | Touch menu | Swipe and tap on mobile; confirm selection | Intended selection opens; no accidental activation | NFR-02 / NFR-03 | Reported pass; physical device evidence pending |

Record actual observations, browser/version, date, commit and evidence path for each executed procedure. Forms and authentication are not applicable. NFR-06 performance audit omitted at student request; remains unverified.
