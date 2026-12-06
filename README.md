# Personal Portfolio — Software Engineering TSIS #01

**Status:** Initial Prototype — Pending Student Verification and Teacher Review.

A static, three-language student portfolio developed with AI assistance. The objective is to demonstrate a traceable requirements-to-release engineering process, not to provide accounts or collect visitor data.

## Run locally

Requires a browser and any static HTTP server. From the repository root:

```sh
python -m http.server 8000 --directory src
```

On Windows, `py -m http.server 8000 --directory src` is an alternative. Open http://localhost:8000. Stop the server with Ctrl+C. No package installation or build step is needed. Use HTTP rather than opening `index.html` through `file://`, because ES modules may be blocked by browser origin rules.

## Structure and architecture

- `src/index.html` — semantic document, English fallback and stable anchors.
- `src/css/styles.css` — responsive blue, JRPG-inspired presentation (visual iteration 02; see `docs/04_visual_revision.md`).
- `src/js/app.js` — bootstrap; `navigation.js` — mobile disclosure; `i18n.js` — locale application; `content.js` — public dictionaries; `preferences.js` — guarded storage.
- `docs/` — original T1–T3 baseline/design and T4 implementation report and proposed localization delta.
- `AGENTS.md` — project instructions; `LICENSE` — proposed MIT license matching the student's stated choice.

The site uses HTML5, CSS3 and vanilla JavaScript ES modules, with no runtime libraries, backend or build tooling. English (`en`), Russian (`ru`) and Kazakh (`kk`) share one page. Localized text, page title, description and accessible names are maintained in one dictionary. The static English HTML remains available without JavaScript. Only the `portfolio.locale` preference is stored locally; no visitor accounts, analytics, contact forms or application cookies are provided. External destinations and hosting have independent privacy policies.

## Deployment (planned)

Create a free InfinityFree hosting account and subdomain. Upload only the contents of `src/` into the hosting document root, typically `htdocs/`; preserve the relative paths. Configure HTTPS and check the hosted site manually. Do not upload the repository, documentation, AI logs or credentials. This prototype has not been deployed.

## Verification and known limitations

Formal acceptance tests, independent user testing, code review and deployment are separate later tasks. See `docs/04_implementation.md` for the status of all requirements and content gaps. Previous school, named projects, completed subjects, achievements, independent activities and precise future career plans need confirmation. The name spelling/public display is pending. GitHub destination and translations need student review. No performance score or browser compatibility result is claimed.

## License

MIT for original project code, subject to checking against the existing repository license. Names of institutions and externally linked projects retain their respective rights. No third-party assets or runtime packages are redistributed.
