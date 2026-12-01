# Profile update and GitHub publication

Date: 2026-12-01.

## Changes

- Professional email: **nicolaseduardogiron@gmail.com**, supplied by the owner for public display. Included in the contact section, mailto links and EN/ES PDF headers.
- UTN: **Data Networks Technician / Técnico en Redes de Datos — 2014** and **PC Repair Technician / Técnico en Reparación de PC — 2013**.
- Institution names localized as National Technological University (UTN) / Universidad Tecnológica Nacional (UTN).
- Regenerated English and Spanish resumes, each one A4 page. Tightened print spacing to accommodate the exact certifications without an orphaned second page.
- Regenerated desktop/mobile screenshots and added dedicated education/contact captures.
- Expanded tests for real email links, bilingual qualifications and resume content. Browser validation checks these values in both languages and viewports.
- Updated README and content provenance; the original night-run report is retained as historical evidence.

## Validation

- ESLint and TypeScript: no errors or warnings.
- Vitest + React Testing Library: **13 tests passed**.
- Production Vite build: passed; production PDF files match the regenerated originals.
- Playwright/Chrome: 1440×1080 and 375×812, device scale factor 1.
- Four axe WCAG A/AA audits (EN/ES × desktop/mobile): zero detected violations; no console errors/warnings or horizontal overflow.
- Independent PDF text extraction with pypdf confirms the email, both qualification names, institution and years in both languages. Both PDFs were rendered with Poppler and inspected visually.

## Publication

Authorized public source destination: [HiroNk11/portfolio-nicolas-giron](https://github.com/HiroNk11/portfolio-nicolas-giron).

Branch: `main`. Repository description: Personal engineering portfolio — Systems Engineer, Software & AI Product Engineer (.NET, React, TypeScript, Python).

Topics: `portfolio`, `react`, `typescript`, `vite`, `tailwindcss`, `software-engineering`.

This publishes the source repository. Hosted website deployment is a separate step documented in README. No application repository is modified by this publication.
