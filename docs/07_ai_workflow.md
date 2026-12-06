# T7 — AI Workflow and Agentic Review (draft)

**Review scope:** expanded prototype archive, not the current remote repository or subsequent local edits. Review performed on 6 December 2026 using ChatGPT (GPT-6.2). Context: T1 baseline, T2–T4 documentation, HTML, CSS and JavaScript source.

## Workflow summary
Preserve the exact prompts and complete responses separately in 03_AI_Evidence.pdf. Relevant interactions include requirements planning, T3 architecture, initial implementation, full UI overhaul, reference adaptation, content expansion, testing preparation and this review. Debugging and refactoring interactions must be identified from actual exchanges rather than invented.

## Agentic review findings

| ID | Area | Finding and suggestion | Proposed disposition (student confirmation pending) |
|---|---|---|---|
| CR-01 | Requirements | Education lacks previous high school; achievements remain unconfirmed. Add truthful content or explicitly record unmet requirements. | Accept |
| CR-02 | Accessibility | `app.js` reads reduced-motion only at startup. CSS disables visible parallax after a preference change but pointer handler still runs. Guard callback using live media query or unregister handler. | Accept |
| CR-03 | Navigation | `navigation.js` renders menu for an unknown hash but leaves the invalid URL in place. Normalize invalid route with history.replaceState while preserving valid links. | Accept |
| CR-04 | Maintainability | Several modules contain dense one-line logic. Rather than introducing a framework, format existing modules and keep responsibilities separated; avoid unnecessary rewrites near submission. | Modify suggestion to minimal formatting |
| CR-05 | Performance | Consider adding a runtime animation framework for transitions. Reject for this project: existing CSS/motion module avoids runtime dependencies and meets architectural constraints. | Reject |
| CR-06 | Accessibility | Animated menu selection and text contrast need verification on actual screens; visible focus styles alone do not establish full accessibility. | Verify |

These are proposed student decisions, not actual approvals or completed fixes. Record the student's reasoning, commit and retest after verification. Existing source was not modified by this package.

## Positive observations
Hash route matching limits routes to known views. Preference reads and writes handle exceptions. Project selection updates `aria-pressed` and hidden state. Localization avoids HTML interpolation and updates metadata and accessible labels. Original code is separated into modules. No backend-related attack surface is introduced by this design.

## Verification boundary
Static review is not a security certification. Independent testing, exact viewport coverage, hosted HTTPS and actual student decisions remain pending.
