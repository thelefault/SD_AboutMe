# AI and developer instructions

Read `docs/01_requirements.md` (stable IDs FR-01–FR-10, NFR-01–NFR-08, AC-01–AC-15), `docs/02_privacy.md`, original design `docs/03_design.md`, and current revision `docs/04_ui_overhaul.md`. Original T1–T3 remain historical; ADR-04 supersedes ADR-03's enhanced anchor-navigation design. Maintain traceability; record deviations and student/teacher status truthfully. Do not overwrite historical evidence or invent approval, test results, user feedback or commits.

## Architecture and conventions

Semantic HTML5, CSS, native JavaScript ES modules, static hosting, no build or runtime package dependency. Use hash routes `#/menu` and the seven content views; only one view visible in enhanced mode. Keep native link history and a static English fallback. Preserve keyboard navigation, focus management, touch, reduced motion, unique screen compositions and responsive content. Use `textContent` and DOM attributes rather than unsafe HTML insertion. Maintain separate navigation, localization, dictionary, storage and project selection modules. Avoid external runtime assets, duplicate logic and generic cards. Use relative asset URLs. Keep all three locale dictionaries aligned; localize labels, content, metadata, alt text, ARIA and command text. Changing locale must not reset active route. Store only `portfolio.locale` and handle storage exceptions.

## Privacy and evidence

Use only confirmed public facts, name Alan Tokin, institution email and GitHub link. Do not add private student details, grades, unapproved claims, organization activity, credentials, external copyrighted assets or tracking. No accounts, forms, backend or database. Preserve original licensing and document new assets. Deploy only `src/`. Keep open content gaps visible in documentation, not fabricated on the site. Verify all T1 acceptance criteria in T6, including actual independent user test, real hosting checks and Lighthouse. Record actual results only.

## Commands

```sh
python -m http.server 8000 --directory src
node --input-type=module --check < src/js/app.js
```

Repeat syntax check for each JS module. Node is optional for development checks, not required for runtime. Browser verification is separate from syntax checking.

## Reference iteration

See `docs/04_reference_adaptation.md`. Preserve the separate cinematic CSS, motion and touch modules; retain reduced-motion support and native link navigation. Do not copy reference-repository assets or source without verified permission.
