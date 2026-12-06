# 1. Requirements Baseline and Agile Plan

**Project:** Vibe-Coded Personal Website  
**Course:** Software Engineering — TSIS #01  
**Author:** Alan Tokin  
**Version:** 0.1 — Proposed baseline, pending student and teacher approval

## 1.1 Project overview

The project aims to develop and publish an original multilingual personal portfolio presenting the author's education, learning experience, technical projects, interests, achievements and future career plans. The website will be developed through a documented AI-assisted workflow and deployed on a free InfinityFree subdomain using HTTPS.

## 1.2 Target audience and user goals

| Audience | User goal |
|---|---|
| Recruiters and potential collaborators | Understand the author's technical skills, projects and career interests. |
| Teachers and academic peers | Explore the author's education, completed subjects and learning outcomes. |
| General and international visitors | Access accurate personal information in their preferred supported language and on their preferred device. |

## 1.3 Scope, constraints and exclusions

**In scope:** personal introduction, KBTU education and major, previous high school, selected completed subjects, projects, skills, hobbies, achievements, extracurricular activities, future plans, professional contact links, privacy statement, navigation, three-language support and responsive accessible layouts.

**Constraints:** individual original work; Kazakh, Russian and English support; desktop and mobile compatibility; free InfinityFree hosting and subdomain; documented AI-assisted development; no publication of private identifiers, home addresses, phone numbers, grades or personal documents. All published claims must be truthful and all third-party assets must have documented ownership and appropriate permissions.

**Out of scope:** authentication, private content areas, database, user accounts, server-side contact forms, paid hosting and additional languages. Professional contact links will be used instead of collecting visitor information through forms. These exclusions are proposed project decisions rather than mandatory assignment restrictions.

## 1.4 Project risks

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| R-01 | Incorrect or incomplete translations | High | Review all three language versions and test every essential interface element. |
| R-02 | AI-generated false claims or insecure code | High | Inspect generated output, verify claims and perform code review. |
| R-03 | Accidental disclosure of private data | High | Classify content before publication and inspect source files for sensitive information. |
| R-04 | Hosting or HTTPS configuration problems | High | Create the hosting account early, verify HTTPS and retain a local release backup. |
| R-05 | Layout or accessibility defects | Medium | Test multiple viewport widths, keyboard navigation and browser compatibility. |
| R-06 | Copyright infringement | Medium | Prefer original assets and document licenses and permissions for reused items. |
| R-07 | Insufficient engineering evidence | High | Preserve prompts, responses, commits, test evidence and actual supervision feedback during development. |

## 1.5 Functional requirements

| ID | Name | Requirement | Priority |
|---|---|---|---|
| FR-01 | Introduction | The website shall display a short personal introduction on its home page. | Must |
| FR-02 | Education | The website shall present the author's KBTU education, major and previous high school. | Must |
| FR-03 | Language switching | The website shall allow visitors to switch between Kazakh, Russian and English from every main section without losing their current section. All essential content, navigation labels, buttons and page metadata shall be localized. | Must |
| FR-04 | Navigation | The website shall provide navigation to every main content section. | Must |
| FR-05 | Projects and skills | The website shall present selected projects, their descriptions and evidence of technical skills, with links where safe to publish. | Must |
| FR-06 | Coursework | The website shall present selected completed subjects and accurate descriptions of learning outcomes. | Must |
| FR-07 | Interests and achievements | The website shall present hobbies, achievements and extracurricular activities using verified information. | Must |
| FR-08 | Future plans | The website shall display the author's future academic or career plans. | Must |
| FR-09 | Contact and privacy | The website shall provide at least one professional contact method or link and a short privacy statement. | Must |
| FR-10 | Language persistence | The website shall retain the selected language between visits when browser storage is available and remain usable when it is unavailable. | Should |

## 1.6 Non-functional requirements

