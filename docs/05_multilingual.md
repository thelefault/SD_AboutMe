# T5 — Multilingual and Accessible Experience

**Basis:** `Alan_Tokin_Portfolio_Expanded.zip`; student stated on 6 December 2026 that the site was checked and languages were satisfactory. “Reported pass” denotes the student’s general confirmation, not a separately witnessed or logged execution of each procedure. No device/browser/date-specific observations are invented. Earlier isolated Chromium checks are documented in `docs/04_content_expansion.md`.

The site supports English (en), Russian (ru) and Kazakh (kk). `content.js` centralizes dictionaries, `i18n.js` updates text, accessible labels, image alternatives, HTML lang, title and description, and `preferences.js` stores `portfolio.locale` with exception handling. Hash routing is unchanged by language selection. English is the default. The student confirmed the language experience; no independent linguistic certification is claimed.

| Check | Status |
|---|---|
| Three languages and switching | Student-confirmed; prior isolated preview documented |
| UTF-8 and Kazakh characters | Source declares UTF-8; student-confirmed language experience |
| Metadata and lang | Implemented; separate runtime inspection pending |
| Keyboard and focus | Implemented; detailed accessibility audit pending |
| Reduced motion | CSS and JS support present; dynamic pointer preference finding in T7 |
| Responsive layouts | Earlier isolated overflow checks at 320/390/768/1440; exact T1 widths pending |
| Hosted verification | Pending |

See TC-03, TC-05–09 and TC-15 in `testing/test_cases.md`.
