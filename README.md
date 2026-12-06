# Alan Tokin — Personal Portfolio

## Website preview
<p align="center">
  <img src="./assets/website_preview.png"
       width="700"
       alt="Persona 5 Calling Card">
</p>

Software Engineering TSIS #01. Revised prototype with original blue JRPG-inspired menu typography and dedicated screens, multilingual localization, and a lightweight static architecture. Pending student verification and teacher review.

## Run locally

From the repository root:

```sh
python -m http.server 8000 --directory src
```

Open `http://localhost:8000/`. Python is only a convenient static development server; any static HTTP server works. Do not double-click `index.html`: browsers can restrict ES module imports on `file://` URLs. No build, npm installation, API credentials or runtime dependencies are required.

## Controls

- Menu: mouse/touch, Tab and Enter; arrow keys move the selection, Enter opens it. On mobile, swipe within the menu to select and use Open section to confirm; direct taps still open links. Native scrolling takes precedence on short screens.
- Each view has a Main menu link. Escape returns to the menu; browser Back/Forward works with hash routing.
- The language selector is available in every view. EN, RU and KK share one translation dictionary; the locale preference is stored if browser storage is available.
- The Projects screen has two selectable previews. The GitHub link points to the supplied profile, not an unverified individual repository.
- The system reduced-motion preference suppresses CSS animations and pointer parallax at initialization.

## Repository

`src/index.html` — semantic views and English fallback; `src/css/` — independent compositions and responsive styles; `src/js/` — initialization, router, project selection, localization, dictionary and storage; `src/assets/` — prior prototype screenshot. `docs/` contains requirements, privacy, original design, previous implementation evidence and the current design change record. `docs/04_ui_overhaul.md` and `docs/design_revision/` document the current routing architecture and supersede conflicting older design descriptions. `AGENTS.md` defines future development instructions.

## Deployment (planned)

Use InfinityFree's free subdomain and HTTPS. Upload **only the contents of `src/`** to `htdocs/`, preserving `assets`, `css` and `js`. Hash routes do not need server rewrite configuration. Do not upload documentation, evidence, credentials or source repository metadata to the public document root. Test the real hosted site after upload.

## Privacy, license and limitations

The site publishes the student-confirmed name, institutional email, KBTU overview, Go internship and GitHub profile. No forms, accounts, analytics, database or external runtime libraries are used. Only `portfolio.locale` is stored; external services and hosting have separate privacy policies. The current interface does not include a portrait or avatar. The user-supplied game reference is not distributed. Original code is MIT licensed; existing LICENSE is retained. Previous school, confirmed coursework, named external projects and achievements require student confirmation. Full browser/hosting, accessibility and translation validation remains pending. See the verification boundary in `docs/04_ui_overhaul.md`.

## Reference-based refinement

The visual and interaction refinements are described in `docs/04_reference_adaptation.md`. `cinematic.css`, `motion.js`, `touch-menu.js` and the original `surface-light.svg` add independent menu/transition effects. No source or assets from the reference archive are redistributed.