| ID | Category | Requirement | Priority |
|---|---|---|---|
| NFR-01 | Responsiveness | The website shall display readable, usable content without unintended horizontal overflow at viewport widths of 320, 375, 768, 1280 and 1920 CSS pixels. | Must |
| NFR-02 | Usability | Every main section shall be reachable through the navigation menu; essential navigation and contact links shall have no broken destinations. | Must |
| NFR-03 | Accessibility | Interactive controls shall be keyboard-operable with visible focus; informative images shall have appropriate alternative text, and the document language shall reflect the selected locale. | Must |
| NFR-04 | Privacy | Public pages and deployed source assets shall not disclose private identifiers, home addresses, phone numbers, grades, personal documents or unauthorized third-party personal information. | Must |
| NFR-05 | Security and dependability | The deployed website shall use HTTPS, contain no exposed credentials or secrets, and retain a usable default language if preference storage fails. Source files shall be backed up in version control. | Must |
| NFR-06 | Performance | The deployed home page should achieve a Lighthouse desktop Performance score of at least 90 under recorded test conditions. | Should |
| NFR-07 | Maintainability | Presentation styles, application logic and translation data shall be maintained separately from page structure where practical; the repository shall include README.md and AGENTS.md or equivalent instructions. | Must |
| NFR-08 | Compatibility and encoding | The website shall render essential content and support navigation and language switching in Chrome, Firefox and Edge. UTF-8 shall be used and Kazakh and Cyrillic characters shall display correctly. | Must |

## 1.7 User stories and acceptance criteria

### US-01 — Multilingual browsing
As an international visitor, I want to choose my preferred language so that I can understand the website.

| ID | Related requirements | Given | When | Then |
|---|---|---|---|---|
| AC-01 | FR-03, NFR-08 | The website is open in English | The visitor selects Kazakh and then Russian | Essential content, controls, navigation and metadata are localized; characters render correctly and the current section is retained. |
| AC-02 | FR-10 | A visitor has selected a language and browser storage is available | The visitor reloads or revisits the website | The selected language is restored. |
| AC-03 | FR-10, NFR-05 | Browser preference storage is unavailable | The visitor opens the website and changes language | The website remains usable without an uncaught storage error and supports language switching. |

### US-02 — Mobile and desktop browsing
As a visitor, I want a responsive layout so that I can browse comfortably on my device.

| ID | Related requirements | Given | When | Then |
|---|---|---|---|---|
| AC-04 | NFR-01 | The website is available | It is opened at each specified viewport width | Content remains readable and controls usable without unintended horizontal overflow. |
| AC-05 | NFR-08 | Chrome, Firefox and Edge are available | The website is opened in each browser | Essential content, navigation and language switching work correctly. |

### US-03 — Academic profile
As a teacher or academic peer, I want to view the author's academic background so that I can understand their learning experience.

| ID | Related requirements | Given | When | Then |
|---|---|---|---|---|
| AC-06 | FR-01, FR-02 | The visitor opens the home page | They read the introduction and education section | A short introduction, KBTU, major and previous high school are displayed. |
| AC-07 | FR-06 | The visitor opens the coursework section | They inspect the listed subjects | Selected completed subjects and verified descriptions are available. |

### US-04 — Professional portfolio
As a potential collaborator, I want to explore the author's projects and future plans so that I can assess their interests and skills.

| ID | Related requirements | Given | When | Then |
|---|---|---|---|---|
| AC-08 | FR-05, NFR-02 | The visitor opens the projects section | They inspect project descriptions and follow published links | Project descriptions and skills evidence are available, and published links lead to their intended destinations. |
| AC-09 | FR-07, FR-08 | The visitor opens the personal interests and future plans sections | They review the content | Verified hobbies, achievements, extracurricular activities and future goals are displayed. |

### US-05 — Safe and accessible navigation
As a visitor, I want to navigate and contact the author without exposing unnecessary personal information.

| ID | Related requirements | Given | When | Then |
|---|---|---|---|---|
| AC-10 | FR-04, NFR-02 | The visitor is on the home page | They activate each main navigation item | Every intended section is reachable. |
| AC-11 | NFR-03 | The visitor uses only a keyboard | They navigate and activate the interactive controls | Controls are operable with visible focus; inspection confirms appropriate image alternatives and document language. |
| AC-12 | FR-09, NFR-04 | The website is ready for publication | The visitor views contact information and privacy content and the author inspects public assets | A professional contact method and privacy statement are present, with no prohibited personal information. |
| AC-13 | NFR-05 | A release is deployed | The author opens the public HTTPS URL and inspects deployed files and version control | HTTPS works, no secrets are exposed and a source backup exists. |

### US-06 — Maintainable and efficient website
As the website owner, I want a maintainable and lightweight implementation so that I can update the portfolio efficiently.

