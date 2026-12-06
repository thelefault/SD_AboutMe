# Alan Tokin — Personal Portfolio

<p align="center">
  <img src="./assets/website_preview.png"
       width="850"
       alt="Alan Tokin — JRPG-inspired Portfolio">
</p>

An interactive, multilingual personal portfolio inspired by the expressive interface design of **Persona 3 Reload**.

Rather than following a conventional portfolio layout, this project presents my background, technical skills, projects and professional interests through a game-inspired navigation system.

Developed as part of the Software Engineering TSIS #01 assignment at Kazakh-British Technical University (KBTU).

## Features

- Cinematic JRPG-inspired interface
- Dedicated screens with unique visual compositions
- Animated menu selection and page transitions
- English, Russian and Kazakh localization
- Keyboard, mouse and touchscreen navigation
- Interactive project archive
- Responsive desktop and mobile layouts
- Persistent language preferences
- Reduced-motion accessibility support
- Lightweight architecture without external runtime dependencies

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure |
| CSS3 | Visual design, animations and responsive layouts |
| Vanilla JavaScript | Application logic and navigation |
| SVG | Original geometric graphics |
| localStorage | Language preferences |
| Git | Version control |

No frameworks, build tools or package installations are required.

## Getting Started

Clone the repository and run the following command from its root directory:

```sh
python -m http.server 8000 --directory src
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

Any static HTTP server can be used instead of Python. Opening `index.html` directly may prevent ES modules from loading correctly.

## Navigation Controls

| Input | Action |
|---|---|
| ↑ / ↓ | Change menu selection |
| Enter | Open selected section |
| Escape | Return to the main menu |
| Tab | Navigate interactive elements |
| Mouse / Touch | Select and open sections |
| Swipe | Change selection on mobile |
| Browser Back / Forward | Navigate between previously visited screens |

Language switching is available throughout the interface without resetting the current screen.

## Project Structure

```text
.
├── assets/
│   └── website_preview.png
├── src/
│   ├── index.html
│   ├── assets/
│   ├── css/
│   └── js/
├── docs/
├── AGENTS.md
├── README.md
└── LICENSE
```

The application separates presentation, navigation, localization, content dictionaries, animation logic and preference storage into independent components.

## Engineering Documentation

The project follows a documented AI-assisted software development lifecycle:

- Requirements Analysis and Agile Planning
- Content, Privacy and Ethics
- Software Architecture and UML
- Vibe-Coded Implementation
- Multilingual and Accessible Experience
- Testing and Quality Assurance
- AI Workflow and Agentic Code Review
- Deployment and Reflection

Engineering documentation and architecture revisions are available in the `docs/` directory.

Repository-specific development instructions are maintained in `AGENTS.md`.

## Deployment

The website is designed for static hosting through InfinityFree.

Upload only the contents of `src/` to the hosting account's `htdocs/` directory. Preserve the existing directory structure.

Hash-based routing eliminates the need for server-side rewrite configuration.

Public deployment and final hosted-site verification remain pending.

## Privacy

The website does not use analytics, tracking scripts, authentication, databases or contact forms.

Only the selected interface language is stored locally in the browser. External services, including GitHub and the hosting provider, are subject to their respective privacy policies.

## Design Inspiration & Credits

The visual direction is inspired by the interface of **Persona 3 Reload**, developed by ATLUS.

Additional technical and visual inspiration:

- [Persona-Portfolio-website by X5464](https://github.com/X5464/Persona-Portfolio-website)

The interface is independently implemented using HTML, CSS and Vanilla JavaScript. No official game assets or third-party repository source code are redistributed.

This is an independent, non-commercial academic project and is not affiliated with ATLUS.

## License

The original source code is distributed under the MIT License. See [LICENSE](./LICENSE) for details.

Third-party intellectual property remains the property of its respective owners.

## Author

**Alan Tokin**

Information Systems student at KBTU

Interested in Computer Graphics, Systems Programming and Game Development.

- GitHub: [thelefault](https://github.com/thelefault)
- Email: a_tokin@kbtu.kz