| ID | Related requirements | Given | When | Then |
|---|---|---|---|---|
| AC-14 | NFR-07 | The source repository is available | The author inspects its structure and documentation | Page structure, styles, logic and translations are separated where practical, and repository instructions are present. |
| AC-15 | NFR-06 | The deployed home page is accessible | A Lighthouse desktop performance audit is executed under recorded conditions | The Performance score is at least 90, or a shortfall is documented as an unmet Should requirement. |

## 1.8 Prioritized product backlog

Priorities use the MoSCoW convention (Must/Should). All items are planned, not completed.

| ID | Work item | Related requirements | Priority | Iteration | Status |
|---|---|---|---|---|---|
| BL-01 | Approve requirements, content inventory and privacy boundaries | NFR-04 | Must | 1 | Planned |
| BL-02 | Prepare sitemap, wireframes, UML and architecture decisions | FR-01–FR-10, NFR-07 | Must | 1 | Planned |
| BL-03 | Generate and preserve the initial AI-assisted prototype; create repository documentation | FR-01–FR-09, NFR-07 | Must | 1 | Planned |
| BL-04 | Populate verified personal and academic content | FR-01, FR-02, FR-05–FR-09 | Must | 1 | Planned |
| BL-05 | Implement and review three-language switching | FR-03, NFR-08 | Must | 1 | Planned |
| BL-06 | Implement responsive navigation and accessibility | FR-04, NFR-01–NFR-03 | Must | 1 | Planned |
| BL-07 | Implement language preference persistence and graceful fallback | FR-10, NFR-05 | Should | 2 | Planned |
| BL-08 | Execute acceptance tests, automated checks and independent user testing | All requirements | Must | 2 | Planned |
| BL-09 | Perform AI-assisted debugging, refactoring and agentic code review | NFR-03–NFR-08 | Must | 2 | Planned |
| BL-10 | Optimize performance and record Lighthouse results | NFR-06 | Should | 2 | Planned |
| BL-11 | Deploy to InfinityFree, verify HTTPS and retest hosted release | All requirements | Must | 2 | Planned |
| BL-12 | Archive release, complete reports, AI evidence and reflection | Assignment deliverables | Must | 2 | Planned |

## 1.9 Development iterations

| Iteration | Goal | Planned outputs | Exit criteria |
|---|---|---|---|
| 1 — Requirements and prototype | Establish scope and produce a usable initial website. | Baseline, content inventory, design diagrams, first prompt and output, repository, multilingual prototype. | Requirements and design reviewed; initial prototype preserved; core content and navigation available for review. |
| 2 — Quality and release | Verify, improve and publish the website. | Traceability matrix, at least 12 executed tests, independent user feedback, defect log, agentic review, corrected implementation, HTTPS release and submission package. | Mandatory requirements verified or unresolved issues explicitly disclosed; release and evidence archived; reflection completed. |

## 1.10 Teacher supervision checkpoints

Actual feedback and changes must be recorded after each checkpoint. No approvals or feedback are claimed in this baseline.

| ID | Checkpoint | Planned evidence | Actual feedback / changes | Status |
|---|---|---|---|---|
| CP-01 | Requirements approval | Scope, privacy boundaries, stories, criteria and backlog | Not yet recorded | Pending |
| CP-02 | Design approval | Sitemap, wireframes, UML, architecture and multilingual plan | Not yet recorded | Pending |
| CP-03 | Prototype review | Initial version, repository structure and identified risks | Not yet recorded | Pending |
| CP-04 | Quality review | Traceability, executed tests, defects, agentic review and corrections | Not yet recorded | Pending |
| CP-05 | Launch review | Public URL, final evidence, reflection and demonstration | Not yet recorded | Pending |

## 1.11 Baseline control and definition of done

Requirement IDs remain stable throughout design, implementation and testing. Any approved change will be recorded with its reason, affected IDs and revised acceptance criteria. Each acceptance criterion will be mapped to an executed test and actual result in the requirements traceability matrix. No test is considered passed before execution.

The final release must provide complete and consistent Kazakh, Russian and English content, usable desktop and mobile layouts, working essential links and assets, public HTTPS access and verifiable evidence tracing requirements through design, code, tests, review and deployment. The student must be able to explain the implementation, AI-assisted decisions, security choices and limitations.

**Baseline assumptions requiring confirmation:** professional contact method, exact public biographical content, browser support targets, performance target, optional language persistence and exclusions. The assignment does not prescribe these specific technical targets or require a database or authentication.

**Source:** Lesson #14 — Software Engineering — TSIS #01, slides 6–13, 18–19, 26–35 and 48–50.
